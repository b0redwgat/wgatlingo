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
 if(k==='effectLevel')state.sound=n>0
 else if(player){player.volume=voiceVolume();player.muted=n===0}
 slider.style.setProperty('--volume',n+'%')
 slider.setAttribute('aria-valuetext',n+'%')
 slider.parentNode.querySelector('output').textContent=n+'%'
 save()
})
function previewAudio(k,b){
 stopAudio()
 if(k==='voiceLevel'&&state.voiceLevel)play(0,state.slow,b)
 else if(k==='effectLevel')chime(true)
 bounce(b)
}
// Soft original interface sounds. Fast attack ramps avoid clicks on small speakers.
function chime(kind='reward'){
 if(!state.sound||!state.effectLevel||!window.AudioContext)return
 try{
  const ctx=chime.ctx??=new AudioContext()
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  const volume=Math.pow(state.effectLevel/100,.85)
  const pop=(offset,from,to,ms,level)=>{
   const o=ctx.createOscillator(),v=ctx.createGain(),start=ctx.currentTime+offset,end=start+ms/1000
   o.frequency.setValueAtTime(from,start)
   o.frequency.exponentialRampToValueAtTime(to,start+ms/2400)
   v.gain.setValueAtTime(0,start)
   v.gain.linearRampToValueAtTime(level*volume,start+.006)
   v.gain.exponentialRampToValueAtTime(.00001,end)
   o.connect(v);v.connect(ctx.destination);o.start(start);o.stop(end+.015)
   o.onended=()=>{v.disconnect();o.disconnect()}
  }
  if(kind==='equip'){
   pop(0,380,215,80,.075);pop(.046,680,475,80,.036)
  }else if(kind===false){
   pop(0,329,187,200,.066);pop(.048,240,158,165,.043)
  }else if(kind==='pair'){
   pop(0,440,640,125,.062)
  }else{
   pop(0,520,690,190,.081);pop(.008,1010,1360,110,.019)
   if(kind==='reward')pop(.072,810,1080,245,.045)
  }
 }catch{}
}
