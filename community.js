// Exchange a public profile with a link, code or live session.
const {friendsPage,currentScore,readFriendScore,leaders, profilePage, shopPage, questPage, communityAction, handleInvite} = (() => {
  const fmt = n => n.toLocaleString('en-US')
  const dateLabel = d => new Date(d*DAY).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
  const validName = n => typeof n==='string' && n.length<=24 && !!n.trim() && !/[\p{Cc}\u202A-\u202E\u2066-\u2069]/u.test(n)
  const validId = id => typeof id==='string' && /^\d{1,10}-\d{1,10}-\d{1,10}$/.test(id)
  const nat = (n,max=1e9) => Number.isSafeInteger(n) && n>=0 && n<=max
  const flag = v => typeof v==='boolean'
  const object = v => v && typeof v==='object' && !Array.isArray(v)
  const goals = [10,20,30,50,100]
  const score = () => ({
    id:state.id, name:state.name, buddy:state.buddy??0, total:xp(), weekly:weekXP(), date:today(),fit:cleanFit(state.fit||{}),
    streak:state.streak, lessons:counts('done'), legendary:sum(allPaths().map(path=>Object.values(path.legend).filter(Boolean).length)),
    perfect:counts('perfect'),written:state.written.length,speak:counts('speak'),listen:counts('listen')
  })
  const extras=['streak','lessons','legendary','perfect','written','speak','listen']
  function readScore(f){
    if(!object(f) || !validId(f.id) || !validName(f.name) || (f.buddy!==undefined && !nat(f.buddy,buddies.length-1)) ||
      !nat(f.total) || !nat(f.weekly,f.total) || !nat(f.date,today()+2)) throw Error('Invalid score')
    const {id,name,buddy=0,total,weekly,date}=f
    if(f.fit!==undefined&&!object(f.fit))throw Error('Invalid outfit')
    const out={id,name,buddy,total,weekly,date,fit:cleanFit(f.fit||{})}
    for(const k of extras){
      if(f[k]!==undefined&&!nat(f[k]))throw Error('Invalid score')
      out[k]=f[k]??0
    }
    return out
  }
  // A variable-length encoding keeps the shared profile small enough to paste into a chat.
  const fields=['buddy','total','weekly','date',...extras]
  function pack(f){
    const bytes=[]
    // Older codes contain only the garment. Keep its ID in the low five bits.
    const {look,outfit,bg,specs,suit}=f.fit
    for(let n of [...f.id.split('-').map(Number),...fields.map(k=>f[k]),look,outfit+32*suit,bg,specs]){
      while(n>=128){bytes.push(128+n%128);n=Math.floor(n/128)}
      bytes.push(n)
    }
    bytes.push(...new TextEncoder().encode(f.name))
    return 'WG1-'+btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  }
  function unpack(code){
    const compact=code.startsWith('WG1-')
    const raw=compact?code.slice(4):code
    if(raw.length>1024 || !/^[A-Za-z0-9_-]+$/.test(raw))throw Error()
    const bytes=Uint8Array.from(atob(raw.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
    const decoder=new TextDecoder('utf-8',{fatal:true})
    if(!compact)return readScore(JSON.parse(decoder.decode(bytes))) // Original JSON score links
    let pos=0
    function nextInt(){
      let n=0
      for(let i=0;i<5 && pos<bytes.length;i++){
        const b=bytes[pos++]
        n+=(b&127)*128**i
        if(b<128)return n
      }
      throw Error('Invalid code')
    }
    const f={id:[nextInt(),nextInt(),nextInt()].join('-')}
    for(const k of fields)f[k]=nextInt()
    f.fit={look:nextInt(),outfit:nextInt(),bg:nextInt(),specs:nextInt()}
    f.fit.suit=Math.floor(f.fit.outfit/32)
    f.fit.outfit%=32
    f.name=decoder.decode(bytes.subarray(pos))
    return readScore(f)
  }
  const weekly = f => f.date>=week() && f.date<week()+7 ? f.weekly : 0
  const progressLine = (label,n,total) => `<div class="wg-progress">
    <div class="line"><strong>${label}</strong><small>${Math.min(n,total)} / ${total}</small></div>
    ${bar(n,total)}</div>`
  const hero = (kind,art,title,subtitle) => `<div class="wg-hero wg-${kind}">
    <div><h1>${title}</h1><span>${subtitle}</span></div>${art}</div>`
  const row = (graphic,label,description,right='') => `<div class="wg-row">${graphic}
    <div class="wg-text"><strong>${label}</strong><small>${description}</small></div>${right}</div>`
  const stat = (ic,n,label) => `<div class="card wg-stat">${icon(ic)}<div><b>${fmt(n)}</b><small>${label}</small></div></div>`
  const counts = k => sum(Object.values(state.days).map(d=>d[k]))
  const repairable = () => state.repair?.date===today() && state.repair.count>0
  let incoming, backup

  function invite(){
    // A learner can share before completing a lesson. Keep the same ID on reload.
    save()
    const base=location.protocol==='file:'?'https://b0redwgat.github.io/wgatlingo/':location.origin+location.pathname
    const hash=pack(score())
    const url=base+'#friend='+hash
    const field=(id,label,value,action)=>`<label class="wg-label" for="wg-${id}">${label}</label>
      <div class="share-field"><input class="wg-field" id="wg-${id}" value="${safe(value)}" readonly>
      ${btn(icon('copy')+'Copy',action,'link','aria-label="Copy '+label.toLowerCase()+'"')}</div>`
    pop(`<h2 class="keep-title">Share profile</h2>
      ${row(avatarFor(state.buddy??0,state.fit),safe(state.name),fmt(weekXP())+' XP this week · '+fmt(xp())+' total XP',link('Edit','wgEdit:1'))}
      ${directory.active()?field('handle','Username','@'+directory.active(),'wgHandle')+'<small class="wg-note">Friends can look you up and refresh your score anytime.</small>':''}
      ${field('code','Friend code',hash,'wgCode')}
      ${field('link','Invite link',url,'wgCopy')}
      ${navigator.share?button('Share link','wgShare','blue full'):''}
      <small class="wg-note" id="wg-status" role="status">Anyone with your code or link can see a snapshot of your name, outfit, stats and player ID. Share a new one to update your score.</small>`)
    for(const input of modal.querySelectorAll('.share-field input'))input.onfocus=e=>e.target.select()
  }
  async function share(native,element,field='link'){
    const input=el('wg-'+field),status=el('wg-status')
    if(native){
      try {await navigator.share({title:'Join me on wgatlingo',url:input.value});return}
      catch(e){if(e.name==='AbortError')return}
    }
    try {await navigator.clipboard.writeText(input.value)}
    catch {
      input.focus();input.select()
      try{if(!document.execCommand('copy'))throw Error()}
      catch{status.textContent='The text is selected. Copy and send it to your friend.';return}
    }
    if(!element.isConnected)return
    clearTimeout(element.copyTimer)
    element.textContent='Copied!'
    element.copyTimer=setTimeout(()=>{element.innerHTML=icon('copy')+'Copy'},2300)
    status.textContent=field==='handle'?'Username copied. Ask your friend to search for it in Friends.':'Send it to your friend, then ask for their code.'
  }

  // The router removes the invite from the address bar before displaying it.
  function handleInvite(raw){preview(raw)}
  function preview(text){
    incoming=null
    try{
      incoming=unpack(text.trim().split('#friend=').pop().replace(/\s/g,''))
    }catch{
      if(modal.open && el('wg-incoming')){el('wg-status').textContent='Check that you copied the full code or invite link.';return}
      pop('<h2>Invalid score link</h2><p>Ask your friend to send you a fresh link.</p>'+button('Got it','close','blue full'))
      return
    }
    previewScore(incoming)
  }
  function previewScore(f){
    incoming=f
    if(f.id===state.id){incoming=null;el('wg-status')?el('wg-status').textContent='That’s your own profile.':toast('That’s your own profile.');return}
    const old=state.friends.find(x=>x.id===f.id)
    if(old && (old.date>f.date || old.total>f.total)){
      pop('<h2>Already up to date</h2><p>You have a newer score for this friend.</p>'+button('View leaderboard','nav:Leaderboards','blue full'))
      return
    }
    pop(`${showcase(f)}
      <p>${old?'Refresh this profile':'Add this friend'} with the score from ${dateLabel(f.date)}?</p>
      ${button(old?'Update score':'Add friend','wgAccept','blue full')}`)
  }

  const partner = () => state.friends.find(f=>weekly(f)>=50)
  function refreshLink(){
    return state.friends.some(f=>f.handle)?btn(icon('refresh')+'Refresh','wgRefreshAll','link wg-refresh','aria-label="Refresh friends’ scores"'):''
  }
  function challenge(){
    const done=state.teamWeek===week()
    const top=state.friends.slice().sort((a,b)=>weekly(b)-weekly(a))[0]
    const best=top?weekly(top):0
    return `<section class="card wg-block">
      <div class="line"><h2>Friends Quest</h2>${icon('medal')}</div>
      <p>Earn 50 XP each with a friend this week to collect 30 gems.</p>
      ${progressLine('You',weekXP(),50)}
      ${progressLine(top?safe(top.name):'Friend',best,50)}
      ${done?button('Reward collected','wgTeam','green full','disabled'):
        best>=50 && weekXP()>=50 ? button('Claim 30 gems','wgTeam','green full'):
        page==='Friends'||page==='Leaderboards'?
          (weekXP()<50?button('Keep learning','nav:Learn','green full'):button('Share my score','invite','blue full')):
          button(state.friends.length?'View friends':'Find a friend','nav:Friends','blue full')}
    </section>`
  }
  function leaders(){
    const board=[score(),...state.friends].sort((a,b)=>weekly(b)-weekly(a))
    let rank=1
    return hero('league',icon('league'),'Friends league',dateLabel(week())+' – '+dateLabel(week()+6))+
      `<section class="card wg-block"><div class="line"><h2>Weekly leaderboard</h2>${refreshLink()||link('Invite','invite')}</div>
      <div class="wg-ranks">${board.map((f,i)=>{
        const self=f.id===state.id
        if(i && weekly(f)!==weekly(board[i-1]))rank=i+1
        return btn(`<span class="wg-rank">${rank}</span>${avatarFor(f.buddy??0,cleanFit(f.fit||{}))}
          <span class="wg-text"><strong>${safe(f.name)}</strong><small>${self?'You':dateLabel(f.date)+' update'}</small></span>
          <b>${fmt(weekly(f))} XP</b>`,self?'nav:Profile':'wgFriend:'+state.friends.indexOf(f),'wg-row wg-player '+(self?'wg-self':''))
      }).join('')}</div>
      <small class="wg-note" data-score-status role="status">${state.friends.length?'Each week starts on Monday. Friends added by code can send a new score link.':'Add a friend to compare weekly XP. Scores reset every Monday.'}</small>
      ${button(icon('friends')+(state.friends.length?'View friends':'Find a friend'),'nav:Friends','outline full')}</section>`+challenge()
  }
  function questPage(){
    return hero('quests',svg(chest()),'Quests',day().claims.length+' of 3 daily rewards collected')+
      `<section class="card wg-block quests"><div class="line heading"><h2>Daily Quests</h2>${link('Set goal','settings')}</div>
        ${questList()}<small class="wg-note">Claim your gems before midnight. A new set of quests starts each day.</small></section>`+challenge()
  }
  function weekChart(first=week()){
    const days=Array.from('MTWTFSS',(letter,i)=>{
      const d=first+i, data=state.days[d]
      return {d,letter,done:data?.done||0,value:data?.xp||0}
    })
    const total=sum(days.map(d=>d.value)),peak=Math.max(...days.map(d=>d.value),1)
    const earliest=Math.min(week(),...Object.keys(state.days).map(Number))
    const labels=days.map(({d,letter,done,value})=>{
      const label=dateLabel(d)+', '+fmt(value)+' XP, '+fmt(done)+' lessons'
      return `<div class="${done?'wg-hit':''} ${d===today()?'wg-today':''}" title="${label}" role="img" aria-label="${label}">
        ${total?`<div class="week-cell"><small>${value?fmt(value):''}</small><i style="height:${value/peak*60}%"></i></div>`:''}
        <small>${letter}</small><b>${done?icon('check'):new Date(d*DAY).getUTCDate()}</b></div>`
    }).join('')
    return `<div class="week-head">
     ${btn(icon('arrow'),'showWeek:'+(first-7),'week-back','aria-label="Previous week" '+(first<=earliest?'disabled':''))}
     <div aria-live="polite"><strong>${fmt(total)} XP</strong><small>${first===week()?'This week':dateLabel(first)+' – '+dateLabel(first+6)}</small></div>
     ${btn(icon('arrow'),'showWeek:'+(first+7),'week-forward','aria-label="Next week" '+(first>=week()?'disabled':''))}
     </div><div class="wg-week">${labels}</div>`
  }
  function streakCard(){
    return `<section class="card wg-block"><div class="line"><h2>${state.streak}-day streak</h2>${icon('flame')}</div>
      <div class="week-chart">${weekChart()}</div>
      <small class="wg-note">${day().done?'You practiced today!':'Complete a lesson today to '+(state.streak?'keep your streak.':'start your streak.')} ${state.freezes} of 3 streak freezes ready.</small>
      ${repairable()?button('Restore '+state.repair.count+' day streak','wgRepair','blue full'):''}</section>`
  }
  function shopPage(){
    const active=state.boost>Date.now()
    const products=[
      ['ice','Streak Freeze',`Protect one missed day automatically. ${state.freezes} of 3 equipped.`,0,10,state.freezes>=3?'Full':''],
      ['bolt','Double XP',active?'Active until '+new Date(state.boost).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+'.':'Earn twice as much XP for 15 minutes.',1,15,active?'Active':'']
    ]
    return hero('shop',icon('gems'),'Gem shop',fmt(state.gems)+' gems to spend')+
      `<div class="card wg-block"><h2>Power-ups</h2>
      ${products.map(([ic,title,desc,id,price,disabled])=>row(icon(ic),title,desc,
        button(disabled||icon('gems')+price,'wgBuy:'+id,'outline',disabled?'disabled':'aria-label="Buy '+title+' for '+price+' gems"'))).join('')}
      ${repairable()?row(icon('flame'),'Streak repair','Bring back your '+state.repair.count+' day streak.',button('Free','wgRepair','blue')):''}
      </div><div class="card wg-block"><h2>Always free</h2>
      ${row(icon('heart'),'Unlimited hearts','Play as long as you like.')}
      ${row(icon('league'),'Legendary challenges','Complete a unit to unlock unlimited attempts.')}
      ${row(icon('practice'),'Personalized practice','Review mistakes and train your weakest skills.',link('Go','nav:Practice'))}</div>
      ${button('Earn gems in Quests','nav:Quests','outline full')}`
  }
  function showcase(f){
    const fit=cleanFit(f.fit||{})
    return `<div class="wg-stage" style="background:${safe(fitBackground(fit))}">
      <span>${icon('bolt')} ${fmt(f.total)} XP</span>
      ${dressed(f.buddy??0,fit)}
      <span>${icon('flame')} ${f.streak}</span>
    </div><div class="wg-center wg-id"><h2>${safe(f.name)}</h2>${f.handle?'<strong class="public-tag">@'+safe(f.handle)+'</strong>':''}<small>${safe(buddies[f.buddy??0])} · ${safe(fitTitle(fit,f.buddy??0))}</small></div>`
  }
  function friendsPage(){
    return `<div class="wg-social">
      <div class="line"><h1>Friends</h1>${link('Live sync','syncRoom')}</div>
      <div class="wg-contact">${avatarFor(state.buddy,state.fit)}
       <span class="wg-text"><strong>${safe(state.name)}</strong>${directory.action()}</span>
       ${button('My code','invite','outline')}</div>
      ${button(icon('plus')+' Add friend','wgAdd','blue full')}
      <section class="card wg-block">
       <div class="line"><h2>Your friends · ${state.friends.length}</h2>${refreshLink()||link('Leaderboard','nav:Leaderboards')}</div>
       ${state.friends.length?state.friends.map((f,i)=>btn(`${avatarFor(f.buddy??0,cleanFit(f.fit||{}))}
         <span class="wg-text"><strong>${safe(f.name)}</strong><small>${f.handle?'@'+safe(f.handle)+' · ':''}${fmt(weekly(f))} XP this week</small></span>
         <span class="wg-arrow">${icon('arrow')}</span>`,'wgFriend:'+i,'wg-row wg-player')).join(''):
         `<div class="wg-center wg-empty">${pals()}<h3>Practice with a friend</h3><p>Search by @username or exchange codes. You’ll see your weekly XP side by side.</p>${link('Share my profile','invite')}</div>`}
       ${state.friends.length?`<small class="wg-note" data-score-status role="status">${refreshLink()?'Refresh to see the latest scores from friends with usernames.':'Use a new invite code to update a score.'}</small>`:''}
       ${refreshLink()?button('Weekly leaderboard','nav:Leaderboards','outline full'):''}
      </section>${challenge()}</div>`
  }
  function addFriend(){
    pop(`<h2>Add a friend</h2><p>Search for their unique @username or paste their friend code or invite link.</p>
      <label class="wg-label" for="wg-incoming">Username, code or link</label>
      <input id="wg-incoming" class="wg-field" maxlength="1800" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="@username">
      <small id="wg-status" class="wg-note" role="alert"></small>
      ${button('Preview profile','wgPreview','blue full')}
      ${button('Get my code','invite','outline full')}`)
    const input=el('wg-incoming')
    input.oninput=()=>{el('wg-status').textContent=''}
    input.focus()
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();routes.act('wgPreview')}}
  }
  function friendProfile(i){
    const item=state.friends[i]
    if(!item)return
    const f=readScore(item)
    if(directory.valid(item.handle))f.handle=item.handle
    const earned=achievements(f).filter(([, , ,n,m])=>n>=m)
    pop(`${showcase(f)}<div class="wg-grid">
      ${stat('bolt',weekly(f),'Weekly XP')+stat('medal',f.lessons,'Lessons')+stat('league',f.legendary,'Legendary')+stat('hanzi',f.written,'Written')}</div>
      <h3>Achievements · ${earned.length}</h3>
      <div class="wg-badges">${earned.map(([ic,title,goal])=>`<span title="${goal}">${icon(ic)}${title}</span>`).join('')||'<small class="muted">No badges yet</small>'}</div>
      <small class="wg-note" id="friend-update" role="status">Updated ${dateLabel(f.date)}. ${f.handle?'Refresh to check their latest score.':'Add a new code to refresh.'}</small>
      ${button('Share my profile','invite','blue full')}
      <div class="line wg-foot">${link('Refresh',f.handle?'nameRefresh:'+i:'wgAdd')+link('Remove friend','wgConfirm:'+i)}</div>`,true)
  }
  function achievements(f){
    return [
      ['medal','First steps','Complete your first lesson',f.lessons,1],
      ['target','Sharpshooter','Finish 5 perfect lessons',f.perfect,5],
      ['hanzi','Calligrapher','Write 10 different characters',f.written,10],
      ['chat','Speaking up','Complete 10 speaking exercises',f.speak,10],
      ['practice','All ears','Complete 20 listening exercises',f.listen,20],
      ['flame','On fire','Reach a 7 day streak',f.streak,7],
      ['league','Legendary','Earn Legendary on a unit',f.legendary,1]
    ]
  }
  function profilePage(){
    const mine=score(),badges=achievements(mine)
    return `<div class="line wg-profile-head"><h1>Profile</h1>${link('Settings','settings')}</div>
      ${showcase(mine)}
      <div class="name-link">${directory.action()}<span aria-hidden="true">·</span>${link('Edit profile','wgEdit:0')}</div>
      ${directory.active()?'<small id="directory-status" class="wg-note wg-center" role="status">Public profile · Updates automatically</small>':''}
      ${button('Customize outfit','wardrobe','purple full')}
      <div class="wg-pair">${button('Share profile','invite','outline full')+button('Friends','nav:Friends','outline full')}</div>
      <div class="wg-grid">${stat('bolt',xp(),'Total XP')+stat('medal',counts('done'),'Lessons')+stat('practice',sum(allPaths().map(path=>Object.keys(path.known).length)),'Words practiced')+stat('hanzi',state.written.length,'Characters written')}</div>
      ${streakCard()}<div class="card wg-block"><div class="line"><h2>Achievements</h2><b class="muted">${badges.filter(([,,,n,m])=>n>=m).length} / ${badges.length}</b></div>
      ${badges.map(([ic,title,goal,n,m])=>row(icon(ic),title,goal,n>=m?icon('check','wg-earned'):`<b class="muted">${n}/${m}</b>`)).join('')}</div>
      ${button('Leaderboard','nav:Leaderboards','outline full')}`
  }

  function buddyPicker(key='buddy'){
    const current=state[key]??0, mine=key==='buddy', choices=mine?buddies:coaches
    return `<div class="line wg-label"><span id="wg-${key}-title">${mine?'Your avatar · '+buddies.length:'Your coach'}</span>
      <span id="wg-${key}-name" aria-live="polite">${safe(choices[current])}</span></div>
      <div class="wg-avatars wg-${key}-choices" role="radiogroup" aria-labelledby="wg-${key}-title">
      ${choices.map((name,i)=>`<label title="${safe(name)}">
        <input type="radio" name="wg-${key}" value="${i}" ${current===i?'checked':''} aria-label="${safe(name)}">
        ${mine?avatarFor(i,state.fit):portrait(i,{},coachChoice(i))}${icon('check','wg-picked')}</label>`).join('')}
      </div>`
  }
  function bindBuddyPicker(live=true){
    const grid=modal.querySelector('.wg-buddy-choices')
    if(grid)trackPickerSize(grid,'label:has(:checked)')()
    modal.querySelectorAll('[name=wg-buddy],[name=wg-coach]').forEach(input=>input.onchange=()=>{
      const choice=Number(input.value)
      if(!input.checked || !nat(choice,coaches.length-1))return
      const key=input.name==='wg-coach'?'coach':'buddy'
      el(input.name+'-name').textContent=(key==='coach'?coaches:buddies)[choice]
      if(!live)return
      state[key]=choice
      if(key==='coach')el('coach-style').innerHTML=styleControls()
      save()
      if(!s)render()
    })
  }
  function edit(fromInvite){
    pop(`<h2>Edit profile</h2>${buddyPicker()}<label class="wg-label" for="wg-name">Display name</label>
      <input class="wg-field" id="wg-name" maxlength="24" value="${safe(state.name)}" autocomplete="nickname">
      <small class="wg-note" id="wg-status" role="status">This name can repeat. Friends find you by your unique @username.</small>
      ${button('Save changes','wgSave:'+fromInvite,'green full')}`)
    bindBuddyPicker(false)
    el('wg-name').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();routes.act('wgSave',String(fromInvite))}}
  }
  function settings(){
    const toggles=[['theme','Dark mode'],['idleCoach','Idle coach animations'],['py',chinese()?'Pinyin hints':'Pronunciation hints'],['mic','Speaking in lessons'],['slow','Slow audio playback'],['localVoice','On-device recognition']].filter(([key])=>key!=='py'||activeCourse.reading)
    pop(`<h2 class="keep-title">Settings & progress</h2>${soundPanel()}${buddyPicker()}${button("Customize outfit","wardrobe","outline full")}
      ${coachSummary()}
      <h3 class="setting-section">Learning preferences</h3>
      <label class="line wg-label" for="wg-goal">Daily goal
      <select id="wg-goal" class="wg-field">${goals.map(n=>`<option value="${n}" ${state.goal===n?'selected':''}>${n} XP</option>`).join('')}</select></label>
      ${toggles.map(([k,text])=>`<label class="line wg-setting">${text}<input type="checkbox" role="switch" data-wg="${k}" ${(k==='theme'?state.theme==='dark':state[k])?'checked':''}></label>`).join('')}
      <small class="wg-note">${chinese()?'On-device recognition downloads about 75 MB on first use and processes speech locally. Otherwise, your browser may send audio to its speech service.':japanese()?'Japanese words and kana include recorded audio. Browser recognition may send audio to its speech service. On-device recognition downloads about 75 MB on first use.':'Playback uses available device voices. Browser recognition may send audio to a speech service. On-device recognition downloads about 75 MB once and processes speech locally.'}</small>
      <h3 class="setting-section">Back up your progress</h3>
      <small class="wg-note">Lessons save in this browser. Restore a backup to continue on another device. Keep it private, especially if you’ve claimed a username. The file includes your recovery key.</small>
      ${button('Download backup','wgExport','blue full')}
      ${button('Restore backup','wgImport','outline full')}
      <input hidden type="file" accept=".json,application/json" id="wg-file">
      <small class="wg-note" id="wg-status" role="status"></small>`)
    bindBuddyPicker()
    el('wg-goal').onchange=e=>{state.goal=Number(e.target.value);save();render()}
    modal.querySelectorAll('[data-wg]').forEach(box=>box.onchange=()=>{
      if(box.dataset.wg==='theme'){state.theme=box.checked?'dark':'light';applyTheme()}
      else state[box.dataset.wg]=box.checked
      if(box.dataset.wg==='idleCoach')applyCoachMotion()
      save()
    })
    el('wg-file').onchange=loadFile
  }

  // Rebuild the save from validated fields. Never merge arbitrary imported keys.
  function validate(data){
    const require=condition=>{if(!condition)throw Error('Invalid backup')}
    require(object(data) && data.format==='wgatlingo-1' && object(data.profile))
    const src=data.profile,dest=fresh()
    require(validName(src.name) && validId(src.id) && goals.includes(src.goal))
    dest.language=src.language??'zh'
    require(courses.has(dest.language))
    require(nat(src.freezes,3) && nat(src.last,today()+2))
    require(nat(src.gems) && nat(src.boost,Date.now()+DAY) && nat(src.streak,100000))
    for(const k of ['name','id','goal','freezes','last','gems','boost','streak'])dest[k]=src[k]
    for(const k of ['py','sound','mic','slow']){require(flag(src[k]));dest[k]=src[k]}
    require(src.buddy===undefined || nat(src.buddy,buddies.length-1))
    dest.buddy=src.buddy??0
    dest.coachStyles=coaches.map((_,i)=>nat(src.coachStyles?.[i],2)?src.coachStyles[i]:0)
    dest.coach=nat(src.coach,coaches.length-1)?src.coach:0
    require(src.fit===undefined || object(src.fit))
    dest.fit=cleanFit(src.fit||{})
    dest.theme=src.theme==='light'?'light':'dark'
    dest.localVoice=src.localVoice===true
    dest.idleCoach=src.idleCoach===true
    function pathData(path,course){
      const clean=newPath()
      require(object(path)&&nat(path.unit,course.units.length-1))
      clean.unit=path.unit
      for(const k of ['lessons','chests','legend','known']){
        require(object(path[k]))
        for(const [index,value] of Object.entries(path[k])){
          const max=k==='known'?course.allWords.length-1:course.units.length-1
          require(String(+index)===index && nat(+index,max))
          require(k==='lessons'?nat(value,6):k==='known'?nat(value):flag(value))
          clean[k][index]=value
        }
      }
      require(Array.isArray(path.errors) && path.errors.every(id=>nat(id,course.allWords.length-1)))
      clean.errors=[...new Set(path.errors)]
      for(const [id,entry] of Object.entries(path.reviews||{})){
        require(String(+id)===id&&nat(+id,course.allWords.length-1)&&!isTone(course.allWords[+id])&&object(entry)&&nat(entry.stage,4)&&nat(entry.due,today()+35))
        clean.reviews[id]={stage:entry.stage,due:entry.due}
      }
      for(const [id,learned] of Object.entries(path.framesDone||{})){
        require(course.frames.has(+id)&&String(+id)===id&&flag(learned))
        clean.framesDone[id]=learned
      }
      for(const [id,record] of Object.entries(path.school||{})){
        if(!schoolLesson(id,course.code))continue
        require(object(record)&&nat(record.step,80)&&flag(record.done)&&nat(record.errors,100000))
        clean.school[id]={step:record.step,done:record.done,errors:record.errors}
      }
      clean.drafts=checkpoints.read(path.drafts,course)
      return clean
    }
    Object.assign(dest,pathData(src,courses.get(dest.language)))
    require(src.otherCourses===undefined||object(src.otherCourses))
    for(const [code,path] of Object.entries(src.otherCourses||{})){
      require(code!==dest.language&&courses.has(code))
      dest.otherCourses[code]=pathData(path,courses.get(code))
    }
    require(object(src.days))
    for(const [index,value] of Object.entries(src.days)){
      require(String(+index)===index && nat(+index,today()+2))
      require(object(value) && Array.isArray(value.claims) && value.claims.every(v=>nat(v,2)))
      const d={claims:[...new Set(value.claims)]}
      for(const field of ['xp','done','perfect','listen','speak']){
        require(nat(value[field]));d[field]=value[field]
      }
      dest.days[index]=d
    }
    require(Array.isArray(src.written) && src.written.every(c=>typeof c==='string' && Object.hasOwn(strokes,c)))
    dest.written=[...new Set(src.written)]
    require(Array.isArray(src.friends))
    dest.friends=src.friends.map(f=>({...readScore(f),...(directory.valid(f.handle)?{handle:f.handle}:{})})).filter(f=>f.id!==dest.id)
    dest.identity=directory.backup(src.identity)
    if(src.repair && nat(src.repair.date,today()+2) && nat(src.repair.count,100000)){
      dest.repair={date:src.repair.date,count:src.repair.count}
    }
    if(nat(src.teamWeek,today()+2))dest.teamWeek=src.teamWeek
    dest.voiceLevel=levelDefault(src.voiceLevel,40)
    dest.effectLevel=src.sound?levelDefault(src.effectLevel,20):0
    return dest
  }
  function download(){
    const data=JSON.stringify({format:'wgatlingo-1',profile:state})
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}))
    a.download='wgatlingo-'+new Date(today()*DAY).toISOString().slice(0,10)+'.json'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),10000)
  }
  async function loadFile(e){
    const file=e.target.files[0],status=el('wg-status')
    if(!file)return
    e.target.value=''
    try{
      if(file.size>3000000)throw Error()
      const restored=validate(JSON.parse(await file.text()))
      if(state.id===restored.id&&state.identity?.secret&&!restored.identity)restored.identity={...state.identity}
      if(!modal.open || !status.isConnected)return
      backup=restored
      pop(`<h2>Restore this backup?</h2>${row(avatarFor(restored.buddy,restored.fit),safe(restored.name),fmt(sum(Object.values(restored.days).map(d=>d.xp)))+' XP')}
        <p>This replaces your progress, settings and friends in this browser.${restored.identity?.handle?' The restored profile will update its public stats and outfit.':''}</p>
        ${directory.active()&&state.identity.secret!==restored.identity?.secret?'<p>Keep a backup of @'+safe(directory.active())+' first. You’ll need it to manage this username.</p>':''}
        ${button('Back up current profile','wgExport','outline full')}<small class="wg-note" id="wg-status" role="status"></small>
        ${button('Restore backup','wgRestore','blue full')+button('Cancel','settings','outline full')}`)
    }catch{status.textContent='This file isn’t a valid wgatlingo backup. Try another JSON file.'}
  }
  function payout(amount){
    state.gems+=amount
    save();render();chime()
    pop(`<div class="reward">${svg(chest(3))}</div><h2>Quest complete!</h2>
      <p>You earned ${amount} gems. Your new balance is ${fmt(state.gems)}.</p>${button('Continue','close','green full')}`)
  }
  function communityAction(a,v,element){
    const i=Number(v)
    switch(a){
      case 'wgAdd':addFriend();break
      case 'wgRefreshAll':directory.refreshAll(element);break
      case 'showWeek':{
        const chart=element.closest('.week-chart')
        if(!chart||i>week())break
        const direction=element.className
        chart.innerHTML=weekChart(i)
        const focus=chart.querySelector('.'+direction+':enabled')||chart.querySelector('button:enabled')
        focus?.focus({preventScroll:true})
        break
      }
      case 'username':directory.open();break
      case 'nameClaim':directory.change(false);break
      case 'nameRemove':directory.change(true);break
      case 'nameRefresh':directory.refresh(i);break
      case 'wgPreview':{
        const input=el('wg-incoming')
        if(!input||input.getAttribute('aria-busy')==='true')break
        const text=input.value.trim()
        if(!text){el('wg-status').textContent='Enter a username, code or invite link.';input.focus();break}
        if(text.startsWith('WG1-')||text.includes('#friend=')||text.length>32){preview(text);break}
        const note=el('wg-status')
        const control=modal.querySelector('[data-act="wgPreview"]')
        input.setAttribute('aria-busy','true')
        control.disabled=true
        note.textContent='Finding player…'
        directory.lookup(text).then(result=>{
          if(input.isConnected&&modal.open&&text===input.value.trim())previewScore(result)
        }).catch(e=>{if(text===input.value.trim())note.textContent=e.message})
          .finally(()=>{input.removeAttribute('aria-busy');control.disabled=false})
        break
      }
      case 'wgCode':share(false,element,'code');break
      case 'wgHandle':share(false,element,'handle');break
      case 'invite':invite();break
      case 'wgCopy':case 'wgShare':share(a==='wgShare',element);break
      case 'wgAccept':{
        if(!incoming)break
        const existing=state.friends.findIndex(f=>f.id===incoming.id)
        if(existing>=0&&!incoming.handle&&state.friends[existing].handle)incoming.handle=state.friends[existing].handle
        if(existing<0)state.friends.push(incoming)
        else state.friends[existing]=incoming
        incoming=null;save();navigate('Friends')
        pop(`<h2>Profile saved!</h2><p>Share your username or score link so your friend can add you too.</p>${button('Share my score','invite','blue full')}`)
        break
      }
      case 'wgFriend':friendProfile(i);break
      case 'wgConfirm':
        pop(`<h2>Remove ${safe(state.friends[i].name)}?</h2><p>You can add them again with their username or a new code.</p>
          ${button('Remove friend','wgRemove:'+i,'red full')+button('Cancel','wgFriend:'+i,'outline full')}`)
        break
      case 'wgRemove':state.friends.splice(i,1);save();closePop();render();toast('Friend removed');break
      case 'wgTeam':
        if(partner() && weekXP()>=50 && state.teamWeek!==week()){state.teamWeek=week();payout(30)}
        break
      case 'settings':settings();break
      case 'wgEdit':edit(i);break
      case 'wgSave':{
        const n=el('wg-name').value.trim()
        if(!validName(n)){el('wg-status').textContent='Enter a display name of 1 to 24 characters.';break}
        state.name=n
        const choice=modal.querySelector('[name=wg-buddy]:checked')
        if(choice&&nat(Number(choice.value),buddies.length-1))state.buddy=Number(choice.value)
        save();render();if(i===1)invite();else{closePop();toast('Profile updated')}
        break
      }
      case 'wgImport':el('wg-file').click();break
      case 'wgExport':download();el('wg-status').textContent='Backup prepared. Save the file somewhere private.';break
      case 'wgRestore':
        if(!backup)break
        if(wgStale())break
        try{
          const next=JSON.stringify(backup)
          localStorage.setItem(key,next)
          wgSnapshot=next
          storageOK=true
        }catch{el('wg-status').textContent='Couldn’t save this backup. Free up browser storage and try again.';break}
        state=backup;backup=null;useCourse(state.language);labUnit=labCharacters=null;keepStreak();save();applyTheme();navigate('Profile');directory.schedule();toast('Backup restored')
        break
      case 'hearts':
        pop(`<div class="reward">${icon('heart')}</div><h2>Unlimited hearts</h2><p>Your hearts never run out. Review missed phrases whenever you want, and retry any challenge for free.</p>${button('Got it','close','green full')}`)
        break
      case 'streak':
        keepStreak();pop(`<h2>Your streak</h2>${streakCard()}${button('Visit shop','nav:Shop','outline full')}`);break
      case 'wgRepair':
        if(!repairable())break
        state.streak=state.repair.count+(state.last===today()?1:0)
        state.last=Math.max(state.last,today()-1);delete state.repair
        save();closePop();render();chime();toast('Streak restored!');break
      case 'claim':{
        const q=quests()[i]
        if(q && q[2]>=q[3] && !day().claims.includes(i)){day().claims.push(i);payout([5,10,15][i])}
        break
      }
      case 'wgBuy':{
        const price=[10,15][i]
        if(!price || (i===0 && state.freezes>=3) || (i===1 && state.boost>Date.now()))break
        if(state.gems<price){
          pop(`<h2>You need ${price-state.gems} more gems</h2><p>Finish lessons or claim your quest rewards to earn gems.</p>${button('View quests','nav:Quests','blue full')}`);break
        }
        state.gems-=price
        if(i===0)state.freezes++
        else state.boost=Date.now()+15*60000
        save();render();chime();toast(i===0?'Streak freeze equipped!':'Double XP active for 15 minutes!')
        break
      }
      default:return false
    }
    return true
  }
  return {friendsPage,currentScore:score,readFriendScore:readScore,leaders,profilePage,shopPage,questPage,communityAction,handleInvite}
})()
