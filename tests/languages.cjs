// Run with node tests/languages.cjs. No dependencies or network required.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8')
const context=vm.createContext({document:{documentElement:{dataset:{}}}})
const html=read('index.html'),sw=read('sw.js')
for(const file of ['course','languages','courses-west','courses-east','courses-world','frames','path-expansion','japan-foundation','japan-next','mandarin-next','japan-reading','lesson']){
 assert(html.includes(file+'.js?v=')&&sw.includes("'"+file+".js'"),file+' missing from shell or offline cache')
 vm.runInContext(read(file+'.js'),context,{filename:file+'.js'})
}
const catalog=vm.runInContext('courses',context)
assert.equal(catalog.size,43)
for(const [code,c] of catalog){
 const flag=c.country.toLowerCase()
 assert(read('assets/flags/'+flag+'.svg').includes('<svg'))
 assert(sw.split("'").some(part=>part.split(' ').includes(flag)),flag+' offline')
 assert.equal(c.units.length,code==='zh'?24:code==='ja'?22:6,c.name)
 context.useCourse(code)
 const seen=new Set()
 for(const [u,unit] of c.units.entries()){
  assert.equal(unit.words.length,16)
  assert.equal(unit.topics.length,4)
  assert(unit.tip&&unit.title)
  for(const [i,w] of unit.words.entries()){
   assert.equal(w.u,u)
   assert.equal(w.id,u*16+i+(code==='zh'&&u>=16?12:0))
   assert(w.zh.trim()&&w.en.trim()&&Boolean(w.py)===c.reading,c.name+' '+w.id)
   assert(context.recognizes(w.zh,w))
   if(code==='zh')continue
   const normalized=context.spoken(w.zh)
   assert(!seen.has(normalized),c.name+' '+w.zh)
   seen.add(normalized)
   assert(!/["<>]|[|~]/u.test(w.zh+w.py),c.name+' '+w.zh)
   const tiles=context.tileParts(w)
   assert(tiles.length>0&&tiles.length<=78)
   assert(tiles.every(c=>c.length<=80&&/^[\p{L}\p{M}\p{N}\p{P}\u200c\u200d]+$/u.test(c)),c.name+' '+w.zh)
   assert.equal(context.spoken(tiles.join('')),normalized)
  }
 }
}
console.log('Verified '+catalog.size+' courses, including vocabulary, answer matching, tiles and flag assets.')
