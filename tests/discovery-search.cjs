const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const app=fs.readFileSync('dist/app.js','utf8'),html=fs.readFileSync('dist/index.html','utf8')
const source=JSON.parse(fs.readFileSync('dist/data.json'))
const art=JSON.parse(fs.readFileSync('dist/art.json')),pics=JSON.parse(fs.readFileSync('dist/pics.json'))
// Run the actual app's parser, setup, collection predicates and matching logic.
const ctx=vm.createContext({source,art,pics,q:{value:''},console,Date,read:(k,d)=>d,save:()=>true})
vm.runInContext(app.slice(app.indexOf('const esc='),app.indexOf('const read=')),ctx)
vm.runInContext(app.slice(app.indexOf('function csv('),app.indexOf('function editionImage(')),ctx)
vm.runInContext('let activeCollection="",guidedMode=false,catalog=[],values={},saved=new Set(),only=false,chosen={}',ctx)
vm.runInContext(app.slice(app.indexOf('function setup(rows)'),app.indexOf('let picksMonth=')),ctx)
vm.runInContext('setup(source.rows)',ctx)
const result=vm.runInContext(`({
 all:matches().length,
 dinner:matches({18:['Dinner']}).length,
 easy:matches({18:['Dinner'],14:["Let's Keep It Easy"]}).length,
 italian:matches({18:['Dinner'],14:["Let's Keep It Easy"],19:['Italian']}).map(r=>r.col[1]),
 combinedFood:matches({18:['Dinner'],19:['Italian'],17:['From the Sea']}).map(r=>r.f[19].includes('Italian') && r.f[17].includes('From the Sea')),
 collections:occasionCollections.map(c=>({id:c.id,count:matches({},'',{collection:c.id}).length,refined:matches({18:['Dinner']},'',{collection:c.id}).length})),
 facets:matches({18:['Dinner'],14:["Let's Keep It Easy"],19:['Italian']},19).length,
 noMatch:matches({18:['Dinner'],14:['Running on Empty'],19:['Italian']}).length,
 active:(()=>{activeCollection='date';return matches().every(r=>r.f[15].includes('Romantic'))})(),
 guide:(()=>{let rows=matches({14:["Let's Keep It Easy"],15:['Romantic','Candlelit']},'',{collection:'date',query:'',savedOnly:false});return rows.every(r=>r.f[14].includes("Let's Keep It Easy")&&r.f[15].includes('Romantic'))})(),
 query:(()=>{activeCollection='';q.value='clam pasta';return matches().some(r=>r.col[1]==='Seaside Weekend')})(),
 saved:(()=>{q.value='';only=true;saved.add(catalog[0].id);return matches().length})()
})`,ctx)
assert.equal(result.all,223)
assert.equal(result.dinner,203)
assert.equal(result.easy,41)
assert.deepEqual([...result.italian],['Heartbreaker','Love Me Right','Radio Heart','Seaside Weekend'])
assert(result.combinedFood.length>0&&result.combinedFood.every(Boolean))
assert.equal(result.facets,41)
assert.equal(result.noMatch,0)
assert(result.collections.every(x=>x.count>0&&x.count<=223&&x.refined<=x.count))
assert(result.active&&result.guide&&result.query)
assert.equal(result.saved,1)
assert.equal((html.match(/data-f="/g)||[]).length,2)
assert(html.includes('data-filter-panel="food"'))
for(const id of ['advancedFilters','supperFinder','occasionCards','refineResults','displayTools','goLabel'])assert(html.includes('id="'+id+'"'))
console.log('Search funnel:', result.all,'→',result.dinner,'→',result.easy,'→',result.italian.length)
console.log('Occasions:',result.collections.map(x=>x.id+': '+x.count).join(', '))
console.log('Combined food filters, facets, collection refinement, search and saved mode verified.')

// All six occasion marks are distinct, decorative and contained by the original filter buttons.
ctx.occasionCards={innerHTML:''}
ctx.$=id=>id==='occasionCards'?ctx.occasionCards:null
vm.runInContext(app.slice(app.indexOf('const occasionEmblems='),app.indexOf('function supperCard(')),ctx)
vm.runInContext('renderOccasions()',ctx)
const pills=ctx.occasionCards.innerHTML
assert.equal((pills.match(/<button type="button" class="occasionCard"/g)||[]).length,6)
assert.equal((pills.match(/<svg class="occasionEmblem"/g)||[]).length,6)
assert.equal(new Set([...pills.matchAll(/<svg class="occasionEmblem"[\s\S]*?<\/svg>/g)].map(m=>m[0])).size,6)
assert(!pills.includes('<img'))
for(const collection of result.collections){assert(pills.includes('data-occasion-collection="'+collection.id+'"'));assert(pills.includes('<small>'+collection.count+' supper'))}
assert(html.includes('<h1>What’s for <em>supper?</em></h1>'))
console.log('Six unique decorative emblem pills, live counts, filter IDs and original headline verified.')

