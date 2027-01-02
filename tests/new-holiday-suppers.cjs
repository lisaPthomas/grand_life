const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const source=read('dist/data.json'),guides={...read('dist/guides.json'),...read('dist/guides-holiday.json')},art=read('dist/art.json'),pics=read('dist/pics.json'),family=read('dist/family.json'),transmissions=read('dist/transmissions.json')
const app=fs.readFileSync('dist/app.js','utf8')
const ctx=vm.createContext({source,guides,art,pics,console,q:{value:''},URL,location:{href:'https://grandlifesupperclub.com/'},read:(k,d)=>d,save(){}})
const run=s=>vm.runInContext(s,ctx),slice=(x,y)=>run(app.slice(app.indexOf(x),app.indexOf(y)))
slice('const esc=','const read=')
slice('function csv(','function editionImage(')
run('let activeCollection="",guidedMode=false,catalog=[],values={},saved=new Set(),only=false,chosen={}')
slice('function setup(rows)','let picksMonth=')
slice('const supperSlug=','let activeSupper=')
slice('function shortDish(','function paintPlan(')
slice('const noAdultPages=','function partyNote(')
slice('function weeknightPage(','// Match a menu name')
slice('function recipeWords(','function renderRecipes(')
run(fs.readFileSync('dist/portions.js','utf8'))
run('setup(source.rows)')
const expected=['The Desert Ace|The Nut Rocker','The Hideout|Country Christmas','The Hideout|Merry Christmas Baby',"Bongo Jacks|Frosty's Groove","Curtain Call|I'll Be Home for Christmas",'The Stork Club|Snowfall']
assert.equal(source.rows.length-1,223)
assert.equal(new Set(source.rows.slice(1).map(r=>r[0].trim()+'|'+r[1].trim())).size,223)
for (const [index,id] of expected.entries()){
 ctx.id=id
 const row=source.rows.find(r=>r[0].trim()+'|'+r[1].trim()===id)
 assert(row && row.length===24)
 for(let c=11;c<=21;c++) assert(row[c],id+' filter col '+c)
 assert.equal(row[11],'December')
 assert.equal(run('matches({11:["December"]}).some(r=>r.id===id)'),true)
 assert.equal(run('matches({}, "", {query:id.split("|")[1]}).some(r=>r.id===id)'),true)
 assert.match(row[22],/^https:\/\/open.spotify.com\/playlist\/[A-Za-z0-9]{22}/)
 assert.equal(family[id].name,row[23].split('\n')[0])
 assert(transmissions[id].notes.includes('Christmas')||transmissions[id].notes.includes('Vintage Christmas'))
 const [n,doc]=guides[id]
 assert.equal(n,217+index)
 assert.equal(doc,'holiday-2026-'+n)
 ctx.full=read('dist/kitchen/'+n+'.json')
 ctx.night=read('dist/weeknight/'+n+'.json')
 ctx.n=n
 for(const c of [3,4,5,6,7,8]){
  const result=run('recipeSelection(Portions.page(full[0],4,0),catalog.find(r=>r.id===id),'+c+',false)')
  assert(result,id+' missing course '+c+': '+row[c].split('\n')[0])
  assert(result.page.lines.some(([,line])=>/^Ingredients/i.test(line)),id+' missing ingredients '+c)
 }
 for(const c of [6,7]){
  const result=run('recipeSelection(weeknightPage(night,0,catalog.find(r=>r.id===id)),catalog.find(r=>r.id===id),'+c+',true)')
  assert(result,id+' weeknight course '+c)
 }
 assert(run('Portions.page(full[0],2,0).scaled'))
 assert.equal(ctx.night.length,2)
 assert(ctx.night.every(d=>d.shop.length>0&&d.recipe.length>0&&d.plan.length>0))
 for(const path of ['dist/art/'+art.covers[id]+'.webp','dist/world-frames/'+n+'.webp','dist/figures/'+n+'.webp'])
  if(!process.env.GL_SKIP_ART)assert(fs.existsSync(path),path)
}
console.log('Six new December suppers, 66 populated filter fields, 36 individual full-menu recipes, both weeknight dishes, serving scaling, Baby Grand, playlists and artwork references verified.')
