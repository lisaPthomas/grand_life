const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync('dist/index.html','utf8'),app=fs.readFileSync('dist/app.js','utf8'),css=fs.readFileSync('dist/style.css','utf8')
const header=html.match(/<header>[\s\S]*?<\/header>/)[0]
const menu=html.match(/<dialog id="mobileNav"[\s\S]*?<\/dialog>/)[0]
assert.doesNotMatch(html,/Collection settings|id="(?:source|manage)"/)
assert.doesNotMatch(app,/\$\('source'\)\.onclick|\$\('manage'\)\.onclick/)
for(const id of ['mobileMenu','shoppingButton','cartButton','trophyTab']) assert.match(header,new RegExp('id="'+id+'"'))
for(const target of ['browse','worlds','saved','cartButton','planTab','shoppingButton','trophyTab','random','aboutTab']){
 assert.match(menu,new RegExp('data-nav-target="'+target+'"'))
 assert.match(html,new RegExp('id="'+target+'"'))
}
assert.match(header,/id="shoppingButton" data-i="shopping"/)
assert.match(menu,/data-nav-target="shoppingButton" data-i="shopping"/)
assert.match(app,/shopping:'M4 7h16l1 14H3L4 7Z/)
assert.match(header,/aria-controls="mobileNav" aria-expanded="false"/)
assert.match(css,/header #cartButton\{grid-area:1\/5\}/)
assert.match(css,/header #mobileMenu,header #shoppingButton,header #trophyTab,header #cartButton\{\s*display:flex/)
assert.match(html,/id="supperPage" hidden aria-labelledby="supperTitle"/)
assert.match(app,/supper-page-grid/)
assert.match(app,/supperActions\(r,true\)\+soundtrack/)
const ctx=vm.createContext({})
const run=s=>vm.runInContext(s,ctx)
run(`let planning=false,weekStart=null,autoWeek=true,planSource='weekly',active='next',cart=[],weekly=[],events=[]
const activeCartWeek=()=>active,stamp=x=>x,monday=()=>'this'
const cartSuppers=()=>cart,showPlan=()=>{planning=true;events.push('plan:'+planSource+':'+weekStart)}
const weeklyShop=()=>events.push('shopping'),openCart=()=>events.push('cart'),clubToast=()=>events.push('unavailable')`)
run(app.slice(app.indexOf('function openShoppingShortcut('),app.indexOf('function setupMobileNavigation(')))
run('cart=[1];weekly=[1];openShoppingShortcut()')
assert.deepEqual(Array.from(run('events')),['plan:cart:next','shopping'])
assert.equal(run('autoWeek'),false)
run("planning=false;events=[];cart=[];weekly=[1];active='this';openShoppingShortcut()")
assert.deepEqual(Array.from(run('events')),['plan:weekly:this','shopping'])
assert.equal(run('autoWeek'),true)
run("events=[];cart=[1];planning=true;planSource='weekly';openShoppingShortcut()")
assert.deepEqual(Array.from(run('events')),['shopping'])
run("events=[];planning=false;weekly=[];openShoppingShortcut()")
assert.deepEqual(Array.from(run('events')),['plan:cart:this','cart'])
console.log('Removed settings entry points; mobile menu and cart/list shortcuts; shopping follows selected week/source, existing planner, and cart availability.')
