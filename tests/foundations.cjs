// Run with node tests/foundations.cjs. Validate the assets behind each playable step.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const root=path.resolve(__dirname,'..')
const read=file=>fs.readFileSync(path.join(root,file),'utf8')
const context=vm.createContext({document:{documentElement:{dataset:{}}}})
for(const file of ['course','languages','courses-west','courses-east','courses-world','frames','patterns-zh','patterns-east','path-expansion','japan-foundation','japan-next','mandarin-next','japan-reading','foundations','lesson','assets/strokes','assets/extra-strokes']){
 vm.runInContext(read(file+'.js'),context,{filename:file+'.js'})
}
vm.runInContext('const svg=String,stroke=String',context)
const get=key=>vm.runInContext(key,context)
const catalog=get('courses'),strokes=get('strokes')
let n=0,steps=0
const files=new Set()
function checkAudio(code,id){
 const file='audio/'+(code==='ja'?'ja/':'')+id+'.mp3'
 assert.ok(fs.statSync(path.join(root,file)).size>600,file)
 files.add(file)
}
for(const code of ['ja','zh']){
 const c=catalog.get(code)
 context.useCourse(code)
 for(const w of c.allWords){
  assert.equal(c.allWords[w.id],w)
  checkAudio(code,w.id)
  if(code==='ja'){
   const reading=get('kanaReadings')[w.id]
   assert(reading&&!/\p{Script=Han}/u.test(reading),w.zh)
   assert(context.recognizes(reading,w),w.zh)
  }else for(const ch of w.zh)if(/\p{Script=Han}/u.test(ch))assert(strokes[ch]?.medians?.length,ch)
 }
 for(const f of c.frames.values()){
  if(!c.words.some(w=>w.zh===f.original))checkAudio(code,'f'+f.id+'m')
  if(!c.words.some(w=>w.zh===f.answer.zh))checkAudio(code,'f'+f.id+'a')
 }
 for(const tab of Object.keys(get('schoolTracks')[code])){
  const list=context.schoolIDs(tab)
  assert.equal(context.schoolLesson(tab+list.length),null)
  for(const id of list){
   const lesson=context.schoolLesson(id,code)
   assert(lesson?.steps.length>2&&lesson.title&&lesson.preview,id)
   n++
   for(const step of lesson.steps){
    steps++
    assert(step.title&&!JSON.stringify(step).includes('undefined'),id)
    if(step.cards){
     assert(step.note&&step.cards.length,id)
     for(const card of step.cards){
      assert(card.label&&card.reading,id)
      if(card.audio)checkAudio(code,card.audio)
     }
    }else{
     assert(step.why&&step.answer&&step.prompt,id)
     if(step.pieces){
      assert.equal(step.pieces.join(''),step.answer,id)
      assert.equal(step.answer,c.allWords[step.replyId].zh,id)
     }else{
      assert(step.other.length>0,id)
      assert.equal(new Set([step.answer,...step.other]).size,step.other.length+1,id)
     }
     if(step.audio)checkAudio(code,step.audio)
    }
   }
  }
 }
}
assert.equal(n,53)
assert.equal(files.size,878)
assert.equal(Object.keys(strokes).length,365)
assert.equal(context.schoolLesson('h0','zh'),null)
assert.equal(context.schoolLesson('t0','ja'),null)
assert.equal(context.schoolLesson('d0','es'),null)
assert.equal(context.schoolLesson('h00','ja'),null)
const ja=catalog.get('ja')
context.useCourse('ja')
assert(context.recognizes('ohayou gozaimasu',ja.words[1]))
assert(context.recognizes('きょう',ja.words[64]))
assert(context.recognizes('キョウ',ja.words[64]))
assert(!context.recognizes('きよ',ja.words[64]))
assert(!context.recognizes('きょ',ja.words[64]))
assert(!context.recognizes('おちゃ',ja.words[16]))
console.log(n+' lessons, '+steps+' steps, '+files.size+' recordings, kana answers and stroke coverage verified.')
