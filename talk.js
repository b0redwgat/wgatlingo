// The numbers in the scripts refer to the course's Mandarin recordings.
// Each choice maps a response to its next line. Terminal lines have no choices.
const talkAction = (() => {
 const scenes = [
  {title:'A new classmate',tag:'Introductions',steps:[
   [1,'Return the morning greeting.',{0:1,1:1},14],
   [21,'Introduce yourself as Xiaoming or Xiaohong.',{22:2,23:3},20],
   [23,'Tell Xiaohong it’s nice to meet her.',{31:4},21],
   [22,'Tell Xiaoming it’s nice to meet him.',{31:4},21],
   [31,'Say goodbye until tomorrow.',{13:5},4],
   [13]
  ]},
  {title:'A call from home',tag:'Feelings',steps:[
   [2,'Greet your friend this evening.',{0:1,2:1},1],
   [4,'Say you feel well or a little tired.',{5:2,218:3},109],
   [109,'Suggest six or put it off until next time.',{110:4,143:5},108],
   [220,'Thank your friend.',{8:6},9],
   [13],
   [12],
   [9,'Wish your friend a good night.',{14:7},1],
   [14]
  ]},
  {title:'Weekend plans',tag:'Time and weather',steps:[
   [108,'It’s Friday. Tell your friend.',{101:1},100],
   [168,'Is it cold or nice out?',{169:2,171:3},170],
   [174,'Thank your friend for the advice.',{8:4},9],
   [140,'Accept or suggest another time.',{142:5,143:6},169],
   [9],
   [15],
   [12]
  ]},
  {title:'Order at a café',tag:'Food and drink',steps:[
   [0,'Greet the barista.',{0:1,1:1},13],
   [54,'Order coffee, a cup of tea or water.',{53:2,52:2,55:3},90],
   [[56,57],'Choose hot or iced.',{56:3,57:3},59,'Hot or iced?'],
   [61,'It costs ten yuan. Thank the barista or leave a tip.',{8:4,63:5},60],
   [9],
   [8,'Reply politely to the thank-you.',{9:6},10],
   [12]
  ]},
  {title:'At the market',tag:'Shopping',steps:[
   [251,'Ask to try something on or ask the price.',{154:1,60:2},95],
   [152,'The seller offers a shirt. Ask how much it costs.',{60:2},61],
   [156,'Buy it or try to get a lower price.',{159:3,158:4},95],
   [8,'Say goodbye.',{12:5},1],
   [43,'The seller offers twenty yuan. Take it or say goodbye.',{159:3,12:5},156],
   [12]
  ]},
  {title:'A birthday surprise',tag:'Celebrations',steps:[
   [252,'Thank your friend for the birthday wish.',{8:1},9],
   [246,'Tell your friend you like the gift a lot.',{247:2},155],
   [250,'Accept the invitation or suggest next time.',{142:3,143:4},172],
   [89,'Ask for noodles or dumplings.',{90:5,82:5},52],
   [12],
   [54,'Order a drink.',{52:6,53:6,55:6},82],
   [94,'Say you’re full or compliment the food.',{94:7,95:7},88],
   [12]
  ]},
  {title:'Finding your way',tag:'Around town',steps:[
   [0,'Ask about the restroom or the station.',{120:1,127:2},141],
   [121,'Thank the person or ask them to repeat.',{8:3,189:4},9],
   [[122,123],'You got directions. Thank them or ask for a slower repeat.',{8:3,190:5},9],
   [9],
   [121,'Thank them.',{8:3},10],
   [[122,123],'Thank them.',{8:3},10,null,true]
  ]}
 ]
 // Each chapter has two alternating speakers, a question, choices, and a clue.
 const stories=[
  {title:'A change of weather',tag:'Weather',names:['Bao','Mei'],chapters:[
   [[168,169,174,8],'What does Bao suggest?', ['Put on a coat','Go for a swim','Eat breakfast'],'穿上 means “put on” and 外套 is a coat.'],
   [[170,173,8,9],'When will it rain?', ['Tomorrow','Tonight','Today'],'明天 points to tomorrow. 带把伞吧 is a suggestion to bring an umbrella.'],
   [[172,175,142,15],'What is the new plan?', ['Go home','Wait at the station','Go shopping'],'回家 means “go home.” The final 吧 softens the suggestion.']
  ]},
  {title:'Two new friends',tag:'First day of school',names:['Xiaohong','Xiaoming'],chapters:[
   [[1,1,21,22],'What is the boy’s name?', ['Xiaoming','Xiaohong','Bao'],'我叫 is followed by the speaker’s name.'],
   [[23,27,26,31],'Who is Xiaohong?', ['A student','A teacher','A parent'],'老师 is in the question. She answers with 学生, a student.'],
   [[138,136,139,13],'What does Xiaohong like best?', ['Swimming','Reading','Running'],'最喜欢 means “like best.” Xiaoming likes reading, but Xiaohong says 游泳.']
  ]},
  {title:'Lunch for two',tag:'At the restaurant',names:['Lin','Bao'],chapters:[
   [[88,89,90,93],'What would Lin like?', ['Noodles','Eggs','Dumplings'],'林 says 我想吃面条. The last word is noodles.'],
   [[54,53,56,57],'What does Bao order?', ['Iced coffee','Hot coffee','Cold milk'],'Bao says 我要咖啡 and chooses 冰的, which means iced.'],
   [[60,61,63,8],'What does Lin tell Bao?', ['Keep the change','Try the rice','Pay by card'],'不用找了 lets someone know they can keep the change.']
  ]},
  {title:'An early night',tag:'Checking in',names:['Bao','Lin'],chapters:[
   [[4,219,216,217],'What is wrong with Lin?', ['Her head hurts','She feels hungry','She feels nervous'],'头 is the head. 疼 describes pain.'],
   [[221,8,220,142],'What does Bao suggest after water?', ['Get some rest','Eat dinner','Go running'],'休息一下 means to rest for a bit.'],
   [[4,223,220,235],'What does Lin want to do now?', ['Sleep','Read a book','Watch a movie'],'想 tells us what Lin wants to do. 睡觉 means sleep.']
  ]}
 ]
 let session=null, timer=0, audioRun=0, micRun=0, worker=null
 const label=['Guided call','Roleplay','Story','AI conversation']
 const valid=t=>session===t&&modal.open
 function cancelMic(){
  micRun++
  if(session?.mic){session.mic=false;stopMic()}
 }
 function silence(){
  audioRun++
  clearTimeout(timer)
  stopAudio()
  modal.querySelector('.tk-speaking')?.classList.remove('tk-speaking')
 }
 function clear(){
  if(!session)return
  cancelMic()
  silence()
  worker?.terminate()
  worker=null
  session=null
 }
 modal.addEventListener('close',()=>{if(!modal.open)clear()})
 const top=(title,kicker,back='converse')=>`<div class="tk-heading">${btn(icon('arrow'),back,'tk-back','aria-label="Back to conversations"')}<div><small>${kicker}</small><h2>${title}</h2></div>${session?.mode<3?btn(session.slow?'0.7×':'1×','talkSpeed','tk-speed','aria-label="Slow playback" title="Slow playback" aria-pressed="'+session.slow+'"'):''}</div>`
 function show(html){
  pop(`<div class="tk">${html}</div>`,true)
  modal.scrollTop=0
 }
 function hub(mode=0){
  clear()
  const tabs=['Call','Roleplay','Stories','AI chat']
  const intro=['Call '+coachName()+' for guided practice. '+(state.mic?'Speak, type, or choose a reply.':'Type or choose a reply.'),'Play a part in a short scene. Your choices change what happens next.','Listen to a short conversation, then answer one question per part.']
  const list=mode===2?stories:scenes
  show(`<h2>Conversations</h2>
   <div class="tk-tabs">${tabs.map((name,i)=>btn(name,'talkMode:'+i,'','aria-pressed="'+(mode===i)+'"')).join('')}</div>`+
   (mode===3?aiInfo():`<p>${intro[mode]}</p><div class="tk-list">${list.map((item,i)=>{
     if(mode===0&&i>2||mode===1&&i<3)return ''
     const symbol=mode===2?['book','chat','shop','heart'][i]:['book','heart','clock','shop','gems','quests','flag'][i]
     return btn(`${icon(symbol)}<span><b>${item.title}</b><small>${item.tag}</small></span>${icon('arrow')}`,(mode===2?'talkStory:':'talkStart:')+i)
    }).join('')}</div>`))
 }
 const asList=id=>Array.isArray(id)?id:[id]
 const phrase=(id,english=false)=>`<b lang="zh-CN">${words[id].zh}</b>${state.py?' <small>'+words[id].py+'</small>':''}${english?'<div>'+words[id].en+'</div>':''}`
 function playback(ids,slow=session.slow??state.slow,offset=0,button=null){
  if(session.mic)microphone(false)
  silence()
  const t=session, token=audioRun
  function next(i){
   if(!valid(t)||token!==audioRun)return
   if(i>=ids.length)return
   const node=modal.querySelector('[data-line="'+(i+offset)+'"]')||(button?.closest('.tk-answer')?null:modal.querySelector('.tk-stage'))
   node?.classList.add('tk-speaking')
   play(ids[i],slow,button||node?.querySelector('.tk-listen')||modal.querySelector('.tk-prompt .tk-listen'))
   // The shared player keeps its audio handle until the recording or system
   // voice finishes. Wait for either path before advancing a multi-line scene.
   const clip=player
   const advance=()=>{
    if(token!==audioRun||!valid(t))return
    if(clip&&player===clip){timer=setTimeout(advance,70);return}
    node?.classList.remove('tk-speaking')
    if(!player&&i+1<ids.length)timer=setTimeout(()=>next(i+1),240)
   }
   advance()
  }
  next(0)
 }
 const listenButton=(id,action='talkHear:'+id)=>btn(icon('speaker'),action,'tk-listen','aria-label="Play Mandarin"')
 const stage=()=>`<div class="tk-stage"><span>${session.mode===3?'AI • '+coachName():coachName()}</span>${mascot()}<i></i><i></i><i></i><i></i><i></i></div>`
 const transcript=()=>`<div class="tk-log">${session.lines.map((row,i)=>`<div data-line="${i}" class="tk-line ${row.mine?'tk-own':''}"><div><small>${row.name}</small>${row.id!=null?phrase(row.id,true):'<b lang="zh-CN">'+safe(row.text)+'</b>'}</div>${listenButton(null,'talkReplay:'+i)}</div>`).join('')}</div>`
 const line=(id,mine=false,name=mine?'You':coachName())=>({id,mine,name})
 function start(mode,id){
  clear()
  session={mode,id,item:mode===2?stories[id]:scenes[id],at:0,lines:[],misses:0,spoken:0,typing:!state.mic,slow:!!state.slow}
  if(mode===2)chapter()
  else turn()
 }
 const input=()=>`<div class="tk-input"><input id="tk-message" aria-label="Your reply" maxlength="120" autocomplete="off" placeholder="${session.mode===3?'Type a message':'Hanzi or pinyin'}">${button('Send','talkSend','blue')}</div>`
 const controls=()=>`${state.mic?`<div class="tk-controls">${button(icon('mic')+' Speak','talkMic','blue','id="tk-mic"')}${session.mode===3?'':btn(session.typing?'Hide input':'Type reply','talkType','link','id="tk-type" aria-controls="tk-input" aria-expanded="'+session.typing+'"')}</div>`:''}
 <div id="tk-input" ${session.mode!==3&&!session.typing?'hidden':''}>${input()}</div>
 <div id="tk-feedback" role="status"></div>
 ${state.mic?'<small class="tk-note">'+(state.localVoice?'Speech recognition runs on your device.':'Your browser may send speech to its recognition service.')+'</small>':''}`
 function turn(){
  const t=session, [prompt,cue,replies,distractor,gloss,slow]=t.item.steps[t.at]
  const keepTyping=t.typing&&document.activeElement?.id==='tk-message'
  t.prompt=asList(prompt)
  if(slow)t.slow=true
  t.prompt.forEach(id=>t.lines.push(line(id)))
  t.replies=replies
  const choices=Object.keys(replies||{}).map(Number)
  if(t.mode===1&&replies)choices.push(distractor)
  const answerList=shuffle(choices).map(id=>`<div class="tk-answer">${btn(phrase(id,t.mode===0),'talkReply:'+id)}${listenButton(id)}</div>`).join('')
  const last=t.lines.at(-t.prompt.length-1)
  const count=t.lines.filter(row=>row.mine).length
  show(top(t.item.title,label[t.mode]+(replies?' · Turn '+(count+1):' · Review'),'talkMode:'+t.mode)+
   (t.mode===0?stage():'')+
   (last?`<div class="tk-prev">You · ${phrase(last.id)}</div>`:'')+
   `<div class="tk-prompt">${t.mode===1?coachAvatar():''}<div>${t.prompt.map(id=>phrase(id)).join(' / ')}<details class="tk-gloss" ${t.translated?'open':''}><summary>Translation</summary>${gloss||t.prompt.map(id=>words[id].en).join(' · ')}</details></div>${listenButton(null,'talkRepeat')}</div>`+
   (replies?`<h3>${cue}</h3>
   ${t.mode===0?'<details class="tk-hints" '+(t.hints?'open':'')+'><summary>Possible replies</summary>'+answerList+'</details>':answerList}
   ${controls()}`:button('Finish & review','talkFinish','green full')))
  if(keepTyping)el('tk-message')?.focus({preventScroll:true})
  playback(t.prompt)
 }
 const normal=value=>/[\u4e00-\u9fff]/.test(value)?spoken(value):fold(value).replace(/[1-5]/g,'')
 function feedback(message){
  const node=el('tk-feedback')
  if(node){node.textContent=message;if(message)node.scrollIntoView({block:'nearest'})}
 }
 function miss(message){
  session.misses++
  feedback(message)
 }
 function submit(variants,spoken=false){
  const t=session
  if(!variants[0]?.trim())return feedback('Write or say something first.')
  if(t.mode===3){sendAI(variants[0],spoken);return}
  if(!t.replies)return
  const texts=variants.map(normal)
  const id=Object.keys(t.replies).map(Number).find(i=>texts.includes(normal(words[i].zh))||texts.includes(normal(words[i].py)))
  if(id==null){
   if(spoken)feedback('Heard “'+variants[0]+'”. Try one of the suggested replies, or type it.')
   else miss('Try one of the suggested phrases. For example, '+words[Object.keys(t.replies)[0]].zh+' fits here.')
   return
  }
  if(spoken)t.spoken++
  reply(id)
 }
 function reply(id){
  const t=session
  if(!t.replies)return
  cancelMic()
  if(!Object.hasOwn(t.replies,id)){
   const example=words[Object.keys(t.replies)[0]]
   if(el('tk-mic'))resetButton()
   const answer=modal.querySelector('[data-act="talkReply:'+id+'"]')
   if(answer){answer.disabled=true;answer.parentElement.classList.add('tk-missed')}
   miss(words[id].zh+' means “'+words[id].en+'”. Try “'+example.en+'” in Mandarin.')
   return
  }
  t.hints=!!modal.querySelector('.tk-hints[open]')
  t.translated=!!modal.querySelector('.tk-gloss[open]')
  t.lines.push(line(id,true))
  t.at=t.replies[id]
  turn()
 }
 function resetButton(){
  const b=el('tk-mic')
  if(b){b.classList.remove('tk-hot');b.innerHTML=icon('mic')+' Speak'}
 }
 function setTyping(on){
  session.typing=on
  el('tk-input').hidden=!on
  const toggle=el('tk-type')
  if(toggle){
   toggle.textContent=on?'Hide input':'Type reply'
   toggle.setAttribute('aria-expanded',String(on))
  }
 }
 function microphone(enabled=true){
  const t=session
  if(!t||t.waiting)return
  // Stop should finish the take so short utterances can still be recognized.
  // Switching to a different input method cancels it instead.
  if(t.mic&&enabled&&rec?.stop){
   try{rec.stop();return}catch{}
  }
  if(t.mic||!enabled){cancelMic();resetButton();feedback('');return}
  silence()
  t.mic=true
  const token=++micRun
  const b=el('tk-mic')
  b.classList.add('tk-hot')
  b.innerHTML=icon('mic')+' Stop'
  feedback('Listening for Mandarin…')
  function finish(callback){
   if(token!==micRun||!valid(t))return
   t.mic=false
   micRun++
   resetButton()
   callback()
  }
  listenForMandarin(
   results=>finish(()=>submit(results,true)),
   msg=>finish(()=>{setTyping(true);feedback(msg+' You can also type your reply.')}),msg=>{if(token===micRun&&valid(t))feedback(msg)}
  )
 }
 function chapter(){
  const t=session,[ids,question,answers,why]=t.item.chapters[t.at]
  t.prompt=ids
  ids.forEach((id,i)=>t.lines.push(line(id,!!(i%2),t.item.names[i%2])))
  t.solved=false
  show(top(t.item.title,'Story • Part '+(t.at+1)+' of 3','talkMode:2')+
   `<div class="tk-story">${ids.map((id,i)=>`<div data-line="${i}" class="tk-line ${i%2?'tk-own':''}"><div><small>${t.item.names[i%2]}</small>${phrase(id)}</div>${listenButton(id,'talkSingle:'+i)}</div>`).join('')}</div>
    <div class="tk-sceneTools">${link('Replay scene','talkRepeat')+link('Translate','talkTranslate')}</div>
    <h3>${question}</h3><div id="tk-answers">${shuffle([0,1,2]).map(i=>btn(answers[i],'talkAnswer:'+i,'tk-storychoice')).join('')}</div>
    <div role="status" id="tk-feedback"></div>`)
  playback(ids)
 }
 function answer(i,element){
  const t=session
  if(t.solved)return
  silence()
  if(i!==0){
   element.disabled=true
   miss('Try again. Replay a line or tap Translate for help.')
   return
  }
  t.solved=true
  chime()
  el('tk-answers').innerHTML=`<div class="tk-correct">${icon('check')}<div><b>${t.item.chapters[t.at][2][0]}</b><br>${t.item.chapters[t.at][3]}</div></div>`+
   (t.at===2?button('Finish & review','talkFinish','green full'):button('Continue','talkNext','green full'))
  feedback('')
  el('tk-answers').lastElementChild.scrollIntoView({block:'nearest'})
 }
 function finish(){
  const t=session
  if(!t||t.finished)return
  cancelMic();silence()
  t.finished=true
  worker?.terminate()
  worker=null
  const achieved=t.mode===3?t.lines.filter(row=>row.mine).length>=3:true
  let prize=0
  if(achieved){
   day().listen+=t.lines.filter(row=>(t.mode===2||!row.mine)&&row.id!=null).length
   day().speak+=t.spoken
   for(const row of t.lines){
    if(row.mine&&row.id!=null&&t.mode<2)state.known[row.id]=(state.known[row.id]||0)+1
   }
   prize=reward(15,t.mode!==3&&!t.misses)
   chime()
   render()
  }
  const replies=t.lines.filter(row=>row.mine).length
  const summary=t.mode===2?'3 parts complete':replies+(replies===1?' reply':' replies')+(t.spoken?' · '+t.spoken+' spoken':'')
  show(`<div class="tk-end">${icon(achieved?'medal':'chat')}<h2>${achieved?'Great work!':'Call ended'}</h2><p>${summary}</p>${prize?'<b>+'+prize+' XP • +5 gems</b>':''}</div>
   <h3>${t.mode===2?'Story':'Conversation'} transcript</h3>${transcript()}
   ${button('Done','close','green full')}
   <div class="tk-bottom">${link('Save transcript','talkSave')}${link('More practice','converse')}</div>`)
 }
 function saveTranscript(){
  const text=session.lines.map(row=>{
   const w=words[row.id]
   return row.name+' — '+(w?w.zh+'  ·  '+w.py+'  ·  '+w.en:row.text)
  }).join('\n')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  a.download='wgatlingo-conversation.txt'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }

 // Loading the optional model in a separate worker keeps the rest of the site
 // responsive. Closing the dialog releases the GPU and stops pending downloads.
 function aiInfo(){
  return `<div class="tk-ai">${coachAvatar()}<h3>Talk freely with ${coachName()}</h3>
    <p>Use Mandarin to chat about your day. Speech or text works. Replies come from a local AI model and can contain mistakes.</p></div>
    <p>Qwen2.5 1.5B runs in this browser with WebGPU. The first run downloads about 1 GB from Hugging Face, jsDelivr and GitHub. Your browser may cache the model.</p>
    <p>Conversation text stays on this device. Your browser may use online services for speech. Audio replies need a Mandarin system voice.</p>
    ${navigator.gpu&&window.Worker?button('Load model & start','talkLoad','purple full'):'<p class="tk-correct">WebGPU isn’t available here. Try a guided call on this device.</p>'}
    ${button('Try a guided call','talkMode:0','outline full')}`
 }
 function modelWorker(){
  let engine
  self.onmessage=async event=>{
   try{
    if(event.data===null){
     const adapter=await navigator.gpu?.requestAdapter()
     if(!adapter){self.postMessage({error:'No compatible graphics device was found.'});return}
     const {CreateMLCEngine}=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.80/lib/index.js')
     const precision=adapter.features.has('shader-f16')?'16':'32'
     engine=await CreateMLCEngine('Qwen2.5-1.5B-Instruct-q4f'+precision+'_1-MLC',{
      initProgressCallback:r=>self.postMessage({status:r.text,progress:r.progress})
     })
     self.postMessage({ready:true})
    }else{
     const out=await engine.chat.completions.create({
      messages:event.data,max_tokens:110,temperature:0.65,repetition_penalty:1.1
     })
     const text=out.choices[0].message.content.trim()
     if(!text)throw new Error('Missing reply')
     self.postMessage({text})
    }
   }catch{self.postMessage({error:'The model could not run. Check your connection and available graphics memory.'})}
  }
 }
 function aiError(t,msg){
  if(!valid(t))return
  worker?.terminate()
  worker=null
  t.waiting=false
  show(top('AI chat','On this device','talkMode:3')+'<p>'+safe(msg)+'</p>'+
   (t.lines.length?transcript():'')+
   button('Try again','talkLoad','purple full')+button('Use guided calls','talkMode:0','outline full'))
 }
 function loadAI(){
  clear()
  const t=session={mode:3,lines:[],spoken:0,waiting:true}
  show(top('Preparing chat','On this device','talkMode:3')+
   '<p id="tk-status" role="status">Checking your graphics device…</p><div id="tk-progress">'+bar(0,1)+'</div>'+
   '<p>This can take several minutes on first use. You can close this window to stop.</p>'+button('Cancel','talkMode:3','outline full'))
  try{
   const source=URL.createObjectURL(new Blob(['('+modelWorker.toString()+')()'],{type:'text/javascript'}))
   // Dynamic import inside a classic worker also works for the downloadable site.
   worker=new Worker(source)
   URL.revokeObjectURL(source)
   worker.onerror=()=>aiError(t,'This browser couldn’t start the local model.')
   worker.onmessage=({data})=>{
    if(!valid(t)||t.finished||!worker)return
    if(data.error){aiError(t,data.error);return}
    if(data.status){
     if(el('tk-status'))el('tk-status').textContent=data.status
     if(el('tk-progress'))el('tk-progress').innerHTML=bar(Math.max(0,data.progress||0),1)
     return
    }
    if(data.ready||data.text){
     t.waiting=false
     if(data.ready)t.lines.push(line(4))
     else t.lines.push({name:coachName(),text:data.text})
     aiTurn()
    }
   }
   worker.postMessage(null)
  }catch{aiError(t,'Your browser couldn’t load the local AI library.')}
 }
 function aiTurn(){
  const t=session,last=t.lines.at(-1)
  show(top('Talk freely','On-device AI','talkMode:3')+stage()+
   (t.lines.length>1?`<div class="tk-prev">You · ${safe(t.lines.at(-2).text)}</div>`:'')+
   `<div class="tk-prompt"><div>${last.id!=null?phrase(last.id,true):'<b lang="zh-CN">'+safe(last.text)+'</b>'}</div>${listenButton(null,'talkReplay:'+(t.lines.length-1))}</div>
   <div class="tk-ai-note">AI can make mistakes. Send three replies for XP.</div>
   ${controls()}${button('End & review','talkFinish','outline full')}`)
  replay(last)
 }
 function sendAI(text,spoken){
  const t=session
  if(t.waiting||!worker)return
  cancelMic();silence()
  if(spoken)t.spoken++
  t.lines.push({name:'You',mine:true,text:text.trim().slice(0,120)})
  t.waiting=true
  show(top('Talk freely','On-device AI','talkMode:3')+stage()+
    '<div class="tk-prev">You · '+safe(t.lines.at(-1).text)+'</div><p role="status">' + coachName() + ' is thinking…</p>'+button('End & review','talkFinish','outline full'))
  const recent=t.lines.slice(-9).map(row=>({role:row.mine?'user':'assistant',content:row.id!=null?words[row.id].zh+'？':row.text}))
  if(recent[0].role==='assistant'){
   recent.unshift({role:'user',content:'你好！'})
  }
  worker.postMessage([{role:'system',content:'你是小熊猫宝宝，正在和一个初学中文的朋友聊天。用简单的简体中文直接回应，最多两句短句。每次问一个简短的相关问题。不要写动作，不要用英文。'},...recent])
 }
 function replay(row,index=0){
  if(row.id!=null){playback([row.id],session.slow??state.slow,index);return}
  if(session.mic)microphone(false)
  silence()
  const voice=window.speechSynthesis?.getVoices().find(v=>/^(zh[-_]?(CN|Hans)|cmn)/i.test(v.lang))
  if(!voice){
   let note=el('tk-voice-note')
   if(!note){
    note=document.createElement('small');note.id='tk-voice-note';note.className='tk-note'
    modal.querySelector('.tk-prompt,.tk-log')?.before(note)
   }
   note.textContent='No Mandarin system voice found. You can read the reply or use the recorded guided calls.'
   return
  }
  const u=new SpeechSynthesisUtterance(row.text)
  const node=modal.querySelector('[data-line="'+index+'"]')||modal.querySelector('.tk-stage')
  u.voice=voice;u.volume=voiceVolume();u.lang='zh-CN';u.rate=state.slow?.68:.88
  u.onstart=()=>node?.classList.add('tk-speaking')
  u.onend=u.onerror=()=>node?.classList.remove('tk-speaking')
  speechSynthesis.speak(u)
 }
 modal.addEventListener('keydown',e=>{
  if(e.target.id==='tk-message'&&e.key==='Enter'&&!e.isComposing){
   e.preventDefault();e.stopPropagation()
   cancelMic();resetButton()
   submit([e.target.value])
  }
 })
 return function(a,v,element){
  if(a==='converse'){hub();return true}
  if(!a.startsWith('talk'))return false
  const n=Number(v),t=session
  switch(a){
   case 'talkMode':hub(n);break
   case 'talkStart':start(n<3?0:1,n);break
   case 'talkStory':start(2,n);break
   case 'talkNext':if(t.solved){t.at++;chapter()}break
   case 'talkAnswer':answer(n,element);break
   case 'talkReply':reply(n);break
   case 'talkType':microphone(false);setTyping(!t.typing);if(t.typing)el('tk-message').focus();break
   case 'talkSend':cancelMic();resetButton();submit([el('tk-message').value]);break
   case 'talkMic':microphone();break
   case 'talkSpeed':
    t.slow=!t.slow
    element.setAttribute('aria-pressed',String(t.slow))
    element.textContent=t.slow?'0.7×':'1×'
    playback(t.prompt)
    break
   case 'talkTranslate':{
    const on=!modal.querySelector('.tk-translation')
    element.textContent=on?'Hide English':'Translate'
    modal.querySelectorAll('.tk-story .tk-line>div').forEach((el,i)=>{
     if(on)el.insertAdjacentHTML('beforeend','<div class="tk-translation">'+words[t.prompt[i]].en+'</div>')
     else el.querySelector('.tk-translation')?.remove()
    })
    break
   }
   case 'talkRepeat':playback(t.prompt);break
   case 'talkHear':playback([n],t.slow,0,element);break
   case 'talkSingle':playback([t.prompt[n]],t.slow,n);break
   case 'talkReplay':replay(t.lines[n],n);break
   case 'talkFinish':finish();break
   case 'talkSave':saveTranscript();break
   case 'talkLoad':loadAI();break
  }
  return true
 }
})()
