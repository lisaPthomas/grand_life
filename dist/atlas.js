// Grand Life's imaginary destinations. Coordinates are editorial anchors.
;(()=>{
const stops={
0:[14.42,50.08,'Prague, Czechia'],1:[5.05,43.84,'Provence, France'],2:[-116.55,33.83,'Palm Springs, California'],3:[11.34,44.49,'Bologna, Italy'],4:[-116.6,31.86,'Ensenada, Baja California'],5:[-99.9,16.85,'Acapulco, Mexico'],6:[2.34,48.88,'Montmartre, Paris'],
8:[-90.57,34.2,'Mississippi Delta'],9:[-122.42,37.77,'San Francisco, California'],10:[100.5,13.75,'Bangkok, Thailand'],11:[25.33,37.44,'Mykonos, Greece'],14:[-8,31.63,'Marrakesh, Morocco'],16:[-84.39,33.75,'Atlanta, Georgia'],17:[126.98,37.56,'Seoul, South Korea'],18:[-71.41,41.82,'Providence, Rhode Island'],19:[-87.46,20.21,'Tulum, Mexico'],20:[-157.83,21.28,'Waikīkī, Hawaiʻi'],
22:[-117.24,32.72,'San Diego, California'],23:[-83.04,42.33,'Detroit, Michigan'],24:[-73.98,40.76,'Manhattan, New York'],26:[114.17,22.32,'Hong Kong'],27:[-73.95,40.71,'Brooklyn, New York'],28:[-82.37,23.13,'Havana, Cuba'],29:[-121.31,44.06,'Bend, Oregon'],30:[6.87,45.92,'Chamonix, France'],31:[7.26,43.71,'Nice, France'],32:[-43.18,-22.97,'Copacabana, Rio de Janeiro'],33:[-117.06,32.76,'Rolando, San Diego'],34:[-123.06,47.62,'Hood Canal, Washington'],35:[-0.08,51.52,'East London, England'],37:[-76.45,18.18,'Port Antonio, Jamaica'],38:[-105.94,35.69,'Santa Fe, New Mexico'],39:[28.98,41.01,'Istanbul, Türkiye'],
40:[null,null,'A distant planet'],41:[-115.36,35.95,'Outside Las Vegas, Nevada'],42:[-82.55,35.6,'Asheville, North Carolina'],43:[-110.76,43.48,'Jackson Hole, Wyoming'],44:[-86.78,36.16,'Nashville, Tennessee'],45:[null,null,'Earth orbit'],46:[-87.63,41.89,'Chicago, Illinois'],47:[-73.58,45.52,'Montréal, Québec'],48:[-118.33,34.1,'Hollywood, California'],49:[139.7,35.69,'Shinjuku, Tokyo'],50:[-80.19,25.76,'Miami, Florida'],52:[18.38,-33.95,'Cape Town, South Africa'],54:[9.21,44.3,'Portofino, Italy']
}
let refresh
function initAtlas(){
 if(refresh)return
 if(!source||!catalog.length)return
 $('atlasMount').innerHTML='<div class="atlasBar"><select id="findStop" aria-label="Find a world"><option value="">Find a world</option></select><button id="fullMap">Reset map</button><button id="orbit">✦ Beyond Earth</button></div>'+
 '<div id="chart" aria-label="Interactive world map"><div id="paper"></div><div id="marks"></div><div class="chartZoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button></div><div class="compass" aria-hidden="true">N<svg width="44" height="44" viewBox="-25 -25 50 50"><circle r="16" fill="#fff3df" stroke="#173f35"/><path fill="#173f35" d="M0-25L5-5 23 0 5 5 0 23-5 5-23 0-5-5Z"/><path fill="#c4331d" d="M0-25L5-5 0 0-5-5Z"/><path fill="#f5af1b" d="M0 0L5 5 0 23Z M0 0L-5-5 -23 0Z M0 0L5 5 23 0Z"/><circle r="3" fill="#fff3df"/></svg></div></div>'+
 '<div id="station" aria-live="polite"></div>'
 const cuisine=$('mapCuisine')
 let places=[],allPlaces=[],lastCatalog
 const chart=$('chart'),marks=$('marks'),select=$('findStop'),station=$('station'),journey=$('atlasJourney')
 let ratio=2.25,scale=1,cx=.5,cy=.5,selected=-1,width,height,base
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 const pos=r=>[(r.lon+180)/360,(85-r.lat)/160]
 const hint=()=>{station.innerHTML='<div class="mapHint"><strong>'+(places.length?'Pick a pin to explore':'No mapped worlds for this cuisine')+'</strong><span>'+(places.length?'Drag to travel · Zoom for more names':'Try another cuisine to explore more worlds.')+'</span><small>Imaginary venues placed by setting and inspiration · Map by Natural Earth</small></div>'}
 function draw(){
 width=chart.clientWidth;height=chart.clientHeight
 if(!width||!height)return
 base=width;ratio=Math.max(1.55,Math.min(2.25,width/height))
 const w=base*scale,h=w/ratio
 cx=clamp(cx,Math.min(.5,width/(2*w)),Math.max(.5,1-width/(2*w)))
 cy=clamp(cy,Math.min(.5,height/(2*h)),Math.max(.5,1-height/(2*h)))
 const left=width/2-cx*w,top=height/2-cy*h
 $('paper').style.cssText='width:'+w+'px;height:'+h+'px;transform:translate('+left+'px,'+top+'px)'
 const groups=[]
 for(const r of places.filter(r=>r.lon!==null).sort((a,b)=>(b.i===selected)-(a.i===selected))){
 const [x,y]=pos(r),X=x*w+left,Y=y*h+top
 if(X<0||X>width||Y<0||Y>height)continue
 const g=groups.find(g=>Math.hypot(g.x-X,g.y-Y)<32)
 if(g)g.list.push(r);else groups.push({x:X,y:Y,list:[r]})
 }
 const boxes=groups.map(g=>[g.x-12,g.y-15,g.x+12,g.y+12])
 boxes.push([width-60,0,width,107],[0,height-78,62,height])
 const html=groups.map(({x,y,list})=>{
 const r=list[0],n=list.length,active=r.i===selected
 const label=r.name+(n>1?' +'+(n-1):''),len=label.length*6.7+14
 let tag=''
 for(const [dx,dy] of [[16,-12],[-len-16,-12],[-len/2,16],[-len/2,-43]]){
 const a=x+dx,b=y+dy
 if(a<3||a+len>width-3||b<3||b+25>height-3||boxes.some(([l,t,u,v])=>a<u&&a+len>l&&b<v&&b+25>t))continue
 boxes.push([a,b,a+len,b+25])
 tag='<span style="left:'+(dx+16)+'px;top:'+(dy+16)+'px">'+esc(label)+'</span>';break
 }
 return '<button class="spot'+(active?' picked':'')+'" style="left:'+(x-16)+'px;top:'+(y-16)+'px" aria-label="'+esc(list.map(t=>t.name).join(', '))+'" data-stops="'+list.map(t=>t.i).join(',')+'"><b>'+(n>1?n:'')+'</b>'+tag+'</button>'
 }).join('')
 marks.innerHTML=html
 }
 function syncJourney(){
  if(!journey)return
  for(const b of journey.querySelectorAll('[data-journey-stop]'))b.setAttribute?.('aria-pressed',Number(b.dataset?.journeyStop)===selected)
 }
 function paintJourney(){
  if(!journey)return
  // Six real map destinations; cuisine filtering applies to the map and this short list together.
  const favorites=["Bongo Jacks","Zissou's","Moon Room","Lost Lagoon","Powder Room","Golden Watermelon"]
  const picks=[...favorites.map(name=>places.find(r=>r.name===name)).filter(Boolean),...places.filter(r=>!favorites.includes(r.name))].slice(0,6)
  journey.innerHTML=picks.length?picks.map(r=>'<button type="button" class="journeyCard" data-journey-stop="'+r.i+'" aria-pressed="false"><img alt="" loading="lazy" src="art/'+esc(art.worldCandids?.[r.name]||art.worldArt[r.name])+'.webp"><span><strong>'+esc(r.name)+'</strong><small>'+esc(r.location)+'</small><small class="journeyCount">'+r.count+' supper'+(r.count===1?'':'s')+'</small></span><span class="journeyArrow" aria-hidden="true">→</span></button>').join(''):'<p class="journeyEmpty">No worlds for this cuisine.</p>'
  syncJourney()
 }
 if(journey)journey.onclick=e=>{
  const b=e.target.closest('[data-journey-stop]');if(!b)return
  focusPlace(Number(b.dataset.journeyStop))
  if(matchMedia('(max-width:959px)').matches){
   $('atlasMount').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   select.focus({preventScroll:true})
  }
 }
 function focusPlace(i){
 const r=places.find(r=>r.i===i)
 if(!r)return
 selected=i;station.scrollTop=0;select.value=String(i);syncJourney()
 if(r.lon!==null){[cx,cy]=pos(r);scale=Math.max(scale,Math.min(17,4200/(base||chart.clientWidth||420)))}
 draw()
 station.innerHTML='<div class="stopCard"><img src="art/'+esc(art.worldCandids?.[r.name]||art.worldArt[r.name])+'.webp" alt=""><div><small>'+esc(r.location)+' · '+r.count+' supper'+(r.count===1?'':'s')+'</small><h3>'+esc(r.name)+'</h3><p>'+esc(r.desc)+'</p></div><button class="apply" data-world="'+i+'">Open world →</button></div>'
 }
 function listStops(items){
 selected=-1;select.value='';syncJourney()
 station.scrollTop=0;station.innerHTML='<div class="stopList">'+items.map(r=>'<button data-stop="'+r.i+'">'+esc(r.name)+' <small>'+esc(r.location)+'</small></button>').join('')+'</div>'
 station.scrollTop=0
 }
 function reset(){
 selected=-1;select.value='';scale=1;cx=cy=.5;syncJourney();hint();draw()
 }
 select.onchange=()=>select.value===''?reset():focusPlace(+select.value)
 $('fullMap').onclick=reset
 $('orbit').onclick=()=>{listStops(places.filter(r=>r.lon===null));draw()}
 station.onclick=e=>{const b=e.target.closest('[data-stop]');if(b)focusPlace(+b.dataset.stop)}
 marks.onclick=e=>{
 const b=e.target.closest('[data-stops]');if(!b||(dragged&&e.detail))return
 const items=b.dataset.stops.split(',').map(id=>places.find(r=>r.i===+id))
 if(items.length===1)return focusPlace(items[0].i)
 listStops(items)
 const points=items.map(pos)
 cx=points.reduce((s,p)=>s+p[0],0)/points.length;cy=points.reduce((s,p)=>s+p[1],0)/points.length
 scale=Math.min(160,scale*3);draw()
 }
 function zoom(f,x=width/2,y=height/2){
 if(!base)return
 const next=clamp(scale*f,1,160),k=(1/scale-1/next)/base
 cx+=(x-width/2)*k;cy+=(y-height/2)*ratio*k;scale=next;draw()
 }
 chart.querySelectorAll('.chartZoom button').forEach((b,j)=>b.onclick=()=>zoom(j?0.5:2))
 chart.onwheel=e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const box=chart.getBoundingClientRect();zoom(Math.exp(-clamp(e.deltaY,-120,120)*.005),e.clientX-box.left,e.clientY-box.top)}
 const pointers=new Map()
 let dragged=false
 chart.onpointerdown=e=>{
 if(e.target.closest('.chartZoom')||e.button!==0)return
 if(!pointers.size)dragged=false
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 }
 chart.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p)return
 const dx=e.clientX-p[0],dy=e.clientY-p[1]
 if(!dragged&&Math.hypot(dx,dy)<5)return
 dragged=true;chart.setPointerCapture(e.pointerId)
 const q=[...pointers.values()].find(v=>v!==p)
 if(q){
 const box=chart.getBoundingClientRect()
 zoom(Math.hypot(e.clientX-q[0],e.clientY-q[1])/Math.max(1,Math.hypot(p[0]-q[0],p[1]-q[1])),q[0]-box.left,q[1]-box.top)
 }else{cx-=dx/(scale*base);cy-=dy*ratio/(scale*base);draw()}
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 }
 chart.onpointerup=chart.onpointercancel=chart.onpointerleave=e=>pointers.delete(e.pointerId)
 const observer=new ResizeObserver(draw);observer.observe(chart)
 function applyCuisine(keepSelection=false){
  const prior=selected
  const tag=cuisine.value
  const counts=new Map()
  for(const r of catalog){
   if(tag&&!r.f[19].includes(tag))continue
   const k=norm(r.col[0]);counts.set(k,(counts.get(k)||0)+1)
  }
  places=allPlaces.map(r=>({...r,count:counts.get(norm(r.name))||0})).filter(r=>r.count)
  select.innerHTML='<option value="">Find a world ('+places.length+')</option>'+places.map(r=>'<option value="'+r.i+'">'+esc(r.name)+' · '+esc(r.location)+'</option>').join('')
  $('orbit').disabled=!places.some(r=>r.lon===null)
  paintJourney()
  if(keepSelection&&places.some(r=>r.i===prior)){focusPlace(prior)}else reset()
 }
 cuisine.onchange=()=>applyCuisine()
 refresh=()=>{
  if(lastCatalog===catalog)return
  lastCatalog=catalog
  const previous=cuisine.value
  cuisine.innerHTML='<option value="">All cuisines</option>'+values[19].map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join('')
  cuisine.value=values[19].includes(previous)?previous:''
  allPlaces=source.worlds.map(([name,desc],i)=>{
   const [lon,lat,location]=stops[i]||[]
   return {i,name,desc,location,lon,lat}
  }).filter(r=>r.location)
  applyCuisine(true)
 }
 refresh()
}
window.refreshHomeAtlas=()=>{if(refresh)refresh();else initAtlas()}
if(source&&catalog.length)window.refreshHomeAtlas()
})()
