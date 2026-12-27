const preferStill=window.matchMedia('(prefers-reduced-motion: reduce)')
const tapMotion=new WeakMap()
function bounce(element){
 if(preferStill.matches||!element)return
 tapMotion.get(element)?.cancel()
 const motion=element.animate([{scale:'.965'},{scale:'1.018',offset:.6},{scale:'1'}],{duration:230,easing:'cubic-bezier(.25,.8,.35,1)'})
 tapMotion.set(element,motion)
}
function celebrate(elm,count=30){
 if(preferStill.matches||!elm)return
 const {width,height}=elm.getBoundingClientRect()
 for(let i=0;i<count;i++){
  const bit=document.createElement('i')
  const angle=Math.random()*Math.PI*2
  const distance=width*(.5+Math.random()*.75)
  const x=Math.cos(angle)*distance,y=Math.sin(angle)*distance-height*.25
  bit.className='confetti'
  bit.style.background=['#ffc800','#26d2ff','#ff7582','#b987ff','#92ee4c'][i%5]
  elm.append(bit)
  const rot=130+Math.random()*310
  bit.animate([
   {opacity:0,transform:'scale(.3)'},
   {opacity:1,offset:.18,transform:'translate('+x*.56+'px,'+y*.67+'px) rotate('+rot/2+'deg)'},
   {opacity:.95,offset:.57,transform:'translate('+x+'px,'+y+'px) rotate('+rot+'deg)'},
   {opacity:0,transform:'translate('+x*1.1+'px,'+(y+68)+'px) rotate('+rot*1.5+'deg)'}
  ],{duration:740+Math.random()*650,delay:Math.random()*130,easing:'ease-out'}).onfinish=()=>bit.remove()
 }
}
function dispatch(a,v,b){
 const n=Number(v)
 switch(a){
  case 'nav':navigate(v);break
  case 'preview':previewAudio(v,b);break
  case 'volume':
   if(s?.mode==='match')s.pausedAt=Date.now()
   if(rec&&el('record')){
    el('record').classList.remove('listeningNow')
    el('record').innerHTML=icon('mic')+' Tap to speak'
    el('heard').textContent='Tap to try again.'
   }
   stopAudio();stopMic()
   pop('<h2>Volume</h2>'+soundPanel()+button('Done','close','green full'))
   break
  case 'resume':checkpoints.resume(v);break
  case 'discard':checkpoints.forget();s.ended=true;save();endSession();break
  case 'coachGallery':coachGallery();break
  case 'coachStyle':selectCoachStyle(n);break
  case 'close':closePop();stopAudio();stopMic();break
  case 'play':case 'slow':play(n,a==='slow'||state.slow,b);bounce(b);break
  case 'node':node(n);break
  case 'unit':state.unit=n;save();navigate('Learn');break
  case 'course':courseMenu();break
  case 'guide':guide(n);break
  case 'hint':
   if(b.querySelector('.translation'))b.querySelector('.translation').remove()
   else b.insertAdjacentHTML('beforeend','<span class="translation">'+safe(s.q.w.en)+'</span>')
   break
  case 'voiceOptions':
   stopMic()
   el('record').innerHTML=icon('mic')+' Tap to speak'
   pop('<h2>Voice options</h2><p>Browser recognition may send audio to a speech service. On-device recognition uses Whisper and downloads about 75 MB on first use. You can switch anytime.</p>'+button('Use on-device recognition','voice:local',state.localVoice?'green full':'outline full')+button('Use browser recognition','voice:browser',state.localVoice?'outline full':'green full'))
   break
  case 'voice':state.localVoice=v==='local';save();closePop();question(true);break
  case 'learn':pathLesson(n);break
  case 'legend':launch('legend',shuffle(units[state.unit].words).slice(0,12),'Legendary');break
  case 'exit':
   stopAudio();stopMic()
   if(s.mode==='match')s.pausedAt=Date.now()
   if(s.q.kind==='speak'&&!s.checked)el('record').innerHTML=icon('mic')+' Tap to speak'
   pop(`<div class="reward">${mascot()}</div><h2>Leave this lesson?</h2><p>Your place is saved in this browser. Resume anytime from Learn.</p>${button('Keep learning','close','green full')}${button('Save & exit','end','outline full')+link('Discard lesson','discard')}`);break
  case 'choose':
   if(!s.checked){
    $('.translation')?.remove()
    s.choice=n
    document.querySelectorAll('.choice').forEach((el,j)=>{el.classList.toggle('selected',j===n);el.setAttribute('aria-pressed',j===n)})
    el('check').disabled=false;bounce(b)
    if(s.q.kind==='reverse')play(s.opts[n].id)
    b.blur()
   }
   break
  case 'keyboard':case 'noMic':
   s.q.kind=a==='keyboard'?'type':'build';question(true);break
  case 'place':s.order.push(n);renderBank();bounce($('#built .tile:last-child'));break
  case 'remove':s.order.splice(n,1);renderBank();break
  case 'pair':pairs(v,b);break
  case 'record':record();break
  case 'check':case 'skip':checkAnswer(a==='skip');break
  case 'explain':explain();break
  case 'next':next();break
  case 'end':endSession();break
  case 'retry':launch(s.mode,s.qs.flatMap(q=>q.rows||q.w),s.title,s.node);break
  case 'nextUnit':state.unit++;save();endSession();break
  default:wardrobeAction(a,v)||syncAction(a,v,b)||practiceAction(a,v,b)||talkAction(a,v,b)||communityAction(a,v,b)
 }
 if(['choose','place','remove','pair'].includes(a))checkpoints.capture()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b||b.disabled)return
 if(b.tagName==='A'){
  if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
  e.preventDefault()
 }
 const [a,v]=b.dataset.act.split(':');routes.act(a,v,b)
})
document.addEventListener('keydown',e=>{
 if(!s||modal.open||e.repeat||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Escape'&&!s.ended){e.preventDefault();routes.act('exit');return}
 if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){
  e.preventDefault()
  if(s.ended)routes.act('end')
  else if(s.checked)next()
  else if(el('check')&&!el('check').disabled)checkAnswer()
  else if(s.q.kind==='speak')record()
 }else if(!s.ended&&!s.checked&&e.target.tagName!=='INPUT'){
  if(s.opts&&/^[1-4]$/.test(e.key))document.querySelectorAll('.choice')[+e.key-1]?.click()
  if(s.q.kind==='build'&&e.key==='Backspace'&&s.order.length){e.preventDefault();dispatch('remove',s.order.length-1)}
 }
})
modal.addEventListener('close',()=>{
 if(s?.pausedAt){s.until+=Date.now()-s.pausedAt;delete s.pausedAt}
 if(!modal.open&&!s)stopAudio()
})
keepStreak();save();routes.start()
if(!storageOK)toast('Storage is disabled. Export your progress in Settings before leaving.')
if(location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
