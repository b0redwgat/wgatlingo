// One-shot, opt-in exchange. Each room uses fresh WebRTC identifiers.
// The signaling service never needs the learner's permanent profile ID.
const syncAction=(()=>{
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 const random=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>alphabet[b%32]).join('')
 const roomPrefix='wg-pair-v1-'
 let library,room=null
 function loadClient(){
  if(!library)library=new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js'
   script.integrity='sha384-x0YgkOr/3UOZP2CRDxGW9e0Q+2Qjyr3uJrm4xU32Y7ZCNAo7Cc7bjhrZMi/dwczu'
   script.crossOrigin='anonymous'
   script.referrerPolicy='no-referrer'
   script.onload=()=>window.Peer?resolve(window.Peer):reject()
   script.onerror=()=>{script.remove();reject()}
   document.head.appendChild(script)
  }).catch(()=>{library=null;throw Error('Unavailable')})
  return library
 }
 const live=r=>room===r&&modal.open&&!!el('sync-live')
 function disconnect(){
  const r=room
  if(!r)return
  room=null
  clearTimeout(r.timer)
  r.channel?.close()
  r.peer?.destroy()
 }
 modal.addEventListener('close',()=>{if(!modal.open)disconnect()})
 window.addEventListener('pagehide',disconnect)
 new MutationObserver(()=>{if(room&&!el('sync-live'))disconnect()}).observe(modal,{childList:true})
 function show(title,details){
  pop(`<div id="sync-live">${pals()}<h2>${title}</h2>${details}</div>`)
 }
 const note=text=>`<small class="sync-note" role="status">${text}</small>`
 const cancel=()=>link('Disconnect','syncClose')
 function home(){
  disconnect()
  show('Pair with a friend',`<p>Open this screen on both devices. One person creates a room and the other enters its code.</p>
   <div class="sync-disclosure">Pairing uses PeerJS Cloud for signaling and Google STUN to connect. These services and your peer can see your network address. Only pair with someone you trust.</div>
   ${button('Create room','syncHost','blue full')}
   <div class="sync-divider">or join a room</div>
   <div class="sync-entry"><input id="sync-input" placeholder="ABCD EFGH" aria-label="Room code" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false">${button('Join','syncJoin','outline')}</div>
   <div id="sync-message" role="status"></div>
   ${note('Both of you must approve before sharing profiles. Closing this window ends the connection.')}`)
  el('sync-input').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();join()}}
 }
 function join(){
  const input=el('sync-input'),value=input.value.toUpperCase().replace(/[\s-]/g,'')
  if(value.length!==8||[...value].some(c=>!alphabet.includes(c))){
   el('sync-message').textContent='Check the eight letters and numbers in the code.'
   input.focus()
   return
  }
  connect(value)
 }
 function fail(r,reason='We couldn’t connect on this network.'){
  if(!live(r))return
  disconnect()
  show('Pairing stopped',`<p>${reason}</p>${button('Try again','syncRoom','blue full')}${button('Use a share link','invite','outline full')}`)
 }
 function expire(r,delay,reason){
  clearTimeout(r.timer)
  r.timer=setTimeout(()=>fail(r,reason),delay)
 }
 function send(r,message){
  if(!live(r)||!r.channel?.open){fail(r,'The other device disconnected.');return false}
  try{r.channel.send(JSON.stringify(message));return true}
  catch{fail(r,'Your connection was interrupted.');return false}
 }
 function pairing(r){
  if(!live(r))return
  expire(r,180000,'The pairing window expired.')
  const me=currentScore()
  show('Check both screens',`<p>Ask your friend if they see this same number. Disconnect if it’s different.</p>
   <div class="sync-digits">${r.pin}</div>
   <div class="sync-preview">${avatarFor(me.buddy??0,me.fit)}<div><b>${safe(me.name)}</b><small>${me.weekly.toLocaleString()} XP this week</small></div></div>
   ${note('Share your player ID, name, outfit, XP, streak and practice totals once. Each device saves the other profile. Pair again to update.')}
   ${button('Matches • Share profile','syncApprove','green full')}
   ${cancel()}`)
 }
 function approve(r){
  if(!r?.pin||r.approved||!live(r))return
  r.approved=true
  if(!send(r,{kind:'approve'}))return
  show('Waiting for your friend',`<p>When both of you approve, your profiles will be exchanged.</p><div class="sync-digits">${r.pin}</div>${cancel()}`)
  exchange(r)
 }
 function exchange(r){
  if(!r.approved||!r.otherApproved||r.sent)return
  r.sent=true
  expire(r,18000,'We couldn’t confirm the exchange. You can pair again.')
  send(r,{kind:'profile',profile:currentScore()})
 }
 function completed(r){
  if(!live(r)||!r.friend||!r.confirmed||r.done)return
  r.done=true
  clearTimeout(r.timer)
  const f=r.friend
  // A brief grace period lets both acknowledgement messages leave the channel.
  r.timer=setTimeout(disconnect,1000)
  show('Profiles exchanged!',`<div class="sync-preview">${avatarFor(f.buddy??0,f.fit)}<div><b>${safe(f.name)}</b><small>${f.total.toLocaleString()} total XP</small></div></div>
    <p>${r.older?'You already have a newer score.':'Your friend is on your leaderboard.'} Pair again whenever you want to refresh.</p>
    ${button('View leaderboard','syncDone','blue full')}`)
 }
 function receive(r,raw){
  if(!live(r)||r.done)return
  try{
   if(typeof raw!=='string'||raw.length>8192)throw Error()
   const msg=JSON.parse(raw)
   if(msg.kind==='check'&&!r.host&&!r.pin&&typeof msg.pin==='string'&&/^\d{4}$/.test(msg.pin)){
    r.pin=msg.pin;pairing(r)
   }else if(msg.kind==='approve'&&r.pin&&!r.otherApproved){
    r.otherApproved=true;exchange(r)
   }else if(msg.kind==='profile'&&r.sent&&!r.friend){
    const f=readFriendScore(msg.profile)
    if(f.id===state.id){fail(r,'These devices have the same player ID. Pair with another learner.');return}
    const index=state.friends.findIndex(x=>x.id===f.id)
    const old=state.friends[index]
    r.older=!!old&&(old.date>f.date||old.total>f.total)
    if(!r.older){
     if(index===-1)state.friends.push(f)
     else state.friends[index]=old.handle?{...f,handle:old.handle}:f
     save()
     if(!s)render()
    }
    r.friend=r.older?old:f
    if(send(r,{kind:'saved'}))completed(r)
   }else if(msg.kind==='saved'&&r.sent&&!r.confirmed){
    r.confirmed=true;completed(r)
   }else throw Error()
  }catch{fail(r,'The other device sent an invalid profile or pairing request.')}
 }
 function attach(r,c){
  if(!live(r)||r.channel||c.label!=='wg-v1'){c.close();return}
  r.channel=c
  expire(r,30000,'A direct connection couldn’t be established. Try a share link.')
  c.on('open',()=>{
   if(!live(r))return
   if(r.host){
    r.pin=String(crypto.getRandomValues(new Uint16Array(1))[0]%10000).padStart(4,'0')
    if(send(r,{kind:'check',pin:r.pin}))pairing(r)
   }
  })
  c.on('data',raw=>receive(r,raw))
  c.on('error',()=>{if(!r.done)fail(r)})
  c.on('close',()=>{if(!r.done)fail(r,'The other device disconnected. Pair again when you’re both online.')})
 }
 async function connect(code){
  disconnect()
  const r=room={host:!code,code:code||random(8)}
  show(code?'Joining room…':'Opening room…','<p>Keep both devices online.</p>'+cancel())
  expire(r,25000,'Pairing timed out. Check your internet connection.')
  try{
   if(!window.RTCPeerConnection){fail(r,'WebRTC is unavailable in this browser.');return}
   const PeerClient=await loadClient()
   if(!live(r))return
   const peer=r.peer=new PeerClient(r.host?roomPrefix+r.code:'wg-guest-'+random(15),{
    secure:true,debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}
   })
   peer.on('error',e=>{
    if(r.done)return
    const reason={'peer-unavailable':'That room couldn’t be found. Check the code and keep the host screen open.',
     'unavailable-id':'That room code is taken. Try creating a new room.',
     'network':'The pairing service is unavailable. Check your connection.'}
    fail(r,reason[e.type])
   })
   peer.on('disconnected',()=>{if(!r.channel?.open&&!r.done)fail(r)})
   peer.on('connection',c=>r.host?attach(r,c):c.close())
   peer.on('call',c=>c.close())
   peer.on('open',()=>{
    if(!live(r))return
    if(!r.host){
     try{attach(r,peer.connect(roomPrefix+r.code,{label:'wg-v1',reliable:true,serialization:'raw'}))}
     catch{fail(r)}
     return
    }
    expire(r,300000,'Your five-minute room expired. Create a fresh room to try again.')
    show('Your room code',`<p>Send this temporary code privately to your friend. Keep this window open.</p>
     <input class="sync-digits" id="sync-code" value="${r.code.slice(0,4)} ${r.code.slice(4)}" readonly aria-label="Your room code">
     ${button('Copy code','syncCopy','blue full')}
     ${note('Waiting for a friend • Expires in 5 minutes')}
     ${cancel()}`)
    el('sync-code').onfocus=e=>e.target.select()
   })
  }catch{fail(r,'Couldn’t load the pairing service. Check your internet connection.')}
 }
 async function copy(elm){
  const input=el('sync-code')
  try{await navigator.clipboard.writeText(room.code);elm.textContent='Copied!'}
  catch{input.focus();input.select();elm.textContent='Select and copy the code'}
 }
 return function syncAction(a,v,element){
  switch(a){
   case 'syncRoom':home();break
   case 'syncHost':connect();break
   case 'syncJoin':join();break
   case 'syncCopy':copy(element);break
   case 'syncApprove':approve(room);break
   case 'syncClose':disconnect();closePop();break
   case 'syncDone':disconnect();navigate('Leaderboards');break
   default:return false
  }
  return true
 }
})()
