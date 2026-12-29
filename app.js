const $ = sel=>document.querySelector(sel)
const el = id=>document.getElementById(id)
const safe = str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const DAY=86400000
const today=()=>{const t=new Date();return Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/DAY)}
const week=()=>today()-(today()+3)%7
const sum=a=>a.reduce((n,v)=>n+v,0)
function shuffle(a){
  const b=[...a]
  for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
  return b
}
const key='wgatlingo-v1'
const fresh=()=>({id:crypto.getRandomValues(new Uint32Array(3)).join('-'),name:'Learner',dark:false,buddy:0,coach:0,coachStyles:[],fit:{},theme:'dark',idleCoach:false,localVoice:false,language:'zh',otherCourses:{},...newPath(),days:{},streak:0,last:0,freezes:3,gems:0,written:[],boost:0,goal:20,friends:[],py:true,mic:true,sound:true,voiceLevel:40,effectLevel:20,slow:false})
let state=fresh(),storageOK=true
// Compare the exact last save, including imported profiles. An old tab must
// never overwrite a newer lesson, even during a delayed pagehide checkpoint.
let wgSnapshot=null,wgReloading=false,wgLeaving=false
try{
 wgSnapshot=localStorage.getItem(key)
 Object.assign(state,JSON.parse(wgSnapshot))
}catch{storageOK=false}
useCourse(state.language)
function wgStale(){
 if(wgReloading)return true
 try{if(localStorage.getItem(key)===wgSnapshot)return false}catch{return false}
 // Reload also clears suspended lessons in this tab's Back/Forward history.
 if(!document.hidden&&!wgLeaving){wgReloading=true;location.reload()}
 return true
}
window.addEventListener('pagehide',()=>{wgLeaving=true})
window.addEventListener('pageshow',()=>{wgLeaving=false;wgStale()})
window.addEventListener('focus',wgStale)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wgStale()})
// Two windows can stay visible at once. Check before accepting an action,
// including a backup export or a keyboard shortcut, in the older one.
for(const type of ['click','keydown','beforeinput'])window.addEventListener(type,e=>{
 if(wgStale()){e.preventDefault();e.stopImmediatePropagation()}
},true)
function save(){
 if(wgStale())return
 try{
  const next=JSON.stringify(state)
  if(next!==wgSnapshot){localStorage.setItem(key,next);wgSnapshot=next;directory.schedule()}
 }catch{storageOK=false;toast('Browser storage is full or disabled. Export your progress in Settings.')}
}
function day(){return state.days[today()]??={xp:0,done:0,perfect:0,listen:0,speak:0,claims:[]}}
const xp=(from=0)=>sum(Object.entries(state.days).filter(([d])=>+d>=from).map(([,v])=>v.xp))
const weekXP=()=>xp(week())
function keepStreak(){
 if(!state.last||state.last===today())return
 const gap=today()-state.last-1
 if(gap>0){
  if(gap<=state.freezes){state.freezes-=gap;state.last+=gap}
  else{state.repair={date:today(),count:state.streak};state.streak=0;state.last=0}
  save()
 }
}
function reward(n,perfect=false){
 keepStreak()
 if(state.last!==today()){state.streak++;state.last=today()}
 const amount=state.boost>Date.now()?n*2:n
 const d=day()
 d.xp+=amount;d.done++;if(perfect)d.perfect++
 state.gems+=5
 save()
 return amount
}
let page='Learn', s=null, player=null, rec=null,toastTimer,writer=null
const modal=el('modal')
const btn=(text,action,cls='',attrs='')=>`<button class="${cls}" data-act="${action}" ${attrs}>${text}</button>`
const button=(text,action,cls='green',attrs='')=>btn(text,action,'button '+cls,attrs)
const link=(text,action)=>btn(text,action,'link')
const playBtn=(id,cls='')=>btn(icon('speaker'),'play:'+id,'play '+cls,'aria-label="Listen in '+activeCourse.name+'"')
const bar=(n,m,inside='')=>`<div class="track"><div style="width:${Math.min(100,n/m*100)}%"></div><span>${inside}</span></div>`
function toast(msg){
 clearTimeout(toastTimer)
 const a=el('toast')
 a.textContent=msg
 if(a.showPopover&&!a.matches(':popover-open'))a.showPopover()
 a.classList.add('show')
 toastTimer=setTimeout(()=>{
  a.classList.remove('show')
  toastTimer=setTimeout(()=>a.hidePopover?.(),225)
 },3200)
}
function pop(html,wide=false){
 modal.innerHTML=btn(icon('x'),'close','close','aria-label="Close"')+html
 modal.className=wide?'wide':''
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 const heading=modal.querySelector('h2')
 if(heading){heading.id||='panel-title';modal.setAttribute('aria-labelledby',heading.id)}
 else{modal.removeAttribute('aria-labelledby');modal.setAttribute('aria-label','wgatlingo')}
}
function closePop(){
 if(modal.open)modal.close()
 writer=null
}
// A drag that began in the dialog (including text selection) is never a backdrop tap.
let backdropPress=null
function outsideDialog(e){
 const r=modal.getBoundingClientRect()
 return e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)
}
modal.addEventListener('pointerdown',e=>{
 backdropPress=e.isPrimary&&e.button===0&&outsideDialog(e)?{x:e.clientX,y:e.clientY,id:e.pointerId}:null
},true)
modal.addEventListener('pointercancel',()=>backdropPress=null)
modal.addEventListener('close',()=>backdropPress=null)
modal.addEventListener('pointermove',e=>{
 if(backdropPress&&Math.hypot(e.clientX-backdropPress.x,e.clientY-backdropPress.y)>8)backdropPress=null
},true)
modal.addEventListener('click',e=>{
 const press=backdropPress
 backdropPress=null
 if(press&&outsideDialog(e)&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<=8)routes.dismiss()
})
let playingButton=null
function markPlaying(button=null){
 playingButton?.classList.remove('is-playing')
 playingButton=button
 playingButton?.classList.add('is-playing')
}
function stopAudio(){
 const old=player
 player=null
 markPlaying()
 old?.pause()
 if(window.speechSynthesis)speechSynthesis.cancel()
}
function playbackButton(id){
 const panel=modal.open?modal:el('app')
 const focused=document.activeElement
 const action='[data-act="play:'+id+'"],[data-act="slow:'+id+'"]'
 if(panel.contains(focused)&&focused.matches(action+',.tk-listen'))return focused
 return panel.querySelector(action)||panel.querySelector('.tk-speaking .tk-listen')||panel.querySelector('.tk-prompt .tk-listen')
}
function hasAudio(){return chinese()||japanese()||!!courseVoice()}
function play(id,slow=state.slow,button=playbackButton(id),requested=false,phrase=null,asset=null){
 stopAudio()
 if(rec)stopMic()
 const bundled=(chinese()||japanese())&&(asset||!phrase)
 const clip=bundled?new Audio('audio/'+(japanese()?'ja/':'')+(asset??id)+'.mp3'):new Audio()
 player=clip;clip.volume=voiceVolume();clip.muted=!state.voiceLevel;clip.playbackRate=slow?.7:1
 // A delayed event from the previous clip must never clear a newer speaker.
 const started=()=>{if(clip===player&&button?.isConnected)markPlaying(button)}
 const finished=()=>{
  if(clip!==player)return
  markPlaying()
  player=null
 }
 const unavailable=()=>{
  if(clip!==player)return
  finished()
  if(bundled)toast('Audio unavailable. Try reconnecting.')
  else if(requested)toast('No '+activeCourse.name+' audio available. Check your device voices.')
 }
 let usingVoice=false
 const useVoice=()=>{
  if(clip!==player||usingVoice)return
  usingVoice=true
  markPlaying()
  if(!window.speechSynthesis)return unavailable()
  try{
   const u=new SpeechSynthesisUtterance(phrase||allWords[id].zh);u.lang=activeCourse.locale;u.volume=voiceVolume();u.rate=slow?.62:.9
   const voice=courseVoice()
   if(!voice&&!chinese())return unavailable()
   if(voice)u.voice=voice
   u.onstart=u.onresume=started
   u.onpause=()=>{if(clip===player)markPlaying()}
   u.onend=finished
   u.onerror=unavailable
   speechSynthesis.speak(u)
  }catch{unavailable()}
 }
 if(!bundled)return useVoice()
 clip.onplaying=()=>{if(!usingVoice)started()}
 clip.onpause=clip.onwaiting=()=>{if(clip===player&&!usingVoice)markPlaying()}
 clip.onended=()=>{if(!usingVoice)finished()}
 clip.onerror=useVoice
 clip.play().catch(useVoice)
}
const navs=[['Learn','home'],['Characters','hanzi'],['Practice','practice'],['Leaderboards','league'],['Quests','quests'],['Shop','shop'],['Friends','friends'],['Profile','profile'],['More','more']]
function nav(){
 const items=navs.map(([name,ic])=>{
  if(name==='Characters'&&japanese())return btn('<span class="kana-icon" lang="ja">あ</span><span>Kana</span>','school','navitem school-nav','aria-label="Learn kana" title="Learn kana"')
  if(name==='Characters'&&!chinese())return btn(icon('book')+'<span>Words</span>','lab:words','navitem','aria-label="Word bank" title="Word bank"')
  const label=(name==='Profile'?avatar():icon(ic))+'<span>'+name+'</span>'+(name==='Characters'?'<span class="short-label">Hanzi</span>':'')
  const attrs='aria-label="'+name+'" title="'+name+'"'
  if(name==='More')return btn(label,'nav:More','navitem '+(['Quests','Leaderboards','Shop'].includes(page)?'has-child':''),attrs+' aria-haspopup="dialog"')
  return `<a href="${routes.pathFor(name)}" ${attrs} data-act="nav:${name}" class="navitem ${page===name?'selected':''}" ${page===name?'aria-current="page"':''}>${label}</a>`
 })
 return `<nav aria-label="Main">${btn('wgatlingo','nav:Learn','logo')}<div class="navrow">${items.join('')}</div></nav>`
}
const quests=()=>[
 ['bolt','Earn '+state.goal+' XP',day().xp,state.goal],
 ['target','Get a perfect lesson',day().perfect,1],
 ['book','Complete 3 lessons',day().done,3]
]
function questList(){
 return quests().map(([ic,title,n,m],i)=>{
  const done=day().claims.includes(i),ready=n>=m&&!done
  const task=`${icon(ic)}<div>${title}<div class="line">${bar(n,m,done?'Complete':ready?'Claim reward':Math.min(n,m)+' / '+m)}${done?icon('check'):svg(chest(i+1))}</div></div>`
  if(!ready&&page==='Quests')return '<div class="quest">'+task+'</div>'
  return btn(task,ready?'claim:'+i:'nav:Quests','quest '+(ready?'ready':''))
 }).join('')
}
function stats(){
 return `<div class="stats">${page==='Learn'?btn(icon('bolt')+xp().toLocaleString('en',{notation:'compact'}),'nav:Profile','xp-total','title="Total XP" aria-label="'+xp()+' total XP"'):''}${btn(courseIcon(activeCourse)+'<span>'+(chinese()?'Chinese':activeCourse.name)+'</span>'+icon('down'),'languages','flag'+(page==='Learn'?' home-flag':''),'title="Switch language" aria-label="Switch language, currently '+activeCourse.name+'"')}${[['flame',state.streak,'streak','Day streak'],['gems',state.gems,'nav:Shop','Gems'],['heart','∞','hearts','Unlimited hearts']].map(([ic,value,a,title])=>btn(icon(ic)+value,a,ic,'title="'+title+'" aria-label="'+title+' '+value+'"')).join('')}</div>`
}
function friendCard(){
 const n=state.friends.length
 return `<section class="card friends">${pals()}<h2>${n?'Friends leaderboard':'Learn with friends'}</h2><p>${n?'See how your week stacks up.':'Invite a friend and cheer each other on!'}</p>${button(n?'View friends':icon('plus')+' Add a friend','nav:Friends','blue full')}</section>`
}
function rail(){
 const w=words[today()%words.length]
 return `<aside>${stats()}
 ${page!=='Quests'?`<section class="card quests"><div class="line heading"><h2>Daily Quests</h2>${link('View all','nav:Quests')}</div>${questList()}</section>`:''}
 ${page==='Leaderboards'||page==='Friends'?'':friendCard()}
 <section class="card daily"><h2>${(chinese()?[...w.zh].length>2:/\s/.test(w.zh))?'Phrase':'Word'} of the day</h2><div class="line"><div><strong lang="${targetLang()}" dir="auto">${w.zh}</strong><div class="muted">${w.py?w.py+' · ':''}${w.en}</div></div>${playBtn(w.id)}</div></section>
 </aside>`
}
const section=u=>Math.floor(u/4)+1
const unitLabel=u=>'Section '+section(u)+', Unit '+(u%4+1)
const topics=u=>[units[u].topics[0],units[u].topics[1],'Personalized practice','Treasure chest',units[u].topics[2],units[u].topics[3],'Unit review']
const colors=['#58cc02','#1cb0f6','#a469ed','#ff8a29','#05b5a5','#ee6384']
const progress=u=>state.lessons[u]||0
const current=u=>progress(u)<3?progress(u):progress(u)+1
function unitSteps(u){
 return `<span class="unit-steps" role="img" aria-label="${progress(u)} of 6 lessons completed">${Array.from({length:6},(_,i)=>'<i class="'+(i<progress(u)?'filled':'')+'"></i>').join('')}</span>`
}
function banner(u){
 return `<header class="banner" style="--unit:${colors[section(u)-1]}">${btn(`<small>${unitLabel(u)} ${icon('down')}</small><h1>${units[u].title}</h1>${unitSteps(u)}`,'course','course-title')}${button(icon('book')+'<span>Guidebook</span>','guide:'+u,'guide','aria-label="Guidebook"')}</header>`
}
function path(u){
 const at=current(u),phrase=units[u].words[chinese()?[0,12,9,4,0,2,7,12,14,0,6,0,1,14,7,14][u]??0:0]
 const nodes=['star','star','practice','chest','star','star','trophy']
 return '<div class="path-language">'+languageButton()+'</div>'+banner(u)+schoolShortcut()+(checkpoints.card()||recallCard())+`<div class="path ${at>0?'underway':''}" style="--unit:${colors[section(u)-1]}">
 <button class="buddy" data-act="play:${phrase.id}" title="${phrase.py?phrase.py+' · ':''}${phrase.en}" aria-label="Listen to ${phrase.zh}, ${phrase.en}">
  <span class="bubble" lang="${targetLang()}" dir="auto">${icon('speaker')}${phrase.zh}</span>${mascot()}
  <span class="bubble-hint">${state.py&&phrase.py?phrase.py+' · ':''}${phrase.en}</span>
 </button>
 ${landmark(chinese()?u:[3,1,2,3,1,2][u])}
 ${nodes.map((name,i)=>{
  const now=at===i,done=i<at,box=i===3,claimed=state.chests[u],color=state.legend[u]?'legend':now?'now':done?'done':'locked'
  const label=box?(claimed?'Treasure collected':done?'Open chest for 20 gems':'Treasure chest – locked'):topics(u)[i]+(now?' – start':done?' – completed':' – locked')
  const symbol=name==='practice'?svg(stroke('M11 24H37M11 14V34M37 14V34M5 20V28M43 20V28','currentColor',6),'0 0 48 48','ico weight'):icon(done&&!box&&i!==6?'check':name)
  return `<div class="step ${color} ${box&&done&&!claimed?'to-claim':''}" style="--offset:${[0,-65,-94,-63,0,65,94][i]}px">
  ${now?btn('Start','node:'+i,'start'):''}
  ${btn(box?svg(chest(claimed?2:0))+(claimed?icon('check'):''):symbol,'node:'+i,box?'box':'node','title="'+label+'" aria-label="'+label+'"')}
  </div>`
 }).join('')}</div>`+
 (at===7?button(icon('trophy')+(state.legend[u]?'Legendary • Play again':'Go Legendary • +40 XP'),'legend','amber full'):'')+
 (u<units.length-1?`<div class="divider">${units[u+1].title}</div>${button('Go to '+unitLabel(u+1),'unit:'+(u+1),'outline full')}`:'')
}
function render(top=false){
 const pages={Learn:()=>path(state.unit),Practice:practicePage,Characters:characterPage,Shop:shopPage,Quests:questPage,Profile:profilePage,Leaderboards:leaders,Friends:friendsPage}
 el('app').innerHTML=nav()+`<div class="layout"><main class="${page.toLowerCase()}">${page==='Practice'?checkpoints.card():''}${pages[page]()}</main>${rail()}</div>`
 document.title='wgatlingo • '+activeCourse.name+' • '+page
 if(top)window.scrollTo(0,0)
}
function navigate(name){
 if(name==='Characters'&&!chinese())name='Learn'
 stopAudio()
 if(name==='More'){
  pop('<h2>More</h2><div class="menu">'+navs.slice(3,8).map(([label,ic])=>btn((ic==='profile'?avatar():icon(ic))+label,'nav:'+label)).join('')+btn(icon('medal')+'Wardrobe','wardrobe')+btn(courseIcon(activeCourse)+'Languages','languages')+btn(icon('book')+'Course units','course')+btn(icon('more')+'Settings & progress','settings')+'</div>');return
 }
 closePop();page=name;render(true)
}
function courseMenu(){
 const completed=sum(units.map((_,u)=>progress(u)))
 pop(`<h2 class="keep-title">${activeCourse.name}</h2>${link("Switch language","languages")}
 <div class="course-overview"><div class="line"><strong>Course progress</strong><small>${completed} / ${units.length*6} lessons</small></div>${bar(completed,units.length*6)}</div>`+units.map((v,i)=>
 (i%4===0?'<h3>Section '+section(i)+' · '+['First steps','Everyday life','In conversation','Out in the world','Putting it together','Everyday conversations'][section(i)-1]+'</h3>':'')+
 btn(`<b>${i%4+1}</b> ${v.title} <span>${state.legend[i]?icon('league')+' Legendary':progress(i)===6?icon('check'):progress(i)+' / 6'}</span>`,'unit:'+i,'courseRow '+(state.unit===i?'active':''))).join(''))
 const target=modal.querySelector('.active')
 if(target&&target.offsetTop+target.offsetHeight>modal.clientHeight-24)modal.scrollTop=target.offsetTop-modal.clientHeight*.42
}
const wordRow=w=>`<div class="line vocab"><div><strong lang="${targetLang()}" dir="auto">${w.zh}</strong> <small>${w.py}</small><div>${w.en}</div></div>${playBtn(w.id)}</div>`
function guide(u){
 pop(`<h2 class="keep-title"><small class="unitname">${unitLabel(u)}</small>${units[u].title}</h2><p>${units[u].tip}</p>${sentenceGuide(u)}${units[u].words.map((w,i)=>(i%4?'':'<h3>'+units[u].topics[i/4]+'</h3>')+wordRow(w)).join('')}`,true)
}
function node(i){
 const saved=checkpoints.existing(i===2||i===6?'mixed':'lesson',i)
 const u=state.unit,at=current(u),done=i<at
 if(i===3&&progress(u)>=3){
  if(state.chests[u]){pop('<h2>Treasure collected!</h2><p>You earned 20 gems for this unit.</p>'+button('Visit shop','nav:Shop','blue full'));return}
  state.chests[u]=true;state.gems+=20;save();render();chime()
  pop('<div class="reward">'+svg(chest())+'</div><h2>You found 20 gems!</h2>'+button('Continue','close','green full'));return
 }
 if(i>at){pop('<div class="reward muted">'+icon('lock')+'</div><h2>'+topics(u)[i]+'</h2><p>Complete '+topics(u)[at]+' to move along the path.</p>'+button('Continue learning','node:'+at,'green full'));return}
 pop(`<small class="unitname">${units[u].title} • Lesson ${i>3?i:i+1} of 6</small><h2>${topics(u)[i]}</h2>
 ${i===2?'<p>Practice the words you find tricky.</p>':i===6?'<p>Review all four topics to finish this unit.</p>':topicPreview(group(u,i))}
 ${button((saved?'Resume lesson':done?'Practice':'Start lesson')+' • +'+((done?10:15)*(state.boost>Date.now()?2:1))+' XP','learn:'+i,'green full')}
 ${at===7?button('Legendary • +40 XP','legend','amber full'):''}`)
}


function applyCoachMotion(){
 document.documentElement.toggleAttribute('data-idle',state.idleCoach===true)
}
function applyTheme(){
 applyCoachMotion()
 const light=state.theme==='light'
 document.documentElement.dataset.theme=light?'light':'dark'
 document.querySelector('meta[name=theme-color]').content=light?'#ffffff':'#131f25'
}
applyTheme()
