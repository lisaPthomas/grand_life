const $=id=>document.getElementById(id),panel=$('panel'),q=$('q')
const shapes={record:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M4 12a8 8 0 0 1 8-8M20 12a8 8 0 0 1-8 8',menu:'M3 6h18M3 12h18M3 18h18',shopping:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-9v.1',calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M9 15l2 2 4-4',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C5 8 5 16 12 22C19 16 19 8 12 2Z',tune:'M3 7h4m6 0h8M3 17h8m6 0h4M13 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M17 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
cart:'M2 3h3l3 12h12l2-8H6M9 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M19 21a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',trophy:'M7 3h10v7a5 5 0 0 1-10 0V3M7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5M12 15v5m-5 1h10',heart:'M20.5 5.5C18 3 14 3.4 12 6.5 10 3.4 6 3 3.5 5.5S1 12 4.5 15.3L12 22 19.5 15.3Q25 10 20.5 5.5Z',
dice:'M4 2H20Q22 2 22 4V20Q22 22 20 22H4Q2 22 2 20V4Q2 2 4 2ZM7 7h.5m9.5 0h.5M12 12h.5M7 17h.5m9.5 0h.5',
more:'M4 12h.1M12 12h.1M20 12h.1',
search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 16l6 6',
feeling:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 10V9m8 1V9M8 14q4 5 8 0',
vibe:'M9 17V5L21 2V15M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M9 9l12-3',
destination:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
pace:'M3 19a10 10 0 1 1 18 0ZM12 15l5-6M6 12l1 1m5-6v1',
weather:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
craving:'M2 17h20M3 20h18M3 17a9 9 0 1 1 18 0M12 8V4m-2 0h4',
occasion:'M3 21l5-14 9 9-14 5ZM7 11l6 6M12 7l2-5M17 11l5-1M17 7l4-4M9 2v1m12 12v1',
backdrop:'M3 3h18v18H3zM3 18l5-5 3 3 5-6 5 6M10 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
sort:'M3 6h18M3 12h13M3 18h8',down:'M6 9l6 6 6-6',x:'M6 6l12 12M18 6L6 18',check:'M4 12l5 5L20 6'}
function icon(i,n=19){return '<svg aria-hidden="true" class="'+i+'" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(i==='more'?3.4:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[i]+'"/></svg>'}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const norm=s=>key(s).replaceAll(' ','')
const months='January February March April May June July August September October November December'.split(' '),meals=['Breakfast','Brunch','Lunch','Happy Hour','Dinner','Late Night']
const names={11:'Month',12:'Feeling',13:'Destination',14:'Pace',15:'Vibe',16:'Weather',17:'Craving',18:'Meal',19:'Cuisine',20:'Occasion',21:'Backdrop'}
const questions={14:'How much effort?',17:'What are you craving?',11:'Which month?',13:'Where to?',18:'Which meal?',19:'Which cuisine?',21:'Choose a backdrop'}
const order=[215,7,77,94,144,17,95,203,10,114,55,46,81,104,12,132,125,108,39,151,82,118,31,216]
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('gl-'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('gl-'+k,JSON.stringify(v));return true}catch{return false}}
function csv(t){let all=[],row=[],s='',quote=false;t=t.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
for(let i=0;i<t.length;i++){let c=t[i];if(c==='"'&&(quote||!s.trim())){if(quote&&t[i+1]==='"'){s+='"';i++}else quote=!quote}
else if(!quote&&(c===','||c==='\n')){row.push(s.trim());s='';if(c==='\n'){all.push(row);row=[]}}else s+=c}
if(quote)throw Error('Check the quotation marks in your CSV.');if(row.length||s){row.push(s.trim());all.push(row)}return all}
function tags(s){return (csv(s.replace(/"?Celebrationing,\s*Woohoo!"?/gi,'"Celebrationing, Woohoo!"'))[0]||[]).filter(Boolean)}
const artworkViews=['food','illustrated','covers']
function editionImage(r,view=mode){
 const n=guides[r.id]?.[0]
 if(!Number.isInteger(n)) return ''
 return view==='illustrated' ? 'figures/'+n : view==='food' ? 'world-frames/'+n : ''
}
let activeCollection='',guidedMode=false
let family,guides,art,mode=artworkViews[0],source,pics,descriptions={},catalog=[],values={},filtered=[],saved=new Set(read('saved',[])),only=false,chosen={},limit=24,toastId
const savedFlag=i=>saved.has(catalog[i].id)
let transmissionView=false,transmissionNotes={},transmissionLimit=48
let cartStart=null,planSource='weekly',trophyView=false,trophyFilter='all'
let trophies=read('trophy-room',[])
if(!Array.isArray(trophies))trophies=[]
function activeCartWeek(){return cartStart||monday()}
function setCartWeek(date){cartStart=stamp(date)===stamp(monday())?null:date}
function cartKey(date=activeCartWeek()){return 'cart-week-'+stamp(date)}
function cartIds(date=activeCartWeek()){
 const ids=read(cartKey(date),[])
 return new Set(Array.isArray(ids)?ids:[])
}
function cartSuppers(date=activeCartWeek()){
 const byId=new Map(catalog.map(r=>[r.id,r]))
 return [...cartIds(date)].map(id=>byId.get(id)).filter(Boolean)
}
function cartMeals(date=activeCartWeek()){return cartSuppers(date).filter(r=>guides[r.id])}
function weekLabel(date=activeCartWeek()){
 const fmt=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric'})
 return fmt(date)+' – '+fmt(shiftDay(date,6))
}
function weekYears(date){const a=date.getFullYear(),b=shiftDay(date,6).getFullYear();return a===b?String(a):a+'–'+b}
function trophyEntries(r){return trophies.filter(entry=>entry.supper===r.id)}
function actionButton(r,kind,large=false){
 const inCart=cartIds().has(r.id),tried=trophyEntries(r).length,savedIt=saved.has(r.id)
 const state=kind==='save'?savedIt:kind==='cart'?inCart:tried>0
 const label=kind==='save'?(savedIt?'Remove '+r.col[1]+' from saved':'Save '+r.col[1]):kind==='cart'?(inCart?'View cart for '+weekLabel()+' — '+r.col[1]+' added':'Add '+r.col[1]+' to cart for '+weekLabel()):(tried?'Log another visit to ':'Log supper or party: ')+r.col[1]
 const tip=kind==='save'?(savedIt?'Remove from saved':'Save for later'):kind==='cart'?(inCart?'View weekly cart':'Add to weekly cart'):(tried?'Log another visit':'Log supper or party')
 const data=kind==='save'?'like':kind==='cart'?'cart-add':'trophy-add'
 const pic=kind==='save'?'heart':kind==='cart'?'cart':'trophy'
 return `<button type="button" data-${data}="${r.i}" class="club-action action-${kind}${state?' on':''}" ${kind==='save'?'aria-pressed="'+state+'"':kind==='trophy'||inCart?'aria-haspopup="dialog"':''} aria-label="${esc(label)}" data-tip="${esc(tip)}">${icon(pic,large?20:18)}</button>`
}
function supperActions(r,large=false){
 return '<div class="supper-actions '+(large?'detail-actions':'card-actions')+'" role="group" aria-label="Supper actions">'+['save','cart','trophy'].map(k=>actionButton(r,k,large)).join('')+'</div>'
}
let lastCartStamp=''
function syncClubActions(){
 lastCartStamp=stamp(activeCartWeek())
 const count=cartSuppers().length
 for(const id of ['cartButton','cartDock']){
  const button=$(id)
  button.innerHTML=icon('cart',id==='cartDock'?22:19)+'Cart'+(count?' <span class="club-count">'+count+'</span>':'')
  button.setAttribute('aria-label','Cart for '+weekLabel()+', '+count+' supper'+(count===1?'':'s'))
 }
 for(const id of ['saved','liked']){
  $(id).innerHTML=icon('heart',id==='liked'?22:19)+'Saved'+(saved.size?' <span class="club-count">'+saved.size+'</span>':'')
  $(id).classList.toggle('on',only);$(id).setAttribute('aria-pressed',only&&!planning&&!trophyView&&$('about').hidden)
 }
 document.querySelectorAll('.supper-actions').forEach(group=>{
  const button=group.querySelector('[data-like]')
  const r=catalog[+button?.dataset.like]
  if(!r)return
  const focus=document.activeElement,active=group.contains(focus)?[...group.children].indexOf(focus):-1
  group.innerHTML=['save','cart','trophy'].map(k=>actionButton(r,k,group.classList.contains('detail-actions'))).join('')
  if(active>=0)group.children[active]?.focus({preventScroll:true})
 })
 const sourceButton=document.querySelector('[data-plan-source=cart]')
 if(sourceButton)sourceButton.textContent='From your cart'+(cartSuppers(weekStart||activeCartWeek()).length?' ('+cartSuppers(weekStart||activeCartWeek()).length+')':'')
}
function clubToast(message){$('toast').textContent=message;clearTimeout(toastId);toastId=setTimeout(()=>$('toast').textContent='',2500)}
function setCartItem(r,add,date=activeCartWeek()){
 if(!r)return
 const ids=cartIds(date)
 add?ids.add(r.id):ids.delete(r.id)
 save(cartKey(date),[...ids])
 syncClubActions()
 if(planning&&planSource==='cart'&&stamp(weekStart)===stamp(date))loadPlan()
}
function openCart(){
 const date=activeCartWeek(),rows=cartSuppers(date),eligible=cartMeals(date).length
 show('<h2>Your cart</h2>',
  '<div class="cart-week"><button data-cart-week="-1" aria-label="Previous cart week">‹</button><div><strong>'+esc(weekLabel(date))+'</strong><small>'+ (stamp(date)===stamp(monday())?'This week':stamp(date)===stamp(shiftDay(monday(),7))?'Next week · '+weekYears(date):weekYears(date))+'</small></div><button data-cart-week="1" aria-label="Next cart week">›</button></div>'+
  (cartStart?'<button class="under cart-current" data-cart-week="0">Back to this week</button>':'')+
  (rows.length?'<p class="cart-intro">'+rows.length+' supper'+(rows.length===1?'':'s')+' planned for this week.</p><div class="cart-items">'+
  rows.map(r=>`<article class="cart-item"><button class="cart-thumb" data-open="${r.i}" aria-label="View ${esc(r.col[1])}"><img src="${esc(planImage(r))}.webp" alt=""></button><div class="cart-copy"><span class="world">${esc(r.col[0])}</span><h3><button data-open="${r.i}">${esc(r.col[1])}</button></h3><p>${esc(shortDish(r.col[7]||r.col[6]||r.col[5]))}</p><small>${guides[r.id]?adults(r)+' adults'+(familyPlan(r)?' · 2 kids':''):'Cooking guides unavailable'}</small></div><button class="cart-remove" data-cart-remove="${r.i}" aria-label="Remove ${esc(r.col[1])} from cart">Remove</button></article>`).join('')+'</div>'+
  (eligible<rows.length?'<p class="cart-notice">Only suppers with cooking guides are included in Meal Prep.</p>':''):
  '<div class="club-empty">'+icon('cart',44)+'<h3>Plan a grand week.</h3><p>Add suppers from Explore or Saved. Each week has its own cart.</p></div>'),
  '<div class="foot cart-foot"><button class="under" data-close>Keep exploring</button><button class="apply" data-cart-prep '+(eligible?'':'disabled')+'>'+icon('calendar')+'Meal Prep'+(eligible?' · '+eligible:'')+'</button></div>','cart-panel')
}
function localDay(d=new Date()){
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function showLog(r,entry){
 const editing=!!entry,day=entry?.date||localDay(),type=entry?.type||'supper'
 show('<h2>'+ (editing?'Edit memory':'Log an experience')+'</h2>',
  '<div class="log-supper"><img src="'+esc(planImage(r))+'.webp" alt=""><div><span class="world">'+esc(r.col[0])+'</span><h3>'+esc(r.col[1])+'</h3></div></div>'+
  '<form id="trophyForm" class="trophy-form"><label>When did you make it?<input type="date" name="date" max="'+localDay()+'" required value="'+esc(day)+'"></label>'+
  '<fieldset><legend>What was the occasion?</legend><div class="log-options">'+
  ['supper','party'].map(t=>'<label><input type="radio" name="type" value="'+t+'" '+(type===t?'checked':'')+'><span>'+icon(t==='party'?'occasion':'craving',21)+(t==='party'?'Hosted party':'Supper')+'</span></label>').join('')+'</div></fieldset>'+
  '<label>Rating <small>(optional)</small><select name="rating"><option value="">Not rated</option>'+[5,4,3,2,1].map(n=>'<option value="'+n+'" '+(entry?.rating===n?'selected':'')+'>'+['','★','★★','★★★','★★★★','★★★★★'][n]+'</option>').join('')+'</select></label>'+
  '<label>Field notes <small>(optional)</small><textarea name="notes" maxlength="600" rows="3" placeholder="Who was there? What made it special?">'+esc(entry?.notes||'')+'</textarea></label>'+
  '<button class="apply log-submit" type="submit">'+icon('trophy')+(editing?'Save memory':'Add to Trophy Room')+'</button></form>'+
  (editing?'<button class="under remove-memory" data-remove-log="'+esc(entry.id)+'">Remove memory</button>':'<button class="under log-back" data-open="'+r.i+'">Back to supper</button>'),'','trophy-log')
 $('trophyForm').onsubmit=e=>{
  e.preventDefault()
  const f=new FormData(e.currentTarget),date=String(f.get('date')),kind=String(f.get('type')),rating=Number(f.get('rating'))||0
  if(!date||date>localDay()||!['supper','party'].includes(kind))return
  const record={id:entry?.id||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),supper:r.id,date,type:kind,rating,notes:String(f.get('notes')||'').trim()}
  trophies=editing?trophies.map(t=>t.id===entry.id?record:t):[record,...trophies]
  save('trophy-room',trophies);syncClubActions();panel.close();trophyFilter='all';showTrophyRoom()
 }
}
function trophyStats(entries){
 return {suppers:new Set(entries.map(t=>t.supper)).size,worlds:new Set(entries.map(t=>t.supper.split('|')[0])).size,parties:entries.filter(t=>t.type==='party').length}
}
function showTrophyRoom(){
 showPlan(false,false,true);paintTrophyRoom();window.scrollTo(0,0);$('trophyTab').focus({preventScroll:true})
}
function paintTrophyRoom(){
 const stats=trophyStats(trophies),byId=new Map(catalog.map(r=>[r.id,r]))
 const entries=trophies.filter(t=>trophyFilter==='all'||t.type===trophyFilter).slice().sort((a,b)=>b.date.localeCompare(a.date))
 const numbers=[[stats.suppers,'Suppers tried'],[stats.worlds,'Destinations visited'],[stats.parties,'Parties hosted']]
 $('trophyRoom').innerHTML=`<div class="trophy-marquee"><div class="trophy-emblem">${icon('trophy',35)}</div><h1>The Trophy <em>Room</em></h1><p>Good times worth remembering.</p><div class="trophy-stats">${numbers.map(([n,label])=>'<div><strong>'+n+'</strong><span>'+label+'</span></div>').join('')}</div></div>
 <div class="trophy-heading"><h2>Your memories</h2><div class="views" role="group" aria-label="Filter memories">${[['all','All'],['supper','Suppers'],['party','Parties']].map(([id,label])=>'<button data-trophy-filter="'+id+'" aria-pressed="'+(id===trophyFilter)+'">'+label+'</button>').join('')}</div></div>
 ${entries.length?'<div class="trophy-grid">'+entries.map(t=>{
 const r=byId.get(t.supper),[world,name]=t.supper.split('|'),date=new Date(t.date+'T12:00:00'),when=Number.isNaN(+date)?t.date:date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
 return `<article class="memory-card"><div class="memory-art">${r?'<button data-open="'+r.i+'" aria-label="View '+esc(name)+'"><img src="'+esc(planImage(r))+'.webp" alt=""></button>':'<div class="memory-placeholder">'+icon('trophy',44)+'</div>'}<span class="memory-ribbon">${icon('trophy',15)} ${t.type==='party'?'Hosted party':'Supper'}</span></div><div class="memory-body"><span class="world">${esc(world)}</span><h3>${esc(name)}</h3><span class="memory-date">${esc(when)}</span>${t.rating?'<div class="memory-rating" aria-label="'+t.rating+' out of 5 stars">'+'★'.repeat(Math.min(5,Math.max(0,t.rating)))+'</div>':''}${t.notes?'<p>'+esc(t.notes)+'</p>':''}<button class="under" data-edit-log="${esc(t.id)}">Edit memory</button></div></article>`
 }).join('')+'</div>':'<div class="club-empty trophy-empty">'+icon('trophy',48)+'<h3>'+ (trophies.length?'No memories of this kind yet.':'Your story starts at the table.')+'</h3><p>'+ (trophies.length?'Log a supper or hosted party to see it here.':'Tap the trophy on a supper after you’ve made it. Keep a record of the destinations you’ve visited and good times you’ve hosted.')+'</p><button class="apply" data-explore-club>Explore suppers</button></div>'}`
}
function soundtrack(url,title){
 if(!/^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]{22}(?:[?][^\s]*)?$/.test(url||''))return ''
 return '<a class="soundtrack" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="Listen on Spotify – '+esc(title)+'"><span aria-hidden="true">▶</span>Listen on Spotify</a>'
}
function setup(rows){
const defaultsBySupper=new Map(source.rows.slice(1).map(row=>[row[0].trim()+'|'+row[1].trim(),row]))
catalog=rows.slice(1).filter(a=>a[0]?.trim()&&a[1]?.trim()).map((a,i)=>{
let col=Array.from({length:22},(_,j)=>(a[j]||'').trim()),id=col[0]+'|'+col[1],f={}
for(const k in names)f[k]=tags(col[k])
let pos=order.indexOf(i+2)
return {col,id,i,f,playlist:a[22]?.trim()||defaultsBySupper.get(id)?.[22],baby:a[23]?.trim()||defaultsBySupper.get(id)?.[23],sleeve:art.covers[id],pic:pics[id]||16,rank:pos<0?100+((i*73)%223):pos,search:key(col.join(' '))}
})
for(const k in names){let list=[...new Set(catalog.flatMap(r=>r.f[k]))].sort((a,b)=>a.localeCompare(b))
let arr=k==11?months:k==18?meals:k==14?effortOrder:null
values[k]=arr?[...arr.filter(n=>list.includes(n)),...list.filter(n=>!arr.includes(n))]:list}
}
const effortLabels={"Running on Empty":"Bare minimum","Let's Keep It Easy":"Keep it easy","Let's Do It":"Up for cooking","I Just Had a Double Espresso":"Make a night of it"}
const effortOrder=Object.keys(effortLabels)
const filterLabels={...names,14:'Effort',17:'Craving'}
const labelTag=(k,v)=>Number(k)===14?(effortLabels[v]||v):v
const hasTag=(r,k,...tags)=>tags.some(t=>r.f[k]?.includes(t))
const occasionCollections=[
 {id:'easy',title:'Easy weeknights',test:r=>hasTag(r,18,'Dinner')&&hasTag(r,14,"Let's Keep It Easy","Running on Empty")},
 {id:'date',title:'Date night',test:r=>hasTag(r,15,'Romantic')},
 {id:'family',title:'Family night',test:r=>!!r.baby&&(hasTag(r,15,'Family Style')||hasTag(r,17,'Dad Approved'))},
 {id:'party',title:'Dinner party',test:r=>hasTag(r,18,'Dinner')&&hasTag(r,15,'Party','Fancy','Celebration')},
 {id:'cozy',title:'Cozy nights',test:r=>hasTag(r,15,'Cozy','Rainy Day','Candlelit')||hasTag(r,12,'Cozy Fireplace','Snow Outside')},
 {id:'season',title:'This month',test:r=>hasTag(r,11,months[new Date().getMonth()])}
]
const collectionById=id=>occasionCollections.find(c=>c.id===id)
function matches(filters=chosen,omit='',context={}){
const collection=collectionById(context.collection??activeCollection),savedOnly=context.savedOnly??only
const query=key(context.query??q.value),world=query.replace(/^the /,''),exact=world&&catalog.some(r=>key(r.col[0]).replace(/^the /,'')===world),words=query.split(' '),fields=Object.keys(filters).filter(k=>k!=omit&&filters[k].length)
return catalog.filter(r=>(!savedOnly||saved.has(r.id))&&(!collection||collection.test(r))&&(exact?key(r.col[0]).replace(/^the /,'')===world:words.every(w=>(' '+r.search).includes(' '+w)))&&fields.every(k=>filters[k].some(x=>r.f[k].includes(x))))}
let picksMonth=-1,showFullCatalog=false
function monthDistance(r,start){
 let best=12
 for(const name of r.f[11]){
  const m=months.indexOf(name)
  if(m>=0)best=Math.min(best,(m-start+12)%12)
 }
 return best
}
function refreshClubPicks(){
 if($('order').value==='mix'&&picksMonth!==new Date().getMonth())render(false)
}
// The cocktail is an optional third menu item, never a separate pill.
function cardMenuSummary(r){
 const plates=[r.col[7],r.col[6]].map(v=>shortDish(v||'')).filter(Boolean)
 const cocktail=shortDish(r.col[3]||'')
 const spark=' <span class="menu-spark" aria-hidden="true">✦</span>&nbsp;'
 if(!plates.length&&!cocktail)return ''
 return '<span class="dish menu-summary">'+plates.map(esc).join(spark)+
  (cocktail?'<span class="menu-cocktail"'+(plates.length?' hidden':'')+'>'+(plates.length?spark:'')+esc(cocktail)+'</span>':'')+'</span>'
}
const menuLineBudget=3
let cardMenuResize
function fitCardMenus(){
 cardMenuResize?.disconnect()
 const summaries=[...document.querySelectorAll('.menu-summary:has(.menu-cocktail)')]
 const widths=new WeakMap()
 function fit(items){
  // Batch writes and reads so the optional name is never cut off mid-word.
  const visible=items.filter(el=>el.getBoundingClientRect().width>0)
  for(const el of visible)el.querySelector('.menu-cocktail').hidden=false
  const measured=visible.map(el=>{
   const rect=el.getBoundingClientRect(),lineHeight=parseFloat(getComputedStyle(el).lineHeight)
   widths.set(el,rect.width)
   return [el,rect.height<=lineHeight*menuLineBudget+1]
  })
  for(const [el,fits] of measured){
   // If no main or side was supplied, keep the only available menu item.
   const drink=el.querySelector('.menu-cocktail')
   drink.hidden=!fits&&!!drink.previousSibling
  }
 }
 fit(summaries)
 if(typeof ResizeObserver!=='undefined'){
  // Height-only changes are our own layout adjustments. Refit on width changes.
  cardMenuResize=new ResizeObserver(entries=>{
   const changed=entries.map(entry=>entry.target).filter(el=>Math.abs((widths.get(el)||0)-el.getBoundingClientRect().width)>.5)
   fit(changed)
  })
  for(const el of summaries)cardMenuResize.observe(el)
 }
 document.fonts?.ready.then(()=>fit(summaries.filter(el=>el.isConnected)))
}
function render(reset=true){
if(reset)limit=24
filtered=matches()
const sort=$('order').value
picksMonth=new Date().getMonth()
filtered.sort((a,b)=>sort==='az'?a.col[1].localeCompare(b.col[1]):sort==='world'?a.col[0].localeCompare(b.col[0]):sort==='month'?months.indexOf(a.col[11])-months.indexOf(b.col[11]):monthDistance(a,picksMonth)-monthDistance(b,picksMonth)||a.rank-b.rank)
const n=filtered.length
$('count').textContent=guidedMode?'Your '+Math.min(5,n)+' picks · '+n+' matches':n+(only?' saved':'')+' supper'+(n===1?'':'s')
$('goLabel').textContent='Find '+n+' supper'+(n===1?'':'s')
$('goCount').textContent=' →'
$('go').disabled=!n
const extraCount=[11,12,13,15,16,20,21].reduce((n,k)=>n+(chosen[k]?.length||0),0)
$('advancedFilters').innerHTML=icon('tune',17)+'More filters'+(extraCount?' · '+extraCount:'')
$('supperFinder').innerHTML=icon('dice',17)+'Help me choose'
syncClubActions()
$('sorticon').innerHTML=icon('sort',17)+esc($('order').selectedOptions[0].text)
$('roll').disabled=$('random').disabled=$('mobileSurprise').disabled=!filtered.length
$('browse').setAttribute('aria-pressed',!only&&!planning&&!trophyView&&!transmissionView&&$('about').hidden)
document.querySelectorAll('#bar [data-f]').forEach(b=>{let k=b.dataset.f,a=chosen[k]||[];b.querySelector('small').textContent=a.length?labelTag(k,a[0])+(a.length>1?' +'+(a.length-1):''):'Any '+filterLabels[k].toLowerCase();b.classList.toggle('has-selection',!!a.length)})
const food=[...(chosen[19]||[]),...(chosen[17]||[])]
const foodBtn=document.querySelector('[data-filter-panel=food]')
foodBtn.querySelector('small').textContent=food.length?food[0]+(food.length>1?' +'+(food.length-1):''):'Any food'
foodBtn.classList.toggle('has-selection',!!food.length)
let active=Object.entries(chosen).flatMap(([k,a])=>a.map((v,j)=>'<button type="button" aria-label="Remove '+esc(labelTag(k,v))+'" data-drop="'+k+'-'+j+'">'+esc(labelTag(k,v))+icon('x',14)+'</button>')).join('')
if(activeCollection)active='<button type="button" data-drop-collection aria-label="Remove '+esc(collectionById(activeCollection).title)+'">'+esc(collectionById(activeCollection).title)+icon('x',14)+'</button>'+active
$('selected').innerHTML=active+(active||q.value||only||guidedMode?'<button data-clear>Clear all</button>':'')
for(let t of artworkViews)$(t).setAttribute('aria-pressed',mode===t)
let activeWorld=source.worlds.findIndex(([w])=>norm(q.value)===norm(w)&&catalog.some(r=>norm(r.col[0])===norm(w)))
if(currentWorld!==activeWorld){
 individual.clear()
 if(worldReturn?.i!==activeWorld)worldReturn=null
}
$('worldNav').hidden=activeWorld<0
$('backWorld').textContent=worldReturn?.map?'← Back to Map':worldReturn?.escape?'← Back to Explore':'← Back to Destinations'
currentWorld=activeWorld
$('feature').innerHTML=activeWorld<0?'':worldHeader(activeWorld)
const curated=!showFullCatalog&&!activeCollection&&!guidedMode&&!only&&!q.value.trim()&&!Object.values(chosen).some(a=>a.length)&&sort==='mix'
$('homeCollections').hidden=!curated
$('occasionBrowse').hidden=!curated
if(curated){$('count').textContent='Explore the collection';renderOccasions()}
$('displayTools').classList.toggle('curatedTools',curated)
$('refineResults').hidden=curated
$('refineResults').innerHTML=icon('tune',17)+'Refine'
$('grid').hidden=curated
const visibleLimit=guidedMode?5:limit
$('more').hidden=curated||filtered.length<=visibleLimit
$('more').textContent=guidedMode?'See all '+filtered.length+' matches':'Show more suppers'
if(curated){
 $('grid').innerHTML=''
 renderCollections()
 window.refreshHomeAtlas?.()
}else{
 $('grid').innerHTML=filtered.slice(0,visibleLimit).map(supperCard).join('')||'<div class="empty"><h3>'+(only&&!saved.size?'No saved suppers yet':'No suppers match')+'</h3><p>'+(only&&!saved.size?'Tap the heart on a supper to save it here.':'Remove a filter or try a different search.')+'</p><button class="apply" data-clear>Explore all suppers</button></div>'
 for(const reel of $('grid').querySelectorAll('.reel'))bindReel(reel)
}
fitCardMenus()
}
// Original, compact Grand Life occasion emblems. Each is a decorative mark inside the accessible filter button.
const occasionEmblems={
 easy:{paper:'#efb94c',ink:'#173f35',trim:'#ffefc9',art:`<ellipse cx="35" cy="33" rx="17" ry="16"/><ellipse cx="35" cy="33" rx="12" ry="11" opacity=".55"/><path d="M17 24h-8m6 8H7m10 8h-6" stroke-width="2.1"/><path d="M35 17 24 35h10l-4 13 15-20H34l5-11Z" fill="currentColor" stroke="none"/>`},
 date:{paper:'#a83a2b',ink:'#fff1d6',trim:'#edb84a',art:`<path d="M14 25h16l-3 7c-2 4-8 4-10 0Zm20 0h16l-3 7c-2 4-8 4-10 0Z"/><path d="M22 36v10m20-10v10M15 46h14m6 0h14M27 20c-5-5-1-10 5-5 6-5 10 0 5 5l-5 5Z" fill="none"/><path d="M17 29h10m10 0h10" stroke-width="1.3"/>`},
 family:{paper:'#d9dfbf',ink:'#173f35',trim:'#8b9c65',art:`<circle cx="18" cy="25" r="4.2" fill="currentColor" stroke="none"/><circle cx="32" cy="19.5" r="4.8" fill="currentColor" stroke="none"/><circle cx="46" cy="25" r="4.2" fill="currentColor" stroke="none"/><path d="M11 34v-1a7 7 0 0 1 14 0v1m-1-3v-2a8 8 0 0 1 16 0v2m-1 3v-1a7 7 0 0 1 14 0v1"/><ellipse cx="32" cy="39" rx="20" ry="6" fill="currentColor" stroke="none"/><path d="M21 44v6m22-6v6" stroke-width="2.5"/><path d="M26 38h12" stroke="#d9dfbf" stroke-width="1.3"/>`},
 party:{paper:'#173f35',ink:'#ffebc1',trim:'#e8ad45',art:`<path d="M13 41h38M17 41a15 15 0 0 1 30 0M10 45h44M26 49h12"/><path d="M29 26v-3a3 3 0 0 1 6 0v3M23 36c1-3 3-5 6-6"/><path d="M14 17v8m-4-4h8m31-7v8m-4-4h8M48 28l2 2m-36-2-2 2" stroke="#e8ad45" stroke-width="1.6"/>`},
 cozy:{paper:'#b9643b',ink:'#ffefd3',trim:'#f4c775',art:`<path d="M16 28h28v9a11 11 0 0 1-11 11h-6a11 11 0 0 1-11-11Z"/><path d="M44 31h3a6 6 0 0 1 0 12h-5M12 50h39"/><path d="M24 23c-4-4 4-6 0-11m8 11c-4-4 4-6 0-11m8 11c-4-4 4-6 0-11" stroke-width="1.6"/><path d="M23 34h10" stroke-width="1.7"/>`},
 season:{paper:'#f8e5b9',ink:'#a83a2b',trim:'#d69b36',art:`<rect x="14" y="19" width="36" height="32" rx="4"/><path d="M14 28h36M23 13v11m18-11v11" stroke-width="2.4"/><path d="m32 31 2.4 6.4 6.6.5-5.1 4.2 1.7 6.4-5.6-3.6-5.6 3.6 1.7-6.4-5.1-4.2 6.6-.5Z" fill="currentColor" stroke="none"/>`}
}
function occasionEmblem(id){
 const mark=occasionEmblems[id]
 return `<svg class="occasionEmblem" viewBox="0 0 64 64" aria-hidden="true" focusable="false" style="color:${mark.ink}"><circle cx="32" cy="32" r="30.5" fill="${mark.paper}" stroke="${mark.ink}" stroke-width="1.1"/><circle cx="32" cy="32" r="27.1" fill="none" stroke="${mark.trim}" stroke-width="1.3"/><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${mark.art}</g></svg>`
}
function renderOccasions(){
 $('occasionCards').innerHTML=occasionCollections.map(c=>{
  const count=catalog.filter(c.test).length
  return '<button type="button" class="occasionCard" data-occasion-collection="'+c.id+'" '+(!count?'disabled':'')+'>'+
  occasionEmblem(c.id)+'<span class="occasionLabel"><strong>'+esc(c.title)+'</strong><small>'+count+' supper'+(count===1?'':'s')+'</small></span></button>'
 }).join('')
}
function supperCard(r){
if(r.sleeve&&editionImage(r,'food'))return worldCard(r)
let cover=editionImage(r)||(mode==='covers'&&r.sleeve?'art/'+r.sleeve:''), img=cover||mealPhoto(r)
return `<article><button class="card" data-open="${r.i}"><span class="photo ${cover?'album':''}">${!cover && mode==="food"?filmPhoto(r):`<img alt="" loading="lazy" src="${img}.webp">`}</span><span class="world">${esc(r.col[0])}</span><span class="name">${esc(r.col[1])}</span>${cardMenuSummary(r)}</button>${supperActions(r)}</article>`
}
// These collections use the sheet tags and the existing editorial Club Picks.
function homeCollections(){
 const holiday=r=>r.f[12].includes('Holiday Glow')||r.f[21].includes('Holiday Table')||
   /\b(?:christmas|new year(?:['’]s)? eve|hanukkah|yuletide)\b/i.test([r.col[1],r.col[3]].join(' '))
 const winter=r=>r.f[12].some(t=>['Snow Outside','Cozy Fireplace'].includes(t))||
   r.f[16].includes('Fresh Powder')||
   (r.f[11].some(t=>['December','January','February'].includes(t))&&
    (r.f[16].includes('Sweater Weather')||r.f[15].some(t=>['Cozy','Candlelit','Rainy Day'].includes(t))))
 const winterPriority=r=>Number(r.f[12].includes('Snow Outside'))*3+Number(r.f[16].includes('Fresh Powder'))*2+Number(r.f[12].includes('Cozy Fireplace'))*2+Number(r.f[11].some(t=>['December','January','February'].includes(t)))
 const pickIds=order.map(n=>source.rows[n-1]).filter(Boolean).map(r=>r[0].trim()+'|'+r[1].trim())
 const picks=pickIds.map(id=>catalog.find(r=>r.id===id)).filter(Boolean)
 const featured=[...picks,...catalog.filter(r=>!picks.includes(r)).sort((a,b)=>a.rank-b.rank)].slice(0,10)
 return {
  holiday:catalog.filter(holiday).sort((a,b)=>Number(b.f[11].includes('December'))-Number(a.f[11].includes('December'))||a.rank-b.rank),
  cozy:catalog.filter(winter).sort((a,b)=>winterPriority(b)-winterPriority(a)||a.rank-b.rank),
  featured
 }
}
function collectionTrack(id,html){
 const track=$(id),left=track.scrollLeft
 track.innerHTML=html||'<p class="collectionEmpty">No matching suppers in this collection yet.</p>'
 track.scrollLeft=left
 for(const reel of track.querySelectorAll('.reel'))bindReel(reel)
 const controls=track.parentElement.querySelector('.collectionControls')
 controls.innerHTML='<button type="button" data-direction="-1" aria-label="Previous in '+esc(track.getAttribute('aria-label'))+'">‹</button><button type="button" data-direction="1" aria-label="Next in '+esc(track.getAttribute('aria-label'))+'">›</button>'
 const [prev,next]=controls.querySelectorAll('button')
 const sync=()=>{prev.disabled=track.scrollLeft<=2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2}
 controls.onclick=e=>{
  const b=e.target.closest('[data-direction]')
  if(b)track.scrollBy({left:Number(b.dataset.direction)*Math.max(160,track.clientWidth*.82),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 track.onscroll=sync
 if(!track.resizeWatcher){track.resizeWatcher=new ResizeObserver(()=>track.onscroll?.());track.resizeWatcher.observe(track)}
 sync()
}
/* Keep destination captions in the original cream Polaroid footer. */
function destinationPolaroid(world,i){
 const src='art/'+esc(art.worldDestinations?.[world]||art.worldArt[world])+'.webp'
 const caption=art.worldDestinationCaptions?.[world]
 if(!caption||!art.worldDestinations?.[world])return '<img loading="lazy" src="'+src+'" alt="">'
 const destination=caption.replace(/(^|[\s-])\p{Ll}/gu,ch=>ch.toUpperCase())
 const bottom=Math.min(8.2,160/Math.max(destination.length,1)).toFixed(2)
 return '<span class="worldPolaroid"><span class="worldPrint" style="--caption-bottom:'+bottom+'cqw"><img loading="lazy" src="'+src+'" alt=""><span class="worldPaper" aria-hidden="true"></span><span class="worldStrip"><span class="worldStripRail" aria-hidden="true"></span><span class="worldStripTitle">That</span><span class="worldStripRail" aria-hidden="true"></span><span class="worldStripSub">'+esc(destination)+'</span></span></span></span>'
}
function renderCollections(){
 const {holiday,cozy,featured}=homeCollections()
 collectionTrack('holidayTrack',holiday.map(supperCard).join(''))
 collectionTrack('cozyTrack',cozy.map(supperCard).join(''))
 collectionTrack('topTrack',featured.map((r,i)=>'<div class="rankedCard"><span class="rankNumber" aria-label="Rank '+(i+1)+'">'+(i+1)+'</span>'+supperCard(r)+'</div>').join(''))
 const worlds=source.worlds.map(([name,desc],i)=>({name,desc,i,count:catalog.filter(r=>norm(r.col[0])===norm(name)).length})).filter(w=>w.count)
 const offset=worlds.length?(new Date().getMonth()*7)%worlds.length:0
 const rotated=worlds.slice(offset).concat(worlds.slice(0,offset)).slice(0,12)
 collectionTrack('escapeTrack',rotated.map(w=>'<button class="escapeCard" data-world="'+w.i+'">'+destinationPolaroid(w.name,w.i)+'<span class="name">'+esc(w.name)+'</span><span class="season">'+w.count+' supper'+(w.count===1?'':'s')+'</span></button>').join(''))
}

function show(title,body,foot='',mode=''){panel.className=mode;panel.innerHTML='<div class="row">'+title+'<button class="round" aria-label="Close" data-close>'+icon('x')+'</button></div><div class="inner">'+body+'</div>'+foot;panel.setAttribute('aria-label',panel.querySelector('h2')?.textContent||'Supper');if(!panel.open)panel.showModal();panel.scrollTop=0}
// One shared dialog for simple and advanced filtering. Each group is OR; groups combine with AND.
const advancedKeys=[11,15,12,13,16,20,21]
function picker(k){filterPanel(filterLabels[k],[Number(k)],true)}
function filterPanel(title,keys,expandAll=false){
 const draft=Object.fromEntries(Object.entries(chosen).map(([k,v])=>[k,[...v]])),expanded=new Set()
 const groupHtml=k=>'<details class="filterGroup" data-group="'+k+'" '+(expandAll||(keys.length<=2&&keys[0]===k)||draft[k]?.length?'open':'')+'><summary>'+esc(filterLabels[k])+'<span id="groupCount'+k+'"></span></summary><div class="filterBody">'+
  (values[k].length>16?'<label class="filterLookup"><span>Search '+esc(filterLabels[k].toLowerCase())+'</span><input type="search" placeholder="Find an option" data-lookup="'+k+'"></label>':'')+
  '<div class="opts" id="opts'+k+'"></div></div></details>'
 show('<h2>'+esc(title)+'</h2>', '<div class="filterGroups">'+keys.map(groupHtml).join('')+'</div>','<div class="foot"><button class="under" id="resetFilters">Clear '+(keys.length===1?'selection':'these filters')+'</button><button class="apply" id="applyFilters" aria-live="polite"></button></div>','discoveryFilters')
 function paint(){
  const n=matches(draft).length
  $('applyFilters').textContent='Show '+n+' supper'+(n===1?'':'s')
  // Zero-count options are hidden unless selected, so the user can always undo them.
  for(const k of keys){
   const selected=draft[k]||[],base=matches(draft,k),lookup=key(panel.querySelector('[data-lookup="'+k+'"]')?.value||'')
   $('groupCount'+k).textContent=selected.length?selected.length+' selected':''
   const choices=values[k].map((v,i)=>({v,i,count:base.filter(r=>r.f[k].includes(v)).length})).filter(({v,count})=>(count||selected.includes(v))&&key(labelTag(k,v)).includes(lookup))
   const truncate=![11,14,18].includes(k)&&choices.length>8&&!lookup
   const visible=truncate&&!expanded.has(k)?[...choices].sort((a,b)=>Number(selected.includes(b.v))-Number(selected.includes(a.v))||b.count-a.count||a.i-b.i).slice(0,Math.max(8,selected.length)):choices
   $('opts'+k).innerHTML=(visible.map(({v,i,count})=>'<button type="button" aria-pressed="'+selected.includes(v)+'" class="'+(selected.includes(v)?'on':'')+'" data-group-option="'+k+'" data-option="'+i+'">'+esc(labelTag(k,v))+' <span>'+count+'</span></button>').join('')||'<p class="noOptions">No matching options. Try clearing another filter.</p>')+
    (truncate?'<button type="button" class="expandOptions" data-expand-group="'+k+'" aria-expanded="'+expanded.has(k)+'">'+(expanded.has(k)?'Show fewer':'Show all '+choices.length+' options')+'</button>':'')
  }
 }
 paint()
 panel.querySelectorAll('[data-lookup]').forEach(input=>input.oninput=paint)
 panel.querySelector('.filterGroups').onclick=e=>{
  const toggle=e.target.closest('[data-expand-group]')
  if(toggle){const k=Number(toggle.dataset.expandGroup);expanded.has(k)?expanded.delete(k):expanded.add(k);paint();$('opts'+k).querySelector('[data-expand-group]')?.focus({preventScroll:true});return}
  const b=e.target.closest('[data-group-option]');if(!b)return
  const k=b.dataset.groupOption,v=values[k][+b.dataset.option],sel=draft[k]||[]
  draft[k]=sel.includes(v)?sel.filter(x=>x!==v):sel.concat(v);paint()
  $('opts'+k).querySelector('[data-option="'+b.dataset.option+'"]')?.focus({preventScroll:true})
 }
 $('resetFilters').onclick=()=>{for(const k of keys)draft[k]=[];panel.querySelectorAll('[data-lookup]').forEach(i=>i.value='');paint()}
 $('applyFilters').onclick=()=>{chosen=draft;guidedMode=false;panel.close();render()}
}
function showResultTop(){
 $('results').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 $('count').setAttribute('tabindex','-1');$('count').focus({preventScroll:true})
}
function chooseCollection(id){
 if(!collectionById(id))return
 activeCollection=id;guidedMode=false;showFullCatalog=true;only=false;chosen={};q.value='';$('order').value='mix'
 render();showResultTop()
}
const finderMoods=[['Any mood',[]],['Sunny & relaxed',['Outdoor','Vacation Mode','Relaxed','Golden Hour']],['Cozy & intimate',['Cozy','Candlelit','Romantic','Rainy Day']],['Lively & playful',['Party','Playful','Cocktail Hour','Celebration','Late Night']]]
function openSupperFinder(){
 const group=(id,label,opts)=>'<label class="finderQuestion" for="'+id+'"><span>'+label+'</span><select id="'+id+'">'+opts.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('')+'</select></label>'
 show('<h2>Find your night</h2>','<p class="finderIntro">A few preferences, then up to five picks from the club. Start a fresh search.</p>'+
  group('finderGroup','Who’s coming to the table?',[['','Anyone'],['date','Date night'],['family','Family'],['party','Friends']])+
  group('finderEffort','How much effort?',[['','Any effort'],...effortOrder.map(v=>[v,effortLabels[v]])])+
  group('finderMood','What mood are you in?',finderMoods.map(([label],i)=>[String(i),label]))+
  '<p id="finderMatches" aria-live="polite"></p>','<div class="foot"><button class="under" data-close>Cancel</button><button class="apply" id="finderApply">Find my suppers</button></div>','supperFinderPanel')
 const draft=()=>({collection:$('finderGroup').value,filters:{14:$('finderEffort').value?[$('finderEffort').value]:[],15:finderMoods[+$('finderMood').value][1]}})
 function paint(){
  const d=draft(),n=matches(d.filters,'',{collection:d.collection,query:'',savedOnly:false}).length
  $('finderMatches').textContent=n?n+' matching supper'+(n===1?'':'s')+' · We’ll show you up to five club picks.':'No matches yet. Try a different mood or effort.'
  $('finderApply').disabled=!n
 }
 for(const id of ['finderGroup','finderEffort','finderMood'])$(id).onchange=paint
 $('finderApply').onclick=()=>{
  const d=draft();chosen=d.filters;activeCollection=d.collection;guidedMode=true;showFullCatalog=true;only=false;q.value='';$('order').value='mix'
  panel.close();render();showResultTop()
 }
 paint()
}

let includeBaby=read('baby-grand',false)===true
function babyControl(menu=''){
 return '<div class="baby-grand">'+
  '<button type="button" role="switch" id="babySwitch" aria-checked="'+includeBaby+'"'+(menu?' aria-controls="babyMenu"':'')+'>'+
  '<span><strong>Baby Grand</strong><span class="baby-count">Kids’ menu · 2 kids</span></span><span class="baby-track" aria-hidden="true"></span></button>'+
  menu+'</div>'
}
function connectBabyControl(onChange){
 const button=$('babySwitch')
 if(!button)return
 button.onclick=()=>{
  includeBaby=!includeBaby
  button.setAttribute('aria-checked',includeBaby)
  if($('babyMenu'))$('babyMenu').hidden=!includeBaby
  save('baby-grand',includeBaby)
  onChange()
 }
}
function babyGrand(r){
 if(!r.baby)return ''
 const [title,...lines]=r.baby.split('\n')
 return babyControl('<div id="babyMenu"'+(includeBaby?'':' hidden')+'><b>'+esc(title)+'</b>'+esc(lines.join('\n'))+'<button class="under baby-recipe" type="button" data-recipe-course="23" data-supper="'+r.i+'">View kids’ recipe →</button></div>')
}
const noAdultPages=new Set([3,4,151,185,188,193])
const partySizes=new Map()
function adults(r){
 const n=partySizes.get(r.id)??read('party-'+r.id,4)
 return Portions.counts.includes(n)?n:4
}
function partyPicker(r,id,count=adults(r)){
 if(!guides[r.id])return ''
 return '<label class="party" for="'+id+'"><span>Adults</span><select id="'+id+'">'+
  (count===null?'<option value="" disabled selected>Mixed</option>':'')+
  Portions.counts.map(n=>'<option value="'+n+'" '+(n===count?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
function setAdults(r,count){
 if(!Portions.counts.includes(count))return
 partySizes.set(r.id,count)
 save('party-'+r.id,count)
 if($('partySize'))$('partySize').value=String(count)
 if($('planningSummary')&&activeSupper?.id===r.id)$('planningSummary').textContent=planningSummary(r,supperWeeknight(r))
}
function partyNote(r,k,page,weeknight){
 const n=adults(r)
 if(!page?.scaled)return ''
 const groups=Array(Math.floor(n/4)).fill(4)
 if(n%4)groups.push(n%4)
 const tips=[
 weeknight?'Season to taste and keep per-piece instructions as written.':'Quantities scaled from 4. Keep per-drink pours and per-piece instructions as written. Season to taste.',
 'Check what you have before shopping. Round up whole packs and produce as needed.',
 n===2?'Set 2 places. Cook in a single batch where practical. Keep the original temperatures and check doneness early.':'Set '+n+' places. For pan-sized steps, plan '+groups.length+' batches ('+groups.join(' + ')+ ' portions). Allow extra time for each round or use additional pans. Keep the original temperatures and check each batch separately.'
 ]
 return '<div class="portion-tip"><b>'+Portions.format(n/4)+'× the four-person menu</b> '+tips[k]+'</div>'
}

// The comparison and the displayed menu use the same course definitions.
function menuCourses(r,weeknight){
 const plates=weeknight?[['Main',7],['Side',6]]:[['Main',7],['Side',6],['Starter',5],['Dessert',8]]
 const drinks=weeknight?[['Beer pairing',9],['Wine pairing',10]]:[['Cocktail',3],['Zero proof',4],['Beer pairing',9],['Wine pairing',10]]
 const present=rows=>rows.filter(([,j])=>r.col[j])
 return {plates:present(plates),drinks:present(drinks)}
}
function menuToggle(r,weeknightSelected=false){
 const card=weeknight=>{
  const {plates,drinks}=menuCourses(r,weeknight)
  const food=[...plates].sort((a,b)=>a[1]===5?-1:b[1]===5?1:0).map(([label])=>label).join(' + ')
  const drinkLabels=drinks.filter(([,j])=>j<9).map(([label])=>label==='Zero proof'?'Zero-proof':label)
  const hasBeer=drinks.some(([,j])=>j===9),hasWine=drinks.some(([,j])=>j===10)
  if(hasBeer||hasWine)drinkLabels.push(hasBeer&&hasWine?'Beer or wine pairing':hasBeer?'Beer pairing':'Wine pairing')
  const unavailable=guides[r.id]&&!weeknight&&noAdultPages.has(guides[r.id][0])
  return '<button type="button" class="menu-choice" data-menu="'+(weeknight?'weeknight':'weekend')+'" aria-controls="supperMenu" aria-pressed="'+(weeknight===weeknightSelected)+'">'+
   '<span class="menu-choice-heading"><strong>'+(weeknight?'Weeknight':'Weekend')+'</strong><span class="menu-choice-check" aria-hidden="true"></span></span>'+
   '<span class="menu-choice-food">'+esc(food||'Menu not available')+'</span>'+
   (drinkLabels.length?'<span class="menu-choice-drinks">'+esc(drinkLabels.join(' · '))+'</span>':'')+
   (unavailable?'<span class="menu-choice-unavailable">Adult cooking guides unavailable</span>':'')+'</button>'
 }
 return '<section class="menu-choice-section" aria-labelledby="menuChoiceTitle"><h3 id="menuChoiceTitle">Choose your menu</h3>'+
  '<div class="menu-toggle" role="group" aria-label="Cooking style">'+card(true)+card(false)+'</div>'+
  '<p class="menu-choice-note">'+(guides[r.id]?'Your choice updates the menu, recipes, shopping list and game plan.':'Your choice updates the menu below.')+'</p></section>'
}
// Give the dish name visual priority without losing any of the sheet's details.
function menuItem(r,label,j){
 const value=r.col[j]
 if(!value)return ''
 const boundary=value.search(/\n|\s+\(/)
 const title=boundary<0?value:value.slice(0,boundary).trim()
 const description=boundary<0?'':value.slice(boundary).trim()
 const action=j>=9?'View pairing':'View recipe'
 return '<button type="button" data-recipe-course="'+j+'" data-supper="'+r.i+'" aria-label="'+esc(action+': '+title)+'" class="menu-item'+(j===7?' menu-main':'')+'"><span class="menu-item-copy"><span class="menu-course">'+label+'</span><strong class="menu-dish">'+esc(title)+'</strong>'+
  (description?'<span class="menu-description">'+esc(description)+'</span>':'')+'</span><span class="menu-item-action" aria-hidden="true">'+action+' <span class="recipe-arrow">›</span></span></button>'
}
function supperMenu(r,weeknight){
 const c=r.col
 const {plates,drinks}=menuCourses(r,weeknight)
 const group=(title,rows,kind)=>{
  const html=rows.map(([label,j])=>menuItem(r,label,j)).join('')
  return html?'<section class="menu-group '+kind+'"><h3>'+title+'</h3><div class="menu-grid">'+html+'</div></section>':''
 }
 return group(weeknight?'Weeknight menu':'Weekend menu',plates,'menu-plates')+group(weeknight?'Pairings':'Drinks & pairings',drinks,'menu-drinks')
}
function planningSummary(r,weeknight){
 const missing=!weeknight&&noAdultPages.has(guides[r.id]?.[0])
 const parts=[weeknight?'Weeknight':'Weekend']
 if(missing)parts.push('adult guides unavailable')
 else if(guides[r.id])parts.push(adults(r)+' adults')
 if(includeBaby&&r.baby)parts.push(familyPlan(r)?'2 kids':'kids’ menu only')
 return parts.join(' · ')
}
function supperPlanning(r,weeknight=false){
 return '<section class="supper-planning" aria-labelledby="planningTitle"><h3 id="planningTitle">Plan your supper</h3>'+
  '<div class="party-options">'+partyPicker(r,'partySize')+babyGrand(r)+'</div>'+
  '<div class="planning-selection"><p class="planning-summary" id="planningSummary" aria-live="polite">'+esc(planningSummary(r,weeknight))+'</p><button type="button" class="change-menu" id="changeMenu">Change menu</button></div>'+
  (guides[r.id]?guideButtons(r):'<p>Cooking guides are not available for this supper yet.</p>')+'</section>'
}
function course(c,n,j){
 return c[j]?'<div class="course"><b>'+n+'</b><div>'+esc(c[j])+'</div></div>':''
}
// Each supper has a stable address, independent of the catalog sort or artwork.
const supperSlug=r=>r.col.slice(0,2).map(v=>key(v).replaceAll(' ','-')).join('--')
let activeSupper=null,activeSupperMode=false,supperReturnScroll=0,supperReturnFocus=null
function supperWeeknight(r){return activeSupper?.id===r.id&&activeSupperMode}
function supperURL(r){
 const url=new URL(location.href)
 url.searchParams.set('supper',supperSlug(r))
 return url
}
function supperRoute(){return new URL(location.href).searchParams.get('supper')}
function leaveSupperPage(updateURL=false){
 if(!activeSupper)return
 if(kitchen.open)kitchen.close()
 activeSupper=null;activeSupperMode=false
 const page=$('supperPage')
 page.hidden=true;page.innerHTML=''
 document.body.classList.remove('supper-page-open')
 document.title='Grand Life • Supper Club'
 if(updateURL){
  const url=new URL(location.href);url.searchParams.delete('supper')
  history.replaceState(null,'',url)
 }else{
  window.scrollTo(0,supperReturnScroll)
  supperReturnFocus?.focus({preventScroll:true})
 }
}
function backFromSupper(){
 if(history.state?.glSupperEntry)history.back()
 else {leaveSupperPage(true);allSuppers()}
}
function syncSupperRoute(){
 const slug=supperRoute()
 const r=slug&&catalog.find(r=>supperSlug(r)===slug)
 if(r)detail(r.i,null,!!history.state?.glWeeknight,true)
 else if(activeSupper)leaveSupperPage(false)
 else if(slug){
  const url=new URL(location.href);url.searchParams.delete('supper')
  history.replaceState(null,'',url);clubToast('This supper is no longer in the collection.')
 }
}
function detail(i,planView,weeknight=false,fromHistory=false){
 const r=catalog[i];if(!r)return
 const c=r.col,about=descriptions[norm(c[0])],page=$('supperPage')
 if(!activeSupper){
  supperReturnScroll=window.scrollY
  supperReturnFocus=document.activeElement
 }
 if(panel.open)panel.close()
 if(kitchen.open)kitchen.close()
 if(!fromHistory){
  const state={glSupperEntry:true,glWeeknight:weeknight}
  if(supperRoute()===supperSlug(r))history.replaceState({...history.state,glWeeknight:weeknight},'',supperURL(r))
  else history.pushState(state,'',supperURL(r))
 }
 activeSupper=r;activeSupperMode=weeknight
 const notes=esc(c[2].replace(/\s*→\s*$/,'').replace(/^Field Notes:\s*/,''))
 const selected=planView||individual.get(r.id)||mode
 const art=r.sleeve&&editionImage(r,'food')?artCarousel(r,true):'<img class="supper-photo" src="'+esc(mealPhoto(r))+'.webp" alt="">'
 page.innerHTML='<div class="supper-page-toolbar"><button id="backToExplore" class="supper-page-back">← Back to suppers</button><button id="copySupperLink" class="under">Copy link</button></div>'+
 '<div class="supper-page-grid"><div class="supper-page-art">'+art+'</div>'+
 '<div class="supper-heading"><span class="world">'+esc(c[0])+'</span><h1 id="supperTitle" tabindex="-1">'+esc(c[1])+'</h1>'+supperActions(r,true)+soundtrack(r.playlist,c[1])+'</div>'+
 '<section class="supper-page-menu" aria-labelledby="onMenu"><h2 id="onMenu">On the <em>menu.</em></h2><p class="recipe-hint">Select any dish to open its recipe.</p><div id="supperMenu" aria-live="polite">'+supperMenu(r,weeknight)+'</div></section>'+
 '<div class="supper-page-plan">'+menuToggle(r,weeknight)+supperPlanning(r,weeknight)+'</div>'+
 '<section class="supper-page-notes"><h2>Field notes</h2><p class="notes">'+notes+'</p>'+
 (about?'<details><summary>About '+esc(c[0])+'</summary>'+esc(about)+'</details>':'')+
 '<details><summary>All supper tags</summary>'+Object.keys(names).map(k=>course(c,names[k],k)).join('')+'</details>'+
 '<button id="siblings" class="under">Explore '+esc(c[0])+' →</button><small>Grand Life Supper Club · AI-generated food imagery</small></section></div>'
 page.hidden=false
 document.body.classList.add('supper-page-open')
 document.title=c[1]+' · '+c[0]+' | Grand Life Supper Club'
 const missingWeekend=noAdultPages.has(guides[r.id]?.[0])
 const updateSummary=()=>{$('planningSummary').textContent=planningSummary(r,activeSupperMode)}
 if($('partySize')){
  $('partySize').onchange=e=>setAdults(r,Number(e.target.value))
  if(missingWeekend&&!weeknight)$('partySize').closest('label').style.display='none'
 }
 connectBabyControl(updateSummary)
 const toggle=page.querySelector('.menu-toggle')
 toggle.onclick=e=>{
  const button=e.target.closest('[data-menu]')
  if(!button||button.getAttribute('aria-pressed')==='true')return
  activeSupperMode=button.dataset.menu==='weeknight'
  history.replaceState({...history.state,glWeeknight:activeSupperMode},'',supperURL(r))
  for(const option of toggle.children)option.setAttribute('aria-pressed',option===button)
  if(missingWeekend&&$('partySize'))$('partySize').closest('label').style.display=activeSupperMode?'':'none'
  $('supperMenu').innerHTML=supperMenu(r,activeSupperMode)
  updateSummary()
 }
 $('changeMenu').onclick=()=>{
  toggle.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
  toggle.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 if(page.querySelector('.reel'))bindReel(page.querySelector('.reel'),selected,!!planView)
 $('siblings').onclick=()=>{clearAll();q.value=c[0];render();showWorldTop()}
 $('backToExplore').onclick=backFromSupper
 $('copySupperLink').onclick=async()=>{try{await navigator.clipboard.writeText(supperURL(r).href);clubToast('Supper link copied')}catch{clubToast('Copy this supper’s address from your browser.')}}
 window.scrollTo(0,0);$('supperTitle').focus({preventScroll:true})
}
function clearAll(){showPlan(false);showFullCatalog=false;only=false;activeCollection='';guidedMode=false;chosen={};q.value='';$('order').value='mix';render()}
function settings(){
show('<h2>Collection settings</h2>',(matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':'<details class="install"><summary>Install on your phone</summary><p>On iPhone, open this page in Safari, tap Share, then Add to Home Screen. Turn on Open as Web App and tap Add.</p><p>On Android, open the Chrome menu and choose Add to Home screen.</p><p>Sign in if prompted. Saved suppers and CSV imports are local to each browser or installed app.</p></details>')+'<p>'+catalog.length+' suppers · '+(read('local',null)?'Imported on this device':'Sheet snapshot · Dec 20, 2026')+'</p><p>Search across menus, worlds and field notes. Pick any matching tag in each category. Different categories narrow the results together.</p><p>Saved suppers, weekly carts, Trophy Room memories and imports stay in this browser. AI-generated photos illustrate the mood of each menu.</p><h3>Refresh from Sheets</h3><p>Open the <a href="https://docs.google.com/spreadsheets/d/1FnudniyeFutz215eHQWwRtU2XFm4TPjrkKMjFmF8xDg/edit#gid=1781939525" target="_blank" rel="noopener">Suppers tab</a> and choose File → Download → Comma-separated values. Import the CSV below to replace the local collection. This won’t change your sheet.</p><input type="file" aria-label="Import Suppers CSV" id="csv" accept=".csv,text/csv"><p id="msg" role="status"></p><button class="under" id="restore">Restore original collection</button>')
$('restore').onclick=()=>{save('local',null);setup(source.rows);panel.close();clearAll();window.scrollTo(0,0)}
$('csv').onchange=async e=>{if(!e.target.files.length)return
try{let [head,...content]=csv(await e.target.files[0].text()),indices=source.rows[0].map(h=>head.findIndex(x=>norm(x)===norm(h)))
if(indices.slice(0,22).includes(-1))throw Error('Please use the full Suppers CSV with all 22 original columns.')
let rows=[source.rows[0],...content.filter(a=>a[indices[1]]&&a[indices[0]]).map(a=>indices.map(i=>a[i]||''))]
if(rows.length<2)throw Error('No suppers found.')
for(let row of rows.slice(1))row.slice(11,22).forEach(tags)
$('msg').innerHTML='<button class="apply" id="import">Use '+(rows.length-1)+' suppers</button>'
$('import').onclick=()=>{if(!save('local',rows)){$('msg').textContent='Browser storage is full or unavailable.';return}setup(rows);panel.close();clearAll();window.scrollTo(0,0)}
}catch(err){$('msg').textContent=err.message}}
}
document.addEventListener('click',e=>{
let b=e.target.closest('button');if(!b)return;let d=b.dataset
if(d.zoom){let z=$('zoom');z.innerHTML='<button aria-label="Close artwork">'+icon('x',24)+'</button><img alt="Enlarged artwork" src="'+d.zoom+'.webp">';z.onclick=()=>z.close();z.showModal()}
if(d.world!=null)enterWorld(+d.world,b)
if(d.gallery!=null)gallery()
if('close'in d)panel.close()
if(d.f)picker(d.f)
if(d.filterPanel==='food')filterPanel('What sounds good?',[19,17])
if(d.occasionCollection)chooseCollection(d.occasionCollection)
if('dropCollection'in d){activeCollection='';guidedMode=false;render()}
if(d.drop){let [k,i]=d.drop.split('-');chosen[k].splice(+i,1);guidedMode=false;render()}
if('clear'in d)clearAll()
if(d.open!=null)detail(+d.open)
if(d.like!=null){
 const r=catalog[+d.like]
 saved.has(r.id)?saved.delete(r.id):saved.add(r.id);save('saved',[...saved])
 if(only&&!planning&&!trophyView)render(false);else syncClubActions()
}
if(d.cartAdd!=null){
 const r=catalog[+d.cartAdd]
 if(cartIds().has(r.id))openCart();else{setCartItem(r,true);if(!panel.open)clubToast('Added to cart · '+weekLabel())}
}
if(d.cartWeek!=null){setCartWeek(+d.cartWeek?shiftDay(activeCartWeek(),7*Number(d.cartWeek)):monday());syncClubActions();openCart();panel.querySelector('[data-cart-week="'+(+d.cartWeek||1)+'"]')?.focus({preventScroll:true})}
if(d.cartRemove!=null){setCartItem(catalog[+d.cartRemove],false);openCart();(panel.querySelector('[data-cart-remove]')||panel.querySelector('.round')).focus({preventScroll:true})}
if('cartPrep'in d){if(cartMeals().length){weekStart=activeCartWeek();autoWeek=stamp(weekStart)===stamp(monday());planSource='cart';panel.close();showPlan(true);window.scrollTo(0,0)}}
if(d.trophyAdd!=null)showLog(catalog[+d.trophyAdd])
if(d.trophyFilter){trophyFilter=d.trophyFilter;paintTrophyRoom();$('trophyRoom').querySelector('[data-trophy-filter="'+d.trophyFilter+'"]').focus({preventScroll:true})}
if(d.editLog){const entry=trophies.find(t=>t.id===d.editLog),r=entry&&catalog.find(r=>r.id===entry.supper);if(r)showLog(r,entry)}
if(d.removeLog){const entry=trophies.find(t=>t.id===d.removeLog);if(entry)show('<h2>Remove this memory?</h2>','<p>This removes only the logged experience, not the supper from Saved or Cart.</p>','<div class="foot"><button data-close>Cancel</button><button class="apply" data-confirm-log="'+esc(entry.id)+'">Remove memory</button></div>','trophy-log')}
if(d.confirmLog){trophies=trophies.filter(t=>t.id!==d.confirmLog);save('trophy-room',trophies);syncClubActions();panel.close();showTrophyRoom()}
if('exploreClub'in d)allSuppers()
})
panel.onclick=e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}}
async function init(){
let holidayGuides;
;[source,pics,art,guides,family,holidayGuides]=await Promise.all(['data','pics','art','guides','family','guides-holiday'].map(n=>fetch(n+'.json?v=holiday223').then(r=>r.json())))
Object.assign(guides,holidayGuides);
descriptions=Object.fromEntries(source.worlds.map(([w,t])=>[norm(w),t]));setup(read('local',null)||source.rows)
document.querySelectorAll('[data-i]').forEach(b=>{b.innerHTML=icon(b.dataset.i,b.id==='go'?24:19)+b.innerHTML})
$('random').setAttribute('aria-label','Surprise me');$('chev').innerHTML=icon('down',16)
$('home').onclick=()=>{$('order').value='mix';clearAll();window.scrollTo(0,0)}
$('order').onchange=()=>{guidedMode=false;render()};q.oninput=()=>{guidedMode=false;render()}
$('bar').onsubmit=e=>{e.preventDefault();q.blur();showFullCatalog=true;render();showResultTop()}
$('saved').onclick=$('liked').onclick=()=>{showPlan(false);only=true;showFullCatalog=true;activeCollection='';guidedMode=false;chosen={};q.value='';$('order').value='mix';render();showResultTop()}
$('cartButton').onclick=$('cartDock').onclick=openCart
$('trophyTab').onclick=showTrophyRoom
$('random').onclick=()=>{if(planning&&weekly.length)openMeal(weekly[Math.floor(Math.random()*weekly.length)]);else if(filtered.length)detail(filtered[Math.floor(Math.random()*filtered.length)].i)}
$('atlas').onclick=$('worlds').onclick=gallery
for(let t of artworkViews)$(t).onclick=()=>{mode=t;individual.clear();render(false)}
$('roll').onclick=$('random').onclick
$('browse').onclick=allSuppers
$('more').onclick=()=>{if(guidedMode)guidedMode=false;else limit+=24;render(false)}
$('viewCatalog').onclick=$('browseAll').onclick=()=>{showFullCatalog=true;render();showResultTop()}
$('advancedFilters').onclick=()=>filterPanel('More filters',advancedKeys)
$('supperFinder').onclick=openSupperFinder
$('refineResults').onclick=()=>filterPanel('Refine your search',[18,19,14,17,...advancedKeys])
setupPlanner()
setupMobileNavigation()
setupTransmissions()
render()
window.addEventListener('popstate',syncSupperRoute)
syncSupperRoute()
}
init().catch(()=>{$('count').textContent='Couldn’t load suppers. Please refresh.'})


function enlarge(id,title,folder='art/'){
id=folder+id
return '<button class="sleeve" aria-label="Enlarge '+esc(title)+' artwork" data-zoom="'+id+'"><img alt="" src="'+id+'.webp"></button>'
}
function worldHeader(i){
const [w,desc]=source.worlds[i]
return '<div class="profile" style="'+worldColors(i)+'">'+enlarge(art.worldCandids?.[w] || art.worldArt[w],w)+'<div class="world-copy"><h2>'+esc(w)+'</h2><p>'+esc(desc)+'</p></div>'+worldStripes+'</div>'
}
function enterWorld(i,origin){
const [w]=source.worlds[i],r=catalog.find(r=>norm(r.col[0])===norm(w))
if(!r){show('<h2>'+esc(w)+'</h2>',worldHeader(i)+'<p>No suppers in this collection yet.</p>','','preview');return}
const mapOrigin=!!origin?.closest('#homeAtlas'),escapeOrigin=!!origin?.closest('#escapeTrack')
worldReturn={i,map:mapOrigin,escape:escapeOrigin,search:$('findWorld')?.value||'',scroll:panel.scrollTop}
if(panel.open)panel.close();showPlan(false);only=false;showFullCatalog=false;activeCollection='';guidedMode=false
chosen=mapOrigin&&$('mapCuisine').value?{19:[$('mapCuisine').value]}:{}
q.value=r.col[0];render();showWorldTop()
}
function showWorldTop(){
 $('results').scrollIntoView({block:'start'})
 $('backWorld').focus({preventScroll:true})
}
function allSuppers(){
 clearAll()
 window.scrollTo(0,0)
 $('home').focus({preventScroll:true})
}
$('allSuppers').onclick=allSuppers
$('backWorld').onclick=()=>{
 const prior=worldReturn
 allSuppers()
 if(prior?.map){
  $('homeAtlas').scrollIntoView({block:'start'})
  $('mapCuisine').focus({preventScroll:true})
 }else if(prior?.escape){
  $('escapeTrack').scrollIntoView({block:'center'})
  $('escapeTrack').querySelector('[data-world="'+prior.i+'"]')?.focus({preventScroll:true})
 }else{
  gallery()
  if(prior){
   $('findWorld').value=prior.search
   $('findWorld').oninput()
   panel.scrollTop=prior.scroll
  }
 }
}
function gallery(){
const counts=new Map()
for(const r of catalog){
 const k=norm(r.col[0])
 counts.set(k,(counts.get(k)||0)+1)
}
const available=source.worlds.map(([w,desc],i)=>({w,desc,i,n:counts.get(norm(w))})).filter(item=>item.n)
show('<h2>Explore destinations</h2>','<input id="findWorld" type="search" placeholder="Search all '+available.length+' destinations" aria-label="Search destinations"><div id="records"></div>','','gallery')
function paint(){
$('records').innerHTML=available.map(({w,desc,i,n})=>{
if(!norm(w+' '+desc).includes(norm($('findWorld').value)))return ''

return `<button data-world="${i}">${destinationPolaroid(w,i)}<b>${esc(w)}</b><span>${n+(n===1?' supper':' suppers')}</span></button>`
}).join('')||'No matching destinations.'
}
$('findWorld').oninput=paint;paint()
}

const kitchen=$('kitchen'),sections=['Recipes','Shopping List','Game Plan']
function guideButtons(r,active=-1,allRecipes=false){
 if(!guides[r.id])return ''
 return '<div class="cooknav">'+sections.map((s,k)=>'<button data-supper="'+r.i+'" data-section="'+k+'" '+(active<0?'':'aria-pressed="'+(k===active)+'"')+'>'+(allRecipes&&k===0?'All recipes':s)+'</button>').join('')+'</div>'
}
function familyPlan(r){
 const plan=family[r.id]
 return includeBaby && plan && r.baby?.split('\n')[0]===plan.name ? plan : null
}
function familyGuide(r,k,standalone){
 const plan=familyPlan(r)
 if(!plan)return ''
 const {name,items,prep,check}=plan
 const serve=r.baby.split('\n').slice(1).join(' ')
 let body=''
 if(k===0){
  body='<h4>For two kids</h4><p>'+items.map(esc).join(' · ')+'</p><h4>Prep</h4><p>'+esc(prep)+'</p><h4>Plate it</h4><p>'+esc(serve)+'</p>'
 }else if(k===1){
  const done=new Set(read('family-list-'+r.id,[]))
  const group=(title,indices)=>indices.length?'<h4>'+title+'</h4>'+indices.map(j=>
   '<label><input type="checkbox" data-family-item="'+j+'" '+(done.has(j)?'checked':'')+'><span>'+esc(items[j])+'</span></label>').join(''):''
  const all=items.map((_,i)=>i)
  body='<p>Amounts for two kids. Count what you can set aside and buy only the difference.</p>'+
    (standalone?group('Kids’ ingredients',all):
      group('Extras to check first',check)+group('Set aside or top up',all.filter(i=>!check.includes(i))))+
    '<button type="button" class="under" id="resetFamily">Clear kids’ checks</button>'
 }else{
  body='<h4>Before you start</h4><p>Set aside the kids’ portions as you prep the ingredients.</p><p>'+items.map(esc).join(' · ')+'</p><h4>While cooking</h4><p>'+esc(prep)+'</p><h4>At serving time</h4><p>'+esc(serve)+'</p>'
 }
 return '<section class="family-guide"><div class="family-flag">✦ Baby Grand · 2 kids</div><h3>'+esc(name)+'</h3>'+body+'</section>'
}
function connectFamilyList(area,r){
 const card=area.querySelector('.family-guide')
 if(!card||!card.querySelector('#resetFamily'))return
 const key='family-list-'+r.id
 card.onchange=()=>save(key,Array.from(card.querySelectorAll('input:checked'),el=>Number(el.dataset.familyItem)))
 card.querySelector('#resetFamily').onclick=()=>{
  card.querySelectorAll('input').forEach(el=>el.checked=false)
  save(key,[])
 }
}

function weeknightPage(dishes,k,r){
 const lines=[],n=adults(r)
 const courseTitle=d=>(d===dishes[0]?'Side':'Main')+' · '+d.title
 function section(d,items){
  lines.push([1,courseTitle(d)])
  for(const item of items)lines.push([0,item])
 }
 const pairs=[['Beer',9],['Wine',10]].filter(([,j])=>r.col[j]).map(([type,j])=>[k===1?0:3,type+' · '+r.col[j]])
 if(k===2){
  const order=[...dishes].sort((a,b)=>b.priority-a.priority)
  lines.push([1,'Before you start'],[0,'Read both recipes for any resting or marinating time. Start with '+order[0].title+' and prep the other dish during breaks.'])
  const work=order.map(d=>{
   const tasks=d.plan.slice()
   const finish=tasks.length>1&&/^(serve|plate|finish|garnish|arrange|divide|spoon|scatter|top |pile|transfer to a (platter|serving))/i.test(tasks.at(-1))?tasks.pop():''
   const prep=[]
   while(tasks.length>1&&/^(chop|trim|cut |slice|peel|whisk|season|mix |pat |rinse|marinate|combine|soak|wash|dry.brine|prepare|toss|preheat)/i.test(tasks[0]))prep.push(tasks.shift())
   return {d,prep,tasks,finish}
  })
  for(const {d,prep} of work)for(const x of prep)lines.push([0,d.title+' — '+x])
  for(const {d,tasks} of work)section(d,tasks)
  lines.push([1,'Finish and serve'])
  for(const {finish} of work)if(finish)lines.push([0,finish])
  lines.push([0,'Serve '+dishes[1].title+' with '+dishes[0].title+'.'])
 }else{
  for(const d of dishes)section(d,k===0?d.recipe:d.shop)
 }
 const result=Portions.page([{id:'weeknight-v1',size:'4',start:0,lines}],n,k)
 if(pairs.length)result.lines.push([1,pairs.length>1?'Pairings · choose one':'Pairing'],...pairs)
 return result
}

// Match a menu name to a real recipe heading. The source documents vary in
// wording, numbering and emoji; do not invent a recipe for an unmatched course.
function recipeWords(value){
 return key(value).replace(/^\d+\s+|^(?:main|side|starter|cocktail|dessert|zero proof)\s+/,'')
  .split(' ').filter(w=>w&&!['a','an','the','and','with','of','for'].includes(w)&&!/^\d+$/.test(w))
}
function recipeDistance(a,b){
 let row=Array.from({length:b.length+1},(_,i)=>i)
 for(let x=1;x<=a.length;x++){
  const next=[x]
  for(let y=1;y<=b.length;y++)next[y]=Math.min(row[y]+1,next[y-1]+1,row[y-1]+Number(a[x-1]!==b[y-1]))
  row=next
 }
 return row[b.length]
}
function recipeHeadingScore(name,heading){
 const a=recipeWords(name),b=recipeWords(heading)
 if(!a.length||!b.length)return 0
 if(a.join(' ')===b.join(' '))return 10
 const common=a.filter(w=>b.includes(w)).length
 const fuzzy=a.filter(w=>!b.includes(w)&&w.length>=6&&b.some(v=>v.length>=6&&recipeDistance(w,v)<=1)).length
 const matches=common+fuzzy*.86
 if(a.length===1)return b.length===1&&fuzzy?8:common&&b.length<=4&&a[0].length>=5?6:0
 if(common===0||matches/a.length<.74)return 0
 return 4+4*matches/a.length+1.3*matches/b.length
}
function recipeSelection(page,r,course,weeknight){
 if(!page?.lines.length)return null
 const lines=page.lines
 const heads=lines.flatMap(([level,line],i)=>level===1?[{i,line}]:[])
 const match=j=>{
  const title=shortDish(r.col[j]||'')
  if(!title)return null
  if(weeknight&&(j===6||j===7))return heads.find(h=>h.line.startsWith(j===6?'Side · ':'Main · '))
  const ranked=heads.map(h=>({...h,score:recipeHeadingScore(title,h.line)})).filter(h=>h.score>=6)
   .sort((a,b)=>b.score-a.score)
  return ranked.length&&(!ranked[1]||ranked[0].score-ranked[1].score>=.35)?ranked[0]:null
 }
 const target=match(course)
 if(!target)return null
 const otherCourses=new Set([3,4,5,6,7,8].filter(j=>j!==course).map(j=>match(j)?.i).filter(i=>i!=null))
 const sectionBoundary=h=>/^(?:the )?(?:drinks|supper|menu|pairings?|wine pairings?|beer pairings?|kitchen notes|hosting notes|serving notes|field notes|shopping list|game plan)(?:\s|$)/i.test(h.line.replace(/^[^\p{L}]+/u,''))
 const end=heads.find(h=>h.i>target.i&&(otherCourses.has(h.i)||sectionBoundary(h)))?.i??lines.length
 return {page:{...page,lines:lines.slice(target.i,end),start:0},offset:target.i}
}
function renderRecipes(area,page,key,{offset=0,steps=false}={}){
 const checked=new Set(read(key,[]))
 const visibleChecks=new Set()
 const groups=[]
 let mode='',list='',html=''
 function closeList(){
  if(list)html+='</'+list+'>'
  list=''
 }
 for(const [i,[level,line]] of page.lines.entries()){
  const value=esc(line),title=line.trim().replace(/:$/,'')
  const ingredients=/^(ingredients|you['’]ll need|what you['’]ll need)(?:\s*[-–—:]\s*.*)?$/i.test(title)
  const method=/^(method|instructions|directions|make it|preparation|steps|make|how to make it)(?:\s*[-–—:]\s*.*)?$/i.test(title)
  const subheading=ingredients||method||/^(to serve|assembly|garnish|equipment|to finish|to make|to assemble)$/i.test(title)
  if(subheading||level){
   closeList()
   mode=ingredients?'ul':method?'ol':''
   if(subheading)html+='<h4>'+value+'</h4>'
   else if(level===1){
    groups.push({i,line})
    html+='<h3 tabindex="-1" data-dish="'+i+'">'+value+'</h3>'
   }else html+=level===3?'<p>'+value+'</p>':'<div class="timing">'+value+'</div>'
   continue
  }
  if(/^(note|tip|gl note|optional|serves|pairing)\s*[:—]/i.test(title)||(!steps||mode!=='ol')&&/^\d+[.)]\s/.test(title)){
   closeList()
   mode=''
  }
  if(!mode){html+='<p>'+value+'</p>';continue}
  if(!list){list=mode;html+='<'+list+'>'}
  if(mode==='ul'||steps){const idx=i+offset;visibleChecks.add(idx);html+='<li><label><input type="checkbox" data-prep="'+idx+'" '+(checked.has(idx)?'checked':'')+'><span>'+value+'</span></label></li>'}
  else html+='<li>'+value+'</li>'
 }
 closeList()
 area.insertAdjacentHTML('beforeend','<div class="recipe-book">'+html+'</div>')
 const book=area.querySelector('.recipe-book')
 if(book.querySelector('[data-prep]')){
  book.insertAdjacentHTML('afterbegin','<button type="button" class="under">'+(steps?'Clear recipe checks':'Clear ingredient checks')+'</button>')
  book.onchange=e=>{
   const i=Number(e.target.dataset.prep)
   if(e.target.checked)checked.add(i)
   else checked.delete(i)
   save(key,[...checked])
  }
  book.querySelector('button').onclick=()=>{
   for(const idx of visibleChecks)checked.delete(idx)
   save(key,[...checked])
   book.querySelectorAll('input').forEach(input=>input.checked=false)
  }
 }
 const first=Math.max(0,groups.findLastIndex(g=>g.i<page.start))
 const targets=groups.slice(first)
 connectGuideJump(book,targets,'Jump to a recipe')
}

function connectGuideJump(book,targets,prompt){
 if(targets.length<2)return
 const bar=kitchen.querySelector('.row')
 bar.insertAdjacentHTML('beforeend','<select class="recipe-jump" aria-label="'+prompt+'"><option value="">'+prompt+'…</option><option value="top">Back to top</option>'+
  targets.map(g=>'<option value="'+g.i+'">'+esc(g.line)+'</option>').join('')+'</select>')
 const jump=bar.querySelector('.recipe-jump')
 jump.onchange=()=>{
  const target=book.querySelector('[data-dish="'+jump.value+'"]')
  if(target){
   const top=getComputedStyle(bar).position==='sticky'?bar.getBoundingClientRect().bottom:kitchen.getBoundingClientRect().top
   kitchen.scrollTop+=target.getBoundingClientRect().top-top-10
   target.focus({preventScroll:true})
  }else kitchen.scrollTop=0
  jump.value=''
 }
}

function guideRows(page,shopping,weeknight){
 let notes=false,started=weeknight
 return page.lines.map(([level,line],i)=>{
  const row={line,i,type:'text'}
  if(/^📌 Chat Title$/i.test(line)&&page.lines.at(-1)[1]==='Copy title')return {...row,type:'end'}
  if(/^(?:0 (?:of|\/) ?\d+ (?:tasks? |items? )?(?:completed?|checked)|0\/\d+ complete|reset checklist|kitchen progress|interactive prep checklist|previousnext phase|adjust dinner time below)$/i.test(line))return null
  const time=/^\d{1,2}(?::\d\d)?\s*[ap]m(?:\s*[•·–—-].*)?$/i.test(line)
  const aisle=shopping&&!weeknight&&line.length<58&&(
   /^\p{Extended_Pictographic}\uFE0F?\s*\p{L}/u.test(line)||
   /^(produce|fresh produce|meat|seafood|pantry|dairy|dairy & eggs|bakery|bar|frozen|beverages|dry goods|shopping notes):?$/i.test(line))
  const timeLabel=!shopping&&i>0&&/^\d{1,2}(?::\d\d)?\s*[ap]m$/i.test(page.lines[i-1][1])&&/[.!]$/.test(page.lines[i+1]?.[1]||'')
  const phase=!shopping&&/^(?:the )?(?:night before|day before|morning of|day of|guests arrive|earlier in the day|\d+(?:[–-]\d+)? (?:minutes|hours) before(?: dinner| guests)?)$/i.test(line)
  if(level===3)return row
  if(level===2||(!shopping&&time))return {...row,type:'time'}
  if(!level&&timeLabel&&line.length<48&&!/[.!]$/.test(line))return {...row,type:'subtitle'}
  if(level===1||aisle||phase){
   notes=/shopping notes|specialty ingredient guide|estimated cost|budget breakdown|purchasing tips|hosting notes|field notes|contingency plan|atmosphere/i.test(line)
   started=true
   return {...row,type:'heading'}
  }
  if(shopping){
   if(i>=page.start&&(weeknight||!notes&&line.length<165&&!(line.length>65&&/[.!]$/.test(line))&&!/^(note|tip|gl note|serves|for [468] |optional:|you.ll|i.d |if you|this )/i.test(line)))row.type='check'
  }else if(!notes&&(started||i>=page.start)&&!/:$/.test(line)&&(
   weeknight||/[.!]$/.test(line)&&!/^([\w ]+?:|“|https?:|if |note |tip |this |the |you |i |we )/i.test(line)||
   /^(?:bake|prep|start|set|preheat|cook|check|serve|mix|finish|pour|chill|reheat|cool|make|roast|wash|slice|whisk|prepare|garnish|plate|assemble|bring|remove|add|heat|warm|cover|transfer|put|toss|stir|combine|dry brine)\s/i.test(line)
  ))row.type='check'
  return row
 }).filter(Boolean)
}

function renderChecklist(area,page,shopping,weeknight,key){
 const done=new Set(read(key,[])),groups=[]
 let html='',inList=false
 for(const {type,i,line} of guideRows(page,shopping,weeknight)){
  if(type==='end')break
  if(type!=='check'&&inList){html+='</ul>';inList=false}
  const value=esc(line)
  if(type==='heading'){
   if((i>0||weeknight||page.start===0)&&line.length<90&&!/^(?:GL )?(?:shopping|game plan)\s*(?:list)?\s*\/\//i.test(line))groups.push({i,line})
   html+='<h3 tabindex="-1" data-dish="'+i+'">'+value+'</h3>'
  }else if(type==='time'){
   if(!shopping&&line.length<60)groups.push({i,line})
   html+='<div class="timing" tabindex="-1" data-dish="'+i+'">'+value+'</div>'
  }else if(type==='subtitle')html+='<h4>'+value+'</h4>'
  else if(type==='check'){
   if(!inList){html+='<ul>';inList=true}
   html+='<li><label><input type="checkbox" value="'+i+'" '+(done.has(i)?'checked':'')+'><span>'+value+'</span></label></li>'
  }else html+='<p>'+value+'</p>'
 }
 if(inList)html+='</ul>'
 const book=document.createElement('div')
 book.className='recipe-book checklist '+(shopping?'groceries':'timeline')
 book.innerHTML=html
 area.append(book)
 const boxes=[...book.querySelectorAll('input')]
 const first=shopping?Math.max(0,groups.findLastIndex(g=>g.i<=page.start)):0
 const targets=groups.slice(first)
 connectGuideJump(book,targets,shopping?'Jump to a section':'Jump to a stage')
 if(!boxes.length)return
 const unit=shopping?'items':'tasks'
 book.insertAdjacentHTML('afterbegin','<div class="check-summary"><output></output><button type="button" class="under" id="uncheck">Clear checks</button><progress aria-label="'+(shopping?'Shopping':'Cooking')+' progress" max="'+boxes.length+'"></progress></div>')
 const reset=book.querySelector('#uncheck')
 function update(){
  const count=boxes.filter(box=>box.checked).length
  book.querySelector('output').textContent=count+' of '+boxes.length+' '+unit+' checked'
  book.querySelector('progress').value=count
  reset.disabled=!count
 }
 book.onchange=e=>{
  const i=Number(e.target.value)
  if(e.target.checked)done.add(i)
  else done.delete(i)
  save(key,[...done])
  update()
 }
 reset.onclick=()=>{
  boxes.forEach(box=>box.checked=false)
  done.clear()
  save(key,[])
  update()
 }
 update()
}

let kitchenRequest=0
async function openKitchen(r,k,refocus=false,courseIndex=null){
 const request=++kitchenRequest, [file,doc]=guides[r.id]||[]
 const single=courseIndex!=null&&k===0,courseName=single?shortDish(courseIndex===23?r.baby||'':r.col[courseIndex]||''):''
 kitchen.classList.toggle('single-recipe',single)
 kitchen.innerHTML='<div class="row"><div><div>'+(single?'<span class="recipe-supper-name">'+esc(r.col[1])+'</span>':'')+'<h2>'+esc(single?courseName:r.col[1])+'</h2></div><button class="round" aria-label="Back to supper" id="backSupper">'+icon('x')+'</button></div>'+guideButtons(r,single?-1:k,single)+'</div><div class="inner" id="instructions" aria-live="polite">Loading…</div>'
 if(!kitchen.open)kitchen.showModal()
 $('backSupper').onclick=()=>kitchen.close()
 kitchen.scrollTop=0
 ;(kitchen.querySelector('[aria-pressed=true]')||$('backSupper')).focus({preventScroll:true})
 const area=$('instructions')
 const weeknight=supperWeeknight(r)
 if(single&&courseIndex===23){area.innerHTML=familyGuide(r,0,true)||'<div class="guideinfo">Baby Grand · 2 kids</div><p>'+esc(r.baby||'')+'</p><p>A separate kids’ recipe is not available for this supper yet.</p>';return}
 if(single&&courseIndex>=9){area.innerHTML='<div class="guideinfo">'+(courseIndex===9?'Beer pairing':'Wine pairing')+'</div><p>'+esc(r.col[courseIndex])+'</p><p>This is a suggested drink pairing, not a cooking recipe.</p>';return}
 if(!guides[r.id]){area.innerHTML='<p>'+esc(r.col[courseIndex]||'')+'</p><p>The recipe guide isn’t available for this supper yet.</p>';return}
 try{
  const data=await fetch((weeknight?'weeknight/':'kitchen/')+file+'.json?v=night1').then(res=>res.json())
  if(request!==kitchenRequest||!kitchen.open)return
  const page=weeknight?weeknightPage(data,k,r):Portions.page(data[k],adults(r),k)
  const notice=weeknight?'<div class="guideinfo">Weeknight · '+adults(r)+' adults</div>'+
   (data.some(d=>d.adapted)?'<p class="portion-tip">Adapted from the menu for '+esc(data.filter(d=>d.adapted).map(d=>d.title).join(' and '))+'. Quantities are estimates.</p>':'')+
   (k===1?'<p>Grouped by dish. Add quantities for ingredients used in both.</p>':k===2?'<p>Cooking highlights in suggested order. See Recipes for every step.</p>':''):''
  const hasPage=!!page?.lines.length
  const modeNotice=weeknight?notice:'<div class="guideinfo">Weekend · '+(hasPage?'Full supper · '+adults(r)+' adults':'Adult guide unavailable')+'</div>'
  area.innerHTML=(hasPage?partyPicker(r,'servings'):'')+modeNotice+partyNote(r,k,page,weeknight)+(single?'':familyGuide(r,k,!hasPage))
  if($('servings')){
   $('servings').onchange=e=>{setAdults(r,Number(e.target.value));openKitchen(r,k,true,courseIndex)}
   if(refocus)$('servings').focus({preventScroll:true})
  }
  connectFamilyList(area,r)
  if(!page?.lines.length){
   area.insertAdjacentHTML('beforeend',familyPlan(r)?'<p>The full supper '+sections[k].toLowerCase()+' section isn’t available yet.</p>':'<p>This section isn’t available for this supper yet.</p>')
   return
  }
  if(k===0){
   const storage='prep-'+doc+'-'+page.id+'-'+adults(r)
   if(single){
    const selected=recipeSelection(page,r,courseIndex,weeknight)
    if(!selected){area.insertAdjacentHTML('beforeend','<p>'+esc(r.col[courseIndex])+'</p><p>A standalone recipe for this item could not be matched in the current guide. Open All recipes above to see the complete supper guide.</p>');return}
    return renderRecipes(area,selected.page,storage,{offset:selected.offset,steps:true})
   }
   return renderRecipes(area,page,storage)
  }
  const storage=k===1?'checked-'+doc+'-'+page.id+(page.scaled?'-'+adults(r):''):
   'plan-'+doc+'-'+page.id+'-'+adults(r)
  renderChecklist(area,page,k===1,weeknight,storage)
 }catch{area.innerHTML='<p>Couldn’t load this guide. Check your connection and reopen this section.</p>'}
}
document.addEventListener('click',e=>{
 const dish=e.target.closest('[data-recipe-course]')
 if(dish){openKitchen(catalog[+dish.dataset.supper],0,false,+dish.dataset.recipeCourse);return}
 const b=e.target.closest('[data-section]')
 if(b)openKitchen(catalog[+b.dataset.supper],+b.dataset.section)
})


// World, ink and lettering treatments for the food-photo editions.
function comboArt(r){
 const [world,title]=r.col, w=norm(world)
 const themes=[
  ['moonroom blackcathedral glowmotion','neon','#ff83cd'],
  ['theobservatory thebunker mirrorservice jaguarsounds','space','#ffd79c'],
  ['thehideaway thehideout theindigoroom thedesertace midnightmotorclub','western','#ffbc63'],
  ['raisinrebel deltaxembers ciaociaoclub copasol obibanjos mccabes goodevening wildthings','sign','#ffab77'],
  ['lostlagoon cocklesjacal goldenwatermelon toritorch spindoctors','island','#ffd15c'],
  ['bloomroom dimmers echoecho sincerelyyours','pop','#ff9779'],
  ['thesatinpurse thestorkclub palmcourt curtaincall rareaffair sistersbrothers','lounge','#f9d99a'],
  ['silentalarm powderroom doubledoublegibbon thesheepsbarber','poster','#ffe1ad']
 ]
 const [,kind,ink]=themes.find(([keys])=>keys.split(' ').includes(w))||['','classic','#ffc862']
 const width=(s,unit,min,max)=>Math.min(max,Math.max(min,[...s].length*unit))
 const label=(s,y,size,len,cls)=>`<text class="${cls}" x="225" y="${y}" font-size="${size}" textLength="${len}" lengthAdjust="spacingAndGlyphs">${esc(s)}</text>`
 const lines=title.length>19&&title.includes(' ')?splitTitle(title):[title]
 const sub=lines.map((s,i)=>label(s,lines.length===1?141:121+i*43,lines.length===1?62:49,width(s,28,98,396),'edition-title')).join('')
 let lettering=label(['sign','pop'].includes(kind)?world:world.toUpperCase(),80,65,width(world,34,172,398),'edition-world')+sub
 let theme=kind
 // Use the actual sleeve lettering where the artwork has cleanly separable inks.
 const id='ink'+r.i
 if(worldLogos[w]) lettering=worldMark(w,id,sub)
 else if(w==='bongojacks'){
  const tiles='40,39 73,33 74,46 105,42 106,49 108,34 139,30 140,44 169,39 170,51 172,33 204,35 203,101 211,102 216,31 237,27 238,39 259,40 260,50 262,32 286,28 288,34 311,36 313,112 315,33 342,28 342,122 315,117 313,117 291,120 288,64 287,121 263,117 261,115 260,121 239,117 237,125 211,120 211,102 202,102 202,124 172,120 170,124 142,120 140,122 110,119 107,126 79,121 76,69 76,128 44,122'
  lettering=`<defs><clipPath id="${id}"><polygon points="${tiles}"/></clipPath>
  <filter id="${id}t" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 3 0 0 0 -1"/></filter></defs>
  <g transform="translate(24 -21) scale(1.05)"><image href="art/3-5.webp" width="450" height="450" clip-path="url(#${id})"/></g>`+
  (r.sleeve==='3-5'?`<svg x="82" y="111" width="286" height="81" viewBox="110 126 264 75" overflow="hidden"><image href="art/3-5.webp" width="450" height="450" filter="url(#${id}t)"/></svg>`:`<g transform="translate(0 26)">${sub}</g>`)
 }else if(w==='lostlagoon'){
  const original=r.sleeve==='21-22'
  lettering=`<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 1 0 0 0 0 .87 0 0 0 0 .56 -3 0 0 0 1.94"/></filter><clipPath id="${id}crop"><path d="M109 65H233L240 150H312V224H268V284L132 322V250H108Z"/></clipPath></defs>
  <g transform="translate(49 -39) scale(.83)"><image href="art/21-22.webp" width="450" height="450" filter="url(#${id})" clip-path="url(#${id}crop)"/></g>`
  if(!original)lettering=`<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 1 0 0 0 0 .87 0 0 0 0 .56 -3 0 0 0 1.94"/></filter></defs><svg x="153" y="13" width="144" height="122" viewBox="107 63 209 181" overflow="hidden"><image href="art/21-22.webp" width="450" height="450" filter="url(#${id})"/></svg><g transform="translate(0 46)">${sub}</g>`
 }else if(w==='moonroom'){
  lettering=`<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 2 0 0 0 -.85"/></filter></defs><svg x="82" y="14" width="286" height="132" viewBox="51 121 348 161" overflow="hidden"><image href="art/27-0.webp" width="450" height="450" filter="url(#${id})"/></svg>`+
   (r.sleeve==='27-0'?`<svg x="94" y="148" width="262" height="48" viewBox="50 310 327 60" overflow="hidden"><image href="art/27-0.webp" width="450" height="450" filter="url(#${id})"/></svg>`:`<g transform="translate(0 52)">${sub}</g>`)
 }else if(w==='zissous'){
  theme='sea'
  lettering=`<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 -4 0 0 2.65"/></filter></defs>
  <svg x="27" y="22" width="396" height="${r.sleeve==='seaside-weekend'?145:82}" viewBox="36 203 378 ${r.sleeve==='seaside-weekend'?139:78}" overflow="hidden"><image href="art/seaside-weekend.webp" width="450" height="450" filter="url(#${id})"/></svg>`+(r.sleeve==='seaside-weekend'?'':`<g transform="translate(0 18)">${sub}</g>`)
 }
 return `<span class="edition ${theme}" aria-hidden="true" style="--edition-ink:${ink}"><svg viewBox="0 0 450 450" focusable="false">${lettering}</svg></span>`
}
function splitTitle(title){
 let words=title.split(' '), best=1
 for(let i=2;i<words.length;i++)if(Math.abs(words.slice(0,i).join(' ').length-title.length/2)<Math.abs(words.slice(0,best).join(' ').length-title.length/2))best=i
 return [words.slice(0,best).join(' '),words.slice(best).join(' ')]
}

const worldLogos={"blackcathedral":["1-2",105,31,90,51,"r"],
"bloomroom":["2-5",8,9,120,84,"r"],
"ciaociaoclub":["4-0",4,2,134,73,"red"],
"cocklesjacal":["5-8",33,60,132,63,"g"],
"copasol":["6-8",27,4,138,58,"g"],
"curtaincall":["7-0",8,26,101,82,"g"],
"deltaxembers":["9-1",26,4,141,82,"g"],
"dimmers":["10-0",36,80,129,35,"r"],
"doubledoublegibbon":["11-31",47,78,106,71,"g"],
"echoecho":["12-20",13,10,80,61,"dark"],
"fireroses":["15-0",12,6,87,67,"r"],
"glowmotion":["17-11",23,4,119,79,"g"],
"goldenwatermelon":["18-0",11,7,57,48,"r"],
"goodevening":["19-13",14,12,173,76,"r"],
"jaguarsounds":["20-1",7,7,76,30,"g"],
"mccabes":["23-1",20,40,136,51,"red"],
"midnightmotorclub":["24-22",20,10,161,49,"g"],
"mirrorservice":["25-4",49,54,103,90,"dark"],
"obibanjos":["28-8",10,4,168,84,"red"],
"palmcourt":["29-2",28,42,99,94,"dark"],
"peoplespeople":["30-0",10,8,101,47,"g"],
"powderroom":["31-5",10,17,180,56,"dark"],
"raisinrebel":["32-0",4,30,127,106,"r"],
"rareaffair":["33-0",92,50,48,36,"red"],
"rolandoheights":["34-7",47,98,106,44,"dark"],
"seashellshed":["35-0",12,7,94,75,"dark"],
"silentalarm":["36-6",12,7,90,42,"ink"],
"sincerelyyours":["38-0",10,8,127,62,"dark"],
"sistersbrothers":["39-1",51,38,101,40,"both"],
"spindoctors":["40-0",23,3,126,91,"dark"],
"thebunker":["41-2",14,12,121,30,"g"],
"thedesertace":["42-28",9,6,98,58,"r"],
"thehideaway":["43-5",30,66,140,65,"g"],
"thehideout":["44-2",16,18,124,89,"g"],
"theindigoroom":["45-0",16,6,161,99,"g"],
"theobservatory":["46-7",40,18,127,44,"r"],
"thesatinpurse":["47-0",4,7,85,52,"r"],
"thesheepsbarber":["48-10",36,19,51,35,"g"],
"thestorkclub":["49-0",8,9,79,70,"r"],
"toritorch":["50-8",12,6,64,35,"g"],
"twicethevice":["51-3",32,41,153,105,"pink"],
"wildthings":["53-0",41,38,119,110,"dark"]}
const mealIndex=new Map(["1-2","1-0","2-5","drive-0","2-7","3-9","3-4","3-0","4-18","4-35","4-33","4-0","5-0","drive-1","drive-2","5-6","5-8","5-39","6-8","6-6","7-8","drive-3","7-0","9-1","9-3","drive-4","10-34","10-29","10-26","drive-5","10-0","10-18","drive-6","10-11","drive-7","11-31","11-27","11-20","11-8","11-5","11-0","12-20","drive-8","12-0","15-4","drive-9","15-0","17-11","drive-10","17-7","drive-11","17-0","18-17","18-0","18-42","18-30","18-23","18-19","18-4","drive-12","drive-13","19-13","19-3","20-18","drive-14","20-20","drive-15","20-17","drive-16","20-4","20-1","21-30","21-27","21-19","21-17","21-15","21-8","21-0","23-12","23-1","24-22","24-0","24-2","25-4","25-22","25-19","27-14","27-11","27-7","27-4","28-8","drive-17","28-4","28-0","29-2","29-8","30-2","30-4","30-0","31-20","31-5","31-10","drive-18","32-41","drive-19","32-24","32-14","32-7","32-11","32-0","33-2","33-0","33-4","33-7","34-44","drive-20","drive-21","drive-22","34-7","drive-23","drive-24","drive-25","35-0","36-8","36-6","drive-26","36-2","36-0","drive-27","38-0","drive-28","38-2","39-280","39-8","39-264","39-1","39-228","drive-29","39-187","39-190","drive-30","drive-31","drive-32","drive-33","drive-34","40-0","41-9","41-5","41-2","drive-35","42-44","42-31","42-28","42-21","42-18","42-13","42-12","43-63","43-41","43-43","43-27","43-24","43-18","drive-36","43-14","43-12","43-5","43-0","43-2","44-19","44-17","drive-37","44-13","drive-38","44-9","44-7","44-5","44-2","44-0","45-8","45-4","drive-39","45-2","45-0","46-7","46-0","47-2","47-1","47-0","48-25","48-22","48-19","drive-40","48-6","48-10","49-2","49-0","49-7","50-8","50-17","50-5","51-5","51-3","drive-41","drive-42","drive-43","drive-44","53-8","53-4","53-0","55-13","drive-45","drive-46"].map((key,i)=>[key,'meals/'+i]))
;['seaside-weekend','3-5','21-22','27-0'].forEach((key,i)=>mealIndex.set(key,'combo-'+(i+1)))
function mealPhoto(r){return mealIndex.get(r.sleeve)||'p'+r.pic}
function filmPhoto(r){
 return `<img alt="" loading="lazy" class="film-shot new-shot" src="${mealPhoto(r)}.webp">${comboArt(r)}`
}
function worldMark(w,id,sub){
 const [s,x,y,width,height,channel]=worldLogos[w]
 const scale=Math.min(360/width,119/height),W=scale*width,H=scale*height
 const masks={blackcathedral:'1.6 0 3 0 -.74',jaguarsounds:'5 0 0 0 -1.38',thedesertace:'5 0 0 0 -1.51',thesatinpurse:'6 0 0 0 -.73',thehideout:'4 2 0 0 -1',curtaincall:'6 0 0 0 -1.55',raisinrebel:'5 0 0 0 -1.95',palmcourt:'-7 0 0 0 4.3',sistersbrothers:'6 -8 4 0 1.04',dimmers:'5 0 0 0 -2.1',wildthings:'0 -7 0 0 2.75'}
 const alpha=masks[w]||{r:'5 0 0 0 -2.1',g:'0 5 0 0 -2.1',red:'5 -5 0 0 -1.28',dark:'0 -6 0 0 3.05',ink:'-3 0 -3 0 2.4',pink:'4 -5 2 0 -1.8',both:'0 0 -6 0 .82'}[channel]
 const paths={cocklesjacal:'M33 60H165V99L142 107L139 123H61L51 101H33Z',dimmers:'M36 80H139V88H165V115H36Z',
 ciaociaoclub:'M4 2H138V30L113 38L117 48L64 61L9 75Z',
 curtaincall:'M8 26H109V60L97 89L30 108H8Z',
 copasol:'M27 4H165V57H88V53L51 62H27Z',
 deltaxembers:'M26 4H141L167 12V51L111 56L59 86H43Z',
 goodevening:'M14 12H187V58L147 54H60L14 89Z',
 obibanjos:'M10 4H178V55L95 70L73 88H10Z',
 powderroom:'M10 30L190 17V57L108 65L67 60L45 73H10Z',
 raisinrebel:'M4 30H123L131 97L34 136H4Z',
 seashellshed:'M12 7H106V54L96 55V77L12 82Z',
 sincerelyyours:'M10 8H137V40H109V70H32V46H10Z',
 spindoctors:'M23 3H149V57H70L37 94H23Z',
 thehideout:'M16 18H140V70L73 75L49 107H16Z',
 wildthings:'M41 38H159V116L57 148H41Z'
 }
 const clip=paths[w]
 const rgb=['blackcathedral','glowmotion','bloomroom','fireroses','goldenwatermelon','twicethevice'].includes(w)?'1 0 0 0 .06 0 1 0 0 .06 0 0 1 0 .04':'0 0 0 0 1 0 0 0 0 .87 0 0 0 0 .58'
 return `<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix values="${rgb} ${alpha}"/></filter>${clip?'<clipPath id="'+id+'c"><path d="'+clip+'"/></clipPath>':''}</defs>
 <svg x="${225-W/2}" y="15" width="${W}" height="${H}" viewBox="${x} ${y} ${width} ${height}" overflow="hidden"><image href="art/${s}.webp" width="200" height="200" filter="url(#${id})" ${clip?'clip-path="url(#'+id+'c)"':''}/></svg><g transform="translate(0 ${H-67})">${sub}</g>`
}

// Weekly supper club. A local Monday anchors each plan, including across DST.
let planning=false,weekly=[],weekStart,autoWeek=true,weekPool=[]
function monday(today=new Date()){
 const d=new Date(today.getFullYear(),today.getMonth(),today.getDate(),12)
 d.setDate(d.getDate()-(d.getDay()+6)%7)
 return d
}
function shiftDay(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12)}
function stamp(d){return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function protein(r){
 const t=key(r.col[7].split(/\n|\(/)[0])
 return Object.entries({poultry:/chicken|turkey|duck|wings|yard bird|pollo|dak galbi/,fish:/fish|salmon|tuna|trout|cod|halibut|ahi|yellowtail|lox|snapper/,shellfish:/shrimp|prawn|clam|lobster|scallop|crab|octopus|pulpo|harbor bucket|cioppino|seafood|mussel/,pork:/pork|chorizo|bacon|ham\b|cider double|samgyeop|lechon|jeyuk|monte cristo|sausage|spare ribs/,beef:/beef|filet|steak|rib|burger|oxtail|brisket|galbi|picanha|tenderloin|wellington|meatball/,lamb:/lamb/,pizza:/pizza|knurl|helix|no rhythm|all lies|noise|untitled/}).find(([,re])=>re.test(t))?.[0]||t
}
function effort(r){return Math.max(0,['Running on Empty',"Let's Keep It Easy","Let's Do It",'I Just Had a Double Espresso'].indexOf(r.col[14].replaceAll('’',"'")))}
function weekOptions(start,records){
 const anchor=shiftDay(start,3),month=months[anchor.getMonth()]
 const eligible=records.filter(r=>r.f[11].includes(month)&&r.col[7]&&guides[r.id])
 const dinner=eligible.filter(r=>r.f[18].includes('Dinner'))
 return dinner.length>=4?dinner:eligible
}
function chooseMeals(start,pool,keep=[]){
 // Replay earlier weeks of the same month so recommendations rotate
 // even on a device that has never opened the planner before.
 const anchor=shiftDay(start,3),recent=new Map()
 let result=[]
 for(let back=Math.floor((anchor.getDate()-1)/7);back>=0;back--){
  result=rankWeek(shiftDay(start,-7*back),pool,back?[]:keep,recent)
  for(const [id,value] of recent)recent.set(id,value*.32)
  for(const r of result)recent.set(r.id,7)
 }
 return result
}
function rankWeek(start,pool,keep,recent){
 const th=shiftDay(start,3),seed=Date.UTC(th.getFullYear(),th.getMonth(),th.getDate())/604800000
 const holiday=th.getMonth()===11&&th.getDate()>=18||th.getMonth()===10&&th.getDate()>=22
 const picked=keep.slice()
 function rank(r){
  const noise=Math.sin((Math.floor(seed)+1)*137.17+(guides[r.id][0]+1)*83.43)*10000
  let points=(noise-Math.floor(noise))*5+(holiday&&r.f[12].includes('Holiday Glow')?3:0)
  points-=recent.get(r.id)||0
  points-=effort(r)*(picked.length<2?1.25:.3)
  for(const p of picked){
   if(p.col[0]===r.col[0])points-=6
   if(protein(p)===protein(r))points-=5
   if(p.f[19][0]===r.f[19][0])points-=1.4
   if(effort(p)===3&&effort(r)===3)points-=1
  }
  return points
 }
 while(picked.length<4){
  const choices=pool.filter(r=>!picked.some(p=>r.id===p.id)).sort((a,b)=>rank(b)-rank(a))
  if(!choices.length)break
  picked.push(choices[0])
 }
 return picked
}
function planKey(){return 'meals-'+stamp(weekStart)}
function loadPlan(){
 if(planSource==='cart'){setCartWeek(weekStart);weekly=cartMeals(weekStart);weekPool=[];syncClubActions();paintPlan();$('roll').disabled=$('random').disabled=$('mobileSurprise').disabled=!weekly.length;return}
 weekPool=weekOptions(weekStart,catalog)
 const ids=read(planKey(),[])
 const kept=Array.isArray(ids)?[...new Set(ids)].map(id=>weekPool.find(r=>r.id===id)).filter(Boolean).slice(0,4):[]
 weekly=chooseMeals(weekStart,weekPool,kept)
 if(!kept.length)weekly.sort((a,b)=>effort(a)-effort(b))
 paintPlan()
}
let planArtwork=artworkViews[0]
function planImage(r){
 return editionImage(r,planArtwork)||(r.sleeve?'art/'+r.sleeve:mealPhoto(r))
}
function openMeal(r){
 setCartWeek(weekStart);syncClubActions()
 detail(r.i,planArtwork,true)
}
function showPlan(open,about=false,trophy=false,transmission=false){
 if(activeSupper)leaveSupperPage(true)
 transmissionView=transmission
 $('transmissions').hidden=!transmission
 $('transmissionsTab').setAttribute('aria-pressed',transmission)
 trophyView=trophy
 $('trophyRoom').hidden=!trophy
 $('supperViews').hidden=trophy||transmission
 $('trophyTab').setAttribute('aria-pressed',trophy)
 $('about').hidden=!about
 $('aboutTab').setAttribute('aria-pressed',about)
 $('aboutDock')?.setAttribute('aria-pressed',about)
 planning=open
 $('planner').hidden=!open
 document.querySelector('.hero').hidden=$('results').hidden=open||about||trophy||transmission
 $('catalogTab').setAttribute('aria-pressed',!open&&!about&&!trophy&&!transmission)
 $('planTab').setAttribute('aria-pressed',open)
 $('browse').setAttribute('aria-pressed',!open&&!about&&!trophy&&!transmission&&!only)
 $('liked').setAttribute('aria-pressed',!open&&!about&&!trophy&&!transmission&&only)
 if(open){if(autoWeek||!weekStart)weekStart=monday();setCartWeek(weekStart);syncClubActions();loadPlan()}
 $('roll').disabled=$('random').disabled=$('mobileSurprise').disabled=!(open?weekly:filtered).length
}
function shortDish(s){return s.split(/\n|\s+\(/)[0].trim()}
function paintPlan(){
 const end=shiftDay(weekStart,6),month=months[shiftDay(weekStart,3).getMonth()]
 const fmt=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric'})
 const current=stamp(monday())===stamp(weekStart),fromCart=planSource==='cart',count=cartSuppers(weekStart).length
 $('planner').innerHTML=`<div class="views plan-source" role="group" aria-label="Meal Prep source"><button data-plan-source="weekly" aria-pressed="${!fromCart}">Weekly picks</button><button data-plan-source="cart" aria-pressed="${fromCart}">From your cart${count?' ('+count+')':''}</button></div>
 <div class="plan-head"><div class="weekbar"><button data-week="-1" aria-label="Previous week">‹</button>
 <strong aria-live="polite">${fmt(weekStart)} – ${fmt(end)}, ${weekYears(weekStart)}</strong>
 <button data-week="1" aria-label="Next week">›</button></div>
 <h1>${fromCart?'Your weekly':current?'This week’s':'Your weekly'} <em>${fromCart?'cart':'suppers'}</em></h1>
 <p>${fromCart?weekly.length+' supper'+(weekly.length===1?'':'s')+' · Weeknight recipes, shopping lists and game plans.':(weekly.length===4?'Four dinners':weekly.length+' available dinners')+' from the '+month+' menu, with Weeknight guides.'}</p>
 ${count>weekly.length&&fromCart?'<p class="cart-notice">Suppers without cooking guides are not included.</p>':''}
 ${current?'':'<button class="under" data-week="0">Back to this week</button>'}
 ${fromCart?'<div class="cart-plan-actions"><button class="under" data-open-cart>Edit cart</button>'+(weekly.length?'<button class="apply" id="weekShop">Weekly shopping list</button>':'')+'</div>':''}</div>
 ${weekly.length?`<div class="views plan-art" role="group" aria-label="Meal Prep artwork">${artworkViews.map(t=>`<button data-edition="${t}" aria-pressed="${planArtwork===t}">${esc($(t).textContent)}</button>`).join('')}</div>
 <div class="mealgrid">${weekly.map((r,j)=>`<article class="mealcard"><button class="card" data-meal="${j}">
 <span class="photo album"><img src="${esc(planImage(r))}.webp" alt=""></span><b class="nightLabel">${fromCart?'Supper':'Night'} ${String(j+1).padStart(2,'0')}</b>
 <span class="world">${esc(r.col[0])}</span><span class="name">${esc(r.col[1])}</span>
 <span class="dish">${esc(shortDish(r.col[7]))}${r.col[6]?' · '+esc(shortDish(r.col[6])):''}</span>${fromCart?'<span class="prep-party">'+adults(r)+' adults'+(familyPlan(r)?' · 2 kids':'')+'</span>':''}</button>
 <div class="mealfoot"><button data-meal="${j}">View supper ↗</button>${!fromCart&&weekPool.length>weekly.length?`<button data-swap="${j}" aria-label="Swap ${esc(r.col[1])}">Swap ⇄</button>`:''}</div>${supperActions(r)}</article>`).join('')}</div>
 ${fromCart?'':'<div class="weeklybar"><button class="apply" id="weekShop">Weekly shopping list</button></div>'}`:fromCart?'<div class="club-empty"><h3>Build your own weekly menu.</h3><p>Add some suppers to this week’s cart to get started.</p><button class="apply" data-explore-club>Explore suppers</button></div>':''}`
}
// The list shortcut follows the selected planner/week, or the current cart
// when opened from another section. Do not silently substitute unrelated meals.
function openShoppingShortcut(){
 if(!planning){
  weekStart=activeCartWeek()
  autoWeek=stamp(weekStart)===stamp(monday())
  planSource=cartSuppers(weekStart).length?'cart':'weekly'
  showPlan(true)
 }
 if(weekly.length)weeklyShop()
 else if(planSource==='cart')openCart()
 else clubToast('No suppers available for this week.')
}
function setupMobileNavigation(){
 const menu=$('mobileNav'),trigger=$('mobileMenu')
 const close=()=>{if(menu.open)menu.close();trigger.setAttribute('aria-expanded','false')}
 trigger.onclick=()=>{
  if(menu.open){close();return}
  menu.showModal();trigger.setAttribute('aria-expanded','true')
 }
 $('closeMobileNav').onclick=close
 menu.addEventListener('close',()=>{if(!menu.open)trigger.setAttribute('aria-expanded','false')})
 menu.onclick=e=>{
  const button=e.target.closest('[data-nav-target]')
  if(button){
   close()
   if(button.dataset.navTarget==='planTab'&&!planning){
    weekStart=activeCartWeek();autoWeek=stamp(weekStart)===stamp(monday())
    planSource=cartSuppers(weekStart).length?'cart':'weekly'
   }
   $(button.dataset.navTarget).click()
   return
  }
  if(e.target===menu){
   const r=menu.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
  }
 }
 $('shoppingButton').onclick=openShoppingShortcut
 matchMedia('(min-width: 761px)').addEventListener('change',e=>{if(e.matches)close()})
}
function setupPlanner(){
 $('aboutTab').onclick=()=>{showPlan(false,true);window.scrollTo(0,0)}
 panel.addEventListener('close',()=>{if(planning&&planSource==='cart')paintPlan()})
 $('planTab').onclick=()=>showPlan(true)
 $('catalogTab').onclick=allSuppers
 $('planner').onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  const d=b.dataset
  if(d.planSource){planSource=d.planSource;if(planSource==='cart')setCartWeek(weekStart);loadPlan();$('planner').querySelector('[data-plan-source="'+d.planSource+'"]').focus({preventScroll:true});return}
  if('openCart'in d){setCartWeek(weekStart);syncClubActions();openCart();return}
  if(d.edition){
   planArtwork=d.edition
   $('planner').querySelectorAll('[data-edition]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b))
   $('planner').querySelectorAll('.mealcard .photo img').forEach((img,i)=>img.src=planImage(weekly[i])+'.webp')
   return
  }
  if(d.week!=null){
   weekStart=+d.week?shiftDay(weekStart,7*Number(d.week)):monday()
   autoWeek=stamp(weekStart)===stamp(monday());setCartWeek(weekStart);syncClubActions();loadPlan()
   $('planner').querySelector('[data-week="'+(+d.week||1)+'"]').focus({preventScroll:true})
  }
  if(d.meal!=null)openMeal(weekly[+d.meal])
  if(d.swap!=null){
   const j=+d.swap,alternatives=weekPool.filter(r=>!weekly.includes(r))
   show('<h2>Swap night 0'+(j+1)+'</h2>',alternatives.map(r=>`<button class="mealpick" data-pick="${r.i}"><img alt="" src="${esc(planImage(r))}.webp"><span><b>${esc(r.col[1])}</b>${esc(shortDish(r.col[7]))}</span></button>`).join(''))
   panel.querySelectorAll('[data-pick]').forEach(btn=>btn.onclick=()=>{
    weekly[j]=catalog[+btn.dataset.pick];save(planKey(),weekly.map(r=>r.id));panel.close();paintPlan()
    $('planner').querySelector('[data-swap="'+j+'"]').focus({preventScroll:true})
   })
  }
  if(b.id==='weekShop')weeklyShop()
 }
 function rollover(){refreshClubPicks();if(planning&&autoWeek&&!panel.open&&stamp(weekStart)!==stamp(monday()))showPlan(true);if(!cartStart&&!panel.open&&lastCartStamp!==stamp(monday()))syncClubActions()}
 window.addEventListener('pageshow',rollover)
 window.addEventListener('focus',rollover)
 document.addEventListener('visibilitychange',rollover)
 setInterval(rollover,60000)
}
async function weeklyShop(){
 const meals=weekly.slice()
 show('<h2>Weekly shopping list</h2>','<p>Loading ingredients…</p>','','weekly-list')
 const target=panel.querySelector('.inner')
 try{
  const sets=await Promise.all(meals.map(async r=>{
   const res=await fetch('weeknight/'+guides[r.id][0]+'.json?v=night1')
   if(!res.ok)throw Error()
   return res.json()
  }))
  if(!target.isConnected)return
  const header=panel.querySelector('.row')
  header.insertAdjacentHTML('beforeend','<div class="aisle-nav"><select aria-label="Jump to grocery section"></select><button type="button" aria-pressed="false">Remaining</button><output></output><progress aria-label="Shopping progress" max="1"></progress></div>')
  const jump=header.querySelector('select'),toggle=header.querySelector('[aria-pressed]')
  const count=meals.every(r=>adults(r)===adults(meals[0]))?adults(meals[0]):null
  target.innerHTML='<div class="party-options">'+partyPicker(meals[0],'weeklyAdults',count)+babyControl()+'</div>'+
   '<p class="weekly-scope">Changes apply to all suppers on this list.</p><div id="weeklyItems"></div>'
  const list=$('weeklyItems')
  const render=()=>renderWeeklyItems(list,meals,sets,header,jump,toggle)
  $('weeklyAdults').onchange=e=>{
   for(const r of meals)setAdults(r,Number(e.target.value))
   render()
  }
  connectBabyControl(render)
  render()
 }catch{target.innerHTML='<p>Couldn’t load the shopping list. Please reopen it to try again.</p>'}
}

function renderWeeklyItems(target,meals,sets,header,jump,toggle){
  const items=[]
  const expanded=target.querySelector('details')?.open
  const groups=Groceries.sections.map(()=>[])
  function item(storage,idx,name,source){
   const id=items.push({storage,idx,name,source,checked:read(storage,[]).includes(idx)})-1
   groups[Groceries.section(name)].push(id)
  }
  const summary=meals.map((r,j)=>{
   const page=weeknightPage(sets[j],1,r),storage='checked-'+guides[r.id][1]+'-'+page.id+(page.scaled?'-'+adults(r):'')
   const kids=familyPlan(r),title=r.col[1]
   let dish='',optional=false
   page.lines.forEach(([h,line],idx)=>{
    if(h){dish=line.replace(/^(Main|Side) · /,'');optional=false;return}
    if(/^0\d\s*\/{1,2}\s+/.test(line))return
    if(/^Optional:$/i.test(line)){optional=true;return}
    item(storage,idx,line,title+' · '+dish+(optional?' · Optional':''))
   })
   if(kids)kids.items.forEach((line,idx)=>item('family-list-'+r.id,idx,line,title+' · Baby Grand · '+(kids.check.includes(idx)?'Check first':'Set aside or top up')))
   return '<li>'+esc(title)+' · '+adults(r)+' adults'+(kids?' + 2 kids · '+esc(kids.name):'')+(sets[j].some(x=>x.adapted)?' · Estimated amounts':'')+'</li>'
  }).join('')
  const collator=new Intl.Collator('en',{sensitivity:'base'})
  target.innerHTML='<details><summary>'+meals.length+' suppers · View servings</summary><ul>'+summary+'</ul></details>'+
   '<p>Checkmarks sync with each Weeknight list. Add quantities for repeated ingredients.</p>'+
   '<p hidden class="all-done">Everything’s checked off. Turn off Remaining to see the full list.</p>'+
   groups.map((ids,i)=>{
    if(!ids.length)return ''
    ids.sort((a,b)=>collator.compare(Groceries.sortName(items[a].name),Groceries.sortName(items[b].name)))
    return '<section data-aisle="'+i+'"><h3 tabindex="-1">'+Groceries.sections[i]+'<small></small></h3>'+
     ids.map(id=>{
      const row=items[id]
      return '<label><input type="checkbox" data-idx="'+id+'" '+(row.checked?'checked':'')+'><span>'+esc(row.name)+'<small>'+esc(row.source)+'</small></span></label>'
     }).join('')+'</section>'
   }).join('')
  if(expanded)target.querySelector('details').open=true
  const boxes=[...target.querySelectorAll('input')]
  header.querySelector('progress').max=boxes.length||1
  function refresh(){
   const remaining=toggle.getAttribute('aria-pressed')==='true'
   const count=boxes.filter(box=>box.checked).length
   header.querySelector('output').textContent=count+' of '+boxes.length+' checked'
   header.querySelector('progress').value=count
   target.querySelector('.all-done').hidden=!remaining||count!==boxes.length
   jump.replaceChildren(new Option('Jump to section…',''),new Option('Back to top','top'))
   for(const section of target.querySelectorAll('section')){
    const rows=section.querySelectorAll('input'),left=section.querySelectorAll('input:not(:checked)').length
    for(const box of rows)box.parentElement.hidden=remaining&&box.checked
    section.hidden=remaining&&!left
    section.querySelector('h3 small').textContent=left?left+' left':'Done'
    const i=section.dataset.aisle
    if(!section.hidden)jump.add(new Option(Groceries.sections[i]+' · '+left+' left',i))
   }
  }
  toggle.onclick=()=>{
   toggle.setAttribute('aria-pressed',toggle.getAttribute('aria-pressed')!=='true')
   refresh()
  }
  jump.onchange=()=>{
   const heading=target.querySelector('[data-aisle="'+jump.value+'"] h3')
   if(heading){
    const top=getComputedStyle(header).position==='sticky'?header.getBoundingClientRect().bottom:panel.getBoundingClientRect().top
    panel.scrollTop+=heading.getBoundingClientRect().top-top-10
    heading.focus({preventScroll:true})
   }else panel.scrollTop=0
   jump.value=''
  }
  target.onchange=e=>{
   const box=e.target
   if(!box.matches('input[data-idx]'))return
   const {storage,idx}=items[box.dataset.idx],checked=new Set(read(storage,[]))
   box.checked?checked.add(idx):checked.delete(idx)
   save(storage,[...checked])
   refresh()
   if(box.parentElement.hidden){
    const next=boxes.slice(boxes.indexOf(box)+1).find(el=>!el.checked)
    ;(next||toggle).focus({preventScroll:true})
   }
  }
  refresh()

}

// World pages keep local artwork choices until a new world or edition is selected.
let currentWorld=-1,worldReturn=null
const individual=new Map()
const worldPalettes=[
 ['173e34','ed512e','ffb92a','42b6ac'],['331644','fc4085','ffbb54','9f76fc'],
 ['12334d','ed5934','ffbb4a','66d5d1'],['612036','f37870','ffc357','ffa6ad'],
 ['482b22','df532b','f4a52e','9aa960'],['06464b','fd7140','fbc838','67d8bb']
]
function worldColors(i){
 const groups=[[],[0,16,24,26,35,44],[11,22,23,30,34,40,45,50,54],[1,3,6,14,31,32,46],[8,18,27,29,39,42,43,47,49],[2,4,5,10,19,20,37,41,52]]
 const palette=i===46?['340e25','ff487c','ffca83','ed83ae']:worldPalettes[Math.max(0,groups.findIndex(g=>g.includes(i)))]
 return palette.map((c,j)=>'--tone'+j+':#'+c).join(';')
}
const worldStripes=`<svg class="swoop" aria-hidden="true" viewBox="0 0 300 300" preserveAspectRatio="none">
${[1,2,3].map((n,i)=>`<path d="M-20 340 Q60 302 140 185 T340 30" fill="none" stroke="var(--tone${n})" stroke-width="18" transform="translate(${i*13} ${i*17})"/>`).join('')}
<path fill="var(--tone2)" d="M118 45 Q122 91 158 95 Q122 99 118 145 Q114 99 78 95 Q114 91 118 45 M172 32 Q174 54 192 56 Q174 58 172 80 Q170 58 152 56 Q170 54 172 32"/></svg>`
function worldCard(r){
 const title=esc(r.col[1])
 return `<article class="world-card">${artCarousel(r)}
 <button class="card" data-open="${r.i}"><span class="world">${esc(r.col[0])}</span><span class="name">${title}</span>${cardMenuSummary(r)}</button>
 ${supperActions(r)}</article>`
}
function artCarousel(r,zoom=false){
 const title=esc(r.col[1]),labels=artworkViews.map(id=>esc($(id).textContent))
 const slides=artworkViews.map((view,j)=>{
  const src=editionImage(r,view)||'art/'+r.sleeve
  const action=zoom?'data-zoom="'+src+'"':'data-open="'+r.i+'"'
  return '<button '+action+' tabindex="-1" aria-label="'+(zoom?'Enlarge ':'Open ')+title+' · '+labels[j]+'"><img alt="" loading="lazy" draggable="false" src="'+src+'.webp"></button>'
 }).join('')
 const arrow=(step,name)=>'<button class="step" data-step="'+step+'" aria-label="'+name+' artwork for '+title+'"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="'+(step<0?'M12 4l-6 6 6 6':'M8 4l6 6-6 6')+'"/></svg></button>'
 const dots=labels.map((v,j)=>'<button title="'+v+'" aria-label="'+v+' for '+title+'" data-slide="'+j+'"></button>').join('')
 return '<div class="reel" data-row="'+r.i+'" role="group" aria-label="'+title+' artwork">'+slides+'</div><div class="pips" role="group" aria-label="Choose artwork for '+title+'">'+arrow(-1,'Previous')+dots+arrow(1,'Next')+'</div>'+(zoom?'<div class="art-label" aria-live="polite"></div>':'')
}
function bindReel(reel,initial,plan=false){
 const r=catalog[reel.dataset.row],bar=reel.nextElementSibling,dots=[...bar.querySelectorAll('[data-slide]')]
 const caption=bar.nextElementSibling?.matches('.art-label')?bar.nextElementSibling:null
 let active=-1
 function mark(j){
  if(j<0||j>=dots.length||active===j)return
  active=j
  dots.forEach((dot,k)=>{
   dot.setAttribute('aria-pressed',j===k)
   reel.children[k].tabIndex=caption&&j===k?0:-1
  })
  if(caption)caption.textContent=dots[j].title
  if(plan)return
  if(artworkViews[j]===mode)individual.delete(r.id)
  else individual.set(r.id,artworkViews[j])
  if(caption)document.querySelectorAll('#grid .reel[data-row="'+r.i+'"],#homeCollections .reel[data-row="'+r.i+'"]').forEach(other=>other.showArt?.(j))
 }
 function jump(index){
  const j=(index+dots.length)%dots.length
  reel.scrollLeft=j*reel.clientWidth
  mark(j)
 }
 reel.showArt=jump
 jump(artworkViews.indexOf(initial||individual.get(r.id)||mode))
 bar.onclick=e=>{
  const b=e.target.closest('button')
  if(b)jump(b.dataset.step?active+Number(b.dataset.step):Number(b.dataset.slide))
 }
 bar.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  jump(active+(e.key==='ArrowLeft'?-1:1))
  dots[active].focus({preventScroll:true})
 }
 reel.onscroll=()=>{if(reel.clientWidth)mark(Math.round(reel.scrollLeft/reel.clientWidth))}
 reel.onclick=e=>{const b=e.target.closest('button');if(b)mark([...reel.children].indexOf(b))}
}

// The record shop uses the same catalog keys and sleeve files as the supper cards.
const transmissionFamilies={
 'Rock & Metal':/rock|metal|punk|grunge|shoegaze|emo|psychobilly|rockabilly|new wave|post-punk|hardcore|heavy psych/i,
 'Indie & Alternative':/indie|alternative|bedroom|lo-fi|shoegaze|slacker|twee|jangle|college rock|dream pop|neo-psychedelia/i,
 'Psychedelic':/psych|acid rock|fuzz rock|krautrock|raga rock/i,
 'Soul & R&B':/soul|r&b|rhythm & blues|motown|doo.wop|gospel|neo.soul/i,
 'Dance & Electronic':/dance|disco|house|techno|electro|edm|trance|UK garage|breakbeat|ambient|downtempo|drum & bass|synth|future bass|trip.hop|chillout|electronica|chillwave|indietronica|braindance|hi-nrg|balearic/i,
 'Jazz & Lounge':/jazz|swing|big band|lounge|exotica|easy listening|crooner|vocal standards|cabaret|bossa|torch songs|space.age pop|library music|bachelor pad/i,
 'Pop':/pop|bubblegum|girl groups|teen beat|indie pop|soft rock|brill building/i,
 'Country & Americana':/country|americana|folk|bluegrass|honky.tonk|western|alt.country|singer.songwriter|roots rock/i,
 'Hip-Hop & Rap':/hip.hop|rap|boom bap|trap|chillhop|jazzhop|g-funk/i,
 'Latin & Global':/latin|salsa|mambo|bolero|cumbia|samba|bossa|reggae|dub|ska|afro|tropical|merengue|worldbeat|city pop|k.pop|j.pop|flamenco|arab|bhangra|desi|highlife|afrobeat|zouk|soukous|brazil|polynesian|hawaiian|tiki|tropicália|mpb|cha-cha|boogaloo|caribbean|māori|anatolian|middle eastern/i,
 'Blues & Roots':/blues|oldies|rhythm & blues|gospel|rockabilly|roots/i,
 'Funk & Disco':/funk|disco|boogie|groove/i,
 'Holiday':/christmas|holiday|halloween|seasonal/i
}
// Record-crate buttons: broad music styles in the club's own illustrated badge language.
const transmissionMoods=[
 {id:'disco',title:'Disco Fever',subtitle:'Funk & disco',families:['Funk & Disco'],paper:'#a83a2b',ink:'#fff1d6',trim:'#edb84a',art:'<path d="M32 8v7M15 32a17 17 0 0 0 34 0 17 17 0 0 0-34 0Z"/><path d="M15 32h34M18 23h28M18 41h28M32 15v34M32 15c-12 7-12 27 0 34m0-34c12 7 12 27 0 34"/><path d="M9 14v7m-3.5-3.5h7M53 11v7m-3.5-3.5h7M52 48v7m-3.5-3.5h7" stroke-width="1.5"/>'},
 {id:'cocktails',title:'Cocktail Hour',subtitle:'Jazz & lounge',families:['Jazz & Lounge'],paper:'#efb94c',ink:'#173f35',trim:'#fff1d6',art:'<path d="M13 19h38L32 40 13 19Z M32 40v11m-10 0h20M17 24h30M40 20l9-11"/><circle cx="45" cy="13" r="4" fill="currentColor" stroke="none"/><path d="M13 10v8m-4-4h8M51 36v8m-4-4h8" stroke-width="1.5"/>'},
 {id:'afterhours',title:'After Hours',subtitle:'Dance & electronic',families:['Dance & Electronic'],paper:'#173f35',ink:'#f8e5b9',trim:'#d69b36',art:'<path d="M11 35h5l5-14 7 26 7-34 7 28 5-13h6"/><path d="M10 18h8m28 30h8M45 15l4-4m-4 4 4 4m-4-4h8M15 51l4-4m-4 4 4 4m-4-4h-8" stroke-width="1.4"/>'},
 {id:'blockparty',title:'Block Party',subtitle:'Hip-hop & rap',families:['Hip-Hop & Rap'],paper:'#b9643b',ink:'#fff1d6',trim:'#f4c775',art:'<rect x="11" y="23" width="42" height="28" rx="4"/><path d="M19 23v-7h26v7M17 29h30M17 31v-2m30 2v-2"/><circle cx="22" cy="41" r="7"/><circle cx="42" cy="41" r="7"/><circle cx="22" cy="41" r="2" fill="currentColor"/><circle cx="42" cy="41" r="2" fill="currentColor"/><path d="M30 36h4m-4 5h4m-4 5h4"/>'},
 {id:'rock',title:'Rock On',subtitle:'Rock & metal',families:['Rock & Metal'],paper:'#173f35',ink:'#ffebc1',trim:'#e8ad45',art:'<path d="M35 10 15 35h15l-3 19 23-29H34l1-15Z" fill="currentColor" stroke="none"/><path d="M10 22l8-5m27 29 8-5M10 41h8M46 17h8" stroke-width="1.6"/>'},
 {id:'soul',title:'Soul Train',subtitle:'Soul & R&B',families:['Soul & R&B'],paper:'#f6dfb0',ink:'#a83a2b',trim:'#d69b36',art:'<path d="M32 49 13 31c-9-10 5-22 19-6 14-16 28-4 19 6L32 49Z" fill="currentColor" stroke="none"/><path d="M11 12v8m-4-4h8M53 11v8m-4-4h8M11 47v8m-4-4h8M53 47v8m-4-4h8" stroke-width="1.4"/><path d="M21 30c-2-3 0-6 3-6" stroke="#f6dfb0"/>'},
 {id:'indie',title:'Indie Nights',subtitle:'Indie & alternative',families:['Indie & Alternative'],paper:'#d9dfbf',ink:'#173f35',trim:'#8b9c65',art:'<rect x="10" y="18" width="44" height="30" rx="4"/><rect x="17" y="25" width="30" height="12" rx="4"/><circle cx="23" cy="31" r="3"/><circle cx="41" cy="31" r="3"/><path d="M26 31h12M19 48l4-8h18l4 8M11 14h42"/>'},
 {id:'psych',title:'Far Out',subtitle:'Psychedelic',families:['Psychedelic'],paper:'#b9643b',ink:'#ffefd3',trim:'#f4c775',art:'<path d="M32 32c-4-10-15-3-11 5 6 13 27 8 28-6 1-17-22-22-34-11-13 12-5 31 9 36"/><path d="M26 31c-1-4 4-7 8-5 6 3 3 10-1 11"/><path d="M48 9v8m-4-4h8M53 45v7m-3.5-3.5h7" stroke-width="1.6"/>'},
 {id:'roadhouse',title:'Roadhouse',subtitle:'Country & blues',families:['Country & Americana','Blues & Roots'],paper:'#efb94c',ink:'#173f35',trim:'#ffefc9',art:'<path d="M12 37c8 2 13-7 15-19l5 4 5-4c2 12 7 21 15 19v5c-11 6-29 6-40 0Z"/><path d="M25 27c4 3 10 3 14 0M12 37c11 5 29 5 40 0"/><path d="M16 10l5 4-5 4m32-8-5 4 5 4" stroke-width="1.5"/>'},
 {id:'jetset',title:'Jet Set',subtitle:'Latin & global',families:['Latin & Global'],paper:'#d9dfbf',ink:'#173f35',trim:'#8b9c65',art:'<circle cx="32" cy="32" r="19"/><path d="M13 32h38M17 22h30M17 42h30M32 13v38M32 13c-14 9-14 29 0 38m0-38c14 9 14 29 0 38"/><path d="M10 14l4-4m36 44 4-4" stroke-width="1.5"/>'},
 {id:'pop',title:'Radio Days',subtitle:'Pop & soft rock',families:['Pop'],paper:'#a83a2b',ink:'#fff1d6',trim:'#edb84a',art:'<rect x="12" y="19" width="40" height="31" rx="5"/><path d="M15 19 44 9m-25 17h26v8H19Zm3 16h17m-17 4h17"/><circle cx="45" cy="42" r="2.5" fill="currentColor" stroke="none"/><path d="M22 30h3m4 0h3m4 0h3" stroke-width="1.5"/>'},
 {id:'holiday',title:'Holiday Party',subtitle:'Festive favorites',families:['Holiday'],paper:'#173f35',ink:'#ffebc1',trim:'#e8ad45',art:'<path d="M32 11v5m-5 0h10l3 5c12 5 12 22 0 28-13 6-27-3-24-15 1-6 4-11 11-13Z"/><path d="M18 31h28M18 40h28m-21-8 7 7 7-7M9 13v8m-4-4h8M52 14v8m-4-4h8" stroke-width="1.5"/>'}
]
function transmissionMoodMatch(r,mood){return transmissionGroups(r).some(g=>mood.families.includes(g))}
function transmissionMoodBadge(m){return `<svg class="occasionEmblem" viewBox="0 0 64 64" aria-hidden="true" focusable="false" style="color:${m.ink}"><circle cx="32" cy="32" r="30.5" fill="${m.paper}" stroke="${m.ink}" stroke-width="1.1"/><circle cx="32" cy="32" r="27.1" fill="none" stroke="${m.trim}" stroke-width="1.3"/><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${m.art}</g></svg>`}
function renderTransmissionMoods(all){
 $('transmissionMoods').innerHTML=transmissionMoods.map(m=>{
 const count=all.filter(r=>transmissionMoodMatch(r,m)).length
 return `<button class="occasionCard transmission-mood" type="button" data-transmission-mood="${m.id}" aria-pressed="false" title="${esc(m.subtitle)} · ${count} transmissions" ${count?'':'disabled'}>${transmissionMoodBadge(m)}<span class="occasionLabel"><strong>${esc(m.title)}</strong><small>${esc(m.subtitle)}</small></span></button>`
 }).join('')
}
function expandTransmissionMoods(expanded){
 $('transmissionMoods').classList.toggle('expanded',expanded)
 $('transmissionMoodMore').setAttribute('aria-expanded',String(expanded))
 $('transmissionMoodMore').textContent=expanded?'Fewer vibes −':'More vibes +'
}
function updateTransmissionMoods(genre){
 for(const b of $('transmissionMoods').querySelectorAll('[data-transmission-mood]'))b.setAttribute('aria-pressed',String(genre==='mood:'+b.dataset.transmissionMood))
 if(transmissionMoods.findIndex(m=>genre==='mood:'+m.id)>=6)expandTransmissionMoods(true)
}
function transmissionTags(r){return transmissionNotes[r.id]?.notes||[]}
function transmissionGroups(r){return Object.entries(transmissionFamilies).filter(([_,re])=>transmissionTags(r).some(t=>re.test(t))).map(([name])=>name)}
function transmissionCatalog(){return catalog.filter(r=>r.sleeve&&/^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]{22}(?:\?[^\s]*)?$/.test(r.playlist||''))}
function transmissionCard(r){
 const [destination,title]=r.col,notes=transmissionTags(r),record=transmissionNotes[r.id]
 return '<article class="transmission-card"><a class="record-link" href="'+esc(r.playlist)+'" target="_blank" rel="noopener noreferrer" aria-label="Listen to '+esc(title)+' on Spotify (opens in a new tab)"><img src="art/'+esc(r.sleeve)+'.webp" alt="'+esc(destination+' – '+title+' record sleeve')+'" loading="lazy" width="640" height="640"><span class="record-play" aria-hidden="true">▶</span></a>'+
 '<div class="record-copy"><span class="world">'+esc(destination)+'</span><h2>'+esc(title)+'</h2><p class="record-notes">'+(notes.length?notes.map(esc).join(' <span class="menu-spark" aria-hidden="true">✦</span> '):'Soundtrack notes not printed on sleeve')+'</p>'+(record?.source==='field-notes'?'<small class="record-note-source">Genre from field notes</small>':record?.source==='playlist-style'?'<small class="record-note-source">Genre inferred from playlist</small>':'')+'<div class="record-actions"><a href="'+esc(r.playlist)+'" target="_blank" rel="noopener noreferrer" aria-label="Listen to '+esc(title)+' on Spotify (opens in a new tab)">▶ Spotify</a><button type="button" data-open="'+r.i+'" aria-label="View '+esc(title)+' supper">View supper →</button></div></div></article>'
}
function paintTransmissions(reset=true){
 if(reset)transmissionLimit=48
 const query=key($('transmissionSearch').value),genre=$('transmissionGenre').value,all=transmissionCatalog()
 const mood=transmissionMoods.find(m=>genre==='mood:'+m.id)
 const filteredRecords=all.filter(r=>(!genre||(mood?transmissionMoodMatch(r,mood):genre.startsWith('family:')?transmissionGroups(r).includes(genre.slice(7)):transmissionTags(r).includes(genre)))&&(!query||query.split(' ').every(word=>key([...r.col.slice(0,2),...transmissionTags(r)].join(' ')).includes(word))))
 $('transmissionCount').textContent=filteredRecords.length+' transmission'+(filteredRecords.length===1?'':'s')+(filteredRecords.length!==all.length?' of '+all.length:'')
 $('transmissionGrid').innerHTML=filteredRecords.slice(0,transmissionLimit).map(transmissionCard).join('')||'<div class="transmission-empty"><h2>No records in this crate.</h2><p>Try another genre or a different search.</p><button type="button" id="transmissionEmptyClear" class="under">Clear filters</button></div>'
 $('transmissionEmptyClear')?.addEventListener('click',clearTransmissionFilters)
 $('transmissionMore').hidden=filteredRecords.length<=transmissionLimit
 $('transmissionClear').hidden=!query&&!genre
 updateTransmissionMoods(genre)
}
function clearTransmissionFilters(){$('transmissionSearch').value='';$('transmissionGenre').value='';paintTransmissions()}
function populateTransmissionGenres(){
 const all=transmissionCatalog(),frequency=new Map()
 for(const r of all)for(const tag of transmissionTags(r))frequency.set(tag,(frequency.get(tag)||0)+1)
 const genres=[...frequency].filter(([_,n])=>n>=3).map(([tag])=>tag).sort((a,b)=>a.localeCompare(b))
 const groups=Object.keys(transmissionFamilies).filter(g=>all.some(r=>transmissionGroups(r).includes(g)))
 const prior=$('transmissionGenre').value
 $('transmissionGenre').innerHTML='<option value="">All music</option><optgroup label="Featured vibes">'+transmissionMoods.filter(m=>all.some(r=>transmissionMoodMatch(r,m))).map(m=>'<option value="mood:'+m.id+'">'+esc(m.title)+'</option>').join('')+'</optgroup><optgroup label="Music types">'+groups.map(g=>'<option value="family:'+esc(g)+'">'+esc(g)+'</option>').join('')+'</optgroup><optgroup label="Popular subgenres">'+genres.map(g=>'<option value="'+esc(g)+'">'+esc(g)+'</option>').join('')+'</optgroup>'
 if([...$('transmissionGenre').options].some(o=>o.value===prior))$('transmissionGenre').value=prior
 renderTransmissionMoods(all)
}
function showTransmissions(){
 if(panel.open)panel.close()
 showPlan(false,false,false,true)
 populateTransmissionGenres()
 paintTransmissions()
 window.scrollTo(0,0)
}
function setupTransmissions(){
 $('transmissionsTab').onclick=showTransmissions
 $('transmissionSearch').oninput=()=>paintTransmissions()
 $('transmissionGenre').onchange=()=>paintTransmissions()
 $('transmissionClear').onclick=clearTransmissionFilters
 $('transmissionMoods').onclick=e=>{const b=e.target.closest('[data-transmission-mood]');if(!b||b.disabled)return;const value='mood:'+b.dataset.transmissionMood;$('transmissionGenre').value=$('transmissionGenre').value===value?'':value;paintTransmissions()}
 $('transmissionMoodMore').onclick=()=>expandTransmissionMoods($('transmissionMoodMore').getAttribute('aria-expanded')!=='true')
 $('transmissionMore').onclick=()=>{transmissionLimit+=48;paintTransmissions(false)}
 fetch('transmissions.json?v=holiday223').then(r=>{if(!r.ok)throw Error('Unable to read soundtrack notes');return r.json()}).then(data=>{transmissionNotes=data;if(transmissionView){populateTransmissionGenres();paintTransmissions()}}).catch(()=>{})
}

