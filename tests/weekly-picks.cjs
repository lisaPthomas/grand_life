const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const app=fs.readFileSync('dist/app.js','utf8')
const source=JSON.parse(fs.readFileSync('dist/data.json'))
const guides=JSON.parse(fs.readFileSync('dist/guides.json'))
const els={}
const el=id=>els[id]??={open:false,hidden:true,textContent:id,innerHTML:'',setAttribute(){},addEventListener(){},close(){this.open=false},showModal(){this.open=true},click(){this.onclick?.()},querySelector:()=>({focus(){}})}
const ctx=vm.createContext({
 source,guides,console,$:el,panel:el('panel'),
 window:{addEventListener(){}},document:{addEventListener(){}},setInterval(){},matchMedia:()=>({addEventListener(){}}),
})
const run=s=>vm.runInContext(s,ctx)
const slice=(a,b)=>run(app.slice(app.indexOf(a),app.indexOf(b)))
slice('const esc=','const read=')
slice('function csv(','const artworkViews=')
run(`let catalog=source.rows.slice(1).map((r,i)=>({col:r.map(s=>s.trim()),id:r[0].trim()+"|"+r[1].trim(),i,f:Object.fromEntries(Object.keys(names).map(k=>[k,tags(r[k])]))}))
let planSource='weekly',cart=[],active,events=[]
const artworkViews=['food','illustrated','covers'],read=()=>[],activeCartWeek=()=>active,cartSuppers=()=>cart,cartMeals=()=>cart
const setCartWeek=d=>{active=d},syncClubActions=()=>{},weekYears=d=>d.getFullYear(),editionImage=()=>'',mealPhoto=()=>'photo',supperActions=()=>'',allSuppers=()=>{planning=false},adults=()=>4,familyPlan=()=>false
const weeklyShop=()=>events.push('shopping'),openCart=()=>events.push('cart'),clubToast=()=>events.push('unavailable')
function showPlan(open){planning=open;if(open){if(autoWeek||!weekStart)weekStart=monday();loadPlan()}}
`)
slice('let planning=false,weekly=[]','function showPlan(')
slice('function shortDish(','async function weeklyShop(')
run('setupPlanner();setupMobileNavigation()')
const assertPicks=()=>{
 assert.equal(run('planSource'),'weekly')
 assert.equal(run('weekly.length'),4)
 assert.equal((els.planner.innerHTML.match(/class="mealcard"/g)||[]).length,4)
 assert.match(els.planner.innerHTML,/data-plan-source="weekly" aria-pressed="true"/)
 assert.match(els.planner.innerHTML,/Weekly shopping list/)
}
el('planTab').click()
assertPicks()
// Re-enter through the desktop tab after visiting an empty cart.
el('planner').onclick({target:{closest:()=>({dataset:{planSource:'cart'}})}})
assert.equal(run('weekly.length'),0)
assert.match(els.planner.innerHTML,/See weekly picks/)
el('catalogTab').click()
el('planTab').click()
assertPicks()
// The hamburger must use exactly the same weekly-picks default even with
// cart suppers and a different active cart week.
run('cart=catalog.filter(r=>guides[r.id]).slice(0,2);planSource="cart";planning=false;active=shiftDay(monday(),7);weekStart=active;autoWeek=false')
el('mobileMenu').click()
el('mobileNav').onclick({target:{closest:()=>({dataset:{navTarget:'planTab'}})}})
assertPicks()
assert.equal(run('stamp(weekStart)'),run('stamp(monday())'))
assert.equal(el('mobileNav').open,false)
// Explicit cart prep stays available, and shopping honors its selected source.
el('planner').onclick({target:{closest:()=>({dataset:{planSource:'cart'}})}})
assert.equal(run('weekly.length'),2)
assert.match(els.planner.innerHTML,/data-plan-source="cart" aria-pressed="true"/)
el('shoppingButton').click()
assert.equal(run('planSource'),'cart')
assert.equal(run('events.at(-1)'),'shopping')
// In the planner, changing source should retain the selected future week.
run('weekStart=shiftDay(monday(),7);autoWeek=false')
el('planTab').click()
assertPicks()
assert.equal(run('stamp(weekStart)'),run('stamp(shiftDay(monday(),7))'))
// All dates through 2027 (including December/January rollover) produce
// four distinct suggestions from the month's guided, main-course suppers.
const result=run(`(()=>{let count=0;for(let start=monday(new Date(2026,11,30));start<=new Date(2027,11,31,12);start=shiftDay(start,7)){
 const pool=weekOptions(start,catalog),picks=chooseMeals(start,pool),month=months[shiftDay(start,3).getMonth()]
 if(picks.length!==4||new Set(picks.map(r=>r.id)).size!==4||picks.some(r=>!guides[r.id]||!r.f[11].includes(month)))throw Error('Incomplete weekly picks: '+stamp(start))
 count++
}return count})()`)
console.log('Weekly Picks restored on desktop, hamburger and cart return; explicit cart and shopping remain intact. Verified four seasonal guided suppers for '+result+' weeks.')
