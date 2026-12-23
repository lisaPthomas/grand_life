const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const g=vm.runInNewContext(fs.readFileSync('dist/groceries.js','utf8')+';Groceries')
for(const [section,examples] of Object.entries({
 'Produce':['1 small yellow onion','butter lettuce','3 red bell peppers','oyster mushrooms'],
 'Meat & seafood':['ground beef','12 oz chicken breasts','1 lb shrimp'],
 'Bakery':['flour tortillas','milk buns'],
 'Dairy & eggs':['2 egg yolks','pepper jack cheese','whole milk'],
 'Frozen':['frozen peas'],
 'Pantry':['chicken stock','2 cans crushed tomatoes','coconut milk'],
 'Spices & seasonings':['garlic powder','red pepper flakes','black pepper'],
 'Oils, sauces & condiments':['apple cider vinegar','fish sauce','olive oil'],
 'Drinks':['Beer · Pale Ale','Wine · Pinot Noir','dry white wine'],
 'Other':['metal skewers']
}))for(const item of examples)assert.equal(g.sections[g.section(item)],section,item)
const read=p=>JSON.parse(fs.readFileSync(p))
const lines=fs.readdirSync('dist/weeknight').flatMap(f=>read('dist/weeknight/'+f).flatMap(d=>d.shop))
lines.push(...Object.values(read('dist/family.json')).flatMap(d=>d.items))
for(const line of lines){
 assert(g.sections[g.section(line)],line)
 assert.equal(typeof g.sortName(line),'string')
}
console.log('Grocery section examples passed. Processed '+lines.length+' weeknight and family entries.')
