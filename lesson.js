'use strict'
function stopMic(){
 const r=rec
 rec=null
 if(r){clearTimeout(r.limit);try{r.abort()}catch{}}
}
function listenForMandarin(onResults,onError,onStatus){
 stopAudio();stopMic()
 if(state.localVoice){
  if(!whisperLanguage())return onError('On-device recognition is unavailable for this course. Choose browser recognition in Voice options or use the tiles.')
  const done=fn=>value=>{rec=null;fn(value)}
  rec=localRecognize(done(onResults),done(onError),onStatus)
  return
 }
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!SR||!window.isSecureContext)return onError('Voice recognition needs a supported browser on HTTPS. Try Chrome or switch to typing.')
 const errors={
  'not-allowed':'Allow the microphone in your browser’s site settings to speak.',
  'service-not-allowed':'The speech service is unavailable here. Try Chrome.',
  'no-speech':'I didn’t hear that. Try again or use the keyboard.',
  'network':'Speech recognition could not connect. Check your internet and try again.',
  'audio-capture':'No microphone was available. Check your input device.',
  'language-not-supported':activeCourse.name+' speech recognition is unavailable on this device.'
 }
 let r
 function finish(result,error){
  if(rec!==r)return
  clearTimeout(r.limit);rec=null
  try{r.abort()}catch{}
  if(result)onResults(result)
  else onError(errors[error]||'Speech recognition stopped. Try again or use the keyboard.')
 }
 try{
  r=new SR();rec=r;r.lang=activeCourse.locale;r.interimResults=false;r.maxAlternatives=5;r.continuous=false
  r.onresult=e=>finish(Array.from(e.results[e.resultIndex||0],x=>x.transcript.trim()).filter(Boolean))
  r.onerror=e=>finish(null,e.error)
  r.onend=()=>finish(null,'no-speech')
  r.limit=setTimeout(()=>finish(null,'no-speech'),16000)
  r.start()
 }catch{stopMic();onError('Could not start the microphone. Try another browser or type your answer.')}
}
const fold=t=>String(t).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]/gu,'')
function spoken(t){
 if(!chinese()){
  const native=String(t).toLocaleLowerCase(activeCourse.locale).normalize('NFC').replace(/[^\p{L}\p{M}\p{N}]/gu,'')
  return activeCourse.code==='ar'?native.replace(/[\u0640\u064b-\u0652]/g,''):native
 }
 const variants={'嗎':'吗','謝':'谢','係':'系','對':'对','沒':'没','氣':'气','見':'见','兒':'儿','們':'们','老師':'老师','個':'个','幾':'几','兩':'两','書':'书','錢':'钱','這':'这','說':'说','學':'学','歡':'欢','認':'认','識':'识','興':'兴','聽':'听','時':'时','車':'车','點':'点','飯':'饭','愛':'爱','來':'来','見面':'见面','國':'国','樂':'乐','裡':'里','麼':'么'}
 let result=fold(t)
 for(const [a,b] of Object.entries(variants))result=result.replaceAll(a,b)
 return result.replace(/\d+/g,n=>({10:'十',12:'十二',20:'二十',100:'一百'}[n]||[...n].map(c=>'零一二三四五六七八九'[c]).join(''))).replace(/二(?=个|点|口|杯)/g,'两').replace(/块$/,'块钱')
}
function recognizes(text,w){
 if(spoken(text)===spoken(w.zh)||japanese()&&matchesJapanese(text,w))return true
 if(chinese()||w.id<32||w.id>43)return false
 const digits=text.replace(/[٠-٩০-৯०-९๐-๙]/g,c=>String(c.charCodeAt(0)%16-(/[০-৯०-९]/.test(c)?6:0)))
 return spoken(digits)===String([1,2,3,4,5,6,7,8,9,10,20,100][w.id-32])
}
function group(u,i){
 const index=[0,1,4,5].indexOf(i)
 return units[u].words.slice(4*index,4*index+4)
}
function weak(list){
 return shuffle(list).sort((a,b)=>Number(state.errors.includes(b.id))-Number(state.errors.includes(a.id))||(state.known[a.id]||0)-(state.known[b.id]||0))
}
function pathLesson(i){
 const u=state.unit
 const list=i===2?weak(units[u].words.slice(0,8)).slice(0,6):i===6?weak(units[u].words).slice(0,10):group(u,i)
 launch(i===2||i===6?'mixed':'lesson',list,topics(u)[i],i)
}
function launch(mode,list,title,node=null){
 closePop();stopAudio();stopMic()
 const pending=checkpoints.existing(mode,node)
 if(!s&&pending&&checkpoints.resume(pending.id))return
 if(!list.length){toast('Finish a lesson to add words here.');return}
 const voice=state.mic?'speak':'build'
 let qs=[]
 const add=(w,kind)=>{
  if(kind==='pinyin'&&!w.py)kind='meaning'
  if(kind==='listen'&&(!state.voiceLevel||!hasAudio()))kind='reverse'
  qs.push({w,kind})
 }
 if(mode==='lesson'){
  list.forEach((w,i)=>{
   add(w,i%2?'scene':'meaning')
   if(i===1)add(list[0],'listen')
  })
  if(frameFor(list[0]))add(list[0],'pattern')
  add(list[2],'reverse');add(list[1],'build');add(list[3],voice)
 }else if(mode==='frames'){
  list.forEach(w=>add(w,'pattern'))
  list.forEach(w=>add(w,'compose'))
 }else if(mode==='recall'){
  list.forEach((w,i)=>add(w,i%3===0?'build':i%3===1?'reverse':'meaning'))
 }else if(mode==='match'){
  for(let i=0;i<list.length;i+=4)qs.push({w:list[i],kind:mode,rows:list.slice(i,i+4)})
 }else{
  const cycle=mode==='legend'?['build','listen','reverse','pinyin',voice,'meaning']:['meaning','reverse','listen','build','pinyin',voice]
  list.forEach((w,i)=>add(w,isTone(w)?'tones':['mixed','mistakes','legend'].includes(mode)?cycle[i%cycle.length]:mode))
 }
 if(mode==='mixed'&&node===6){
  for(const frame of unitFrames(state.unit)){
   add(allWords[frame.id],state.framesDone[frame.id]?'compose':'pattern')
  }
 }
 s={mode,title,node,pool:labUnit,qs,i:0,score:0,miss:0,start:Date.now(),xp:mode==='legend'?40:node!==null&&current(state.unit)===node?15:10}
 if(mode==='match'){
  s.until=Date.now()+45000
  matchTimer()
 }
 question()
}
function matchTimer(){
  s.timer=setInterval(()=>{
   if(!s?.until||s.pausedAt||s.study)return
   const left=Math.max(0,Math.ceil((s.until-Date.now())/1000))
   if(el('time')){
    el('time').textContent=left+'s'
    el('time').classList.toggle('urgent',left<=10)
   }
   if(!left)finishLesson(false)
  },200)
}
function opts(q){
 const base=learningPool(q)
 const seen=new Set([q.w.py||q.w.zh])
 return shuffle([q.w,...shuffle(base).filter(w=>{
  if(seen.has(w.py||w.zh)||w.en===q.w.en)return false
  seen.add(w.py||w.zh);return true
 }).slice(0,q.kind==='tones'?3:2)])
}
function lessonProgress(){
 const track=$('.lessonTop .track')
 const count=s.mode==='match'?s.i+s.pairs/s.q.rows.length:s.i+Number(s.checked)
 const value=Math.min(100,count/s.qs.length*100)
 track.setAttribute('role','progressbar')
 track.setAttribute('aria-label','Lesson progress')
 track.setAttribute('aria-valuenow',Math.round(value))
 track.firstElementChild.style.width=value+'%'
}
const pronounce=(w,show=true)=>`<div class="phrase">${show&&state.py&&w.py?`<div>${w.py}</div>`:''}<strong lang="${targetLang()}" dir="auto">${w.zh}</strong></div>`
function promptFor(q,draft){
 const w=q.w,mode=q.kind,show=s.mode!=='legend'
 if(frameQuestion(q))return framePrompt(q,draft)
 const phrase=pronounce(w,show&&mode!=='pinyin')
 const hint=mode==='meaning'&&show&&s.mode!=='mistakes'
 const intro=`<div class="phraseRow">${mascot()}<div class="message">${playBtn(w.id)}${hint?btn(phrase,'hint','show-hint','aria-label="Show meaning of '+w.zh+'" title="Show meaning"'):phrase}</div></div>`
 const audio=`<div class="listening">${playBtn(w.id,'bigAudio')}${btn(icon('speaker')+' Slow','slow:'+w.id,'slow')}</div>${chinese()?'':link('Can’t listen now','readInstead')}`
 const english=`<div class="english">${w.en}</div>`
 if(mode==='match'){
  const col=(rows,zh)=>rows.map(w=>btn(zh?w.zh:w.en,'pair:'+w.id,'tile pair','lang="'+(zh?targetLang():'en')+'" dir="auto" data-side="'+(zh?'zh':'en')+'"')).join('')
  return `<div class="pairGrid"><div>${col(q.rows,true)}</div><div>${col(draft?draft.right.map(id=>allWords[id]):shuffle(q.rows),false)}</div></div>`
 }
 if(mode==='build'){
  const chars=tileParts(w)
  const fillers=[...new Set(learningPool(q).flatMap(tileParts))].filter(c=>!chars.includes(c))
  const extra=s.mode==='lesson'&&chars.length>1&&(state.known[w.id]||0)<3?0:2
  if(draft&&!draft.checked&&s.mode==='lesson'&&!japanese()&&!chinese()){
   // Keep already placed tiles in their original order while dropping
   // distractors pulled from later units by older versions.
   const keep=draft.bank.map((c,i)=>chars.includes(c)||fillers.includes(c)||draft.order.includes(i))
   if(keep.includes(false)){
    draft.order=draft.order.map(i=>keep.slice(0,i).filter(Boolean).length)
    draft.bank=draft.bank.filter((c,i)=>keep[i])
    s.upgraded=true
   }
  }
  s.bank=draft?draft.bank:shuffle([...chars,...shuffle(fillers).slice(0,extra)])
  const prompt=s.mode!=='legend'&&(state.py&&w.py||!chinese()&&hasAudio())?'<div class="build-prompt">'+playBtn(w.id)+(state.py?w.py:'')+'</div>':''
  return english+prompt+'<div id="built" lang="'+targetLang()+'" dir="'+(['ar','he'].includes(activeCourse.code)?'rtl':'ltr')+'" role="group" aria-label="Your answer" aria-live="polite"></div><div id="bank" lang="'+targetLang()+'" dir="'+(['ar','he'].includes(activeCourse.code)?'rtl':'ltr')+'" role="group" aria-label="Available tiles"></div>'+link('Use keyboard','keyboard')
 }
 if(mode==='type'){
  if(!chinese()){
   const label=japanese()?'Type Japanese, kana or romaji':'Type in '+activeCourse.name+(w.py?' or use Latin letters':'')
   return english+'<input id="answer" enterkeyhint="done" maxlength="512" placeholder="'+label+'" lang="'+targetLang()+'" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="'+label+'"><div class="hint">Capitalization and punctuation are optional.</div>'
  }
  return english+`<input id="answer" enterkeyhint="done" maxlength="512" placeholder="Type characters or pinyin" lang="zh" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your Mandarin answer"><div class="hint">Tone marks are optional.</div>`
 }
 if(mode==='speak'){
  return intro+`<p class="spokenMeaning">${w.en}</p>${button(icon('mic')+' Tap to speak','record','blue full','id="record"')}<p id="heard" role="status">${state.localVoice?'Voice recognition runs on this device.':'Your browser may send audio to its speech service. We don’t save recordings.'}</p><div class="line">${link('Can’t speak now','noMic')}${link('Voice options','voiceOptions')}</div>`
 }
 const saved=draft?.options?.map(id=>allWords[id])
 const safeOptions=!saved||draft.checked||s.mode!=='lesson'||saved.every(a=>studySet(q).includes(a))
 s.opts=saved&&safeOptions?saved:opts(q)
 if(saved&&!safeOptions){
  const which=s.opts.indexOf(saved[draft.choice])
  draft.choice=which<0?null:which
  draft.options=s.opts.map(w=>w.id)
  s.upgraded=true
 }
 const scene=mode==='scene'?`<div class="frame-instruction">${mascot()}<div class="message">${safe(sceneFor(w).prompt)}</div></div>`:''
 const lead=scene?scene:mode==='listen'||mode==='tones'?audio:mode==='reverse'?english:intro
 const assisted=mode==='listen'&&show&&(s.mode==='lesson'||(state.known[w.id]||0)<3)
 return lead+'<div class="choices">'+s.opts.map((a,i)=>btn(`<small>${i+1}</small><span>${mode==='meaning'?a.en:mode==='pinyin'?a.py:mode==='tones'?a.py+' · Tone '+(1+a.id%4):pronounce(a,show&&(mode!=='listen'||assisted))+(assisted?'<span class="listen-gloss">'+a.en+'</span>':'')}</span>`,'choose:'+i,'choice','aria-pressed="false"')).join('')+'</div>'
}
const questionTitles={pattern:'Change the blue part',compose:'Build the sentence',scene:'What would you say?',meaning:'What does this mean?',reverse:'Choose the correct translation',listen:'What do you hear?',pinyin:'Choose the correct pinyin',tones:'Which tone do you hear?',build:'Write this in Chinese',type:'Translate into Mandarin',speak:'Speak this phrase',match:'Tap the matching pairs'}
function question(retry=false,draft=null){
 stopMic();stopAudio()
 const q=s.q=s.qs[s.i]
 Object.assign(s,{choice:null,order:[],checked:false,correct:false,skipped:false,heard:'',pair:null,pairs:0,opts:null,study:null,exampleSeen:!!draft?.exampleSeen,upgraded:false})
 const title=(!chinese()&&({build:'Write this in '+activeCourse.name,type:'Translate into '+activeCourse.name,pinyin:'Choose the pronunciation'})[q.kind])||questionTitles[q.kind]
 const tag=s.mode==='legend'?'Legendary':q.retry?'Previous mistake':s.title
 const meter=s.mode==='match'?`<b id="time">${Math.ceil((s.until-Date.now())/1000)}s</b>`:s.mode==='legend'?`<b class="heart">${icon('heart')} ${3-s.miss}</b>`:`<b class="heart">${icon('heart')} ∞</b>`
 el('app').innerHTML=`<div class="exercise" data-kind="${q.kind}"><div class="lessonTop">${btn(icon('x'),'exit','exit','aria-label="Exit lesson"')}${bar(s.i,s.qs.length)}${meter}${btn(icon('speaker'),'volume','volume-trigger','aria-label="Adjust volume"')}</div>
 <main class="question"><div class="meta"><span class="kicker">${safe(tag)}</span><span>${s.i+1} / ${s.qs.length}</span></div>
 <h1 tabindex="-1">${title}</h1>${promptFor(q,draft)}
 ${s.mode==='legend'||q.kind==='match'?'':btn(icon('book')+' Quick review','reviewPhrases','quick-review')}</main>
 <footer class="answerBar"><div>${q.kind==='match'?'<b>Round '+(s.i+1)+' of '+s.qs.length+'</b><b id="pairs" role="status">0 / '+q.rows.length+' matched</b>':button('Skip','skip','outline')+button('Check','check','green','id="check" disabled')}</div></footer></div>`
 if(q.kind==='build'||frameQuestion(q))renderBank()
 const study=draft?.checked?[]:studyNeeded(q,draft)
 if(q.kind==='type'){
  const input=el('answer')
  input.oninput=()=>{if(!s.checked){el('check').disabled=!fold(input.value);checkpoints.capture()}}
  if(!study.length)input.focus({preventScroll:true})
 }
 if(q.kind!=='type'&&!study.length)$('.question h1').focus({preventScroll:true})
 if(draft)checkpoints.fill(draft)
 else checkpoints.capture()
 lessonProgress()
 if(study.length)showStudy(study,!retry)
 else if(['meaning','speak','listen','tones'].includes(q.kind)&&!retry)play(q.w.id)
 if(s.upgraded)checkpoints.capture()
 window.scrollTo(0,0)
}
function renderBank(){
 if(frameQuestion(s.q))return renderFrame()
 const tile=(idx,i,built)=>btn(safe(s.bank[idx]),(built?'remove:':'place:')+i,'tile',built?'aria-label="Remove '+safe(s.bank[idx])+'"':s.order.includes(i)?'disabled':'')
 el('built').innerHTML=s.order.map((v,i)=>tile(v,i,true)).join('')
 el('bank').innerHTML=s.bank.map((v,i)=>tile(i,i,false)).join('')
 el('check').disabled=!s.order.length
}
function remember(w,correct){
 scheduleRecall(w,correct)
 if(correct){
  state.known[w.id]=(state.known[w.id]||0)+1
  if(!s.q.retry&&(s.mode==='mistakes'||s.mode==='mixed'||s.mode==='recall'||s.mode==='legend'))state.errors=state.errors.filter(n=>n!==w.id)
 }else if(!state.errors.includes(w.id))state.errors.push(w.id)
 save()
}
function pairs(v,b){
 if(b.disabled)return
 const old=s.pair
 if(old)old.classList.remove('selected')
 if(old===b){s.pair=null;return}
 if(!old||old.dataset.side===b.dataset.side){s.pair=b;b.classList.add('selected');chime('pick');return}
 s.pair=null
 const match=old.dataset.act===b.dataset.act
 chime(match?'pair':false)
 if(!match){
  s.miss++;remember(allWords[+v],false);remember(allWords[+old.dataset.act.split(':')[1]],false)
  for(const x of [b,old]){x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),350)}
 }else{
  for(const card of [b,old]){card.classList.remove('shake');card.disabled=true}
  remember(allWords[+v],true);s.pairs++
  el('pairs').textContent=s.pairs+' / '+s.q.rows.length+' matched'
  bounce(el('pairs'))
  lessonProgress()
  if(s.pairs===s.q.rows.length){s.score++;s.i++;if(s.i===s.qs.length)finishLesson(true);else question()}
 }
}
function record(){
 if(rec){rec.stop();return}
 el('check').disabled=true
 el('record').classList.add('listeningNow')
 el('record').innerHTML='<span class="waves">'+('<i></i>'.repeat(5))+'</span> Tap to stop'
 el('heard').textContent='Speak in '+activeCourse.name+' now.'
 listenForMandarin(results=>{
  el('record').classList.remove('listeningNow')
  const found=results.find(t=>recognizes(t,s.q.w))
  s.heard=found||results[0]||''
  if(found){checkAnswer();return}
  el('record').innerHTML=icon('mic')+' Try again'
  el('heard').textContent='I heard “'+s.heard+'”. Listen again, then give it another try.'
  el('check').disabled=false
 },message=>{
  el('record').classList.remove('listeningNow')
  el('record').innerHTML=icon('mic')+' Try again'
  el('heard').textContent=message
 },message=>{el('heard').textContent=message})
}
function checkAnswer(skip=false,draft=null){
 if(!s||s.ended||s.study||s.checked||(!skip&&el('check')?.disabled&&s.q.kind!=='speak'))return
 stopAudio();stopMic()
 const q=s.q,k=q.kind,frame=frameQuestion(q)?frameFor(q.w):null,w=frame?frame.answer:q.w
 let correct=false,answer=''
 if(frame)({answer,correct}=frameGrade())
 else if(k==='speak'){answer=s.heard;correct=recognizes(answer,w)}
 else if(k==='type'){answer=el('answer').value;correct=recognizes(answer,w)||!!w.py&&fold(answer)===fold(w.py)}
 else if(k==='build'){const tiles=s.order.map(n=>s.bank[n]);answer=tiles.join(/\s/.test(w.zh)?' ':'');correct=(japanese()||chinese())?spoken(tiles.join(''))===spoken(w.zh):tiles.join('')===tileParts(w).join('')}
 else if(s.choice!==null){
  const a=s.opts[s.choice];correct=w.id===a.id;answer=a.zh+' · '+a.en
 }
 if(skip)correct=false
 if(draft)correct=!!draft.correct
 s.checked=true;s.answer=answer;s.correct=correct;s.skipped=skip
 if(!draft){
  if(correct){
   s.score++
   s.combo=(s.combo||0)+1
   if(k==='listen'||k==='tones')day().listen++
   if(k==='speak')day().speak++
  }else{
   s.combo=0
   s.miss++
   if(!q.retry&&s.mode!=='legend')s.qs.splice(s.i+3,0,{...q,retry:true})
  }
  if(frame)state.framesDone[frame.id]=correct
  else remember(w,correct)
  checkpoints.capture()
  chime(correct&&s.combo%5===0?'reward':correct)
 }
 const question=$('.question')
 question.dataset.result=correct?'right':'miss'
 question.querySelectorAll('.choice').forEach((b,i)=>{
  const right=s.opts[i].id===w.id
  b.classList.toggle('correct',right)
  if(right||i===s.choice){
   b.querySelector('small').innerHTML=icon(right?'check':'x')
   b.setAttribute('aria-label',(right?'Correct answer. ':'Your answer. ')+b.textContent)
  }
 })
 if(k==='speak'){
  el('record').classList.remove('listeningNow')
  el('record').innerHTML=icon(correct?'check':'mic')+(correct?'Well said!':skip?'Skipped':'Try again next time')
  el('heard').textContent=s.heard?'Heard “'+s.heard+'”':''
 }
 if(s.mode==='legend')$('.lessonTop .heart').innerHTML=icon('heart')+' '+Math.max(0,3-s.miss)
 const fail=s.mode==='legend'&&s.miss>=3
 const milestone=correct&&(s.combo===3||s.combo%5===0)
 const title=milestone?s.combo+' in a row!':correct?['Excellent!','Nicely done!','Great job!'][s.i%3]:skip?'Let’s review':'Not quite'
 const info=`<div class="feedback" tabindex="-1">
 <b>${icon(correct?'check':'x')} ${title}</b>
 <div class="solution">${frame?frameAudio(frame):playBtn(w.id)}<span><strong lang="${targetLang()}" dir="auto">${w.zh}</strong>${w.py?' · '+w.py:''} · ${w.en}</span></div>
 ${!correct?'<div class="fix-clue">'+safe(frame?frameHint(frame):correctionFor(q))+'</div>':''}
 ${link(frame?'See the pattern':'Explain my answer','explain')}</div>`
 const foot=$('.answerBar')
 foot.classList.add(correct?'great':'wrong')
 foot.innerHTML=`<div role="status">${info}${button(fail?'See results':'Continue','next',correct?'green':'red')}</div>`
 $('.translation')?.remove()
 if(correct){
  if(!draft)celebrate($('.feedback b'),milestone?20:6)
  if(milestone)$('.lessonTop').classList.add('milestone')
  $('.phraseRow .mascot')?.classList.add('happy')
 }
 else {
  if(!draft&&!skip)question.querySelector('.choice.selected:not(.correct),#built,#answer')?.classList.add('shake')
  $('.phraseRow .mascot')?.classList.add('thinking')
 }
 question.querySelectorAll('button:not(.play):not(.slow),input').forEach(b=>b.disabled=true)
 $('.feedback').focus({preventScroll:true})
 lessonProgress()
}
function explain(){
 const {w,kind}=s.q
 if(frameQuestion(s.q)){
  const f=frameFor(w)
  pop('<h2 class="keep-title">'+safe(f.goal)+'</h2>'+frameModel(f)+'<div class="frame-solved">'+frameAudio(f)+'<strong dir="auto">'+safe(f.answer.zh)+'</strong><p>'+safe(f.answer.en)+'</p></div>'+button('Got it','close','green full'),true)
  return
 }
 const contrast=!s.correct&&s.choice!==null&&s.opts[s.choice].id!==w.id?s.opts[s.choice]:null
 pop('<h2>Why this answer?</h2>'+wordRow(w)+(contrast?'<h3>Your choice</h3>'+wordRow(contrast):s.answer?'<p>Your answer was “'+safe(s.answer)+'”.</p>':'')+
 '<p>'+safe(studyNote([w]))+'</p>'+
 (kind==='scene'?'<h3>When to say it</h3><p>'+safe(sceneFor(w).prompt)+'</p>':'')+button('Got it','close','green full'))
}
function next(){
 if(!s||s.ended||!s.checked)return
 if(s.mode==='legend'&&s.miss>=3){finishLesson(false);return}
 if(++s.i===s.qs.length){finishLesson(true);return}
 question()
}
function finishLesson(win){
 if(!s||s.ended)return
 checkpoints.forget();s.ended=true;closePop();clearInterval(s.timer);stopAudio();stopMic()
 const legendary=s.mode==='legend',u=state.unit
 const clean=s.miss===0
 let amount=0
 if(win){
  if(legendary)state.legend[u]=true
  if(s.node!==null&&current(u)===s.node)state.lessons[u]=progress(u)+1
  amount=reward(s.xp,clean)
 }
 if(!win)save()
 const title=win?(legendary?'Legendary!':clean?'Perfect lesson!':'Lesson complete!'):legendary?'Try Legendary again':'Time’s up!'
 // Matching stores completed rounds in score. Report precision per pair.
 const hits=s.mode==='match'?sum(s.qs.slice(0,s.i).map(q=>q.rows.length))+(s.i<s.qs.length?s.pairs:0):s.score
 const accuracy=Math.round(hits/Math.max(1,hits+s.miss)*100)
 const seconds=Math.round((Date.now()-s.start)/1000)
 const duration=seconds<60?seconds+'s':Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
 const cards=[['bolt','XP earned',amount+' XP'],['target','Accuracy',accuracy+'%'],['clock','Time',duration]]
 const sparks=win?svg([[18,32,1],[32,65,.65],[148,26,.8],[160,75,1.15],[145,98,.55]].map(([x,y,k],i)=>g(`translate(${x} ${y}) scale(${k})`,p(sparkle,i%2?'#ffbf19':'#ffda54'))).join(''),'0 0 180 112','lesson-sparks'):''
 const rewards=`<p class="earnings"><span>${icon('flame')}${state.streak} day streak</span><span>${icon('gems')}+5 gems</span></p>`
 el('app').innerHTML=`<main class="results">
 <div class="celebration ${win?'won':'try-again'}">${sparks}${mascot()}</div>
 <h1 tabindex="-1">${title}</h1>
 ${win?rewards:'<p>You can retry as often as you like.</p>'}
 <div class="totals">${cards.map(([ic,label,val])=>'<div><small>'+label+'</small><b>'+icon(ic)+val+'</b></div>').join('')}</div>
  ${!win?button('Try again','retry','blue full'):''}
 ${win?lastTry():''}
 ${win&&s.node===6?button('Try Legendary','legend','amber full'):''}
 ${win&&(s.node===6||legendary)&&u<units.length-1?button('Next unit','nextUnit','blue full'):''}${button('Continue','end','green full')}</main>`
 $('.results h1').focus({preventScroll:true})
 if(win){chime('finish');celebrate($('.celebration'),42)}
 window.scrollTo(0,0)
}
function endSession(){
 if(!s?.ended)checkpoints.capture()
 clearInterval(s?.timer);s=null;stopAudio();stopMic();closePop();render(true)
 if(page==='Learn'&&progress(state.unit)>1)$('.now')?.scrollIntoView({block:'center'})
}
