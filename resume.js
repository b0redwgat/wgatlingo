// Keep only serializable lesson data. Rebuild controls and content from course IDs.
// No DOM, microphone data, live voice transcript, audio handle or timeout is persisted.
const checkpoints=(()=>{
 const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max
 const ids=(a,max,limit=allWords.length)=>Array.isArray(a)&&a.length<=max&&a.every(i=>int(i,limit-1))
 const modes=['lesson','legend',...Object.keys(labModes)]
 function valid(d,course=activeCourse){
  const {units,words,allWords}=course
  const validIds=(a,max)=>ids(a,max,allWords.length)
  if(!d||!int(d.unit,units.length-1)||!modes.includes(d.mode)||!(d.node===null||[0,1,2,4,5,6].includes(d.node)))return false
  if(typeof d.id!=='string'||!/^\d{1,20}-\d{1,12}$/.test(d.id)||typeof d.title!=='string'||d.title.length>140)return false
  if(!Array.isArray(d.qs)||!d.qs.length||d.qs.length>48||!int(d.i,d.qs.length-1))return false
  if(!int(d.elapsed,Number.MAX_SAFE_INTEGER)||!int(d.score,48)||!int(d.miss,10000)||![10,15,40].includes(d.xp))return false
  // Older mixed and mistakes sessions can use tone words as ordinary prompts.
  const review=d.mode==='mixed'||d.mode==='mistakes'
  if(!d.qs.every(q=>q&&(q.kind!=='pinyin'||course.reading)&&int(q.id,allWords.length-1)&&Object.hasOwn(questionTitles,q.kind)&&
     (!frameQuestion(q)||course.frames.has(q.id))&&(q.kind!=='scene'||!isTone(allWords[q.id]))&&
     (q.kind==='match'?d.mode==='match'&&validIds(q.rows,4)&&q.rows.length>0:d.mode!=='match')&&
     (q.kind==='tones'?isTone(allWords[q.id]):!isTone(allWords[q.id])||review)))return false
  const q=d.qs[d.i]
  if(q.kind==='match'){
   if(!int(d.remaining,45000)||!validIds(d.right,4)||!validIds(d.matched,4)||d.right.length!==q.rows.length||
     !d.right.every(id=>q.rows.includes(id))||!d.matched.every(id=>q.rows.includes(id))||d.checked)return false
  }else if(frameQuestion(q)){
   const frame=course.frames.get(q.id),guided=q.kind==='pattern'
   const available=guided?[frame.swap,2]:[0,1,2]
   if(!Array.isArray(d.bank)||d.bank.length!==available.length||!available.every(n=>d.bank.includes(n))||
    !Array.isArray(d.order)||d.order.length>(guided?1:2)||!d.order.every(i=>int(i,d.bank.length-1))||
    new Set(d.order).size!==d.order.length)return false
  }else if(q.kind==='build'){
   if(!Array.isArray(d.bank)||d.bank.length>80||!d.bank.every(c=>typeof c==='string'&&c.length<=80&&/^[\p{L}\p{M}\p{N}\p{P}\u200c\u200d]+$/u.test(c))||
      !Array.isArray(d.order)||d.order.length>d.bank.length||!d.order.every(i=>int(i,d.bank.length-1)))return false
  }else if(!['speak','type'].includes(q.kind)){
   if(!validIds(d.options,4)||!d.options.includes(q.id)||(d.choice!==null&&!int(d.choice,d.options.length-1)))return false
  }
  return typeof d.text==='string'&&d.text.length<=512
 }
 function read(raw,course=activeCourse){
  return Array.isArray(raw)?raw.filter(d=>valid(d,course)).slice(0,128):[]
 }
 function lookup(id){return state.drafts?.find(d=>d.id===id)}
 function existing(mode,node){
  return state.drafts?.find(d=>d.unit===state.unit&&d.node===node&&d.mode===mode&&
    (node!==null||mode==='legend'||mode==='recall'||d.pool===labUnit))
 }
 function forget(){
  if(s)state.drafts=state.drafts.filter(d=>d.id!==s.sid)
 }
 function capture(){
  if(!s||s.ended||!s.q||!el('app').querySelector('.exercise'))return
  if(!s.sid)s.sid=Date.now()+'-'+crypto.getRandomValues(new Uint32Array(1))[0]
 const now=s.pausedAt||Date.now()
  const d={
   id:s.sid,unit:state.unit,pool:s.pool??null,mode:s.mode,node:s.node,title:s.title,xp:s.xp,
   qs:s.qs.map(q=>({id:q.w.id,kind:q.kind,retry:!!q.retry,rows:q.rows?.map(w=>w.id)})),
   score:s.score,combo:s.combo||0,miss:s.miss,i:s.i,elapsed:Math.max(0,now-s.start),checked:s.checked,exampleSeen:s.exampleSeen===true,studied:s.studied||[],
   correct:!!s.correct,skipped:!!s.skipped,options:s.opts?.map(w=>w.id),choice:s.choice,
   text:el('answer')?.value.slice(0,512)||'',bank:s.q.kind==='build'||frameQuestion(s.q)?s.bank:undefined,order:s.order
  }
  if(s.mode==='match'){
   const buttons=[...document.querySelectorAll('.pair[data-side="en"]')]
   d.right=buttons.map(b=>Number(b.dataset.act.slice(5)))
   d.matched=d.right.filter((id,i)=>buttons[i].disabled)
   d.remaining=Math.min(45000,Math.max(0,s.until-(s.studyAt||now)))
   if(s.pair)d.pair=s.pair.dataset.side+'-'+s.pair.dataset.act
  }
  forget()
  state.drafts.unshift(d)
  state.drafts.length=Math.min(state.drafts.length,128)
  save()
 }
 function resume(id){
  const d=lookup(id)
  if(!d||!valid(d))return false
  closePop();stopAudio();stopMic()
  state.unit=d.unit
  const qs=d.qs.map(q=>({w:allWords[q.id],kind:q.kind,retry:!!q.retry,rows:q.kind==='match'?q.rows.map(i=>allWords[i]):undefined}))
  const pool=d.pool==='all'||units[d.pool]?.words&&typeof d.pool==='string'?d.pool:null
  s={sid:d.id,pool,qs,i:d.i,title:d.title,mode:d.mode,node:d.node,xp:d.xp,score:d.score,miss:d.miss,start:Date.now()-d.elapsed}
  s.combo=int(d.combo,d.score)?d.combo:0
  s.studied=ids(d.studied,allWords.length)?d.studied.slice():[]
  if(s.mode==='match'){s.until=Date.now()+d.remaining;matchTimer()}
  question(true,d)
  return true
 }
 function fill(d){
  if(s.q.kind==='match'){
   document.querySelectorAll('.pair').forEach(b=>{
    const id=Number(b.dataset.act.slice(5))
    if(d.matched.includes(id)){b.disabled=true;b.classList.add('paired')}
    else if(b.dataset.side+'-'+b.dataset.act===d.pair){s.pair=b;b.classList.add('selected')}
   })
   s.pairs=d.matched.length
   el('pairs').textContent=s.pairs+' / '+s.q.rows.length+' matched'
  }else if(s.q.kind==='build'||frameQuestion(s.q)){
   s.order=d.order.slice();renderBank()
  }else if(s.q.kind==='type'){
   el('answer').value=d.text;el('check').disabled=!fold(d.text)
  }else if(s.opts&&d.choice!==null){
   s.choice=d.choice
   document.querySelectorAll('.choice').forEach((b,j)=>{
    b.classList.toggle('selected',j===s.choice)
    b.setAttribute('aria-pressed',String(j===s.choice))
   })
   el('check').disabled=false
  }
  if(d.checked)checkAnswer(!!d.skipped,d)
 }
 function card(){
  const d=state.drafts[0]
  if(!d)return ''
  return btn(icon('book')+'<span><small>Resume · '+(d.i+1)+' of '+d.qs.length+'</small><strong>'+safe(d.title)+'</strong></span>'+icon('arrow'),'resume:'+d.id,'resume-lesson')
 }
 window.addEventListener('pagehide',capture)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)capture()})
 return {capture,resume,read,existing,forget,fill,lookup,card}
})()
state.drafts=checkpoints.read(state.drafts)
