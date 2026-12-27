// The leaderboard works without accounts. Only explicit score links leave this browser.
const {leaders, profilePage, shopPage, questPage, communityAction, handleInvite} = (() => {
  const fmt = n => n.toLocaleString('en-US')
  const dateLabel = d => new Date(d*DAY).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
  const validName = n => typeof n==='string' && n.length<=24 && !!n.trim() && !/[\p{Cc}\u202A-\u202E\u2066-\u2069]/u.test(n)
  const validId = id => typeof id==='string' && /^\d{1,10}-\d{1,10}-\d{1,10}$/.test(id)
  const nat = (n,max=1e9) => Number.isSafeInteger(n) && n>=0 && n<=max
  const flag = v => typeof v==='boolean'
  const object = v => v && typeof v==='object' && !Array.isArray(v)
  const goals = [10,20,30,50,100]
  const score = () => ({
    id:state.id, name:state.name, buddy:state.buddy??0, total:xp(), weekly:weekXP(), date:today()
  })
  function readScore(f){
    if(!object(f) || !validId(f.id) || !validName(f.name) || (f.buddy!==undefined && !nat(f.buddy,buddies.length-1)) ||
      !nat(f.total) || !nat(f.weekly,f.total) || !nat(f.date,today()+2)) throw Error('Invalid score')
    const {id,name,buddy=0,total,weekly,date}=f
    return {id,name,buddy,total,weekly,date}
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
    const bytes = new TextEncoder().encode(JSON.stringify(score()))
    const hash=btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
    const url=base+'#friend='+hash
    pop(`<div class="wg-center">${pals()}<h2>Invite a friend</h2>
      <p>Send this link to share your score. Ask your friend to send a link back so you can see theirs.</p></div>
      ${row(avatarFor(state.buddy??0),safe(state.name),fmt(weekXP())+' XP this week · '+fmt(xp())+' total XP',link('Edit','wgEdit:1'))}
      <input class="wg-field" id="wg-link" aria-label="Your score link" value="${safe(url)}" readonly>
      ${button('Copy link','wgCopy','blue full')}
      ${navigator.share?button('Share','wgShare','outline full'):''}
      <small class="wg-note" id="wg-status" role="status">Anyone with the link can see your name, avatar, score and player ID. Exchange new links to update scores.</small>`)
    el('wg-link').onfocus=e=>e.target.select()
  }
  async function share(native,element){
    const input=el('wg-link'), status=el('wg-status')
    if(native){
      try {await navigator.share({title:'Join me on wgatlingo',url:input.value});return}
      catch(e){if(e.name==='AbortError')return}
    }
    try {await navigator.clipboard.writeText(input.value)}
    catch {
      input.focus();input.select()
      try{if(!document.execCommand('copy'))throw Error()}
      catch{status.textContent='The link is selected. Copy and send it to your friend.';return}
    }
    element.textContent='Copied!'
    status.textContent='Share this link with your friend, then open theirs to compare scores.'
  }

  function handleInvite(){
    if(!location.hash.startsWith('#friend=') || s)return
    const raw=location.hash.slice(8)
    try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
    try{
      if(raw.length>1024 || !/^[A-Za-z0-9_-]+$/.test(raw))throw Error()
      const bytes=Uint8Array.from(atob(raw.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
      incoming=readScore(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)))
    }catch{
      pop('<h2>Invalid score link</h2><p>Ask your friend to send you a fresh link.</p>'+button('Got it','close','blue full'))
      return
    }
    const f=incoming
    if(f.id===state.id){navigate('Leaderboards');toast('This is your own link. Send it to a friend.');return}
    const old=state.friends.find(x=>x.id===f.id)
    if(old && (old.date>f.date || old.total>f.total)){
      pop('<h2>Already up to date</h2><p>You have a newer score for this friend.</p>'+button('View leaderboard','nav:Leaderboards','blue full'))
      return
    }
    pop(`<div class="wg-center">${avatarFor(f.buddy??0)}<h2>${safe(f.name)}</h2>
      <p>${fmt(weekly(f))} XP this week · ${fmt(f.total)} XP overall</p></div>
      <p>${old?'Update this friend’s score':'Add this friend to your leaderboard'} with the score from ${dateLabel(f.date)}? You can share your own score afterwards.</p>
      ${button(old?'Update score':'Add friend','wgAccept','blue full')}`)
  }
  window.addEventListener('hashchange',handleInvite)

  const partner = () => state.friends.find(f=>weekly(f)>=50)
  function challenge(){
    const done=state.teamWeek===week()
    const best=Math.max(0,...state.friends.map(weekly))
    return `<section class="card wg-block">
      <div class="line"><h2>Friends Quest</h2>${icon('medal')}</div>
      <p>Earn 50 XP each with a friend this week to collect 30 gems.</p>
      ${progressLine('You',weekXP(),50)}
      ${progressLine(state.friends.length?'Top friend':'Friend',best,50)}
      ${done?button('Reward collected','wgTeam','green full','disabled'):
        best>=50 && weekXP()>=50 ? button('Claim 30 gems','wgTeam','green full'):
        button(state.friends.length?'Share my score':'Invite a friend','invite','blue full')}
    </section>`
  }
  function leaders(){
    const board=[score(),...state.friends].sort((a,b)=>weekly(b)-weekly(a))
    let rank=1
    return hero('league',icon('league'),'Friends league',dateLabel(week())+' – '+dateLabel(week()+6))+
      `<section class="card wg-block"><div class="line"><h2>Weekly leaderboard</h2>${link('Invite','invite')}</div>
      <div class="wg-ranks">${board.map((f,i)=>{
        const self=f.id===state.id
        if(i && weekly(f)!==weekly(board[i-1]))rank=i+1
        return btn(`<span class="wg-rank">${rank}</span>${avatarFor(f.buddy??0)}
          <span class="wg-text"><strong>${safe(f.name)}</strong><small>${self?'You':dateLabel(f.date)+' update'}</small></span>
          <b>${fmt(weekly(f))} XP</b>`,self?'nav:Profile':'wgFriend:'+state.friends.indexOf(f),'wg-row wg-player '+(self?'wg-self':''))
      }).join('')}</div>
      <small class="wg-note">Your XP updates here as you learn. Exchange new links with friends to refresh each other’s scores. Weeks start on Monday.</small></section>`+challenge()
  }
  function questPage(){
    return hero('quests',svg(chest()),'Quests',day().claims.length+' of 3 daily rewards collected')+
      `<section class="card wg-block quests"><div class="line heading"><h2>Daily Quests</h2>${link('Set goal','settings')}</div>
        ${questList()}<small class="wg-note">Claim your gems before midnight. A new set of quests starts each day.</small></section>`+challenge()
  }
  function streakCard(){
    return `<section class="card wg-block"><div class="line"><h2>${state.streak} day streak</h2>${icon('flame')}</div>
      <div class="wg-week">${Array.from('MTWTFSS',(letter,i)=>{
        const d=week()+i,done=state.days[d]?.done>0
        return `<div class="${done?'wg-hit':''} ${d===today()?'wg-today':''}" title="${dateLabel(d)}"><small>${letter}</small><b>${done?icon('check'):new Date(d*DAY).getUTCDate()}</b></div>`
      }).join('')}</div>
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
  function profilePage(){
    const badges=[
      ['medal','First steps','Complete your first lesson',counts('done'),1],
      ['target','Sharpshooter','Finish 5 perfect lessons',counts('perfect'),5],
      ['hanzi','Calligrapher','Write 10 different characters',state.written.length,10],
      ['chat','Speaking up','Complete 10 speaking exercises',counts('speak'),10],
      ['practice','All ears','Complete 20 listening exercises',counts('listen'),20],
      ['flame','On fire','Reach a 7 day streak',state.streak,7],
      ['league','Legendary','Earn Legendary on a unit',Object.values(state.legend).filter(Boolean).length,1]
    ]
    return `<div class="wg-profile">${avatarFor(state.buddy??0)}<div><h1>${safe(state.name)}</h1>
       ${link('Edit profile','wgEdit:0')}</div>${link('Settings','settings')}</div>
      <div class="wg-grid">${stat('bolt',xp(),'Total XP')+stat('medal',counts('done'),'Lessons')+stat('practice',Object.keys(state.known).length,'Words practiced')+stat('hanzi',state.written.length,'Characters written')}</div>
      ${streakCard()}<div class="card wg-block"><h2>Achievements</h2>
      ${badges.map(([ic,title,goal,n,m])=>row(icon(ic),title,goal,n>=m?icon('check','wg-earned'):`<b class="muted">${n}/${m}</b>`)).join('')}</div>
      ${button('View friends','nav:Leaderboards','outline full')}`
  }

  function buddyPicker(){
    const current=state.buddy??0
    return `<div class="line wg-label"><span id="wg-buddy-title">Learning buddy</span>
      <span id="wg-buddy-name" aria-live="polite">${safe(buddies[current])}</span></div>
      <div class="wg-avatars" role="radiogroup" aria-labelledby="wg-buddy-title">
      ${buddies.map((name,i)=>`<label title="${safe(name)}">
        <input type="radio" name="wg-buddy" value="${i}" ${current===i?'checked':''} aria-label="${safe(name)}">
        ${avatarFor(i)}${icon('check','wg-picked')}</label>`).join('')}
      </div>`
  }
  function bindBuddyPicker(){
    modal.querySelectorAll('[name=wg-buddy]').forEach(input=>input.onchange=()=>{
      const choice=Number(input.value)
      if(!input.checked || !nat(choice,buddies.length-1))return
      el('wg-buddy-name').textContent=buddies[choice]
      state.buddy=choice
      save()
      if(!s)render()
    })
  }
  function edit(fromInvite){
    pop(`<h2>Edit profile</h2>${buddyPicker()}<label class="wg-label" for="wg-name">Display name</label>
      <input class="wg-field" id="wg-name" maxlength="24" value="${safe(state.name)}" autocomplete="nickname">
      <small class="wg-note" id="wg-status" role="status">Friends see this name when you share a score link.</small>
      ${button('Save changes','wgSave:'+fromInvite,'green full')}`)
    bindBuddyPicker()
    el('wg-name').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();communityAction('wgSave',fromInvite)}}
  }
  function settings(){
    const toggles=[['theme','Dark mode'],['py','Pinyin hints'],['mic','Speaking in lessons'],['slow','Slow audio playback'],['sound','Answer sound effects'],['localVoice','On-device recognition']]
    pop(`<h2>Settings & progress</h2>${buddyPicker()}
      <label class="line wg-label" for="wg-goal">Daily goal
      <select id="wg-goal" class="wg-field">${goals.map(n=>`<option value="${n}" ${state.goal===n?'selected':''}>${n} XP</option>`).join('')}</select></label>
      ${toggles.map(([k,text])=>`<label class="line wg-setting">${text}<input type="checkbox" role="switch" data-wg="${k}" ${(k==='theme'?state.theme==='dark':state[k])?'checked':''}></label>`).join('')}
      <small class="wg-note">On-device recognition downloads about 75 MB on first use and processes speech locally. Otherwise, your browser may send audio to its speech service.</small>
      <h3>Back up your progress</h3>
      <small class="wg-note">Your profile and progress stay in this browser. Save a backup before changing devices or clearing browser data.</small>
      ${button('Download backup','wgExport','blue full')}
      ${button('Restore backup','wgImport','outline full')}
      <input hidden type="file" accept=".json,application/json" id="wg-file">
      <small class="wg-note" id="wg-status" role="status"></small>`)
    bindBuddyPicker()
    el('wg-goal').onchange=e=>{state.goal=Number(e.target.value);save();render()}
    modal.querySelectorAll('[data-wg]').forEach(box=>box.onchange=()=>{
      if(box.dataset.wg==='theme'){state.theme=box.checked?'dark':'light';applyTheme()}
      else state[box.dataset.wg]=box.checked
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
    require(nat(src.unit,units.length-1) && nat(src.freezes,3) && nat(src.last,today()+2))
    require(nat(src.gems) && nat(src.boost,Date.now()+DAY) && nat(src.streak,100000))
    for(const k of ['name','id','unit','goal','freezes','last','gems','boost','streak'])dest[k]=src[k]
    for(const k of ['py','sound','mic','slow']){require(flag(src[k]));dest[k]=src[k]}
    require(src.buddy===undefined || nat(src.buddy,buddies.length-1))
    dest.buddy=src.buddy??0
    dest.theme=src.theme==='light'?'light':'dark'
    dest.localVoice=src.localVoice===true
    for(const k of ['lessons','chests','legend','known','days']){
      require(object(src[k]))
      for(const [index,value] of Object.entries(src[k])){
        const max=k==='days'?today()+2:k==='known'?allWords.length-1:units.length-1
        require(String(+index)===index && nat(+index,max))
        if(k==='days'){
          require(object(value) && Array.isArray(value.claims) && value.claims.every(v=>nat(v,2)))
          const d={claims:[...new Set(value.claims)]}
          for(const field of ['xp','done','perfect','listen','speak']){
            require(nat(value[field]));d[field]=value[field]
          }
          dest.days[index]=d
        }else{
          require(k==='lessons'?nat(value,6):k==='known'?nat(value):flag(value))
          dest[k][index]=value
        }
      }
    }
    require(Array.isArray(src.errors) && src.errors.every(id=>nat(id,allWords.length-1)))
    require(Array.isArray(src.written) && src.written.every(c=>typeof c==='string' && Object.hasOwn(strokes,c)))
    dest.errors=[...new Set(src.errors)];dest.written=[...new Set(src.written)]
    require(Array.isArray(src.friends))
    dest.friends=src.friends.map(readScore).filter(f=>f.id!==dest.id)
    if(src.repair && nat(src.repair.date,today()+2) && nat(src.repair.count,100000)){
      dest.repair={date:src.repair.date,count:src.repair.count}
    }
    if(nat(src.teamWeek,today()+2))dest.teamWeek=src.teamWeek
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
      if(!modal.open || !status.isConnected)return
      backup=restored
      pop(`<h2>Restore this backup?</h2>${row(avatarFor(restored.buddy),safe(restored.name),fmt(sum(Object.values(restored.days).map(d=>d.xp)))+' XP')}
        <p>This replaces your current progress, friends and settings in this browser.</p>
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
      case 'invite':invite();break
      case 'wgCopy':case 'wgShare':share(a==='wgShare',element);break
      case 'wgAccept':
        if(!incoming)break
        state.friends=state.friends.filter(f=>f.id!==incoming.id).concat(incoming)
        incoming=null;save();navigate('Leaderboards')
        pop(`<h2>Score saved!</h2><p>Send your friend a score link so they can see you on their leaderboard too.</p>${button('Share my score','invite','blue full')}`)
        break
      case 'wgFriend':{
        const f=state.friends[i]
        if(!f)break
        pop(`<div class="wg-center">${avatarFor(f.buddy??0)}<h2>${safe(f.name)}</h2>
          <p>${fmt(weekly(f))} XP this week · ${fmt(f.total)} XP overall</p></div>
          <p>Score shared on ${dateLabel(f.date)}. Open their newest score link to refresh it.</p>
          ${button('Share my score','invite','blue full')+button('Remove friend','wgRemove:'+i,'outline full')}`)
        break
      }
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
        save();render();if(i===1)invite();else{closePop();toast('Profile updated')}
        break
      }
      case 'wgImport':el('wg-file').click();break
      case 'wgExport':download();break
      case 'wgRestore':
        if(!backup)break
        state=backup;backup=null;keepStreak();save();applyTheme();navigate('Profile');toast('Backup restored')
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
  return {leaders,profilePage,shopPage,questPage,communityAction,handleInvite}
})()
