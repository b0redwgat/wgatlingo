// Optional offline inference. Nothing is downloaded until a learner selects
// on-device speech and starts a speaking exercise. No audio is persisted.
const localRecognize = (() => {
 let worker, ready=false, active, idleTimer
 function whisperWorker(){
  let transcribe
  self.onmessage=async ({data})=>{
   try{
    if(data.type==='load'){
     const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6/dist/transformers.min.js')
     env.allowLocalModels=false
     env.backends.onnx.wasm.numThreads=1
     env.useBrowserCache=!!self.caches
     const weights=new Map()
     let percent=0
     transcribe=await pipeline('automatic-speech-recognition','Xenova/whisper-tiny',{
      device:'wasm',dtype:'q8',
      progress_callback:p=>{
       if(p.status!=='progress'||!p.file?.endsWith('.onnx'))return
       weights.set(p.file,p.loaded||0)
       const n=Math.min(100,Math.round([...weights.values()].reduce((a,b)=>a+b,0)/408000))
       if(n>percent){percent=n;self.postMessage({progress:n})}
      }
     })
     self.postMessage({ready:true})
    }else{
     // Whisper expects mono samples at 16 kHz. Average adjacent samples
     // when the microphone supplies a higher rate.
     const ratio=data.rate/16000
     const samples=new Float32Array(Math.round(data.pcm.length/ratio)+4000)
     for(let i=0;i<samples.length-4000;i++){
      const start=Math.floor(i*ratio)
      const end=Math.min(data.pcm.length,Math.max(start+1,Math.floor((i+1)*ratio)))
      let value=0
      for(let j=start;j<end;j++)value+=data.pcm[j]
      samples[i+1600]=value/(end-start)
     }
     const result=await transcribe(samples,{language:data.language,task:'transcribe',max_new_tokens:60})
     self.postMessage({text:result.text.trim()})
    }
   }catch{self.postMessage({failed:true})}
  }
 }
 function audioProcessor(){
  // Batch worklet blocks to avoid sending a message for every 128 samples.
  class MandarinInput extends AudioWorkletProcessor {
   constructor(){super();this.buf=new Float32Array(2048);this.offset=0}
   process(inputs){
    const input=inputs[0][0]
    if(input)for(let i=0;i<input.length;i++){
     this.buf[this.offset++]=input[i]
     if(this.offset===this.buf.length){
      this.port.postMessage(this.buf,[this.buf.buffer])
      this.buf=new Float32Array(2048)
      this.offset=0
     }
    }
    return true
   }
  }
  registerProcessor('mandarin-input',MandarinInput)
 }
 function script(fn){
  return URL.createObjectURL(new Blob(['('+fn.toString()+')()'],{type:'text/javascript'}))
 }
 function release(){
  worker?.terminate();worker=null;ready=false
 }
 const unavailable='On-device speech couldn’t load. Check your connection or use browser recognition in Settings.'
 const quiet='I didn’t hear enough speech. Move closer and try again.'
 return function localRecognize(onResults,onError,onStatus=()=>{}){
  active?.abort()
  clearTimeout(idleTimer)
  let ctx,stream,processor,source,timeout,phase='loading'
  let blocks=[],samples=0,first=-1,last=0,loud=0,rate=0
  const handle={abort:()=>finish(),stop}
  active=handle
  const current=()=>active===handle
  function status(msg){if(current())onStatus(msg)}
  function closeInput(){
   stream?.getTracks().forEach(track=>track.stop())
   stream=null
   source?.disconnect()
   if(processor){
    if(processor.port)processor.port.close()
    else processor.onaudioprocess=null
    processor.disconnect()
   }
   source=processor=null
   ctx?.close().catch(()=>{})
   ctx=null
   blocks=[]
  }
  function finish(message,text){
   if(!current())return
   active=null
   clearTimeout(timeout)
   document.removeEventListener('visibilitychange',hidden)
   closeInput()
   if(worker){
    worker.onmessage=worker.onerror=null
    if(!ready||phase==='processing'&&text===undefined)release()
    else idleTimer=setTimeout(release,120000)
   }
   if(message)onError(message)
   else if(text)onResults([text])
  }
  function hidden(){if(document.hidden)finish('Microphone stopped when you left the page.')}
  function deadline(ms,callback){
   clearTimeout(timeout);timeout=setTimeout(callback,ms)
  }
  function stop(){
   if(!current()||phase==='processing')return
   if(phase!=='listening'){finish('On-device speech stopped.');return}
   if(first===-1||loud<rate*.08){finish(quiet);return}
   phase='processing'
   const pcm=new Float32Array(samples)
   let offset=0
   for(const block of blocks){pcm.set(block,offset);offset+=block.length}
   closeInput()
   // Keep the leading and trailing edges of syllables, drop long pauses.
   const speech=pcm.slice(Math.max(0,first-Math.round(rate*.35)),last+Math.round(rate*.4))
   status('Transcribing on this device…')
   deadline(45000,()=>finish('Transcription took too long. Please try again.'))
   try{worker.postMessage({type:'speech',language:whisperLanguage(),rate,pcm:speech},[speech.buffer])}
   catch{finish('Speech processing stopped. Please try again.')}
  }
  function collect(data){
   if(!current()||phase!=='listening')return
   let sum=0
   for(let i=0;i<data.length;i++)sum+=data[i]*data[i]
   if(Math.sqrt(sum/data.length)>.009){
    if(first===-1)first=samples
    loud+=data.length
    last=samples+data.length
   }
   blocks.push(data)
   samples+=data.length
   if(samples>rate*9||loud>rate*.1&&samples-last>rate*.95)stop()
  }
  async function record(){
   phase='permission'
   status('Allow microphone access to speak.')
   deadline(60000,()=>finish('No microphone permission received.'))
   try{
    const mic=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,autoGainControl:true,noiseSuppression:true}})
    if(!current()){mic.getTracks().forEach(track=>track.stop());return}
    stream=mic
    source=ctx.createMediaStreamSource(stream)
    rate=ctx.sampleRate
    if(ctx.audioWorklet){
     const url=script(audioProcessor)
     try{await ctx.audioWorklet.addModule(url)}finally{URL.revokeObjectURL(url)}
     if(!current())return
     processor=new AudioWorkletNode(ctx,'mandarin-input',{channelCount:1,channelCountMode:'explicit'})
     processor.port.onmessage=e=>collect(e.data)
    }else{
     processor=ctx.createScriptProcessor(2048,1,1)
     processor.onaudioprocess=e=>collect(e.inputBuffer.getChannelData(0).slice())
    }
    if(ctx.state!=='running')await ctx.resume()
    if(!current())return
    // The capture node writes silence to the destination, avoiding feedback.
    source.connect(processor).connect(ctx.destination)
    phase='listening'
    deadline(9000,stop)
    status('Listening on this device… Pause when you’re done.')
   }catch(e){
    if(e.name==='NotAllowedError')finish('Allow microphone access in your browser and try again.')
    else if(e.name==='NotFoundError')finish('No microphone was found. Check your input device.')
    else finish('The microphone couldn’t start. Close other recording apps and try again.')
   }
  }
  function begin(){
   if(!current())return
   if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){finish('Microphone access needs HTTPS and a compatible browser.');return}
   if(!window.Worker||!window.WebAssembly){finish('On-device recognition requires WebAssembly and workers.');return}
   try{
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    ctx.resume().catch(()=>finish('Audio could not start. Try tapping Speak again.'))
    document.addEventListener('visibilitychange',hidden)
    if(!worker){
     const url=script(whisperWorker)
     try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
    }
    worker.onerror=()=>{release();finish(unavailable)}
    worker.onmessage=({data})=>{
     if(!current())return
     if(data.failed){finish(ready?'Speech processing failed. Try a shorter phrase.':unavailable);return}
     if(data.progress!=null){status('Loading speech model · '+data.progress+'%');return}
     if(data.ready){ready=true;record();return}
     if(data.text)finish(null,data.text)
     else finish(quiet)
    }
    if(ready){record();return}
    status('Preparing on-device speech. First use downloads about 70 MB.')
    deadline(180000,()=>finish(unavailable))
    worker.postMessage({type:'load'})
   }catch{finish(unavailable)}
  }
  queueMicrotask(begin)
  return handle
 }
})()
