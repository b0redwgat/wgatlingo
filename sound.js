// Keep recorded speech, synthesized speech and interface effects independently adjustable.
const levels=[['voiceLevel','Voice volume',40],['effectLevel','Sound effects',20]]
const levelDefault=(n,fallback)=>Number.isInteger(n)&&n>=0&&n<=100?n:fallback
for(const [k,,def] of levels)state[k]=levelDefault(state[k],def)
if(!state.sound)state.effectLevel=0
const voiceVolume=()=>state.voiceLevel/100
function soundPanel(){
 return '<div class="audio-levels">'+levels.map(([k,label])=>{
  const n=state[k]
  return `<div class="audio-level"><label for="${k}">${label}</label><output for="${k}">${n}%</output>
  ${btn(icon('speaker'),'preview:'+k,'audition','aria-label="Preview '+label.toLowerCase()+'"')}<input type="range" id="${k}" min="0" max="100" value="${n}" style="--volume:${n}%" aria-valuetext="${n}%"></div>`
 }).join('')+'</div>'
}
document.addEventListener('input',event=>{
 const slider=event.target
 if(!slider.matches('.audio-level input[type="range"]'))return
 const k=slider.id,n=slider.valueAsNumber
 state[k]=n
 if(k==='effectLevel'){state.sound=n>0;chime.level?.()}
 else if(player){player.volume=voiceVolume();player.muted=n===0}
 slider.style.setProperty('--volume',n+'%')
 slider.setAttribute('aria-valuetext',n+'%')
 slider.parentNode.querySelector('output').textContent=n+'%'
 save()
})
function previewAudio(k,b){
 stopAudio()
 if(k==='voiceLevel'&&state.voiceLevel)play(0,state.slow,b,true)
 else if(k==='effectLevel')chime(true)
 bounce(b)
}
// Short, original interface sounds. Use a common output level for every cue.
// Ramped envelopes prevent clicks. Microphone input always takes priority.
function chime(kind='reward'){
 if(!state.sound||!state.effectLevel||!window.AudioContext||rec)return
 const soft=['step','tile','undo','pick','toggle','off','switch','pair'].includes(kind)
 if(soft&&performance.now()-(chime.last??-100)<47)return
 try{
  const ctx=chime.ctx??=new AudioContext({latencyHint:'interactive'})
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  if(!chime.bus){
   const bus=chime.bus=ctx.createGain()
   chime.level=()=>bus.gain.setTargetAtTime(Math.pow(state.effectLevel/100,.85),ctx.currentTime,.008)
   bus.gain.value=Math.pow(state.effectLevel/100,.85)
   bus.connect(ctx.destination)
   const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.14),ctx.sampleRate)
   const data=buffer.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   chime.grain=buffer
  }
  chime.last=performance.now()
  const strength=player?.6:1
  const envelope=(o,source,offset,ms,level)=>{
   const v=ctx.createGain(),start=ctx.currentTime+offset,end=start+ms/1000
   v.gain.setValueAtTime(0,start)
   v.gain.linearRampToValueAtTime(level*strength,start+.004)
   v.gain.setTargetAtTime(0,start+.005,ms/6500)
   v.gain.setValueAtTime(0,end)
   source.connect(v);v.connect(chime.bus);o.start(start);o.stop(end+.01)
   o.onended=()=>{v.disconnect();source.disconnect();o.disconnect()}
  }
  const tap=(offset,from,to,ms,level)=>{
   const o=ctx.createOscillator(),start=ctx.currentTime+offset
   o.frequency.setValueAtTime(from,start)
   o.frequency.exponentialRampToValueAtTime(to,start+ms/2800)
   envelope(o,o,offset,ms,level)
  }
  const brush=(offset,hz,ms,level)=>{
   const o=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
   o.buffer=chime.grain
   filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.9
   o.connect(filter);envelope(o,filter,offset,ms,level)
  }
  switch(kind){
   case 'step':tap(0,380,210,60,.044);brush(0,1800,42,.024);break
   case 'pick':tap(0,520,405,89,.06);tap(0,914,750,54,.016);break
   case 'tile':tap(0,620,436,100,.071);brush(0,1200,65,.034);break
   case 'undo':tap(0,382,234,92,.062);brush(0,975,45,.028);break
   case 'switch':brush(0,1200,106,.044);tap(.02,427,308,84,.06);break
   case 'off':case 'toggle':tap(0,kind==='off'?430:580,kind==='off'?240:480,76,.055);brush(.004,2400,40,.03);break
   case 'equip':brush(0,1380,128,.065);tap(.022,410,345,110,.064);tap(.075,790,845,135,.035);break
   case false:tap(0,313,208,205,.073);tap(.075,230,167,168,.047);break
   case 'pair':tap(0,506,709,141,.06);tap(.003,1013,1217,114,.014);break
   case true:tap(0,548,689,224,.076);tap(.008,1180,1364,142,.019);break
   case 'finish':
    brush(.015,880,137,.05);tap(0,317,480,260,.061)
    tap(.085,638,858,290,.055);tap(.14,1210,1650,324,.022);break
   default:
    tap(0,536,686,193,.074);tap(.008,1020,1330,113,.018)
    tap(.084,810,1070,248,.043)
  }
 }catch{/* Audio is optional. A blocked context must never interrupt practice. */}
}
// Bind effects to completed interactions, never hover, focus or page restoration.
function actionSound(a,v,b){
 if(!b)return
 if(a==='wear'||a==='coachStyle'||a==='tryBuddy')chime('switch')
 else if(['hint','showWeek','keyboard','talkType','talkTranslate','talkSpeed'].includes(a))chime('toggle')
 else if(['node','nav','unit','guide','course','settings','wardrobe','coachGallery','wgEdit','wgAdd','username','invite','streak','hearts','converse','talkMode','reviewPhrases','explain','wearTab','labtrace','wgFriend'].includes(a))chime('step')
}
document.addEventListener('change',e=>{
 const input=e.target
 if(input.matches('[name=wg-buddy],[name=wg-coach]'))chime('switch')
 if(input.matches('input[data-wg]'))chime(input.checked?'toggle':'off')
 if(input.matches('select'))chime('toggle')
})
