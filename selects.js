// A select-only combobox. The original form fields still own values and change events.
;(()=>{
 const controls=new WeakMap()
 const make=(tag,cls)=>{
  const node=document.createElement(tag)
  node.className=cls
  return node
 }
 let serial=0,current=null,frame=0
 const viewport=window.visualViewport
 const inRange=(n,min,max)=>Math.min(Math.max(n,min),max)
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
 const lookup=t=>t.normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase()
 function close(restore=true){
  if(!current)return false
  const {trigger,list}=current
  current=null
  cancelAnimationFrame(frame)
  frame=0
  trigger.setAttribute('aria-expanded','false')
  trigger.removeAttribute('aria-activedescendant')
  trigger.removeAttribute('aria-controls')
  if(list.hidePopover&&list.matches(':popover-open'))list.hidePopover()
  list.remove()
  if(restore&&trigger.isConnected)trigger.focus({preventScroll:true})
  return true
 }
 window.closeSelectMenu=()=>close()
 function position(){
  frame=0
  if(!current)return
  const {trigger,list,dialog,enabled}=current
  const box=trigger.getBoundingClientRect()
  const left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0
  const right=left+(viewport?.width||innerWidth),bottom=top+(viewport?.height||innerHeight)
  const bounds=dialog?.getBoundingClientRect()
  if(!box.width||box.bottom<=Math.max(top,bounds?.top??top)||box.top>=Math.min(bottom,bounds?.bottom??bottom)){
   close(false)
   return
  }
  const above=box.top-top-18,below=bottom-box.bottom-18
  const up=below<Math.min(330,list.scrollHeight+4)&&above>below
  const style=list.style
  list.dataset.side=up?'above':'below'
  style.minWidth=Math.min(right-left-20,Math.max(148,box.width))+'px'
  style.maxWidth=(right-left-20)+'px'
  const available=Math.max(40,Math.min(342,up?above:below))
  const rowHeight=list.children[enabled[0]].offsetHeight
  // Align the scroll window to whole options on short screens.
  const rows=Math.floor((available-16)/rowHeight)
  style.maxHeight=(rows>0?rows*rowHeight+16:available)+'px'
  style.left=inRange(box.right-list.offsetWidth,left+10,right-list.offsetWidth-10)+'px'
  style.top=inRange(up?box.top-list.offsetHeight-8:box.bottom+8,top+10,bottom-list.offsetHeight-10)+'px'
 }
 function queuePosition(event){
  if(!current||frame||event.target===current.list)return
  frame=requestAnimationFrame(position)
 }
 function highlight(index){
  if(!current||index<0)return
  const {trigger,list}=current
  const row=list.children[index]
  if(!row||row.getAttribute('aria-disabled')==='true')return
  list.children[current.active]?.classList.remove('wg-active')
  current.active=index
  row.classList.add('wg-active')
  trigger.setAttribute('aria-activedescendant',row.id)
  const y=row.offsetTop
  if(y<list.scrollTop+6)list.scrollTop=y-6
  else if(y+row.offsetHeight+6>list.scrollTop+list.clientHeight)
   list.scrollTop=y+row.offsetHeight+6-list.clientHeight
 }
 function commit(index){
  const {select,trigger,enabled}=current
  if(!enabled.includes(index))return
  close()
  if(select.selectedIndex===index)return
  select.selectedIndex=index
  select.dispatchEvent(new Event('input',{bubbles:true}))
  select.dispatchEvent(new Event('change',{bubbles:true}))
  // Some selectors redraw their entire page when changed. Find the new trigger after upgrade.
  queueMicrotask(()=>{
   const target=trigger.isConnected?trigger:controls.get(document.getElementById(select.id))?.trigger
   if(!target)return
   if(!trigger.isConnected)target.focus({preventScroll:true})
   if(!reduceMotion.matches)target.animate([{transform:'scale(.97)'},{transform:'scale(1.025)'},{transform:'scale(1)'}],{duration:205})
  })
 }
 function open(control){
  if(current?.trigger===control.trigger)return
  close(false)
  const {select,trigger}=control
  if(trigger.disabled)return
  const list=make('div','wg-select-list')
  const dialog=trigger.closest('dialog[open]')
  list.id=trigger.id+'-list'
  list.setAttribute('role','listbox')
  list.setAttribute('aria-label',trigger.getAttribute('aria-label'))
  const enabled=[]
  for(const option of select.options){
   const row=make('div','wg-select-option')
   row.id=list.id+'-'+option.index
   row.setAttribute('role','option')
   row.setAttribute('aria-selected',String(option.selected))
   if(option.matches(':disabled')||option.hidden){
    row.setAttribute('aria-disabled','true')
    row.hidden=option.hidden
   }else enabled.push(option.index)
   if(select.id==='labSet'||select.id==='labSubset'){
    const index=make('span','wg-select-unit')
    index.setAttribute('aria-hidden','true')
    index.textContent=option.value==='all'?'全':String(+option.value+1).padStart(2,'0')
    row.append(index)
   }
   const name=make('span','wg-option-label')
   name.textContent=option.label
   row.append(name)
   row.insertAdjacentHTML('beforeend',icon('check','wg-select-check'))
   row.addEventListener('click',()=>{if(current?.list===list)commit(option.index)})
   list.append(row)
  }
  if(!enabled.length)return
  current={select,trigger,list,dialog,enabled,active:-1,query:'',time:0}
  list.addEventListener('mousedown',event=>event.preventDefault())
  trigger.focus({preventScroll:true})
  trigger.setAttribute('aria-expanded','true')
  trigger.setAttribute('aria-controls',list.id)
  // Keep it inside the native dialog's focus boundary, but outside its scrolling clip.
  if(list.showPopover)list.setAttribute('popover','manual')
  ;(dialog||document.body).append(list)
  if(list.showPopover)list.showPopover()
  position()
  highlight(enabled.includes(select.selectedIndex)?select.selectedIndex:enabled[0])
 }
 function keyboard(event,control){
  if(event.ctrlKey||event.metaKey||event.isComposing)return
  const key=event.key
  const expanded=current?.trigger===control.trigger
  if(key==='Tab'){if(expanded)close(false);return}
  const typing=key.length===1&&!event.altKey&&key!==' '
  if(!typing&&!['Escape','Enter',' ','ArrowDown','ArrowUp','Home','End','PageUp','PageDown'].includes(key))return
  if(!expanded&&key==='Escape')return
  event.preventDefault()
  event.stopPropagation()
  if(key==='Escape'||(key==='ArrowUp'&&event.altKey)){close();return}
  if(key==='Enter'||key===' '){
   if(!event.repeat)expanded?commit(current.active):open(control)
   return
  }
  if(!expanded)open(control)
  if(!current||event.altKey)return
  const {enabled,active,select}=current
  const at=enabled.indexOf(active)
  if(typing){
   const now=performance.now()
   const letter=lookup(key)
   current.query=(now-current.time>700?'':current.query)+letter
   current.time=now
   const repeated=Array.from(current.query).every(c=>c===letter)
   const query=repeated?letter:current.query
   const start=repeated?at+1:at
   const ordered=enabled.slice(start).concat(enabled.slice(0,start))
   const found=ordered.find(i=>lookup(select.options[i].label).startsWith(query))
   if(found!==undefined)highlight(found)
  }else{
   current.query=''
   const next={Home:0,End:enabled.length-1,ArrowDown:at+1,ArrowUp:at-1,PageDown:at+6,PageUp:at-6}
   highlight(enabled[inRange(next[key],0,enabled.length-1)])
  }
 }
 function enhance(select){
  if(!select.isConnected||select.multiple||select.size>1||select.hidden||controls.has(select))return
  const focused=document.activeElement===select
  const label=select.labels?.[0]
  const labelText=label?.cloneNode(true)
  labelText?.querySelectorAll('select').forEach(node=>node.remove())
  const trigger=make('button','wg-select-trigger')
  trigger.type='button'
  trigger.id='wg-select-'+(++serial)
  trigger.setAttribute('role','combobox')
  trigger.setAttribute('aria-haspopup','listbox')
  trigger.setAttribute('aria-expanded','false')
  trigger.setAttribute('aria-label',select.getAttribute('aria-label')||labelText?.textContent.trim()||select.name||'Choose')
  if(label)label.htmlFor=trigger.id
  if(select.id==='wg-goal')trigger.innerHTML=icon('bolt','wg-select-bolt')
  const value=make('span','wg-select-value')
  trigger.append(value)
  trigger.insertAdjacentHTML('beforeend',icon('down','wg-select-chevron'))
  const sync=()=>{
   value.textContent=select.selectedOptions[0]?.label||'Choose'
   trigger.disabled=select.disabled||!select.options.length
   if(current?.select===select)close(false)
  }
  const control={select,trigger,sync}
  controls.set(select,control)
  trigger.addEventListener('click',()=>current?.trigger===trigger?close():open(control))
  trigger.addEventListener('keydown',e=>keyboard(e,control))
  select.addEventListener('change',sync)
  select.addEventListener('input',sync)
  select.hidden=true
  select.after(trigger)
  sync()
  if(focused)trigger.focus({preventScroll:true})
 }
 const upgrade=node=>{
  if(node.nodeType!==1)return
  if(node.matches('select'))enhance(node)
  else node.querySelectorAll('select').forEach(enhance)
 }
 const observer=new MutationObserver(records=>{
  if(current&&(!current.trigger.isConnected||!current.list.isConnected||current.dialog?.open===false))close(false)
  for(const record of records){
   const select=record.target.closest?.('select')
   if(select)controls.get(select)?.sync()
   for(const node of record.addedNodes)upgrade(node)
  }
 })
 upgrade(document.body)
 observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','selected','open']})
 document.addEventListener('animationend',event=>{
  if(current&&event.target.contains(current.trigger))queuePosition(event)
 })
 const outside=e=>{
  if(current&&!current.list.contains(e.target)&&!current.trigger.contains(e.target))close(false)
 }
 document.addEventListener('pointerdown',outside,true)
 document.addEventListener('focusin',outside,true)
 document.addEventListener('cancel',event=>{
  if(current&&event.target===current.dialog){event.preventDefault();event.stopPropagation();close()}
 },true)
 window.addEventListener('blur',()=>close(false))
 window.addEventListener('scroll',queuePosition,true)
 window.addEventListener('resize',queuePosition)
 viewport?.addEventListener('resize',queuePosition)
 viewport?.addEventListener('scroll',queuePosition)
})()
