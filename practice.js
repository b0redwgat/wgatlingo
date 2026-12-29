// Practice sessions use the current course unit unless the learner selects another set.
const labModes={
 recall:['Review from memory','clock','Due today'],
 frames:['Build sentences','chat','Learn a pattern'],
 mixed:['Weak words','practice','Least practiced'],
 mistakes:['Mistakes','target','Personalized review'],
 speak:['Speak','mic','Use your mic'],
 listen:['Listen','speaker','Train your ear'],
 pinyin:['Pinyin','hanzi','Match sounds'],
 tones:['Tone quiz','tones','Four tones'],
 match:['Timed match','clock','Race the clock'],
 type:['Typing','keyboard','Write answers']
}
let labUnit=null,labCharacters=null
const labReading=Object.fromEntries(`你nǐ 好hǎo 早zǎo 上shàng 晚wǎn 大dà 家jiā 吗ma 我wǒ 很hěn 呢ne 也yě 谢xiè 不bù 客kè 气qì
对duì 起qǐ 没méi 关guān 系xì 再zài 见jiàn 明míng 天tiān 安ān 一yī 会huì 儿ér 们men 名míng 字zì
叫jiào 什shén 么me 小xiǎo 红hóng 老lǎo 师shī 学xué 生shēng 是shì 朋péng 友yǒu 这zhè 的de 高gāo 兴xìng
认rèn 识shí 二èr 三sān 四sì 五wǔ 六liù 七qī 八bā 九jiǔ 十shí 个gè 人rén 两liǎng 本běn 书shū
有yǒu 几jǐ 水shuǐ 茶chá 咖kā 啡fēi 牛niú 奶nǎi 杯bēi 要yào 想xiǎng 喝hē 请qǐng 给gěi 热rè 冰bīng
糖táng 多duō 少shǎo 钱qián 块kuài 可kě 以yǐ 刷shuā 卡kǎ 用yòng 找zhǎo 了le 妈mā 爸bà 父fù 母mǔ
哥gē 姐jiě 弟dì 妹mèi 口kǒu 在zài 爱ài 米mǐ 饭fàn 面miàn 条tiáo 饺jiǎo 子zǐ 鸡jī 蛋dàn 苹píng
果guǒ 香xiāng 蕉jiāo 西xī 瓜guā 饿è 吃chī 肉ròu 筷kuài 碗wǎn 太tài 饱bǎo 今jīn 昨zuó 现xiàn 星xīng
期qī 周zhōu 末mò 点diǎn 半bàn 下xià 午wǔ 空kòng 班bān 校xiào 商shāng 店diàn 医yī 院yuàn 车chē 站zhàn
左zuǒ 边biān 右yòu 前qián 后hòu 洗xǐ 手shǒu 间jiān 哪nǎ 里lǐ 那nà 直zhí 走zǒu 往wǎng 拐guǎi 地dì
铁tiě 公gōng 共gòng 汽qì 坐zuò 去qù 离lí 远yuǎn 看kàn 听tīng 音yīn 乐yuè 电diàn 影yǐng 唱chàng 歌gē
游yóu 泳yǒng 跑pǎo 步bù 踢tī 足zú 球qiú 打dǎ 篮lán 喜xǐ 欢huān 最zuì 吧ba 主zhǔ 意yì 次cì
色sè 蓝lán 白bái 黑hēi 衣yī 服fú 衬chèn 衫shān 裤kù 鞋xié 件jiàn 双shuāng 试shì 百bǎi 贵guì 便pián
宜yí 买mǎi 春chūn 夏xià 秋qiū 冬dōng 晴qíng 阴yīn 雨yǔ 雪xuě 怎zěn 样yàng 冷lěng 刮guā 风fēng 带dài
把bǎ 伞sǎn 穿chuān 外wài 套tào 回huí 中zhōng 文wén 英yīng 语yǔ 汉hàn 拼pīn 习xí 写xiě 说shuō 工gōng
作zuò 司sī 脑nǎo 开kāi 懂dǒng 遍biàn 慢màn 思sī 国guó 北běi 京jīng 海hǎi 飞fēi 机jī 火huǒ 护hù
照zhào 张zhāng 票piào 酒jiǔ 房fáng 预yù 订dìng 住zhù 长cháng 城chéng 博bó 物wù 馆guǎn 真zhēn 漂piào 亮liàng
帮bāng 拍pāi 难nán 过guò 紧jǐn 累lèi 头tóu 眼yǎn 睛jīng 肚dù 疼téng 舒shū 休xiū 息xī 别bié 担dān
心xīn 床chuáng 牙yá 脸liǎn 课kè 做zuò 澡zǎo 睡shuì 觉jiào 每měi 时shí 候hòu 常cháng 总zǒng 日rì 节jié
新xīn 年nián 礼lǐ 包bāo 糕gāo 月yuè 饼bǐng 迎yíng 来lái 祝zhù 快kuài 恭gōng 运yùn 麻má 马mǎ 骂mà
熟shú 鼠shǔ 树shù 薄báo 宝bǎo 抱bào`.split(/\s+/).map(t=>[t[0],t.slice(1)]))
const labNormalize=text=>text.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f\s'’.-]/g,'').replace(/([a-z])[1-5]/g,'$1')
function labScope(kind){
 const value=kind==='labSet'?labUnit:labCharacters
 return `<select id="${kind}" aria-label="Practice unit">
  <option value="all" ${value==='all'?'selected':''}>All units</option>
  ${units.map(({title},i)=>`<option value="${i}" ${(value??String(state.unit))===String(i)?'selected':''}>${title}</option>`).join('')}
 </select>`
}
function labWords(value){
 return value==='all'?words:units[Number(value??state.unit)].words
}
function labReview(){
 return [...new Set(state.errors)].map(id=>allWords[id]).filter(Boolean)
}
const labArtIcons={
 mic:svg(stroke('M7 21A17 17 0 0 0 41 21M24 39V45M16 45H32','#3fb441',4)+rect(13,1,22,31,11,'#41b92f')+rect(13,1,22,27,11,'#77db36')+stroke('M20 11Q20 8 23 8','#c7f881',4)),
 speaker:svg(stroke('M6 27V20A18 18 0 0 1 42 20V27','#198ddb',6)+stroke('M6 21A18 18 0 0 1 42 21','#49c7ff',5)+
  [0,1].map(i=>g(i?'translate(48 0) scale(-1 1)':'',rect(1,21,15,22,6,'#1683ce')+rect(1,20,15,19,6,'#35baff')+rect(11,20,7,23,3.5,'#8de5ff'))).join('')),
 tones:svg(rect(1,4,46,42,10,'#ed7e1d')+rect(1,2,46,40,10,'#ffa629')+stroke('M10 13H19M29 16L38 10M10 27L14 33L20 25M29 25L38 33','#fff',3.8)),
 keyboard:svg(rect(1,8,46,32,6,'#22bcad')+rect(1,6,46,30,6,'#42d4c6')+
  [12,20].map(y=>[7,15,23,31,39].map(x=>rect(x-1,y,4.5,4,1,'#fff')).join('')).join('')+rect(13,28,22,3,1,'#fff'))
}
function labLabel(mode){
  if(mode==='pinyin'&&!chinese())return ['Reading','book','Match pronunciations']
  if(mode==='listen'&&(!state.voiceLevel||!hasAudio()))return ['Translation','book','Choose a phrase']
  return labModes[mode]
}
function labCard(mode){
 const [label,image,subtitle]=labLabel(mode)
 const draft=checkpoints.existing(mode,null)
 const n=mode==='mistakes'?labReview().length:0
 const desc=draft?`Resume · ${draft.i+1}/${draft.qs.length}`:mode==='mistakes'?(n?`${n} to review`:'All caught up'):subtitle
 return btn(`<span class="labIcon">${labArtIcons[image]||icon(image)}</span><span><b>${label}</b><small>${desc}</small></span>`,'lab:'+mode,'labCard lab-'+mode+(draft?' labPending':''))
}
const labSkills=()=>['speak','listen','pinyin','tones','match','type','frames'].filter(mode=>chinese()||mode!=='tones'&&(mode!=='pinyin'||activeCourse.reading)).map(labCard).join('')
const labPersonal=()=>labCard('mistakes')+labCard('mixed')
function practicePage(){
 return `<div class="line labTitle"><h1>Practice</h1>${link('Word bank','lab:words')}</div>
 ${schoolShortcut()}<section class="labFeature">
 <div>${chinese()?`<h2>Conversations</h2><p>Try guided calls, roleplay, stories and AI chat.</p>${button('Explore','converse','labCTA')}`:`<h2>${activeCourse.name}</h2><p>${units[state.unit].title} · 16 words and phrases</p>${button('Review unit','guide:'+state.unit,'labCTA')}`}</div>
 <div class="labArt">${icon('chat')+svg(p(sparkle,'white'),' -9 -9 18 18','labSpark')+mascot()}</div></section>
 <div class="line labHead"><h2>For you</h2></div>
 ${state.drafts[0]?.mode!=='recall'?recallCard():''}<div class="labPair" id="labPersonal">${labPersonal()}</div>
 <div class="line labHead"><h2>Skills</h2>${labScope('labSet')}</div>
 <div class="labPair" id="labSkills">${labSkills()}</div>
 ${chinese()?`<div class="labFooter">${button(icon('hanzi')+' Handwriting','nav:Characters','outline')+button(labArtIcons.tones+' Tone guide','lab:guide','outline')}</div>`:''}`
}
function labStart(mode){
 const draft=checkpoints.existing(mode,null)
 if(draft&&checkpoints.resume(draft.id))return
 let list
 if(mode==='frames')list=framePracticeList()
 else if(mode==='recall')list=dueWords()
 else if(mode==='mistakes'){
  list=shuffle(labReview())
  if(!list.length){
   pop(`<div class="labEmpty">${icon('target')}<h2>All caught up!</h2><p>Words you miss in lessons appear here. Keep practicing with your least familiar words.</p>${button('Review weak words','lab:mixed','green full')}</div>`)
   return
  }
 }else if(mode==='mixed'){
  const learned=allWords.filter(w=>state.known[w.id]||state.errors.includes(w.id))
  const pool=learned.length?learned:units[state.unit].words.slice(0,4)
  list=weak(pool)
 }else if(mode==='tones')list=tones
 else{
  const pool=labWords(labUnit)
  const seen=pool.filter(w=>state.known[w.id]||state.errors.includes(w.id))
  const minimum=mode==='match'?4:2
  list=shuffle(seen.length>=minimum?seen:pool.slice(0,4))
 }
 closePop()
 launch(mode,mode==='tones'?list:list.slice(0,8),labLabel(mode)[0])
}
function labSearch(id,label){
 return `<label class="labSearch">${svg(circle(20,20,12,'none')+stroke('M32 20A12 12 0 1 1 8 20A12 12 0 1 1 32 20M29 29L41 41'))}<input type="search" id="${id}" placeholder="${label}" aria-label="${label}" autocapitalize="off" autocomplete="off"></label>`
}
function labFilters(id,choices,selected){
 return `<div class="labFilters" id="${id}">${choices.map(([key,name,n])=>btn(name+` <span>${n}</span>`,'lab:'+key,'','aria-pressed="'+(key===selected)+'"')).join('')}</div>`
}
function labBank(){
 const normalized=labNormalize(el('labFind').value)
 const mode=el('labBankFilter').querySelector('[aria-pressed="true"]').dataset.act
 const data=allWords.filter(w=>mode==='lab:bankAll'||(mode==='lab:bankKnown'?state.known[w.id]:state.errors.includes(w.id)))
 const rank=w=>{
  const variants=[w.zh,w.py,w.en].map(labNormalize)
  return variants.includes(normalized)?0:variants.some(t=>t.startsWith(normalized))?1:variants.some(t=>t.includes(normalized))?2:3
 }
 const list=normalized?data.map(w=>[w,rank(w)]).filter(([,i])=>i<3).sort((a,b)=>a[1]-b[1]).map(([w])=>w):data
 const empty=!data.length?(mode==='lab:bankKnown'?'Answer a question correctly to add the word here.':'Words you miss during practice will appear here.'):'Try a shorter word or a different spelling.'
 const results=el('labResults')
 results.innerHTML=list.length?list.map(w=>wordRow(w)).join(''):'<p>'+empty+'</p>'
 results.scrollTop=0
 el('labCount').textContent=list.length+' '+(list.length===1?'entry':'entries')
}
function labShowWords(){
 const filters=labFilters('labBankFilter',[['bankAll','All',allWords.length],['bankKnown','Practiced',allWords.filter(w=>state.known[w.id]).length],['bankReview','Mistakes',labReview().length]],'bankAll')
 pop(`<h2>Word bank</h2>${labSearch('labFind',chinese()?'Search Chinese, pinyin or English':'Search '+activeCourse.name+' or English')}${filters}<div class="line labCountRow"><small id="labCount" aria-live="polite"></small>${chinese()?link('Tone guide','lab:guide'):''}</div><div id="labResults"></div>`,true)
 labBank()
 el('labFind').oninput=labBank
}
function labToneGuide(){
 const names=['High and flat','Rising','Low, then rising','Falling']
 const paths=['M4 8H44','M4 36Q30 29 44 7','M4 22Q24 65 44 7','M4 7L44 40']
 const colors=['#ef5862','#5ac830','#9a76ee','#1db1f7']
 const rows=names.map((name,i)=>{
  const samples=tones.filter((w,j)=>j%4===i)
  return `<div class="labTone"><b>${svg(stroke(paths[i],colors[i],5))} ${i+1}. ${name}</b>
    <div>${samples.map(w=>btn(`<span lang="zh">${w.zh}</span> ${w.py}<small>${w.en}</small>`,'play:'+w.id,'labTile','aria-label="Hear '+w.py+'"')).join('')}</div></div>`
 }).join('')
 pop(`<h2>Mandarin tones</h2><p>Tap a word to hear its pitch. Compare words in the same column to hear how the tone changes the meaning.</p>
 ${rows}<p>A syllable with no tone mark is usually short and light, like the second syllable in <b>xièxie</b> ${playBtn(8)}.</p>
 ${button('Start tone quiz','lab:tones','green full')}${button('Word bank','lab:words','outline full')}`,true)
}
function labList(){
 const pool=labCharacters==='all'?allWords:labWords(labCharacters)
 return [...new Set(pool.map(w=>w.zh).join(''))].filter(c=>Object.hasOwn(strokes,c))
}
function labPronounce(c){
 if(c==='乐'&&(labCharacters??state.unit)==15)return 'lè'
 return labReading[c]||addedReadings[c]||''
}
let labWrittenMode='charAll'
function labTiles(filter=''){
 const q=labNormalize(filter)
 const matches=c=>!q||q.includes(c)||labNormalize(labPronounce(c)).includes(q)
 const pool=labList().filter(matches)
 const written=new Set(state.written)
 const done=pool.filter(c=>written.has(c)),todo=pool.filter(c=>!written.has(c))
 const list=labWrittenMode==='charAll'?pool:labWrittenMode==='charNew'?todo:done
 const filters=labFilters('labCharFilter',[['charAll','All',pool.length],['charNew','New',todo.length],['charDone','Written',done.length]],labWrittenMode)
 if(!list.length){
  const more=labCharacters!=='all'&&Object.keys(strokes).some(matches)
  const text=pool.length?(done.length?'You’ve written every matching character.':'Complete a tracing to add a character here.'):more?'No matches in this unit.':'Try a different character or pinyin spelling.'
  const action=pool.length?link('Show all characters','lab:charAll'):more?link('Search all units','lab:searchAll'):''
  return filters+`<div class="labEmpty" role="status"><p>${text}</p>${action}</div>`
 }
 return filters+`<div class="labTiles">${list.map(c=>{
  const completed=written.has(c)
  return btn(`<strong lang="zh">${c}</strong><small>${labPronounce(c)}</small>${completed?icon('check'):''}`,'labtrace:'+c,'labTile'+(completed?' traced':''),'aria-label="Write '+c+' '+labPronounce(c)+(completed?', completed':'')+'"')
 }).join('')}</div>`
}
function characterPage(){
 const n=state.written.length,total=Object.keys(strokes).length
 const list=labList(),next=list.find(c=>!state.written.includes(c))
 const label=next?(list[0]===next?'Start':'Continue'):'Review'
 return `<div class="line labTitle"><h1>Characters</h1>${labScope('labSubset')}</div>
 ${schoolShortcut()}<section class="labTracker">${icon('hanzi')}<div><b>${n} of ${total} written</b>${bar(n,total)}</div>${button(label,'labtrace:'+(next||list[0]),'labStart')}</section>
 <p>Watch the stroke order, then trace each character.</p>
 ${labSearch('labCharSearch','Search by character or pinyin')}
 <div id="labGrid">${labTiles()}</div>`
}
document.addEventListener('change',e=>{
 const choice=e.target.value===String(state.unit)?null:e.target.value
 if(e.target.id==='labSet'){
  labUnit=choice
  el('labPersonal').innerHTML=labPersonal()
  el('labSkills').innerHTML=labSkills()
 }
 if(e.target.id==='labSubset'){
  const prev=el('labCharSearch').value
  labCharacters=choice
  render()
  el('labCharSearch').value=prev
  if(prev)el('labGrid').innerHTML=labTiles(prev)
  el('labSubset').focus({preventScroll:true})
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='labCharSearch')el('labGrid').innerHTML=labTiles(e.target.value)
})
// Keep one drawing target because Hanzi Writer registers pointer-up handlers on document.
const labPad=document.createElement('div')
let labPen,labChar,labStep,labRun=0
function labProgress(n){
 const max=strokes[labChar].strokes.length
 el('labSteps').innerHTML=Array.from({length:max},(_,i)=>`<i class="${i<n?'done':i===n?'current':''}"></i>`).join('')
 // Hanzi Writer uses a 1024-unit em with y=900 at the top. Show the start
 // of the next stroke on the same padded canvas as the rendered character.
 const first=strokes[labChar].medians[n]?.[0]
 const dot=el('labDot')
 dot.hidden=!first
 if(first){
  const scale=(labPad.clientWidth-30)/1024
  dot.style.left=(15+first[0]*scale)+'px'
  dot.style.top=(15+(900-first[1])*scale)+'px'
 }
}
function labStatus(message){
 if(modal.open&&el('labStatus'))el('labStatus').textContent=message
}
function labNextCharacter(){
 const list=[...document.querySelectorAll('.labTiles .labTile')].map(b=>b.dataset.act.split(':')[1])
 const start=list.indexOf(labChar)+1
 const remaining=list.slice(start).concat(list.slice(0,start)).filter(c=>c!==labChar)
 return remaining.find(c=>!state.written.includes(c))||remaining[0]
}
function labWatch(){
 const run=++labRun
 el('labDot').hidden=true
 el('labSteps').replaceChildren()
 labStatus('Watch the stroke order')
 el('labControls').innerHTML=button('Trace now','lab:draw','blue full')
 labPen.animateCharacter().then(result=>{
  if(!result?.canceled&&run===labRun&&modal.open&&el('labControls'))labDraw()
 })
}
function labDraw(){
 const run=++labRun,total=strokes[labChar].strokes.length
 labStep=0
 labProgress(0)
 labStatus('Trace stroke 1 of '+total)
 el('labControls').innerHTML=button('Replay','lab:watch','outline')+button('Hint','lab:hint','blue')
 labPen.quiz({
  showHintAfterMisses:1,leniency:1.25,
  onMistake:({isBackwards})=>labStatus(isBackwards?'Reverse the direction':'Start at the blue dot and try again'),
  onCorrectStroke:({strokeNum,strokesRemaining})=>{
   if(run!==labRun||!modal.open||!el('labControls'))return
   labStep=strokeNum+1
   labProgress(labStep)
   if(strokesRemaining)labStatus(`Trace stroke ${labStep+1} of ${total}`)
  },
  onComplete:({character})=>{
   if(run!==labRun||!modal.open||!el('labControls'))return
   const isNew=!state.written.includes(character)
   if(isNew){
    state.written.push(character)
    save()
    if(page==='Characters'){
     const prev=el('labCharSearch')?.value||''
     render()
     el('labCharSearch').value=prev
     el('labGrid').innerHTML=labTiles(prev)
    }
   }
   labStatus('Beautifully written!')
   chime(true)
   el('labControls').innerHTML=button('Again','lab:draw','outline')+(labNextCharacter()?button('Next','lab:next','green'):button('Done','close','green'))
  }
 }).then(()=>{if(run===labRun&&labStep===0&&modal.open&&el('labControls'))labPen.highlightStroke(0)})
}
async function labWrite(c){
 stopAudio()
 const run=++labRun
 labPen?.cancelQuiz()
 labChar=c
 const pool=labCharacters==='all'?allWords:labWords(labCharacters)
 const sample=pool.find(w=>w.zh.includes(c))||allWords.find(w=>w.zh.includes(c))
 const total=strokes[c].strokes.length
 pop(`<section class="labWrite"><h2>Write <span lang="zh">${c}</span> · ${labPronounce(c)}</h2>
 <div class="labExample">${wordRow(sample)}</div>
 <div id="labStatus" role="status">${total} ${total===1?'stroke':'strokes'}</div>
 <div id="labFrame" role="img" aria-label="Drawing area for ${c}"><div id="labBoard"><i id="labDot" hidden></i></div></div>
 <div id="labSteps" aria-hidden="true"></div>
 <div id="labControls"></div></section>`)
 const frame=el('labFrame')
 const size=Math.floor(Math.min(frame.clientWidth,Math.max(166,innerHeight*.38),278))
 el('labBoard').append(labPad)
 const dark=document.documentElement.dataset.theme==='dark'
 const strokeColor=dark?'#e6f2ff':'#41464d',outlineColor=dark?'#435a68':'#dfe5eb'
 if(!labPen){
  labPen=new HanziWriter(labPad,{width:size,height:size,padding:15,
   showCharacter:false,strokeColor,outlineColor,drawingColor:'#169ddf',
   highlightColor:'#1cb0f6',highlightCompleteColor:'#58cc02',strokeFadeDuration:110,
   strokeAnimationSpeed:1.45,delayBetweenStrokes:180,strokeHighlightSpeed:1.35,
   charDataLoader:char=>strokes[char]})
 }else {
  labPen.updateDimensions({width:size,height:size})
  await labPen.updateColor('strokeColor',strokeColor,{duration:0})
  await labPen.updateColor('outlineColor',outlineColor,{duration:0})
 }
 if(!modal.open||run!==labRun)return
 await labPen.setCharacter(c)
 if(run===labRun&&modal.open&&el('labControls')){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)labDraw()
  else labWatch()
 }
}
modal.addEventListener('close',()=>{
 if(modal.open||!el('labFrame'))return
 labRun++
 labPen?.cancelQuiz()
})
function practiceAction(a,v,element){
 if(a==='labtrace')labWrite(v)
 else if(a!=='lab')return false
 else if(['bankAll','bankKnown','bankReview'].includes(v)){
  el('labBankFilter').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===element)))
  labBank()
 }else if(['charAll','charNew','charDone'].includes(v)){
  labWrittenMode=v
  el('labGrid').innerHTML=labTiles(el('labCharSearch').value)
  el('labCharFilter').querySelector('[aria-pressed="true"]').focus({preventScroll:true})
 }else if(v==='searchAll'){
  el('labSubset').value='all'
  el('labSubset').dispatchEvent(new Event('change',{bubbles:true}))
  el('labCharSearch').focus({preventScroll:true})
 }
 else if(v==='watch')labWatch()
 else if(v==='draw')labDraw()
 else if(v==='hint')labPen.highlightStroke(labStep)
 else if(v==='next')labWrite(labNextCharacter())
 else if(v==='words')labShowWords()
 else if(v==='guide')labToneGuide()
 else if(Object.hasOwn(labModes,v))labStart(v)
 else return false
 return true
}
