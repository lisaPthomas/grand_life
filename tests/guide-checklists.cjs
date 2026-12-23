const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync('dist/app.js','utf8')
const rows=vm.runInNewContext(source.slice(source.indexOf('function guideRows('),source.indexOf('function renderChecklist('))+';guideRows')
const read=path=>JSON.parse(fs.readFileSync(path))
let count=0
for(const file of fs.readdirSync('dist/kitchen').filter(f=>f.endsWith('.json'))){
 const data=read('dist/kitchen/'+file)
 for(const k of [1,2])for(const page of data[k]){
  if(!page.lines.length)continue
  const result=rows(page,k===1,false)
  assert(result.some(r=>r.type==='check'),file+' guide '+k)
  for(const r of result)assert.equal(r.line,page.lines[r.i][1])
  count++
 }
 const dishes=read('dist/weeknight/'+file)
 const lines=dishes.flatMap(d=>[[1,d.title],...d.shop.map(x=>[0,x])])
 for(const row of rows({start:0,lines},true,true)){
  assert.equal(row.type,lines[row.i][0]?'heading':'check',file+' '+row.line)
 }
}
const sample=read('dist/kitchen/8.json')
const shop=rows(sample[1][0],true,false),plan=rows(sample[2][0],false,false)
assert.equal(shop.find(x=>x.line.includes('Fresh Produce')).type,'heading')
assert.equal(shop.find(x=>x.line.includes('Yukon Gold potatoes')).type,'check')
assert.equal(plan.find(x=>x.line==='11:30 AM').type,'time')
assert.equal(plan.find(x=>x.line==='The night before').type,'heading')
assert(!plan.some(x=>x.line==='0 of 60 tasks completed'))
console.log('Verified '+count+' full guides and weeknight shopping indices')
