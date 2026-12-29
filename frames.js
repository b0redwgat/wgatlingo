// One worked example, then change a meaningful part. Rebuild it from memory later.
// Anchor IDs are existing vocabulary IDs. Only numeric choices go into a checkpoint.
function teachPatterns(code,text,absolute=false,offset=0){
 const course=courses.get(code)
 course.frames??=new Map()
 const part=(source,en)=>{
  const [zh,py='']=source.split('~')
  return {zh,py,en}
 }
 text.trim().split('\n').forEach((line,u)=>{
  const [slot,goal,note,x,a,y,b,z,c,target,meaning,model]=line.split('|')
  const id=offset+4*((absolute?0:u*4)+Math.abs(+slot))
  const swap=slot.startsWith('-')?1:0
  const chunks=[part(x,a),part(y,b),part(z,c)]
  const answer=part(target,meaning)
  // Preserve punctuation, spacing and script direction in the full model.
  const original=swap?answer.zh.slice(0,-chunks[2].zh.length)+chunks[1].zh:chunks[0].zh+answer.zh.slice(chunks[2].zh.length)
  course.frames.set(id,{id,goal,note,swap,chunks,answer,original,model})
 })
}
const frameQuestion=q=>q.kind==='pattern'||q.kind==='compose'
const frameFor=w=>activeCourse.frames.get(w.id-w.id%4)
const unitFrames=u=>[...activeCourse.frames.values()].filter(f=>allWords[f.id].u===u).sort((a,b)=>a.id-b.id)
function framePart(chunk,emphasis=false,gloss=true){
 // Sentence punctuation belongs to the full example, not the movable words.
 const piece=chunk.zh.replace(/^[,،、¡¿]+|[,.؟،。!！?？、।]+$/gu,'').trim()||chunk.zh
 return `<span class="frame-part${emphasis?' changeable':''}"><strong lang="${targetLang()}" dir="auto">${safe(piece)}</strong>
 ${chunk.py&&(gloss||state.py)?'<small dir="ltr">'+safe(chunk.py)+'</small>':''}${gloss?'<span dir="auto">'+safe(chunk.en)+'</span>':''}</span>`
}
function frameAudio(frame,model=false){
 const phrase=model?frame.original:frame.answer.zh
 const local=words.find(w=>w.zh===phrase)
 if(local)return playBtn(local.id)
 if(!hasAudio())return ''
 return btn(icon('speaker'),'sentenceAudio:'+frame.id+(model?'-model':''),'play','aria-label="Listen to sentence"')
}
function frameSpeak(token,button){
 const [id,model]=token.split('-'),f=activeCourse.frames.get(Number(id))
 if(f)play(null,state.slow,button,true,model?f.original:f.answer.zh,'f'+id+(model?'m':'a'))
}
const frameDir=()=>['ar','he'].includes(state.language)?'rtl':'ltr'
function frameModel(f){
 const {chunks,swap}=f
 return `<div class="worked-example">
  <div class="frame-summary">${frameAudio(f,true)}<span><strong lang="${targetLang()}" dir="auto">${safe(f.original)}</strong><small>${safe(f.model)}</small></span></div>
  <div class="frame-pieces" dir="${frameDir()}">${chunks.slice(0,2).map((c,i)=>framePart(c,swap===i)).join('<i aria-hidden="true">+</i>')}</div>
 </div>
 <div class="teacher-note">${mascot()}<p>${safe(f.note)}</p></div>
 <div class="new-part"><small>Try changing<br>the blue part</small>${icon('arrow')}${framePart(chunks[2],true)}</div>`
}
function framePrompt(q,draft){
 const f=frameFor(q.w),guided=q.kind==='pattern'
 // Never take rendered text or tile contents from an imported backup.
 const available=guided?[f.swap,2]:[0,1,2]
 s.bank=draft?draft.bank.slice():shuffle(available)
 return `<div class="frame-instruction">${mascot()}<div class="message">${safe(f.answer.en)}</div></div>
 <div id="built" class="frame-pieces" dir="${frameDir()}" aria-label="Your sentence" aria-live="polite"></div>
 <div id="bank" class="frame-pieces" dir="${frameDir()}" aria-label="Choose a phrase"></div>`
}
function renderFrame(){
 const f=frameFor(s.q.w),guided=s.q.kind==='pattern'
 const tile=(piece,i,placed)=>btn(framePart(f.chunks[piece],false,false),(placed?'remove:':'place:')+i,'tile sentence-part',!placed&&s.order.includes(i)?'disabled':'')
 const empty='<span class="blank-part" aria-label="Blank">…</span>'
 const row=s.order.map((n,i)=>tile(s.bank[n],i,true))
 while(row.length<(guided?1:2))row.push(empty)
 if(guided)row.splice(1-f.swap,0,framePart(f.chunks[1-f.swap],false,false))
 el('built').innerHTML=row.join('')
 el('bank').innerHTML=s.bank.map((c,i)=>tile(c,i,false)).join('')
 el('check').disabled=s.order.length!==(guided?1:2)
}
function frameGrade(){
 const f=frameFor(s.q.w),guided=s.q.kind==='pattern'
 const chosen=s.order.map(n=>s.bank[n])
 const expected=guided?[2]:f.swap?[0,2]:[2,1]
 return {correct:chosen.join()===expected.join(),answer:chosen.map(n=>f.chunks[n].zh).join(' ')}
}
function frameHint(f){
 const original=f.chunks[f.swap],replacement=f.chunks[2]
 if(s.q.kind==='compose'&&s.order.length===2&&!s.order.some(i=>s.bank[i]===f.swap)){
  return 'Start with “'+(f.swap?f.chunks[0]:replacement).zh+'”. '+f.note
 }
 return '“'+original.zh+'” means “'+original.en+'”. Here you need “'+replacement.en+'”, so use “'+replacement.zh+'”.'
}
function framePracticeList(){
 const pool=labUnit==='all'?[...activeCourse.frames.values()]:unitFrames(Number(labUnit??state.unit))
 return (labUnit==='all'?shuffle(pool):pool).slice(0,6).map(f=>allWords[f.id])
}

// A first success schedules tomorrow. Only later recall can lengthen the gap.
// Repeating today's lesson can't rack up months of credit. A miss shortens the wait.
function scheduleRecall(w,correct){
 if(isTone(w))return
 const intervals=[1,3,7,14,30]
 const entry=state.reviews[w.id],now=today()
 if(!correct){state.reviews[w.id]={due:now+1,stage:0};return}
 if(entry&&entry.due>now)return
 const stage=entry?Math.min(intervals.length-1,entry.stage+1):0
 state.reviews[w.id]={stage,due:now+intervals[stage]}
}
function dueWords(){
 const now=today()
 return Object.keys(state.reviews).filter(id=>state.reviews[id].due<=now&&allWords[id])
  .sort((a,b)=>state.reviews[a].due-state.reviews[b].due).map(id=>allWords[id])
}
function recallCard(){
 const n=dueWords().length
 const saved=checkpoints.existing('recall',null)
 if(!n&&!saved)return ''
 return btn(icon('clock')+'<span><small>'+(saved?'Continue review':n+' due today')+'</small><strong>Review from memory</strong></span>'+icon('arrow'),'lab:recall','resume-lesson daily-recall')
}

function sentenceGuide(u){
 const lessons=unitFrames(u)
 return `<section class="sentence-guide"><h3>How sentences work</h3>${lessons.map(f=>
  `<details><summary>${safe(f.goal)}${icon('down')}</summary>${frameModel(f)}
  <div class="frame-solved">${frameAudio(f)}<strong lang="${targetLang()}" dir="auto">${safe(f.answer.zh)}</strong><p>${safe(f.answer.en)}</p></div></details>`
 ).join('')}${button('Build sentences','unitFrames:'+u,'blue full')}</section>`
}

function lastTry(){
 // A voluntary, unscored recall attempt before leaving the lesson.
 if(!['lesson','frames','mixed','recall'].includes(s.mode))return ''
 const item=s.qs.find(q=>q.retry)||s.qs.find(frameQuestion)||s.qs.at(-1)
 const f=frameQuestion(item)?frameFor(item.w):null
 const w=f?f.answer:item.w
 return `<details class="last-try"><summary><small>Say it from memory</small>
  <strong>${safe(w.en)}</strong><span>Show answer</span></summary>
  <div>${f?frameAudio(f):playBtn(w.id)}<strong lang="${targetLang()}" dir="auto">${safe(w.zh)}</strong>
  ${w.py?'<small>'+safe(w.py)+'</small>':''}</div></details>`
}
