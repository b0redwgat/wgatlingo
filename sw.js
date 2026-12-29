// Cache only wgatlingo assets. AI model and microphone services manage their own requests.
const release='15'
const cacheName='wgatlingo-course-v'+release
const core=['./','wardrobe.js','suits.js','coach-styles.js','wardrobe.css','sync.js','sync.css','index.html','app.js','course.js','events.js','art.js','characters.js','roster.js','directory.js','polish.css','playback.css','navigation.js','resume.js','sound.js','selects.js','selects.css','practice.js','talk.js','community.js','lesson.js','local-speech.js','style.css','theme.css','responsive.css','lesson.css','community.css','talk.css','practice.css','assets/strokes.js','assets/hanzi-writer.min.js','assets/icon.svg','assets/icon-192.png','assets/icon-512.png','manifest.webmanifest','assets/nunito-latin-wght-normal.woff2','assets/nunito-latin-ext-wght-normal.woff2','assets/hanzi.woff2','assets/baloo-2-latin-wght-normal.woff2']
core.push('foundations.css','path-expansion.js','japan-foundation.js','japan-next.js','mandarin-next.js','japan-reading.js','foundations.js','assets/extra-strokes.js')
const recording=/^audio\/(?:ja\/)?(?:k?\d+|f\d+[am]|d\d+)\.mp3$/
core.push('frames.css','situations.js','sounds-guide.js','frames.js','patterns-zh.js','patterns-east.js','patterns-world.js','patterns-west.js')
core.push('teaching.js','teaching.css','languages.js','languages.css','courses-east.js','courses-world.js','courses-west.js')
core.push(...'cn jp kr in sa ru gr ua il th bd es fr de it br nl se no dk fi ro es-ct ie gb-wls za is tr pl cz hu hr sk id my vn ph ke ee lv lt si al'.split(' ').map(code=>'assets/flags/'+code+'.svg'))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(core.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 for(const key of await caches.keys())if(key.startsWith('wgatlingo-course-')&&key!==cacheName){
  // Keep recordings that were already available offline across app upgrades.
  const previous=await caches.open(key)
  for(const req of await previous.keys()){
   if(!req.url.startsWith(self.registration.scope)||!recording.test(req.url.slice(self.registration.scope.length)))continue
   const clip=await previous.match(req)
   if(clip?.status===200)await cache.put(req,clip).catch(()=>{})
  }
  await caches.delete(key)
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const url=new URL(req.url)
 const version=url.searchParams.get('v')
 url.search='';url.hash=''
 const file=url.href.slice(self.registration.scope.length)||'./'
 if(!core.includes(file)&&!recording.test(file))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  // A new release can go live while an earlier service worker controls this tab.
  // Refresh the entry document online and keep each JS/CSS release together.
  if(req.mode==='navigate'||(version&&version!==release)){
   try{
    const fresh=await fetch(req,{cache:'no-cache',signal:AbortSignal.timeout(3500)})
    if(fresh.ok)return fresh
   }catch{}
  }
  let response=await cache.match(url.href)
  if(!response){
   response=await fetch(url.href)
   if(response.ok&&response.status===200)await cache.put(url.href,response.clone()).catch(()=>{})
  }
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range')||'')
  if(!range||!response.ok)return response
  const data=await response.arrayBuffer()
  const first=Number(range[1]),last=Math.min(Number(range[2]||Infinity),data.byteLength-1)
  if(first>last)return new Response(null,{status:416})
  return new Response(data.slice(first,last+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':last-first+1,'Content-Range':`bytes ${first}-${last}/${data.byteLength}`}})
 })())
})
