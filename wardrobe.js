// Keep original indices stable for old backups and shared profiles.
const fashion={
 suit:['No suit','Ducky','Dino','Mecha','Box cat','Bubble tea','Bamboo','Bao bun','Orbit pilot'],
 look:['Classic','Crown','Pom beanie','Bunny ears','Top hat','Headphones','Frog hat','Ball cap','Bucket hat','Halo','Beret','Knit cap'],
 specs:['None','Shades','Rounds','Hearts','Readers','Pixels','Ski goggles','Tinted'],
 outfit:['Classic','Varsity','Orbit','Sailor','Bow tie','Gold medal','Zip hoodie','Rugby','Raincoat','Tuxedo','Jersey','Overalls'],
 bg:['Lagoon','Peach','Blue hour','Forest','Lilac','Rose','Butter','Slate','Checkers','Mint','Sakura','Pool']
}
function cleanFit(raw){
 return Object.fromEntries(Object.entries(fashion).map(([key,list])=>{
  const val=raw?.[key]
  return [key,Number.isInteger(val)&&val>=0&&val<list.length?val:0]
 }))
}
const backdrops=['#69cece','#ffc197','#829fe9','#63b99e','#bbaceb','#ff9eaa','#f3d575','#7e93aa','#acc6ec','#b6e6cf','#f3b2cd','#6ebddc']
function fitBackground(raw){
 const {bg}=cleanFit(raw), base=backdrops[bg]
 return [
  'linear-gradient(165deg,transparent 68%,#19509c15 68%)',
  'radial-gradient(circle at 48% 91%,#fff7e443 0 32%,transparent 32.5%)',
  'radial-gradient(ellipse at 50% 180%,#4b6bbe52 0 55%,transparent 55.5%)',
  'linear-gradient(150deg,#ffffff20 33%,transparent 33%)',
  'radial-gradient(circle at 95% 90%,#daceff 0 23%,transparent 23.5%)',
  'linear-gradient(25deg,#cb42672e 34%,transparent 34%)',
  'linear-gradient(150deg,#ffffff24 32%,transparent 32%)',
  'linear-gradient(90deg,#FFFFFF10 50%,transparent 50%)',
  'repeating-conic-gradient(#fff4 0 25%,transparent 0 50%) center / 50px 50px',
  'radial-gradient(#499e8766 1.8px,transparent 2px) center / 19px 19px',
  'repeating-linear-gradient(135deg,#ffdee960 0 14px,transparent 14px 34px)',
  'linear-gradient(#ffffff40 1.8px,transparent 2px) center / 28px 28px,linear-gradient(90deg,#ffffff40 1.8px,transparent 2px) center / 28px 28px'
 ][bg]+' , '+base
}
function fitTitle(raw){
 const f=cleanFit(raw)
 return Object.entries(f).filter(([k,n])=>n&&k!=='bg'&&(!f.suit||k==='suit'||k==='specs')).map(([k,n])=>fashion[k][n]).join(' · ')||'Classic'
}
function hatArt(n,i){
 const violet='#9a80f5',cream='#fff6df',blue='#295fb2',charcoal='#353947'
 let hat=''
 switch(n){
 case 1:
  hat=draw('M24 23L17 -5L39 7L60 -15L81 7L103 -5L96 23Z','#ffce48')+
   [17,60,103].map((x,k)=>oval(x,k===1?-15:-5,4,4,'#ffcf53')).join('')+
   draw('M24 17Q60 14 96 17L95 25Q60 22 25 25Z','#ffae23',2.2)+draw('M60 -3L67 5L60 13L53 5Z','#4aa2f6',1.7);break
 case 2:
  hat=oval(60,-11,11,11,cream)+draw('M11 21Q13 -7 60 -7T109 21Z',violet)+
   paired(stroke('M36 0Q27 9 27 24','#725ecd',2.3))+
   draw('M10 18Q61 11 110 18Q114 20 113 32Q112 37 105 36Q61 30 15 36Q7 37 7 31V23Q7 19 10 18Z','#c7b5ff')+
   rect(52,19,16,11,2,cream)+p('M57 27L60 21L63 27Z',pen);break
 case 3:
  hat=paired(draw('M27 21C12 -9 12 -31 23 -32C33 -34 44 -16 45 15Z','#fffaf3')+stroke('M24 -20Q29 -12 34 12','#ffabba',7))+
   stroke('M14 34Q60 -8 106 34','#ff93ae',6);break
 case 4:
  hat=draw('M27 -16Q60 -22 93 -16L89 21H31Z',charcoal)+p('M31 7H89L88 19H32Z','#e65568')+
   draw('M14 17H106Q114 22 106 28H14Q6 22 14 17Z','#464b5e');break
 case 5:
  hat=stroke('M4 58C4 -13 116 -13 116 58','#6855c5',10)+stroke('M4 58C4 -13 116 -13 116 58','#a494ff',6)+
   paired(draw('M3 41H10Q16 41 16 47V71Q16 76 10 76H3Z','#4c4269',2.2)+
    draw('M5 43Q-9 43 -9 58Q-9 74 5 74Z',violet,2.2)+stroke('M-3 55V63','#e4dfff',2));break
 case 6:
  hat=draw('M15 21C16 -4 104 -4 105 21L115 35Q60 29 5 35Z','#79c878')+paired(oval(34,5,11,11,'#86ce7f')+circle(34,5,4,pen))+
   stroke('M50 14Q60 20 70 14',pen,2.3)+stroke('M16 22Q61 17 104 22','#478159',2);break
 case 7:
  hat=draw('M11 34Q9 -5 55 -5Q103 -6 109 30L56 23Z',blue)+
   stroke('M48 -4Q34 3 36 22','#183d7f',2)+oval(57,-5,6,3,blue)+
   draw('M13 31Q59 13 105 26Q128 30 121 38Q118 41 101 37Q56 28 13 31Z','#2c78d9')+
   stroke('M57 5l3 8 4 -5 4 5 3 -8',white,2.8);break
 case 8:
  hat=draw('M13 20L22 -2Q61 -9 98 -2L107 20L118 37Q60 29 2 37Z','#393e49')+
   stroke('M15 20Q60 15 105 20','#171a21',2.2)+stroke('M10 29Q60 23 110 29',cream,1.6)+rect(54,2,12,11,2,'#fc6a42');break
 case 9:
  hat=oval(60,-7,36,8,'none','#facc4d',5)+g('translate(94 -14) scale(.79)',p(sparkle,white));break
 case 10:
  hat=g('rotate(-9 60 20)',stroke('M63 0L60 -8',pen,5)+draw('M13 32C-9 17 26 -1 62 -1Q122 -2 104 28Q61 19 13 32Z','#da4047')+
    draw('M13 29Q64 17 104 26L103 32Q64 25 15 35Z','#8f2335',2.2)+oval(85,17,4,4,cream));break
 case 11:
  hat=draw('M13 18Q15 -9 60 -9Q105 -9 107 18V31H13Z','#283142')+
    [25,37,48,60,72,83,95].map(x=>stroke(`M${x} 9V21`,'#485367',2.6)).join('')+
    draw('M10 18Q60 12 110 18V35Q60 30 10 35Z','#394357')+rect(69,20,20,10,2,'#fff2df')+stroke('M74 25H84','#243043',2);break
 }
 if(i===2)hat=g(n===5?'translate(2 16) scale(.97 1.03)':[2,6,7,8,10,11].includes(n)?'translate(-6 16) scale(1.1 1)':n===3?'translate(0 26)':'translate(0 23)',hat)
 if(i===3&&n!==5)hat=g('translate(0 7)',hat)
 if(i===4&&n!==5&&n!==3)hat=g('translate(4 7) scale(.93)',hat)
 return hat
}
function glassesArt(n,i){
 const blue='#69d9fa',line='#1d2434'
 const [x,y,sx,sy]=[[60,50,1,.89],[60,58,1,.86],[70,69,.91,.95],[60,52,1.1,.9],[60,54,.91,.83]][i]
 const bridge=stroke('M49 0Q60 -5 71 0',line,3)
 let glasses
 switch(n){
  case 1:glasses=bridge+paired(draw('M12 -10Q34 -14 52 -10L49 5Q48 12 38 12H25Q17 11 16 5Z','#21283b')+stroke('M25 2L32 -5','#596684',3.4));break
  case 2:glasses=bridge+paired(oval(34,0,18,18,'#c0edff2e',line,3.6)+stroke('M15 -3L9 -5',line,3));break
  case 3:glasses=stroke('M46 -4H74','#a62b47',4)+paired(draw('M34 -9C17 -28 1 -6 22 8L34 17L48 5C65 -11 49 -26 34 -9Z','#fa5577',2.5,'#911e45')+stroke('M19 -6Q20 -10 25 -10','#ffb1ca',3));break
  case 4:glasses=bridge+paired(draw('M15 -13H49Q54 -13 54 -8V9Q54 15 48 15H20Q14 14 14 8L11 -10Z','#ffedd528',4,'#3a2b2a'));break
  case 5:glasses=p('M8 -9H112V-1H108V7H104V12H76V7H72V2H68V-3H52V2H48V7H44V12H16V7H12V-1H8Z','#14151a')+[19,29,75,85].map(x=>p(`M${x} -4h5v4h4v4h-5V0h-4Z`,white)).join('');break
  case 6:glasses=draw('M7 -9Q60 -22 113 -9L110 7Q108 15 99 15H80Q72 15 67 9Q60 0 53 9Q48 15 40 15H21Q12 15 10 7Z',line)+
    draw('M13 -6Q60 -15 107 -6L104 6Q102 10 96 10H77L64 1Q60 -2 56 1L43 10H22L16 6Z',blue,1.8,white)+p('M32 -8L45 -9L26 10H20Z','#c7faff');break
  case 7:glasses=bridge+paired(oval(34,0,19,11,'#75394b',line,2.6)+stroke('M24 -3L32 -5','#f89296',3));break
 }
 return g(`translate(${x} ${y}) scale(${sx} ${sy}) translate(-60 0)`,glasses)
}
function sleeveColor(n){
 return [null,'#f9e8cc','#5546a5','#fcfaf5',null,null,'#363b47','#1e705b','#ffb729','#252b3a','#b33845','#f7e6ca'][n]
}
// Draw each garment inside the character's exact torso outline.
function cloth(n){
 const base=sleeveColor(n)
 const shirt=base?rect(-60,-12,120,110,0,base):''
 const buttons=(y,color)=>[0,1,2].map(i=>circle(0,y+i*13,2.1,color)).join('')
 switch(n){
 case 1:return rect(-60,-10,120,110,0,'#2b5995')+stroke('M0 14V78','#142d5f',5)+buttons(25,snow)+rect(-50,64,100,5,0,'#fff7d4')+stroke('M-25 24L-20 37L-15 30L-11 37L-7 24',snow,3)
 case 2:return shirt+circle(0,37,13,'#ffc456')+g('rotate(-25 0 37)',oval(0,37,21,4,'none','#f8afc2',3))+g('translate(23 21) scale(.55)',p(sparkle,white))
 case 3:return shirt+p('M-48 5H48L0 45Z','#1c4684')+stroke('M-36 8L0 37L36 8',snow,3)+draw('M-4 34L-10 57L0 49L10 57L4 34Z','#ef5357',1.6)+circle(0,33,6,'#d34041')
 case 4:return draw('M0 22Q-26 5 -26 19V34Q-25 42 0 29Q25 42 26 34V19Q26 5 0 22Z','#dc4b4e')+oval(0,25,7,7,'#f5705b')
 case 5:return stroke('M-26 7L0 39L26 7','#1c71be',10)+oval(0,42,15,15,'#ffb62c')+oval(0,42,11,11,'#ffda5b')+stroke('M-3 41l3 -4v10','#af630a',3)
 case 6:return shirt+stroke('M-48 12Q-36 22 0 20Q36 22 48 12','#222632',10)+stroke('M0 18V75','#8a98a3',2)+stroke('M-14 18V32M14 18V32',snow,2.5)+stroke('M-23 46L-32 55M23 46L32 55','#191d2b',4)
 case 7:return shirt+rect(-50,28,100,13,0,snow)+rect(-50,52,100,13,0,snow)+p('M-30 12L-11 27L0 16L11 27L30 12Z','#ffe4ac')
 case 8:return shirt+rect(-3,9,6,74,2,'#d8871d')+buttons(24,pen)+paired(g('translate(15 0)',rect(0,42,17,8,2,'#ffe295')),0)+stroke('M-42 9L-20 25L-3 16M42 9L20 25L3 16','#e88c1b',6)
 case 9:return shirt+p('M-19 10L0 65L19 10Z',white)+p('M-10 15L0 20L10 15V26L0 21L-10 26Z',pen)+stroke('M-27 12L-19 25L-24 28L-4 59M27 12L19 25L24 28L4 59','#4d5464',4)+circle(0,65,2,white)
 case 10:return shirt+stroke('M-30 15Q0 28 30 15',snow,4)+stroke('M-10 34H2L-5 52M8 34H20L13 52',snow,5)
 case 11:return shirt+stroke('M-23 8V38M23 8V38','#306ba9',11)+rect(-30,28,60,50,5,'#306ba9')+rect(-55,56,110,26,1,'#306ba9')+paired(circle(23,34,3.1,gold),0)+draw('M-13 40H13V52L0 56L-13 52Z','#4489c6',1.7,'#27557c')
 default:return ''
 }
}
function garment(i,n){
 if(!n)return ''
 return g(['translate(93 109) scale(.97 1.04)','translate(100 105)','translate(101 120) scale(.94 .84)','translate(100 115) scale(1 .98)','translate(100 108)'][i],cloth(n))
}
function dressed(i,raw){
 const f=cleanFit(raw)
 return f.suit?costumed(i,f):figure(i,f)
}
function portrait(i,f,style=0){
 if(f.suit)return suitedPortrait(i,f)
 const id='portrait'+(++clipCount)
 const lift=f.look===3?16:f.look===4||f.look===2||f.look===1||f.look===9?10:0
 const zoom=i===2?.675:style?.80:lift?.76:.88
 const y=i===2?25:style?20:lift+12
 return svg(`<defs><clipPath id="${id}">${circle(60,60,60,white)}</clipPath></defs><g clip-path="url(#${id})">`+
 circle(60,60,60,backdrops[f.bg]||'#9fdae5')+g(`translate(${60-60*zoom} ${y}) scale(${zoom})`,characterFace(i,f,style))+'</g>','0 0 120 120','avatar')
}
function avatarFor(i,raw){return portrait(buddies[i]?i:0,cleanFit(raw))}
function avatar(){return avatarFor(state.buddy,state.fit)}

let trial,category,model
const tabTitles={suit:'Suits',look:'Hats',specs:'Glasses',outfit:'Clothes',bg:'Scenes'}
function swatch(k,n){
 if(k==='suit')return dressed(model,{...trial,suit:n})
 if(k==='bg')return `<i class="material" style="background:${fitBackground({bg:n})}"></i>`
 if(!n)return svg(oval(24,24,17,17,'none','currentColor',3)+stroke('M12 36L36 12','currentColor',3),'0 0 48 48','bare')
 if(k==='look')return svg(hatArt(n,0),['','7 -35 106 80','-7 -42 134 100','5 -41 110 87','0 -40 120 88','-25 -16 170 105','-13 -33 146 96','-11 -29 152 95','-16 -34 152 99','-5 -47 130 86','-10 -34 140 99','-12 -32 144 94'][n])
 if(k==='specs')return svg(glassesArt(n,0),'-5 16 130 85')
 const outline='M-22 10L-44 16L-59 33L-43 45L-33 35V72H33V35L43 45L59 33L44 16L22 10Q0 26 -22 10Z'
 const jacket=n===4||n===5?cloth(n):p(outline,sleeveColor(n))+trimmed(outline,cloth(n))
 return svg(jacket,n===4?'-42 -4 84 58':n===5?'-50 -2 100 68':'-66 -2 132 87')
}
function showTrial(){
 const hero=$('.fitting')
 hero.style.background=fitBackground(trial)
 hero.innerHTML=dressed(model,trial)
 el('fit-name').textContent=buddies[model]
 el('fit-options').textContent=fitTitle(trial)
}
function rack(){
 $('.wearGrid').classList.toggle('suit-grid',category==='suit')
 const replacing=trial.suit&&['outfit','look'].includes(category)
 el('fit-tip').textContent=replacing?'Choosing a piece takes off your suit.':''

 $('.wearTabs').innerHTML=Object.entries(tabTitles).map(([k,name])=>btn(name,'wearTab:'+k,category===k?'on':'','aria-pressed="'+(category===k)+'"')).join('')
 $('.wearGrid').innerHTML=fashion[category].map((label,i)=>btn(swatch(category,i)+`<span>${label}</span>${icon('check','worn')}`,'wear:'+i,'','aria-pressed="'+(!replacing&&trial[category]===i)+'"')).join('')
 $('.wearGrid').scrollTop=0
}
function closet(){
 pop(`<section class="closet">
  <h2>Wardrobe</h2>
  <div class="closet-layout">
   <div class="fit-preview">
    <div class="fitting"></div>
    <div class="fit-selector">
     ${btn(icon('arrow'),'tryBuddy:-1','fit-prev','aria-label="Previous avatar"')}
     <strong id="fit-name"></strong>
     ${btn(icon('arrow'),'tryBuddy:1','fit-next','aria-label="Next avatar"')}
    </div>
    <small id="fit-options" aria-live="polite"></small>
   </div>
   <div class="collection"><div class="wearTabs"></div><small id="fit-tip" role="status"></small><div class="wearGrid"></div></div>
  </div>
  <div class="closet-actions">${link('Reset','wearReset')}${button('Equip outfit','wearEquip','green')}</div>
 </section>`,true)
 showTrial();rack()
}
function wardrobeAction(a,v){
 if(a==='wardrobe'){trial=cleanFit(state.fit);category='suit';model=state.buddy;closet()}
 else if(a==='wearTab'){
  const focus=document.activeElement?.matches('.wearTabs button:focus-visible')
  category=v;rack()
  if(focus)$('.wearTabs .on').focus()
 }else if(a==='wear'){
  if(['look','outfit'].includes(category)){trial.suit=0;el('fit-tip').textContent=''}
  trial[category]=+v
  document.querySelectorAll('.wearGrid button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===+v)))
  showTrial();bounce($('.fitting .mascot'))
 }else if(a==='tryBuddy'){model=(model+Number(v)+buddies.length)%buddies.length;showTrial();if(category==='suit')rack()}
 else if(a==='wearReset'){trial=cleanFit({});model=state.buddy;showTrial();rack()}
 else if(a==='wearEquip'){state.buddy=model;state.fit=cleanFit(trial);save();closePop();render();chime('equip');toast('Outfit equipped!')}
 else return false
 return true
}
