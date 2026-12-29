// Reading lessons are deliberately separate from vocabulary IDs. These use small
// groups of sounds and then combine them into a word, with no microphone required.
const kanaRows=[
 ['Vowels','あいうえお','a i u e o','Each kana takes a beat. Keep the five vowels short and steady.','あい','ai','love','ia'],
 ['K sounds','かきくけこ','ka ki ku ke ko','Keep the vowel order. This time, begin each sound with k.','かき','kaki','persimmon','kiku'],
 ['S sounds','さしすせそ','sa shi su se so','Listen for shi, the second sound. It has a soft sh like the start of “ship”.','すし','sushi','sushi','sasu'],
 ['T sounds','たちつてと','ta chi tsu te to','Pause on chi and tsu. For tsu, start with the last sound in “cats”.','くつ','kutsu','shoes','kuchi'],
 ['N sounds','なにぬねの','na ni nu ne no','Let your tongue touch just behind your upper teeth at the start of each beat.','ねこ','neko','cat','niko'],
 ['H sounds','はひふへほ','ha hi fu he ho','For fu, blow gently through both lips. As particles, は and へ sound like wa and e.','はな','hana','flower','hina'],
 ['M sounds','まみむめも','ma mi mu me mo','Bring your lips together for m. Compare ma, mi and mu before moving on.','もも','momo','peach','mimi'],
 ['Y sounds','やゆよ','ya yu yo','This row has just three sounds. A full-size や, ゆ or よ gets its own beat.','ゆき','yuki','snow','yaki'],
 ['R sounds','らりるれろ','ra ri ru re ro','Tap the tip of your tongue once just behind your upper teeth. Keep the sound light.','そら','sora','sky','saru'],
 ['W and final N','わをん','wa o n','を is usually written as a particle and pronounced o. ん has its own beat, even at the end of a word.','わん','wan','a dog’s bark','wa'],
 ['G sounds','がぎぐげご','ga gi gu ge go','The two small strokes at the top right change a k sound into a hard g.','かぎ','kagi','key','kaki'],
 ['Z sounds','ざじずぜぞ','za ji zu ze zo','Add the same mark to the s row. The second sound becomes ji.','かぜ','kaze','wind','kase'],
 ['D sounds','だぢづでど','da ji zu de do','These come from the t row. In standard speech, ぢ sounds like じ and づ like ず. Their spellings still matter.','まど','mado','window','mato'],
 ['B sounds','ばびぶべぼ','ba bi bu be bo','Two short strokes on the h row change it to b. Compare ha with ba.','ぶた','buta','pig','futa'],
 ['P sounds','ぱぴぷぺぽ','pa pi pu pe po','A small circle on the h row changes the sound to p.','ぱん','pan','bread','ban']
]
const katakanaWords=[
 ['アイ','ai','the sound of “eye”','ia'],['エコ','eko','eco','oke'],['ケース','kēsu','case','kēshi'],
 ['テスト','tesuto','test','tosute'],['テニス','tenisu','tennis','tenusu'],['ソフト','sofuto','soft','sohito'],
 ['メモ','memo','note','mome'],['タイヤ','taiya','tire','taiyo'],['カメラ','kamera','camera','kamere'],
 ['ワイン','wain','wine','wai'],['ゴム','gomu','rubber','komu'],['ゼロ','zero','zero','sero'],
 ['ドア','doa','door','toa'],['バス','basu','bus','hasu'],['パン','pan','bread','ban']
]
const kanaChars=kanaRows.map(row=>row[1]).join('')
const toKata=s=>s.replace(/[ぁ-ゖ]/gu,c=>String.fromCodePoint(c.codePointAt(0)+96))
const kanaLabel=(s,k)=>k?toKata(s):s
const tonePaths=['M6 10H42','M7 32Q20 32 41 8','M6 26Q19 48 27 34L41 13','M7 8L41 39']
const toneColors=['#1cb0f6','#58cc02','#b18bfc','#ff9952']
const toneNames=['High and level','Rising','Low and dipping','Falling']
function pitchArt(i){
 return svg(stroke(tonePaths[i],toneColors[i],5),'0 0 48 48','pitch-line')
}
const toneLessons=[
 ['Hear the difference','Use the same syllable four ways. Start high for mā (mother) and rise for má (hemp). Then try mǎ (horse) and mà (scold).',[256,257,258,259]],
 ['Read the tone mark','A mark over the vowel tells you how the pitch moves. Try drawing the shape with your finger as you listen.',[260,261,262,263]],
 ['Tones change meaning','Keep the beginning of bāo the same. Use only your pitch to go from “bag” to “thin”, “treasure” and “hug”.',[264,265,266,267]]
]
function soundCard(label,reading,meaning,audio,art=''){
 return {label,reading,meaning,audio,art}
}
const learnStep=(title,note,cards)=>({title,note,cards})
const quizStep=(title,prompt,answer,other,why,audio=null)=>({title,prompt,answer,other,why,audio})
function pairDrill(title,note,cards,tones=false){
 const steps=[learnStep(title,note,cards)]
 cards.forEach((card,n)=>{
  const rest=cards.filter((_,i)=>i!==n)
  const explain=card.label+' is read '+card.reading+(card.meaning?' · '+card.meaning:'')+'.'
  steps.push(quizStep('How do you read this?',card.label,card.reading,rest.map(c=>c.reading),explain))
 })
 const target=cards[0]
 steps.push(quizStep(tones?'Which tone is it?':'Find the matching character',target.reading,tones?target.meaning:target.label,cards.slice(1).map(c=>tones?c.meaning:c.label),target.label+' · '+target.reading+(target.meaning?' · '+target.meaning:''),target.audio))
 return steps
}
function rowLesson(i,kata){
 const [title,chars,roman,note,...hira]=kanaRows[i]
 const [example,sound,meaning,contrast]=kata?katakanaWords[i]:hira
 const syllables=roman.split(' ')
 const cards=[...chars].map((c,j)=>soundCard(kanaLabel(c,kata),syllables[j],'','k'+kanaChars.indexOf(c)))
 const intro=i===0?(kata?'Katakana often spells borrowed words. It uses the same sounds as hiragana. ':'Hiragana writes sounds. Read あ, い and う from left to right. '):''
 const steps=pairDrill(title,intro+(kata&&i===5?'For フ, blow gently through both lips. Notice the difference between フ and the two strokes of ハ.':kanaLabel(note,kata)),cards.slice(0,3))
 if(chars.length>3)steps.push(...pairDrill('Finish the row','Say these two out loud. Now read the whole row in order.',cards.slice(3)))
 // Mix the two halves of the row before trying the word.
 if(chars.length>3){
  for(const pos of [3,1]){
   const target=cards[pos],others=cards.filter(c=>c!==target)
   steps.push(quizStep('Match the sound',target.reading,target.label,others.map(c=>c.label),target.label+' is read '+target.reading+'.',target.audio))
  }
 }
 const hint=example+' reads '+sound+' and means “'+meaning+'”.'
 const special=!kata&&i===14?'You’ll usually see bread in katakana as パン. ':kata&&i===2?'The bar ー holds the vowel for an extra beat. ':''
 const decoding=[...example].map(c=>{
  if(c==='ー')return 'hold'
  const index=kanaChars.indexOf(c.replace(/[ァ-ヶ]/gu,x=>String.fromCodePoint(x.codePointAt(0)-96)))
  return kanaRows.flatMap(r=>r[2].split(' '))[index]
 }).join(' · ')
 steps.push(learnStep('Put the sounds together',special+'Read each beat from left to right, then say the word without pausing.',[soundCard(example,decoding,meaning,null)]))
 steps.push(quizStep('Read the whole word',example,sound,[contrast],hint))
 return {title,steps,preview:kanaLabel(chars,kata)}
}
function toneLesson(i){
 const [title,note,ids]=toneLessons[i]
 const cards=ids.map((id,j)=>{
  const w=courses.get('zh').allWords[id]
  return soundCard(w.zh,w.py,toneNames[j],String(id),pitchArt(j))
 })
 const steps=[...pairDrill(title,note,cards.slice(0,2),true),...pairDrill('Listen to the lower sounds','The third tone dips in isolation and can stay low in a sentence. The fourth starts high and falls sharply.',cards.slice(2),true)]
 for(const j of [1,3,0,2]){
  const w=courses.get('zh').allWords[ids[j]]
  steps.push(quizStep('Which pronunciation did you hear?',w.zh,w.py,cards.filter((_,n)=>n!==j).map(c=>c.reading),w.zh+' · '+w.py+' · '+w.en+'. '+toneNames[j]+'.',String(ids[j])))
 }
 return {title,steps,preview:cards.map(c=>c.label).join(' ')}
}

const readingRules=[
 ['Small っ','きって','A small っ takes one silent beat. Hold the next consonant before you release it. Tap twice for kite, three times for kitte.',['きて','kite','come'],['きって','kitte','postage stamp'],['さっか','sakka','writer'],'saka','A small っ before か doubles the k.'],
 ['Long vowels','ケーキ','In katakana, ー adds one beat to the vowel before it. Read ケー as kē, with a long e.',['ケーキ','kēki','cake'],['コーヒー','kōhī','coffee'],['チーズ','chīzu','cheese'],'chizu','Hold the i in チ for an extra beat.'],
 ['Small や ゆ よ','きょう','A small ゃ, ゅ or ょ joins the sound before it. Say ki and yo separately for きよ but slide straight into kyo for きょ.',['きよ','kiyo','two beats'],['きょ','kyo','one beat'],['きょう','kyō','today'],'kiyō','きょ is one beat, then う stretches the o for another.'],
 ['Long vowels in hiragana','おばあさん','Extra vowels can change who you mean. Hold the sound for two beats. For a long o you often see う, as in こう.',['おばさん','obasan','aunt'],['おばあさん','obāsan','grandmother'],['こうこう','kōkō','high school'],'koko','Both う characters lengthen the o before them.']
]
function ruleLesson(i){
 const [title,preview,note,a,b,c,wrong,why]=readingRules[i]
 const cards=[a,b].map(args=>soundCard(...args,null))
 const steps=[learnStep(title,note,cards)]
 for(const [x,y] of [[a,b],[b,a]])steps.push(quizStep('Read it in beats',x[0],x[1],[y[1]],x.join(' · ')))
 steps.push(quizStep('Try a new word',c[0],c[1],[wrong],why+' '+c.join(' · ')))
 return {title,steps,preview}
}
// Each exchange teaches both sides before asking the learner to take a turn.
// The last prompt reverses roles, using only lines heard in this lesson.
const exchanges={
 ja:[
  ['Check in','Say hello',12,13,58,57,'Listen for 元気 (well). Add か at the end to ask a question. Drop it to give your answer.','はじめまして opens a first meeting. Give your name followed by です.'],
  ['At the café','Order a meal',138,137,139,132,'飲みます means “drink”. Listen for のみ and answer with tea. The particle を marks what you drink.','食べます means “eat”. Here you choose bread. The food comes before を and the action comes last.'],
  ['An invitation','Make plans',219,220,338,339,'ませんか can invite someone to do something together. いいですね shows you like the idea.','何時 means “what time”. に marks eight o’clock and で marks the meeting place.'],
  ['Movie night','Talk about yesterday',228,229,236,237,'Listen for ました, the polite past ending. The question asks what you did.','誰と means “with whom”. Replace 誰 with 姉 to say you went with your older sister.'],
  ['Ask permission','Visit a gallery',290,291,296,297,'てもいいですか asks for permission. Change か to よ to reassure someone that taking photos is allowed.','てはいけません signals a rule. This room is off limits.'],
  ['At the station','Find your friend',308,309,310,311,'ています shows something happening now. 駅で says where you’re waiting.','Replace 誰 (who) with 友達 (friend). Keep を and the verb the same.'],
  ['Food and drink','Say what you want',320,321,322,323,'食べたい means “want to eat”. Swap 何 (what) for ラーメン.','The ending たい stays. Switch the verb to 飲みたい for something to drink.'],
  ['Day trip','Explore Kyoto',342,343,344,345,'次 means “next”. Listen for どこ and give the name of the stop.','お寺 is a temple. Listen for まっすぐ in the reply. It tells you to go straight.']
 ],
 zh:[
  ['Check in','Say hello',4,5,6,7,'吗 turns a statement into a yes or no question. Reply with 我 (I) and 很好 (very well).','呢 sends the same question back to the other person. 也 (also) goes before 很好.'],
  ['Two polite replies','Be polite',8,9,10,11,'When someone thanks you, use 不客气. Before the fourth tone in 客, 不 sounds like bú.','对不起 is an apology. 没关系 reassures someone that it’s okay.'],
  ['At the café','Order a meal',54,53,89,90,'Listen for 喝 (drink). The question ends in 什么 (what). Name a drink to answer.','吃 means “eat”. Replace 什么 with 面条 to say you want noodles.'],
  ['At the counter','Ask about prices',60,61,8,9,'多少钱 asks how much. In the reply, listen for the number before 块.','Finish the purchase with a thank you. The seller replies with 不客气.'],
  ['A phone call','Talk about now',288,289,284,285,'在 before a place means “at”. Replace 哪儿 (where) with 图书馆 (library).','In this separate call 在 comes before an action. It tells you the speaker is cooking right now.'],
  ['After work','Catch up',292,294,282,283,'还在 asks if something is still happening. 已经 and 了 tell us the speaker has already finished work.','还没 means “not yet”. The speaker hasn’t eaten. Listen for 没 before 吃.'],
  ['Weekend plans','Compare experiences',316,317,280,268,'过 after a verb asks about experience. Use 去过 to say you’ve been there.','昨天 sets the time to yesterday. 去了 tells us the trip to the bookstore happened.'],
  ['Meeting up','Find your friend',380,381,388,389,'哪儿 asks where. 东门 is the east gate and 吧 makes the reply a suggestion.','什么颜色 asks what color. 蓝色的 comes before 衬衫 to describe the shirt.']
 ]
}
// Split at meaning boundaries, keeping endings and particles visible.
const replyPieces={
 ja:['アレックス です','パン を 食べます','八時に 駅で 会いましょう','姉 と 行きました','入って は いけません','友達 を 待っています','お茶 が 飲みたいです','この道 を まっすぐ 行ってください'],
 zh:['我 也 很好','没 关系','我 想吃 面条','不 客气','我 在 做饭','我 还没 吃','我 昨天 去了 书店','我 穿 蓝色的 衬衫']
}
function exchangeLesson(code,i){
 const [title,preview,a,b,c,d,why1,why2]=exchanges[code][i]
 const word=id=>courses.get(code).allWords[id]
 const card=id=>{const w=word(id);return soundCard(w.zh,w.py,w.en,String(id))}
 const steps=[]
 for(const [q,r,other,note] of [[a,b,d,why1],[c,d,b,why2]]){
  steps.push(learnStep(q===a?'Listen to both sides':'Listen for the change',note,[card(q),card(r)]))
  steps.push(quizStep('What are they saying?',word(q).zh,word(q).en,[word(q===a?c:a).en],word(q).py+' · '+word(q).en,String(q)))
  steps.push(quizStep('Choose your reply',word(q).zh,word(r).zh,[word(other).zh],word(r).py+' · '+word(r).en+'. '+note,String(q)))
 }
 steps.push(quizStep('Which line came first?',word(d).zh,word(c).zh,[word(a).zh],word(c).py+' · '+word(c).en,String(d)))
 const reply=word(d)
 steps.push({title:'Build your reply',prompt:reply.en,pieces:replyPieces[code][i].split(' '),why:why2,answer:reply.zh,reading:reply.py,replyId:d})
 return {title,preview,steps}
}
const schoolTracks={
 ja:{h:'Hiragana',k:'Katakana',r:'Reading',d:'Dialogs'},
 zh:{t:'Tones',d:'Dialogs'}
}
const schoolCount=(code,tab)=>tab==='d'?exchanges[code].length:tab==='t'?toneLessons.length:tab==='r'?readingRules.length:kanaRows.length
function schoolLesson(id,code=activeCourse.code){
 if(!/^[hkrdt](?:0|[1-9]\d?)$/.test(id)||!schoolTracks[code]?.[id[0]])return null
 const tab=id[0],i=Number(id.slice(1))
 if(i>=schoolCount(code,tab))return null
 if(tab==='d')return exchangeLesson(code,i)
 if(tab==='t')return toneLesson(i)
 if(tab==='r')return ruleLesson(i)
 return rowLesson(i,tab==='k')
}

let schoolRun=null
const schoolTab={ja:'h',zh:'t'}
const schoolTitle=()=>japanese()?'Kana & conversations':'Tones & conversations'
function schoolIDs(tab){
 return Array.from({length:schoolCount(activeCourse.code,tab)},(_,i)=>tab+i)
}
function schoolShortcut(){
 if(!schoolTracks[activeCourse.code])return ''
 const ids=Object.keys(schoolTracks[activeCourse.code]).flatMap(schoolIDs)
 const done=ids.filter(id=>state.school?.[id]?.done).length
 const open=ids.find(id=>!state.school?.[id]?.done&&state.school?.[id]?.step)
 const start=japanese()?'Start reading hiragana':'Hear the four tones'
 const detail=open?'Resume '+schoolTracks[activeCourse.code][open[0]]+' · '+schoolLesson(open).title:done?done+' of '+ids.length+' lessons complete':start
 return btn(`<span class="school-emblem">${japanese()?'あ':'mǎ'}</span><span><strong>${schoolTitle()}</strong><small>${safe(detail)}</small></span>${icon('down')}`,'school','school-entry','aria-haspopup="dialog"')
}
function refreshSchoolShortcut(){
 const entry=document.querySelector('.school-entry')
 if(entry)entry.outerHTML=schoolShortcut()
}
function openSchool(){
 const code=activeCourse.code,tabs=schoolTracks[code],tab=schoolTab[code]
 if(!tabs)return
 schoolRun=null
 const ids=schoolIDs(tab)
 const done=ids.filter(id=>state.school?.[id]?.done).length
 const intro={h:'Read everyday words one sound at a time.',k:'Read loanwords, names and signs.',r:'Learn how small characters and long vowels change words.',t:'Follow the pitch with your finger as you listen.',d:'Listen to two exchanges, then take a turn on each side.'}
 const rows=ids.map(id=>{
  const {title,preview,steps}=schoolLesson(id),progress=state.school?.[id]
  const label=progress?.done?'Complete':progress?.step?'Resume · '+progress.step+'/'+steps.length:''
  return btn(`<span><strong>${safe(title)}</strong><small dir="auto">${safe(preview)}</small></span><b>${label}</b>${icon(progress?.done?'check':'down')}`,'drill:'+id,'school-row'+(progress?.done?' done':''))
 }).join('')
 pop(`<h2>${schoolTitle()}</h2>
  <div class="school-tabs">${Object.entries(tabs).map(([key,name])=>btn(name,'schoolAct:tab-'+key,'','aria-pressed="'+(key===tab)+'"')).join('')}</div>
  <p class="school-copy">${intro[tab]}</p><div class="school-meter">${bar(done,ids.length)}<b>${done} / ${ids.length}</b></div>
  <div class="school-rows">${rows}</div>`,true)
}
function startSchool(id){
 const lesson=schoolLesson(id)
 if(!lesson)return
 const record=(state.school??={})[id]??={step:0,done:false,errors:0}
 schoolTab[activeCourse.code]=id[0]
 schoolRun={id,...lesson,step:record.done?0:Math.min(record.step,lesson.steps.length-1),record}
 schoolPage()
}
function schoolClip(id,b,slow=state.slow){
 if(!id||!state.voiceLevel)return
 if(String(id).startsWith('k'))play(null,slow,b,true,kanaChars[Number(id.slice(1))],id)
 else play(Number(id),slow,b,true)
}
function schoolCards(cards){
 return '<div class="sound-cards">'+cards.map(({art,label,reading,meaning,audio},i)=>{
  const body=`${art}<strong lang="${targetLang()}">${safe(label)}</strong><b>${safe(reading)}</b>${meaning?'<small>'+safe(meaning)+'</small>':''}`
  return audio&&state.voiceLevel?btn(icon('speaker')+body,'schoolAct:clip-'+i,'sound-card'):'<div class="sound-card">'+body+'</div>'
 }).join('')+'</div>'
}
function schoolPage(auto=false){
 const run=schoolRun,item=run.steps[run.step]
 stopAudio()
 run.solved=false
 let body
 if(item.pieces){
  run.options=shuffle(item.pieces)
  if(run.options.join('')===item.answer)run.options.push(run.options.shift())
  run.placed=[]
  body=`<div class="school-prompt">${safe(item.prompt)}</div>
   <div class="reply-line" lang="${targetLang()}" aria-live="polite">…</div>
   <div class="reply-bank">${run.options.map((part,n)=>btn(safe(part),'schoolAct:part-'+n,'school-option')).join('')}</div>
   ${state.voiceLevel?link(icon('speaker')+' Hear reply','schoolAct:reply'):''}`
 }else if(item.cards){
  body=`<p class="school-copy">${safe(item.note)}</p>${schoolCards(item.cards)}`
 }else{
  run.options=shuffle([item.answer,...item.other])
  const sound=item.audio&&state.voiceLevel
  const prompt=`<div class="school-prompt" ${sound?'hidden':''} dir="auto">${safe(item.prompt)}</div>`
  const listen=sound?`<div class="school-listen">${button(icon('speaker'),'schoolAct:replay','blue','aria-label="Listen again"')}${link('Slow','schoolAct:slow')}${link('Show text','schoolAct:hint')}</div>`:''
  body=listen+prompt+'<div class="school-picks">'+run.options.map((v,i)=>btn(safe(v),'schoolAct:pick-'+i,'school-option')).join('')+'</div>'
 }
 const title=!state.voiceLevel&&item.title==='Which pronunciation did you hear?'?'Choose the pronunciation':item.title
 pop(`<section class="school-stage" data-track="${run.id[0]}">
  <div class="school-meter">${bar(run.step,run.steps.length)}<b>${run.step+1} / ${run.steps.length}</b></div>
  <small>${item.title===run.title?schoolTracks[activeCourse.code][run.id[0]]:safe(run.title)}</small><h2 tabindex="-1">${safe(title)}</h2>${body}
  <p class="school-feedback" role="status"></p>
  <div class="school-actions">${run.step?link('Back','schoolAct:prev'):''}${button(run.step===run.steps.length-1?'Finish':item.cards?'Try it':'Continue','schoolAct:advance','green',item.cards?'':'disabled')}</div>
 </section>`,true)
 modal.querySelector('h2').focus({preventScroll:true})
 if(auto&&item.audio)schoolClip(item.audio,modal.querySelector('[data-act="schoolAct:replay"]'))
}
function finishSchool(){
 const {id,title,record}=schoolRun
 const first=!record.done
 record.done=true
 record.step=0
 const amount=first?reward(10,!record.errors):0
 if(!first)save()
 const next=id[0]+(Number(id.slice(1))+1)
 const following=schoolLesson(next)
 schoolRun=null
 render()
 pop(`<section class="school-finish">${icon('check')}<h2>${safe(title)} complete!</h2><p>${amount?'+'+amount+' XP':'Review complete'}</p>
  ${following?button('Next · '+safe(following.title),'drill:'+next,'green full'):''}
  ${button('All lessons','close',following?'plain full':'green full')}</section>`)
 chime('finish')
}
function schoolAction(action,b){
 const [kind,arg]=action.split('-')
 if(kind==='tab'&&schoolTracks[activeCourse.code]?.[arg]){schoolTab[activeCourse.code]=arg;openSchool();return}
 const run=schoolRun
 if(!run)return
 const item=run.steps[run.step]
 if(kind==='reply')return schoolClip(String(item.replyId),b)
 if(kind==='part'&&item.pieces&&!run.solved){
  const piece=run.options[arg],feedback=modal.querySelector('.school-feedback')
  stopAudio()
  if(piece!==item.pieces[run.placed.length]){
   run.record.errors++;save();chime(false)
   b.classList.add('miss')
   feedback.textContent='Try “'+item.pieces[run.placed.length]+'” next. '+item.why
   return
  }
  run.placed.push(piece)
  b.disabled=true
  modal.querySelectorAll('.reply-bank .miss').forEach(e=>e.classList.remove('miss'))
  modal.querySelector('.reply-line').textContent=run.placed.join(' ')
  feedback.textContent=''
  run.solved=run.placed.length===item.pieces.length
  if(run.solved){
   modal.querySelector('.reply-line').textContent=item.answer
   feedback.textContent=item.reading+' · '+item.prompt
   feedback.classList.add('right')
   const next=modal.querySelector('[data-act="schoolAct:advance"]')
   next.disabled=false
   next.focus({preventScroll:true})
   schoolClip(String(item.replyId),modal.querySelector('[data-act="schoolAct:reply"]'))
  }else chime('tile')
  return
 }
 if(kind==='clip')return schoolClip(item.cards[arg].audio,b)
 if(kind==='replay'||kind==='slow')return schoolClip(item.audio,b,kind==='slow'||state.slow)
 if(kind==='hint'){modal.querySelector('.school-prompt').hidden=false;b.hidden=true;return}
 if(kind==='pick'&&!run.solved){
  const correct=run.options[arg]===item.answer
  const feedback=modal.querySelector('.school-feedback')
  stopAudio()
  b.classList.add(correct?'right':'miss')
  b.disabled=true
  if(correct){
   run.solved=true
   modal.querySelectorAll('.school-option').forEach(el=>el.disabled=true)
   const next=modal.querySelector('[data-act="schoolAct:advance"]')
   next.disabled=false
   next.focus({preventScroll:true})
  }else{run.record.errors++;save()}
  feedback.classList.toggle('right',correct)
  feedback.textContent=(correct?'Correct! ':'Try again. ')+item.why
  modal.querySelector('.school-prompt').hidden=false
  const hint=modal.querySelector('[data-act="schoolAct:hint"]')
  if(hint)hint.hidden=true
  modal.querySelector('.school-actions').scrollIntoView({block:'nearest'})
  chime(correct)
  return
 }
 if(kind==='prev'&&run.step>0)run.step--
 else if(kind==='advance'&&(run.solved||item.cards)){
  if(++run.step===run.steps.length)return finishSchool()
 }else return
 if(!run.record.done){
  run.record.step=run.step;save()
  if(run.step<2)refreshSchoolShortcut()
 }
 schoolPage(true)
}
