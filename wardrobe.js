// Indexed options keep shared profile codes small. Only known indices reach the SVG renderer.
const fashion={
 look:['Classic','Crown','Pom beanie','Bunny ears','Top hat','Headphones','Frog hat'],
 specs:['None','Sunglasses','Round frames','Heart glasses'],
 outfit:['Classic','Varsity','Galaxy','Sailor','Bow tie','Gold medal'],
 bg:['Lagoon','Peach','Blue hour','Forest','Orchid','Sunset']
}
function cleanFit(raw){
 return Object.fromEntries(Object.entries(fashion).map(([key,list])=>{
  const val=raw?.[key]
  return [key,Number.isInteger(val)&&val>=0&&val<list.length?val:0]
 }))
}
const backdrops=[['#007e9f','#51d4d4'],['#ea6b66','#ffbc7a'],['#353f8d','#638ce9'],['#187157','#8ccc71'],['#7141c2','#d08aee'],['#a4417b','#fc9a70']]
function fitBackground(raw){
 const [a,b]=backdrops[cleanFit(raw).bg]
 return `radial-gradient(ellipse at 80% 10%,${b},transparent 75%),linear-gradient(125deg,${a},${b})`
}
function fitTitle(raw){
 const f=cleanFit(raw)
 return Object.entries(f).filter(([k,n])=>n&&k!=='bg').map(([k,n])=>fashion[k][n]).join(' · ')||'Classic'
}
function faceWear(i,fit){
 const f=cleanFit(fit)
 const base=[face,pandaFace,()=>robotFace(f.look!==0&&f.look!==5),()=>capyFace(f.look!==0),dragonFace][i]()
 const height=[50,59,63,52,54][i],scale=[1,.98,.82,.97,.88][i]
 const center=i===2?66:60
 const lens=(x)=>{
  const line='#222c46'
  if(f.specs===1)return rect(x-19,-10,38,23,8,line)+stroke(`M${x-12} 4l8 -9m2 9l8 -9`,'#48668d',3)
  if(f.specs===2)return circle(x,0,17,'#b2edff30')+`<circle cx="${x}" r="17" stroke="#483756" stroke-width="3.4"/>`
  if(f.specs===3)return g(`translate(${x-19} -16) scale(.8)`,symbols.heart)
  return ''
 }
 const glasses=f.specs?g(`translate(${center} ${height}) scale(${scale})`,stroke('M-11 -2Q0 -7 11 -2',f.specs===3?'#f44973':'#283347',3.5)+lens(-28)+lens(28)):''
 const wool='#905add',red='#ff5483'
 let hat=''
 switch(f.look){
  case 1:hat=p('M25 25L20 -6Q20 -10 24 -8L42 4L56 -16Q60 -21 64 -16L78 4L96 -8Q100 -10 100 -6L95 25Z',gold)+rect(24,18,72,9,4,'#ea930b')+g('translate(47 -2) scale(.54)',symbols.gems)+[20,60,100].map((x,n)=>circle(x,n===1?-17:-7,5,'#ffe972')).join('');break
  case 2:hat=p('M12 23Q17 -13 59 -13Q103 -13 108 23Z',wool)+circle(60,-15,11,'#f5eefe')+rect(8,13,104,20,9,'#bb95ff')+rect(47,16,26,14,4,'#8650e0')+g('translate(55 18) scale(.21)',p(gemstar,white));break
  case 3:hat=[-1,1].map(d=>g(`rotate(${d*14} ${60+d*18} 12) translate(${60+d*18} 0)`,rect(-11,-37,22,57,11,'#fff4f7')+rect(-6,-29,12,43,6,'#ffa7bf'))).join('')+stroke('M19 25Q60 4 101 25','#ff96ba',8);break
  case 4:hat=rect(29,-22,62,45,8,'#252e4c')+rect(30,6,60,12,2,red)+rect(14,16,92,11,5,'#354465')+stroke('M38 -13V-3','#52648b',5);break
  case 5:hat=stroke('M3 58Q0 -2 60 -2Q120 -2 117 58','#6936a6',9)+stroke('M4 37Q10 -4 60 -4Q109 -4 116 37','#bb94ff',6)+[-1,1].map(d=>g(`translate(${d*56+60} 53)`,rect(-10,-17,20,34,8,'#7845c6')+rect(d*5-6,-13,12,26,5,'#c098ff'))).join('');break
  case 6:hat=p('M10 22Q21 -12 60 -9Q99 -12 110 22Z','#70ca60')+[33,87].map(x=>circle(x,-4,12,'#70ca60')+circle(x,-4,8,white)+circle(x,-4,4,'#24434c')).join('')+stroke('M52 5Q60 12 68 5','#26643e',3)+rect(6,17,108,13,6,'#40aa5f');break
 }
 if(i===2&&f.look)hat=g(f.look===5?'translate(12 17) scale(.77 .92)':'translate(4 20) scale(.88)',hat)
 if(i===3&&f.look&&f.look!==5)hat=g('translate(0 6)',hat)
 return base+hat+glasses
}
function wardrobeLayer(i,fit){
 const n=fit?.outfit||0
 if(!n)return ''
 const base=['translate(95 107)','translate(100 110) scale(.91 .92)','translate(106 127) scale(.84 .64)','translate(109 111) scale(.97 .97)','translate(95 109) scale(.87 .96)'][i]
 const shirt='M-40 -6Q-27 -13 28 -8Q50 1 47 52Q42 65 0 65Q-49 65 -49 50Q-53 20 -40 -6Z'
 const collar='M-32 0Q-3 18 31 1'
 if(n===1)return g(base,p(shirt,'#2362a5')+stroke(collar,'#ffebbb',7)+stroke('M-45 54Q-12 66 42 56','#ffebbb',6)+stroke('M0 14V59','#17497e',4)+g('translate(-33 20) scale(.45)',p(gemstar,gold))+[21,34,47].map(y=>circle(0,y,2.4,white)).join(''))
 if(n===2)return g(base,p(shirt,'#6951cc')+stroke(collar,'#ae93ff',11)+circle(-6,37,14,'#ffc556')+g('rotate(-24 -6 37)','<ellipse cx="-6" cy="37" rx="23" ry="5" stroke="#ff9d92" stroke-width="3"/>')+g('translate(-32 21) scale(.55)',p(sparkle,white))+g('translate(22 47) scale(.5)',p(sparkle,white)))
 if(n===3)return g(base,p(shirt,'#f7fcff')+p('M-44 -4H36L0 35Z','#146498')+stroke('M-37 1L0 27L34 1','#e0f3ff',3)+p('M-4 22L-11 49L0 40L12 48L5 22Z','#ef495f')+rect(-7,17,14,12,5,'#ff657b'))
 if(n===4)return g(base,stroke(collar,'#972a4f',8)+p('M0 15Q-30 -12 -28 16Q-33 44 0 22Q31 45 28 16Q32 -10 0 15','#fe4779')+rect(-8,10,16,17,6,'#ff91ac'))
 return g(base,stroke('M-27 1L-2 33L24 1','#277bc1',10)+circle(-2,36,17,'#e39811')+circle(-2,34,16,gold)+g('translate(-13 23) scale(.46)',p(gemstar,'#fff5ae')))
}
function dressed(i,raw){
 const outfit=cleanFit(raw)
 const body=[seal,panda,robot,capy,dragon][i]||seal
 const result=body(outfit)
 if(!outfit.look)return result
 const padding=outfit.look===3?45:outfit.look===5?11:30
 return result.replace(/viewBox="([^"]+)"/,(_,box)=>{
  const [x,y,w,h]=box.split(' ').map(Number)
  return `viewBox="${x} ${y-padding} ${w} ${h+padding}"`
 })
}
function avatarFor(i,raw){
 const n=Number.isInteger(i)&&buddies[i]?i:0
 const f=cleanFit(raw)
 const size=f.look===3?.72:f.look?.77:.86
 return svg(circle(60,60,60,backdrops[f.bg][1])+g(`translate(${60-60*size} ${103-98*size}) scale(${size})`,faceWear(n,f)),'0 0 120 120','avatar')
}
function avatar(){return avatarFor(state.buddy,state.fit)}
function mascot(){return dressed(state.buddy,state.fit)}
let trial,category
function closet(){
 const title={look:'Hats',specs:'Glasses',outfit:'Clothes',bg:'Scenes'}
 const preview=f=>`<div class="fitting" style="background:${fitBackground(f)}">${dressed(state.buddy,f)}</div>`
 const content=`<div class="closet"><h2>Wardrobe</h2>${preview(trial)}
 <div class="wearTabs">${Object.keys(title).map(k=>btn(title[k],'wearTab:'+k,k===category?'on':'')).join('')}</div>
 <div class="wearGrid">${fashion[category].map((label,i)=>{
  const fit={...trial,[category]:i}
  return btn((category==='bg'?`<i style="background:${fitBackground(fit)}"></i>`:category==='outfit'?dressed(state.buddy,fit):avatarFor(state.buddy,fit))+`<span>${label}</span>`,'wear:'+i,trial[category]===i?'on':'','aria-pressed="'+(trial[category]===i)+'"')
 }).join('')}</div>
 <div class="line">${link('Reset','wearReset')}${button('Equip outfit','wearEquip','green')}</div></div>`
 const scroll=modal.scrollTop
 pop(content,true)
 modal.scrollTop=scroll
}
function wardrobeAction(a,v){
 if(a==='wardrobe'){trial=cleanFit(state.fit);category='look';closet();modal.scrollTop=0}
 else if(a==='wearTab'){category=v;closet()}
 else if(a==='wear'){trial[category]=+v;closet();bounce($('.fitting .mascot'))}
 else if(a==='wearReset'){trial=cleanFit({});closet()}
 else if(a==='wearEquip'){state.fit=cleanFit(trial);save();closePop();render();chime();toast('Outfit equipped!')}
 else return false
 return true
}
