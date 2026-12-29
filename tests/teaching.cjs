// Regression checks for new material, lesson staging, and spaced recall.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8')
const context=vm.createContext({document:{documentElement:{dataset:{}}},assert})
const html=read('index.html'),sw=read('sw.js')
for(const file of ['course','languages','courses-west','courses-east','courses-world','situations','sounds-guide','frames','patterns-zh','patterns-world','patterns-east','patterns-west','path-expansion','japan-foundation','japan-next','mandarin-next','japan-reading','foundations','teaching','lesson']){
 assert(html.includes(file+'.js?v=')&&sw.includes("'"+file+".js'"),file+' missing')
 vm.runInContext(read(file+'.js'),context,{filename:file+'.js'})
}
vm.runInContext('let state={reviews:{}},s={},now=100; const today=()=>now,playBtn=()=>"",safe=String',context)
const frames=vm.runInContext('courses',context)
const compact=s=>s.replace(/\s/gu,'')
let count=0
for(const [code,c] of frames){
 context.useCourse(code)
 vm.runInContext('state',context).language=code
 assert.equal(c.frames.size,code==='zh'?29:code==='ja'?22:6)
 for(const [i,unit] of c.units.entries()){
  assert(vm.runInContext('unitFrames',context)(i).length>0)
  for(const w of unit.words){
   const info=context.sceneFor(w)
   assert(info.goal&&info.note&&info.prompt,c.name+' '+w.id)
   if(w.id%2===1){
    const page=context.sceneDemo([c.allWords[w.id-1],w])
    assert(page&&!page.includes('undefined')&&!page.includes(info.prompt),c.name+' '+w.id)
   }
   assert(context.studyNote([w]),c.name+' '+w.zh)
  }
 }
 for(const f of c.frames.values()){
  const label=c.name+' '+f.id
  assert(f.note&&f.goal&&f.model&&f.answer.en&&f.swap>=0&&f.swap<=1,label)
  assert.equal(f.id%4,0,label)
  const parts=f.chunks.map(p=>p.zh)
  for(const p of [f.answer,...f.chunks])assert(p.zh&&p.en&&(!c.reading||p.py),label)
  assert.equal(compact(parts.slice(0,2).join('')),compact(f.original),label)
  parts[f.swap]=parts[2]
  assert.equal(compact(parts.slice(0,2).join('')),compact(f.answer.zh),label)
  assert.notEqual(f.original,f.answer.zh,label)
  assert.notEqual(f.model,f.answer.en,label)
  count++
 }
}
vm.runInContext("useCourse('zh');scheduleRecall(words[1],true);assert.equal(dueWords().length,0);scheduleRecall(words[1],true);assert.equal(state.reviews[1].stage,0);now++;assert.equal(dueWords()[0].id,1);scheduleRecall(words[1],true);assert.equal(state.reviews[1].due,104);scheduleRecall(words[1],false);assert.equal(state.reviews[1].due,102)",context)
console.log(count+' worked examples and follow-ups verified, plus situations and review timing.')
