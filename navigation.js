// Hash paths work on any GitHub Pages subdirectory, including on reload.
// Only display actions can be restored. A URL must never buy an item, grant XP,
// open the microphone, initialize an AI model or approve a connection.
const routes=(()=>{
 const names=navs.map(x=>x[0]).filter(n=>n!=='More')
 const dialogs={
  school:'foundations',languages:'languages',settings:'settings',username:'username',coachGallery:'coaches',wardrobe:'wardrobe',course:'units',invite:'share-profile',wgAdd:'add-friend',
  'nav:More':'more',hearts:'hearts',streak:'streak','wgEdit:0':'edit-profile','wgEdit:1':'edit-name',
  'lab:words':'word-bank','lab:guide':'tones',syncRoom:'pair',converse:'conversations',
  'talkMode:0':'calls','talkMode:1':'roleplay','talkMode:2':'stories','talkMode:3':'ai-chat'
 }
 const fromSlug=Object.fromEntries(Object.entries(dialogs).map(([a,k])=>[k,a]))
 const slot=new Map()
 let id=0,here,going=false
 function pathFor(name,u=state.unit){
  return '#/'+name.toLowerCase()+(name==='Learn'?'/'+(u+1):'')
 }
 function url(r){
  return pathFor(r.page,r.unit)+(r.lesson?'/lesson':'')+r.stack.map(k=>'/'+(dialogs[k]||k.replace(':','-'))).join('')
 }
 function decode(slug){
  if(slug==='foundations'&&!chinese()&&!japanese())return ''
  if(/^drill-[a-z]\d{1,2}$/.test(slug)&&schoolLesson(slug.slice(6)))return slug.replace('-',':')
  if(!chinese()&&/^(tones|conversations|calls|roleplay|stories|ai-chat|labtrace-.)$/.test(slug))return ''
  if(Object.hasOwn(fromSlug,slug))return fromSlug[slug]
  if(/^guide-\d{1,2}$/.test(slug)&&units[+slug.slice(6)])return slug.replace('-',':')
  if(/^node-[0-6]$/.test(slug)&&slug!=='node-3')return slug.replace('-',':')
  if(/^labtrace-.$/u.test(slug)&&Object.hasOwn(strokes,slug.slice(9)))return slug.replace('-',':')
  return ''
 }
 function base(){return {wg:3,language:state.language,page,unit:state.unit,stack:[],lesson:0,depth:0,y:0,menuY:0}}
 function write(r,replace=false){
  const change=replace?'replaceState':'pushState'
  const next={...r,idx:(here?.idx||0)+(replace?0:1)}
  try{history[change](next,'',url(next))}catch{history[change](next,'')}
  here=next
 }
 function remember(){
  if(!here||going)return
  const pos={...here,y:window.scrollY,menuY:modal.scrollTop,find:el('labCharSearch')?.value||'',query:modal.open?el('labFind')?.value||'':'',labCharacters,labUnit}
  // Browsers can rate-limit history writes while a learner is typing.
  try{history.replaceState(pos,'');here=pos}catch{}
 }
 function screenIn(reverse=false){
  if(preferStill.matches)return
  const screen=$('.layout main')||$('.question')
  screen?.animate([{opacity:.5,transform:`translateX(${reverse?-12:12}px)`},{opacity:1,transform:'translateX(0)'}],{duration:210,easing:'cubic-bezier(.2,.75,.27,1)'})
 }
 function popIn(){
  if(preferStill.matches)return
  // Opening the dialog already has its own transition. Only animate an
  // in-place change of contents once, without moving fixed/sticky controls.
  if(modal.getAnimations().some(a=>a.animationName==='dialogIn'))return
  modal.animate([{opacity:.75,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:155,easing:'ease-out'})
 }
 function back(levels=1){
  if(going)return
  going=true
  history.go(-levels)
  setTimeout(()=>going=false,400)
 }
 function dismiss(){
  window.closeSelectMenu?.()
  if(here?.depth>0&&modal.open){back();return}
  closePop();stopAudio();stopMic()
 }
 function act(a,v,b){
  if(going)return
  const key=a+(v==null?'':':'+v),top=here.stack.at(-1)
  if(a==='close'||(a==='language'&&v===state.language))return dismiss()
  if(a==='talkMode'&&b?.closest('.tk-heading')&&here.depth>1)return back()
  // Word bank and tone guide link to one another. Reuse their parent entry.
  if(b&&['lab:guide','lab:words'].includes(key)&&key===here.stack.at(-2))return back()
  const wasModal=modal.open, previous=s
  // These actions can change the current screen. Answer input stays within the lesson.
  const moves=['nav','drill','unit','learn','legend','end','nextUnit','lab','labtrace','talkStart','talkMode','talkStory','wgFriend']
  if((!wasModal&&!s)||moves.includes(a)||Object.hasOwn(dialogs,key)||['exit','explain','voiceOptions','volume'].includes(a))remember()
  dispatch(a,v,b)
  if(a!=='node'||v!=='3')actionSound(a,v,b)
  if(key==='wgSave:1'&&modal.open&&el('wg-link')&&here.stack.at(-2)==='invite')return back()
  if(a==='language'||(a==='wgRestore'&&!modal.open)){
   slot.clear()
   write(base(),!!here.depth)
   screenIn()
   return
  }
  if(s&&s!==previous){
   slot.clear()
   const next={...base(),lesson:++id,draft:s.sid}
   write(next,!!here.depth||!!here.lesson)
   document.title='wgatlingo • '+s.title
   return
  }
  if(!s&&previous){
   slot.clear()
   if(a==='nextUnit'||state.unit!==here.unit)write(base(),true)
   else back(1+here.depth)
   return
  }
  if(page!==here.page||state.unit!==here.unit){
   write(base(),here.depth>0)
   screenIn()
  }
  if(!modal.open){
   if(here.depth)back(here.depth)
   return
  }
  let panel=''
  if(Object.hasOwn(dialogs,key))panel=key
  else if(['drill','guide','node','labtrace','wgFriend','exit','volume','voiceOptions','explain','talkStart','talkStory'].includes(a))panel=key
  if(a==='node'&&v==='3')panel='notice'
  if(a==='lab'&&v==='next')panel='labtrace:'+labChar
  if(a==='wgAccept')panel='notice'
  if(key==='wgSave:1'&&el('wg-link'))panel='invite'
  if(!panel&&(!wasModal||!here.depth))panel='notice'
  if(!panel||panel===top)return
  const replace=(a==='drill'&&top?.startsWith('drill:'))||(a==='talkMode'&&(top==='converse'||top?.startsWith('talkMode:')))||(a==='lab'&&v==='next')||(top==='nav:More')||(a==='node'&&top?.startsWith('node:'))||
   (here.depth>0&&(top==='notice'||a==='wgAccept'||key==='wgSave:1'))
  const stack=replace?here.stack.slice(0,-1):here.stack
  const friendId=a==='wgFriend'?state.friends[+v]?.id:here.friendId
  write({...here,stack:[...stack,panel],depth:stack.length+1,friendId,question:s?.i,menuY:0},replace)
  if(wasModal)popIn()
 }
 function suspend(){
  checkpoints.capture()
  clearInterval(s.timer)
  if(s.until&&!s.pausedAt)s.pausedAt=s.studyAt||Date.now()
  if(el('record')&&!s.checked){
   el('record').innerHTML=icon('mic')+' Tap to speak'
   el('heard').textContent='Tap to try again.'
  }
  slot.set(here.lesson,{data:s,view:el('app').firstElementChild})
  s=null
 }
 function restore(next){
  const prev=here
  going=false
  stopAudio();stopMic();window.closeSelectMenu?.()
  if(s&&prev.lesson!==next.lesson)suspend()
  const code=next.language||'zh'
  const switching=code!==state.language
  if(switching){
   slot.clear()
   switchCourse(code)
  }
  const different=switching||prev.page!==next.page||prev.unit!==next.unit||prev.lesson!==next.lesson
  const action=next.stack.at(-1)
  const old=prev.stack.at(-1)
  here=next
  closePop()
  page=next.page
  state.unit=next.unit
  labCharacters=next.labCharacters??null;labUnit=next.labUnit??null
  if(next.lesson&&!s){
   const held=slot.get(next.lesson)
   if(held&&(held.data.ended||checkpoints.lookup(held.data.sid))){
    s=held.data;slot.delete(next.lesson)
    el('app').replaceChildren(held.view)
    if(s.until&&!s.ended){s.until+=Date.now()-s.pausedAt;if(s.study)s.studyAt=Date.now();delete s.pausedAt;matchTimer()}
    document.title='wgatlingo • '+s.title
   }else if(next.draft&&checkpoints.resume(next.draft)){
    id=Math.max(id,next.lesson)
    document.title='wgatlingo • '+s.title
   }else{
    write(base(),true)
   }
  }
  if(!s&&(different||!el('app').firstChild||next.find||prev.find!==next.find||prev.labUnit!==next.labUnit||prev.labCharacters!==next.labCharacters)){
   render()
   if(next.find&&el('labCharSearch')){
    el('labCharSearch').value=next.find;el('labGrid').innerHTML=labTiles(next.find)
   }
  }
  if(different)screenIn(next.idx<prev.idx)
  if(action&&here.depth){
   const [a,arg]=action.split(':')
   // The lesson can advance and friends can be removed while a dialog is in
   // Forward history. Never display a new question's solution or another friend.
   const v=a==='wgFriend'?String(state.friends.findIndex(f=>f.id===next.friendId)):arg
   const validQuestion=s&&!s.ended&&s.i===next.question
   const staleLesson=(['exit','volume'].includes(a)&&(!s||s.ended))||
    (a==='voiceOptions'&&(!validQuestion||s.checked||s.q.kind!=='speak'||!el('record')))||
    (a==='explain'&&(!validQuestion||!s.checked))
   if(action==='notice'||(a==='wgFriend'&&!state.friends[+v])||staleLesson){
    write({...here,stack:[],depth:0},true)
   }else{
    dispatch(a,v)
    if(next.query&&el('labFind')){el('labFind').value=next.query;labBank()}
    if(old!==action)popIn()
   }
  }
  if(!s)save()
  window.scrollTo({top:next.y||0,behavior:'instant'})
  if(prev.lesson&&!s&&page==='Learn'&&!modal.open){
   const target=$('.resume-lesson')||$('.now')||$('.learn .amber')
   const pos=target?.getBoundingClientRect()
   if(pos&&(pos.bottom>innerHeight-90||pos.top<110))target.scrollIntoView({block:'center'})
  }
  modal.scrollTop=next.menuY||0
 }
 function openUrl(){
  // Pasting a link into an active tab creates a hash entry with no router
  // state. Park any lesson before replacing its DOM so Back can resume it.
  going=false
  stopAudio();stopMic();window.closeSelectMenu?.()
  if(s)suspend()
  closePop()
  if(location.hash.startsWith('#friend=')){
   const raw=location.hash.slice(8)
   page='Friends';render(true);write(base(),true)
   handleInvite(raw)
   if(modal.open)write({...here,stack:['notice'],depth:1})
   return
  }
  let segments=[]
  try{segments=decodeURIComponent(location.hash).replace(/^#\//,'').split('/')}catch{}
  const name=names.find(n=>n.toLowerCase()===segments[0])
  page=name==='Characters'&&!chinese()?'Learn':name||'Learn'
  if(page==='Learn'&&/^\d+$/.test(segments[1]||'')&&units[+segments[1]-1])state.unit=+segments[1]-1
  render(true);write(base(),true)
  if(segments[0]==='languages')act('languages')
  for(const slug of segments.slice(page==='Learn'?2:1,4)){
   const key=decode(slug)
   if(!key)break
   act(...key.split(':'))
  }
 }
 function start(){
  history.scrollRestoration='manual'
  if(history.state?.wg===3&&(history.state.language||'zh')!==state.language){
   page='Learn';render(true);write(base(),true)
  }else if(history.state?.wg===3&&!location.hash.startsWith('#friend=')){
   here=history.state;restore(here)
  }else openUrl()
  window.addEventListener('popstate',ev=>{
   if(ev.state?.wg===3&&!location.hash.startsWith('#friend='))restore(ev.state)
   else openUrl()
  })
  document.addEventListener('input',e=>{
   if(['labFind','labCharSearch'].includes(e.target.id))remember()
  })
  document.addEventListener('change',e=>{
   if(['labSet','labSubset'].includes(e.target.id))remember()
  })
  window.addEventListener('pagehide',remember)
  modal.addEventListener('cancel',e=>{e.preventDefault();if(!window.closeSelectMenu?.())dismiss()})
 }
 return {start,act,dismiss,pathFor}
})()
