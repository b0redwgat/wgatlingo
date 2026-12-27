// Public directory membership is opt-in. The write key belongs in a private backup only.
const directory=(()=>{
 const endpoint='https://wgatlingo-directory.all-right.workers.dev/v1/'
 const normalize=t=>t.trim().toLowerCase().replace(/^@/,'')
 const valid=t=>typeof t==='string'&&/^[a-z][a-z0-9_]{2,19}$/.test(t)
 const keyFor=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('')
 const active=()=>valid(state.identity?.handle)?state.identity.handle:''
 const backup=raw=>raw&&(raw.handle===''||valid(raw.handle))&&typeof raw.secret==='string'&&/^[0-9a-f]{64}$/.test(raw.secret)?{handle:raw.handle,secret:raw.secret}:null
 let publishing=false,updateTimer,lastSent='',updating=false
 async function request(handle,method='GET',secret,profile,claim=false){
  if(!valid(handle))throw Error('Use 3–20 letters, numbers or underscores. Start with a letter.')
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000)
  let response,data
  try{
   response=await fetch(endpoint+handle+(claim?'?claim=1':''),{method,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',signal:ctrl.signal,
     headers:secret?{'Authorization':'Bearer '+secret,'Content-Type':'application/json'}:{},body:profile?JSON.stringify(profile):undefined})
   data=await response.json()
  }catch{throw Error('Couldn’t reach the username directory. Check your connection and try again.')}
  finally{clearTimeout(timer)}
  if(!response.ok)throw Error(data.error||'Please try again.')
  return data
 }
 async function lookup(text){
  const handle=normalize(text)
  const data=await request(handle)
  if(data.handle!==handle)throw Error('That username changed. Search again.')
  return {...readFriendScore(data.profile),handle}
 }
 function schedule(){
  clearTimeout(updateTimer)
  if(!active()||publishing||updating||!navigator.onLine)return
  const profile=currentScore(),snapshot=active()+JSON.stringify(profile)
  if(lastSent===snapshot)return
  updateTimer=setTimeout(async()=>{
   if(!active()||publishing||wgStale())return
   const label=el('directory-status')
   updating=true
   try{
    await request(active(),'PUT',state.identity.secret,profile)
    lastSent=snapshot
    if(label)label.textContent='Public profile up to date'
   }catch{if(label)label.textContent='Profile saved locally. Check your connection or confirm your username.'}
   finally{
    updating=false
    if(active()&&snapshot!==active()+JSON.stringify(currentScore()))schedule()
   }
  },750)
 }
 function action(){
  const handle=active()
  return link(handle?'@'+safe(handle):'Choose username','username')
 }
 function open(){
  const handle=active()
  pop(`<h2>Username</h2>
   <p>Friends can find your profile by its unique @username. Your display name can be the same as someone else’s.</p>
   <label class="wg-label" for="username">Your username</label>
   <div class="name-box"><b>@</b><input class="wg-field" id="username" maxlength="21" placeholder="yourname" value="${safe(handle)}" autocomplete="off" spellcheck="false" autocapitalize="none"></div>
   <small class="wg-note" id="name-info" role="status">3–20 letters, numbers or underscores. Start with a letter.</small>
   <p class="privacy">Your display name <b>${safe(state.name)}</b>, avatar, player ID and learning stats will be public and update automatically. Keep a private backup to manage your username on another device.</p>
   ${button(handle?'Save username':'Claim username','nameClaim','green full')}
   ${handle?button('Remove public profile','nameRemove','outline full'):''}`)
  const input=el('username')
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();routes.act('nameClaim')}}
  input.oninput=()=>{
   const t=normalize(input.value),note=el('name-info')
   note.textContent=t===handle&&t?'Your current username':!valid(t)?'3–20 letters, numbers or underscores. Start with a letter.':'Ready to check when you save.'
   if(valid(t)&&handle&&t!==handle)note.textContent='Saving releases @'+handle+' for someone else to use.'
  }
 }
 async function change(remove){
  const input=el('username'),note=el('name-info')
  if(publishing||!input||!note)return
  const handle=remove?active():normalize(input.value)
  if(!remove&&!valid(handle)){note.textContent='Enter 3–20 letters, numbers or underscores. Start with a letter.';input.focus();return}
  if(!storageOK){note.textContent='Enable browser storage to keep your username.';return}
  if(remove&&input.dataset.confirm!=='true'){
   note.textContent='Confirm to release @'+active()+'. Your lessons stay on this device.'
   modal.querySelector('[data-act=nameRemove]').textContent='Confirm removal'
   input.dataset.confirm='true';return
  }
  clearTimeout(updateTimer)
  publishing=true
  const id=state.id
  const secret=state.identity?.secret||keyFor()
  // Retain the local key even if the request succeeds but the response gets lost.
  if(!state.identity){state.identity={handle:'',secret};save()}
  if(!storageOK||wgStale()){
   publishing=false
   note.textContent='Couldn’t save the username key. Free up browser storage and try again.'
   return
  }
  input.disabled=true
  note.textContent=remove?'Removing…':'Checking username…'
  try{
   const profile=currentScore()
   await request(handle,remove?'DELETE':'PUT',secret,remove?undefined:profile,!remove)
   if(id!==state.id||wgStale())return
   if(remove)delete state.identity
   else state.identity={handle,secret}
   lastSent=remove?'':handle+JSON.stringify(profile)
   save()
   if(!s)render()
   if(input.isConnected&&modal.open)routes.dismiss()
   toast(remove?'Public profile removed':'Username saved · @'+handle)
  }catch(e){note.textContent=e.message}
  finally{publishing=false;input.disabled=false}
 }
 async function refresh(i){
  const friend=state.friends[i]
  if(!friend?.handle)return
  const status=el('friend-update')
  if(status)status.textContent='Checking score…'
  try{
   const newer=await lookup(friend.handle)
   if(newer.id!==friend.id)throw Error('That player changed their username. Ask for their new one.')
   if(state.friends[i]!==friend||wgStale())return
   if(newer.total<friend.total||newer.date<friend.date)throw Error('You already have a newer score for this friend.')
   state.friends[i]=newer
   save();if(!s)render()
   if(status?.isConnected&&modal.open)communityAction('wgFriend',String(i))
   toast('Profile refreshed')
  }catch(e){if(status)status.textContent=e.message}
 }
 async function refreshAll(button){
  const list=state.friends.filter(f=>valid(f.handle))
  if(!list.length||button.disabled)return
  const status=$('main [data-score-status]')
  const original=state
  const results=new Map()
  button.disabled=true
  button.setAttribute('aria-busy','true')
  if(status)status.textContent='Checking scores…'
  // A contact might be removed or replaced while an earlier fetch is in flight.
  // Only accept results for the very same saved player.
  const worker=async()=>{
   while(list.length&&button.isConnected){
    const f=list.shift()
    try{
     const newer=await lookup(f.handle)
     if(newer.id===f.id&&newer.total>=f.total&&newer.date>=f.date)results.set(f,newer)
    }catch{/* Keep the last known score if the directory is unavailable. */}
   }
  }
  await Promise.all(Array.from({length:Math.min(3,list.length)},worker))
  if(!button.isConnected||state!==original||wgStale())return
  let count=0,missed=0
  state.friends=state.friends.map(f=>{
   if(results.has(f)){count++;return results.get(f)}
   if(f.handle)missed++
   return f
  })
  save()
  render()
  const note=$('main [data-score-status]')
  if(note)note.textContent=missed?
   (count?count+' updated. ':'')+'Kept the last score for '+missed+(missed===1?' friend.':' friends.')+' Check your connection or their usernames.':
   count+(count===1?' friend refreshed':' friends refreshed')+' · '+new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
  $('main .wg-refresh')?.focus({preventScroll:true})
 }
 window.addEventListener('online',schedule)
 window.addEventListener('load',schedule)
 return {active,open,change,action,backup,lookup,schedule,valid,normalize,refresh,refreshAll}
})()
