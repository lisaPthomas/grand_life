const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const app=fs.readFileSync('dist/app.js','utf8'),html=fs.readFileSync('dist/index.html','utf8'),css=fs.readFileSync('dist/style.css','utf8')
const els=new Map(),classes=new Set(),rootStyle={}
function el(id){
 if(!els.has(id))els.set(id,{id,hidden:false,value:'',textContent:'',innerHTML:'',offsetHeight:54,contains:e=>e?.id?.startsWith('sticky'),classList:{toggle:(c,v)=>v?classes.add(c):classes.delete(c)},setAttribute:(k,v)=>{el(id)[k]=v},style:{setProperty:(k,v)=>{el(id)[k]=v}}})
 return els.get(id)
}
let desktop=true,reduced=false,barBottom=400
el('bar').getBoundingClientRect=()=>({bottom:barBottom})
Object.defineProperty(el('siteMasthead'),'offsetHeight',{get:()=>classes.has('is-compact')?66:139})
el('stickySearch').hidden=true
const track={getBoundingClientRect:()=>({top:200,bottom:450,height:250}),style:{setProperty:(k,v)=>{track[k]=v}}}
el('homeCollections').querySelectorAll=()=>[track]
const context=vm.createContext({$:el,q:el('q'),document:{activeElement:null,documentElement:{style:{setProperty:(k,v)=>{rootStyle[k]=v}}}},window:{scrollY:0,innerHeight:900},matchMedia:q=>({matches:q.includes('min-width')?desktop:reduced}),requestAnimationFrame:()=>1,planning:false,chosen:{18:['Dinner'],19:['Italian']},activeCollection:'date',icon:()=>'<svg/>',console})
for(const id of ['stickySearch','stickySearchForm','stickyQuery','stickyFind','stickyMatches','stickyRefine'])assert(html.includes('id="'+id+'"'))
assert(html.includes('id="stickySearch" hidden'))
vm.runInContext(app.slice(app.indexOf('let stickyFrame='),app.indexOf('async function init()')),context)
const paint=()=>vm.runInContext('paintStickyBrowse()',context)
paint();assert(el('stickySearch').hidden);assert(!classes.has('is-compact'));assert.equal(rootStyle['--sticky-offset'],'0px')
context.window.scrollY=130;barBottom=300;paint();assert(classes.has('is-compact'));assert(el('stickySearch').hidden);assert.equal(rootStyle['--sticky-offset'],'66px')
barBottom=0;paint();assert(!el('stickySearch').hidden);assert.equal(rootStyle['--sticky-offset'],'120px');assert(track['--scene-drift'])
el('q').value='pasta';vm.runInContext('updateCompactSearch(4)',context)
assert.equal(el('stickyQuery').value,'pasta');assert.equal(el('stickyMatches').textContent,'4 suppers');assert(el('stickyRefine')['aria-label'].includes('3 selected'))
desktop=false;paint();assert(!classes.has('is-compact'));assert(!el('stickySearch').hidden);assert.equal(rootStyle['--sticky-offset'],'54px')
barBottom=300;paint();assert(el('stickySearch').hidden);assert.equal(rootStyle['--sticky-offset'],'0px')
barBottom=0;paint();el('results').hidden=true;paint();assert(el('stickySearch').hidden)
el('results').hidden=false;desktop=true;reduced=true;delete track['--scene-drift'];paint();assert.equal(track['--scene-drift'],undefined)
assert(css.includes('prefers-reduced-motion:reduce'));assert(css.includes('#worldNav:not([hidden]){top:var(--sticky-offset)}'))
console.log('Sticky masthead, responsive search rail, live count, active filters, view switch, scroll offsets and reduced-motion logic verified.')
// Chapter stacking must track the measured dimensions of dynamic artwork and map content.
const observed=[]
const measured=[{getBoundingClientRect:()=>({height:724.2}),style:{setProperty(k,v){this[k]=v}}},{getBoundingClientRect:()=>({height:434}),style:{setProperty(k,v){this[k]=v}}}]
el('chapterStack').querySelectorAll=()=>measured
context.ResizeObserver=class{constructor(callback){this.callback=callback}observe(target){observed.push(target);this.callback([{target}])}}
vm.runInContext('setupChapterStack()',context)
assert.deepEqual(observed,measured)
assert.equal(measured[0].style['--layer-height'],'725px')
assert.equal(measured[1].style['--layer-height'],'434px')
assert(css.includes('100dvh - var(--layer-height) - var(--layer-bottom)'))
assert(css.includes('#holidayLead,#atlasMount{position:sticky'))
assert(css.includes('#chapterStack:has(:focus-visible)'))
assert(css.includes('#chapterStack .storyChapter,#chapterStack #holidayLead,#chapterStack #atlasMount{position:relative;top:auto}'))
console.log('Measured chapter stacking, desktop pinning, keyboard and reduced-motion fallbacks verified.')
