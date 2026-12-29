// Entries use the original lesson engine's field names. zh = phrase, py = optional reading.
const courses=new Map()
let activeCourse={code:'zh',name:'Mandarin Chinese',native:'简体中文',locale:'zh-CN',country:'CN',units,words,tones,allWords,reading:true}
courses.set('zh',activeCourse)
const targetLang=()=>chinese()?'zh':activeCourse.locale
const chinese=()=>activeCourse.code==='zh'
const courseOutline=[
 ['Say hello','Greetings','Be polite','Simple answers','Catch up'],
 ['Order food','Drinks','At the table','Fruit','At a café'],
 ['Go shopping','One to four','Five to eight','Bigger numbers','Ask the price'],
 ['Meet people','Relatives','Family and friends','Introductions','Celebrate'],
 ['Make plans','When?','Times of day','The workweek','Weekend plans'],
 ['Get around','Transportation','Places','Directions','Ask for help']
]
const courseGlosses=`Hello|Good morning|Good evening|Goodbye
Please|Thank you|You're welcome|Sorry
Yes|No|Maybe|Of course
How are you?|I'm fine|See you tomorrow|Good night

Water|Tea|Coffee|Milk
Bread|Rice|Soup|Cheese
Apple|Banana|Orange|Lemon
I'm hungry|I'm thirsty|The bill, please|It's delicious

One|Two|Three|Four
Five|Six|Seven|Eight
Nine|Ten|Twenty|One hundred
How much is it?|It's expensive|It's cheap|I'll take it

Mother|Father|Brother|Sister
Friend|Child|Family|Baby
What's your name?|My name is Alex|Nice to meet you|Where are you from?
I love you|I miss you|Happy birthday|Good luck

Today|Tomorrow|Yesterday|Now
Morning|Afternoon|Evening|Night
Monday|Tuesday|Wednesday|Thursday
Friday|Saturday|Sunday|Weekend

Train|Bus|Taxi|Airplane
Station|Airport|Hotel|Restaurant
Left|Right|Straight ahead|Here
Where is the bathroom?|I need help|I don't understand|Please speak slowly`.split(/[|\n]+/)
function registerCourse(code,name,native,locale,country,text){
 country=({ca:'ES-CT',cy:'GB-WLS',bn:'BD'})[code]||country
 const units=text.trim().split(/\n\s*\n/).map((block,u)=>{
  const [title,...topics]=courseOutline[u]
  const [tip,...rows]=block.split('\n')
  const words=rows.join('|').split('|').map((entry,i)=>{
   const [zh,py='']=entry.trim().split('~'),id=u*16+i
   return {zh,py,en:courseGlosses[id],u,id}
  })
  return {title,topics,tip,words}
 })
 const words=units.flatMap(u=>u.words)
 courses.set(code,{code,name,native,locale,country,units,words,tones:[],allWords:words,reading:words.every(w=>w.py)})
}

// The active course stays at the top level for compatibility with existing saves.
// Inactive courses own their own lesson IDs. XP, settings, streak and friends are shared.
const newPath=()=>({unit:0,lessons:{},legend:{},chests:{},errors:[],known:{},reviews:{},school:{},framesDone:{},drafts:[]})
const allPaths=()=>[state,...Object.values(state.otherCourses)]
function useCourse(code){
 activeCourse=courses.get(code)
 ;({units,words,tones,allWords}=activeCourse)
 document.documentElement.dataset.course=code
}
function switchCourse(code){
 if(!courses.has(code)||code===state.language||s)return
 stopAudio();stopMic()
 const saved=newPath()
 for(const key of Object.keys(saved))saved[key]=state[key]
 state.otherCourses[state.language]=saved
 Object.assign(state,newPath(),state.otherCourses[code])
 delete state.otherCourses[code]
 state.language=code
 useCourse(code)
 state.drafts=checkpoints.read(state.drafts)
 labUnit=labCharacters=null
 save()
}

function whisperLanguage(){
 const alias={zh:'chinese',nb:'norwegian',fil:'tagalog',ga:null}
 return Object.hasOwn(alias,activeCourse.code)?alias[activeCourse.code]:activeCourse.name.toLowerCase()
}
function courseVoice(){
 const voices=window.speechSynthesis?.getVoices()||[]
 const {locale,code}=activeCourse
 const normalized=v=>v.lang.replace('_','-').toLowerCase()
 return voices.find(v=>normalized(v)===locale.toLowerCase())||voices.find(v=>[code,({nb:'no',fil:'tl',he:'iw',id:'in'})[code]].includes(normalized(v).split('-')[0]))
}
// Use whole words in sentences and grapheme clusters in single words.
// Keep combining vowels attached to their base letter, including Indic and Thai.
function tileParts(w){
 if(chinese()||japanese()){
  const text=w.zh.replace(/[，、。？！,.?!\s]/gu,'')
  if(text.length>=4&&typeof Intl.Segmenter==='function'){
   const parts=Array.from(new Intl.Segmenter(activeCourse.locale,{granularity:'word'}).segment(text),t=>t.segment)
   if(parts.length>1)return parts
  }
  return [...text]
 }
 const phrase=w.zh.replace(/^[¿¡]+|[.?!;।。？！؟]+$/gu,'').trim()
 if(/\s/.test(phrase))return phrase.split(/\s+/)
 const parts=typeof Intl.Segmenter==='function'
  ?Array.from(new Intl.Segmenter(activeCourse.locale).segment(phrase),p=>p.segment)
  :phrase.match(/\P{M}\p{M}*/gu)||[phrase]
 const size=Math.ceil(parts.length/7)
 return parts.reduce((group,c,i)=>{
  if(i%size===0)group.push(c)
  else group[group.length-1]+=c
  return group
 },[])
}
function courseIcon(c){
 return `<img class="course-flag" alt="" src="assets/flags/${c.country.toLowerCase()}.svg" width="44" height="33">`
}
function languageButton(){
 return btn(courseIcon(activeCourse)+'<span>'+activeCourse.name+'</span>'+icon('down'),'languages','lang-button','aria-haspopup="dialog" aria-label="Switch language, currently '+activeCourse.name+'"')
}
function languagePicker(){
 pop(`<div class="language-head"><h2 class="keep-title">Choose a language</h2>
 <p>Switch anytime. Each course saves your place.</p>
 ${labSearch('language-search','Search '+courses.size+' languages')}</div><div id="language-grid"></div>`,true)
 modal.classList.add('language-picker')
 const input=el('language-search')
 function show(){
  const query=labNormalize(input.value.trim())
  const matches=[...courses.values()].filter(c=>[c.name,c.native,c.code,c.locale,({fil:'Tagalog',pt:'Brazilian Portuguese',zh:'简体中文 普通话 汉语',nb:'Norsk Bokmål',es:'Castilian'})[c.code]||''].some(label=>labNormalize(label).includes(query)))
  const all=courses.has(query)?[courses.get(query)]:matches
  const visited=c=>c===activeCourse||!!state.otherCourses[c.code]
  const list=all.sort((a,b)=>Number(b===activeCourse)-Number(a===activeCourse)||a.name.localeCompare(b.name,'en'))
  function section(label,items){
   if(!items.length)return ''
   return `<h3>${label}</h3><div class="language-list">`+items.map(c=>{
    const selected=c===activeCourse
    const saved=selected?state:state.otherCourses[c.code]
    const n=saved?sum(Object.values(saved.lessons)):0
    return btn(`${courseIcon(c)}<span><strong>${c.name}</strong><small dir="auto" lang="${c.locale}">${c.native}</small>
     ${saved?'<small>'+n+' / '+c.units.length*6+' lessons</small>':''}</span>${selected?icon('check'):''}`,'language:'+c.code,'language-choice','aria-pressed="'+selected+'"')
   }).join('')+'</div>'
  }
  el('language-grid').innerHTML=list.length?
   section('Your courses',list.filter(visited))+section('More languages',list.filter(c=>!visited(c))):
   '<p class="no-languages" role="status">No languages found. Try another name.</p>'
  modal.scrollTop=0
 }
 input.oninput=show
 input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing)modal.querySelector('.language-choice')?.click()
 }
 show()
 if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true})
}
