// Keep original indices stable for old backups and shared profiles.
const fashion={
 suit:['No suit','Ducky','Dino','Mecha','Box cat','Bubble tea','Bamboo','Bao bun','Orbit pilot','Signature 1','Signature 2'],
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
function fitTitle(raw,i=state.buddy){
 const f=cleanFit(raw)
 if(f.suit>=9)return collections[i][f.suit-9]
 return Object.entries(f).filter(([k,n])=>n&&k!=='bg'&&(!f.suit||k==='suit'||k==='specs')).map(([k,n])=>fashion[k][n]).join(' · ')||'Classic'
}
function hatArt(n,i){
 const cream='#fff4cd',blue='#2057b8',midnight='#262444'
 if(n===3){
  const [edge,top,root]=[[33,10,21],[35,15,25],[47,35,43],[37,20,29],[39,24,33]][i]
  const left=p('M-4 3C-27 -39 -22 -53 -11 -48Q6 -43 10 1Z','#fff9eb')+stroke('M-10 -34Q-3 -19 1 -4','#ffa1ac',8)
  const right=p('M-9 2C-10 -54 27 -61 39 -28Q44 -8 29 -10L15 -20L7 3Z','#fff9eb')+
   stroke('M0 -6Q1 -23 12 -30','#ff9da9',8)+p('M13 -23C18 -10 36 0 39 -18Q26 -10 22 -28Z','#ffdcda')
  const band=`M13 ${edge}Q30 ${top} 60 ${top}T107 ${edge}`
  return g(`translate(32 ${root})`,left)+g(`translate(85 ${root})`,right)+stroke(band,'#f2598c',9)+
   g(`translate(83 ${root-8})`,p('M0 4C-22 -13 -19 15 0 7C19 15 22 -13 0 4','#ff5471')+circle(0,5,5,'#ffafba'))
 }
 if(n===5){
  const [x,y,band]=[
   [4,49,'M4 48C5 -14 115 -14 116 48'],
   [4,56,'M4 54C8 -7 112 -7 116 54'],
   [4,73,'M4 70V57Q4 32 29 32H91Q116 32 116 57V70'],
   [9,53,'M9 55Q9 18 42 18H78Q111 18 111 55'],
   [11,57,'M11 55C14 8 106 8 109 55']
  ][i]
  const cup=rect(-6,-18,19,38,8,midnight)+rect(-13,-14,18,29,8,'#5061d9')+
   rect(-13,-14,12,26,6,'#8a89ff')+stroke('M-7 -7V4','#57ffea',4)
  return stroke(band,'#323669',13)+stroke(band,'#716bfc',7)+paired(g(`translate(${x} ${y})`,cup))
 }
 let hat=''
 switch(n){
 case 1:
  hat=p('M13 -4Q11 -10 17 -8L40 5L57 -15Q60 -19 63 -15L80 5L103 -8Q109 -10 107 -4L99 22Q61 16 21 22Z','#ffbe16')+
   [16,60,104].map((x,k)=>circle(x,k===1?-15:-6,5,'#ffde43')).join('')+
   p('M20 16Q60 11 100 16L99 25Q60 20 21 25Z','#f98824')+
   stroke('M24 15Q60 10 96 15','#ffdf4a',5)+
   g('translate(60 6) rotate(45)',rect(-8,-8,16,16,4,cream)+rect(-6,-6,12,12,2,'#16aceb')+p('M-5 -5H5L-5 4Z','#82f7ff'))+
   paired(circle(34,9,4,'#fff1a1'));break
 case 2:
  hat=oval(64,-10,14,13,'#fff8e2')+p('M8 27Q10 -7 60 -7T112 27Z','#7255e4')+
   paired(stroke('M37 1Q28 9 28 21M50 -3Q46 4 46 17','#a993ff',5))+
   stroke('M60 -3V18','#aa89ff',5)+
   p('M11 14Q60 5 109 14Q116 15 116 22V27Q116 35 109 34Q60 24 11 34Q4 35 4 27V22Q4 15 11 14Z','#aa91ff')+
   g('translate(68 9) scale(.53)',p(gemstar,'#fff8d9'));break
 case 4:
  hat=p('M22 -14Q20 -20 30 -20Q60 -23 91 -20Q100 -20 98 -14L90 21H30Z',midnight)+
   p('M30 -18Q39 -20 43 -19L45 11H35Z','#49476c')+
   p('M27 3Q60 -1 93 3L90 19H30Z','#ff4160')+
   rect(65,2,18,14,4,'#ffbc2c')+rect(69,5,10,8,2,'#b02a59')+
   p('M12 17Q60 12 108 17Q122 19 109 29Q60 23 11 29Q-2 19 12 17','#434161')+
   stroke('M22 21L40 19','#716b95',3);break
 case 6:
  hat=p('M11 24C15 -6 105 -6 109 24Z','#88db36')+
   paired(circle(32,5,15,'#8cdd3a')+oval(32,4,10,11,white)+oval(34,3,5,7,'#266348')+circle(31,0,2.6,white)+oval(28,18,7,3.5,'#ff9399'))+
   stroke('M48 12Q60 23 72 12','#1f8445',3.8)+
   p('M10 25Q60 15 110 25L115 35Q60 26 5 35Z','#249d52')+
   p('M10 23Q60 13 110 23L118 32Q60 23 2 32Z','#56ca49');break
 case 7:
  hat=p('M7 30Q10 -7 55 -7Q106 -7 111 28Q61 20 7 30Z',blue)+
   p('M35 27Q37 -5 60 -7Q103 -5 106 23Z','#faf4df')+oval(57,-6,7,4,'#eb4556')+
   p('M8 31Q55 13 105 25Q128 29 122 36Q120 40 105 36Q61 26 8 31','#ac293d')+
   p('M8 31Q54 11 105 22Q124 26 123 33Q120 36 104 32Q56 23 8 31','#fa4357')+
   stroke('M61 1L65 13L71 6L76 13L80 1',blue,4);break
 case 8:
  hat=p('M14 19L23 -3Q60 -10 97 -3L106 19L119 31Q60 25 1 31Z','#2d394e')+
   p('M14 15Q60 8 106 15L108 23H12Z','#141f35')+
   p('M10 21Q60 13 110 21L120 33Q60 24 0 33Z','#44526c')+
   stroke('M10 28Q60 21 110 28','#87a2bc',2)+circle(48,7,5,'#fa7053')+
   p('M52 11L61 0L68 8L73 4L81 13Z','#85e7d4');break
 case 9:
  hat=paired(p('M33 -5Q24 -18 8 -17Q10 0 27 1Q24 10 39 9Z','#fffdf1'))+
   oval(60,-7,37,9,'none','#f99726',6)+oval(60,-9,37,8,'none','#ffde3e',5)+
   stroke('M34 -14Q42 -16 54 -16','#fff8b5',3)+g('translate(96 -12)',p(sparkle,white));break
 case 10:
  hat=g('rotate(-8 60 20)',stroke('M63 0L60 -8','#a61b45',6)+p('M8 27C-1 14 22 -3 64 -3Q127 -3 108 26Q61 17 8 27Z','#f6335e')+
   p('M9 26Q64 14 109 22L105 30Q63 22 14 33Z','#bc1e4e')+
   p('M82 21Q96 -2 111 3Q108 23 82 21','#ffdc6c')+stroke('M82 21L100 10','#ffc03e',3)+circle(82,19,5,'#f7edbc'));break
 case 11:
  hat=p('M9 20Q14 -11 60 -11Q106 -11 111 20V29H9Z','#27354d')+
   [24,36,48,60,72,84,96].map(x=>stroke(`M${x} 7V21`,'#445171',4)).join('')+
   p('M10 14Q60 7 110 14Q114 15 114 22V29Q114 34 109 33Q60 24 11 33Q6 34 6 29V22Q6 15 10 14','#45556f')+
   rect(68,13,24,17,4,'#f58c40')+p('M72 26L78 17L81 21L84 17L89 26Z',cream);break
 }
 const wide=[2,6,7,8,10,11].includes(n)
 if(i===2)return g(wide?'translate(-4 16) scale(1.067 1)':'translate(0 22)',hat)
 if(i===3)return g(wide?'translate(-3 2) scale(1.05 1)':'translate(0 6)',hat)
 if(i===4)return g(wide?'translate(6 7) scale(.9)':'translate(4 8) scale(.93)',hat)
 if(i===0&&wide)return g('translate(0 -3)',hat)
 if(i===1&&wide)return g('translate(0 2)',hat)
 return hat
}
function glassesArt(n,i){
 const line='#1d2434'
 const [x,y,gap,w,h]=[[60,49,27,18,18],[60,57,27.5,18,17],[69.5,68.5,23,18,19],[60,50,32,16,14],[60,53,25,17,16]][i]
 // Keep the clear lenses centered on the animated pupils. Half-width and
 // distance to the nose vary independently, especially on the robot.
 const pair=lens=>paired(g(`translate(${-gap} 0)`,lens),0)
 const bridge=(size,color=line,thick=3)=>stroke(`M${size-gap} -2Q0 -7 ${gap-size} -2`,color,thick)
 let glasses
 switch(n){
  case 1:{
   const a=w+2
   glasses=bridge(a-2,line,4)+pair(stroke(`M${-a} -8H${-a-3}`,line,4)+
    p(`M${-a} -10Q0 -14 ${a} -10L${a-3} 5Q${a-4} 13 6 13H-7Q${-a+5} 13 ${-a+3} 5Z`,'#21283b')+
    stroke('M-12 1L-5 -6M-6 6L4 -4','#566483',3));break
  }
  case 2:glasses=bridge(w)+pair(oval(0,0,w,h,'#b4eeff14',line,3.6)+stroke(`M${-w} -4l-5 -1`,line,3.6));break
  case 3:glasses=bridge(17,'#a62b47',4)+pair(g('scale(.95 .95)',draw('M0 -9C-17 -28 -33 -6 -12 8L0 17L14 5C31 -11 15 -26 0 -9Z','#fa5577',2.5,'#911e45')+stroke('M-15 -6Q-14 -10 -9 -10','#ffb1ca',3)));break
  case 4:{
   const frame='#503431',a=w+1
   glasses=bridge(a,frame,4)+pair(
    `<rect x="${-a}" y="${-h}" width="${2*a}" height="${2*h}" rx="8" fill="#fff3dd15" stroke="${frame}" stroke-width="3.6"/>`+
    stroke(`M${-a-3} ${5-h}h4`,frame,4));break
  }
  case 5:glasses=pair(p('M-23 -10H22V-2H18V4H14V9H9V13H-14V9H-18V4H-21V-2H-23Z','#14151a')+
    p('M-14 -5h5V0h5v5h-5V0h-5ZM-3 -5h5V0h5v5H2V0h-5Z',white))+rect(-gap,-10,2*gap,6,0,'#14151a');break
  case 6:glasses=g(`scale(${(gap+w+6)/53} 1) translate(-60 0)`,
    p('M7 -10Q60 -22 113 -10L110 6Q108 15 99 15H80Q72 15 67 9Q60 0 53 9Q48 15 40 15H21Q12 15 10 6Z',line)+
    draw('M13 -6Q60 -15 107 -6L104 5Q103 10 96 10H80Q76 10 71 6Q60 -3 49 6Q44 10 40 10H23Q17 10 16 5Z','#55c6f2',2,white)+
    p('M35 -8L49 -9L30 10H20ZM54 -9H59L41 10H35Z','#c7faff'));break
  case 7:glasses=bridge(w)+pair(oval(0,0,w+1,11,'#75394b',line,2.6)+stroke('M-10 -2L-2 -5','#f89296',3));break
  default:return ''
 }
 return g(`translate(${x} ${y})`,glasses)
}
function sleeveColor(n){
 return [null,'#f9e8cc','#403293','#fcfaf5',null,null,'#293547','#00745b','#ffba23','#25243d','#cc204d','#fff3cb'][n]
}
// Draw each garment inside the character's exact torso outline.
function cloth(n){
 const base=sleeveColor(n)
 // Cover the full tapered body before clipping. The seal flares into its tail
 // well past the width of the flat T-shirt used by the closet preview.
 const panel=color=>rect(-88,-32,176,140,0,color)
 const shirt=base?panel(base):''
 const both=art=>paired(art,0)
 const buttons=(y,color)=>[0,1,2].map(i=>circle(0,y+i*13,2.3,color)).join('')
 const trim=(y,size,color)=>stroke(`M-80 ${y-9}Q0 ${y+9} 80 ${y-9}`,color,size)
 const neck=(color,size=5)=>stroke('M-34 1Q0 34 34 1',color,size)
 switch(n){
 case 1:return panel('#1e5dba')+both(p('M-35 -5L-29 24L-35 77H-88V-5Z',base))+
   neck('#163e7d',9)+neck(base,4)+stroke('M0 17V78','#103d7a',5)+buttons(26,snow)+
   trim(64,10,'#153f84')+trim(64,4,base)+stroke('M-23 28L-19 43L-14 36L-10 43L-7 28','#ffca37',4)+
   g('translate(10 27) scale(.37)',p(gemstar,white))
 case 2:return shirt+neck('#7661ed',7)+trim(65,6,'#7156ed')+
   g('rotate(-23 0 39)',circle(0,39,17,'#ff8235')+circle(0,37,15,'#ffc641')+
   oval(0,39,28,7,'none','#eabadb',5)+p('M-16 35Q0 23 16 35Z','#ffcd41'))+
   g('translate(20 24)',p(sparkle,white))+g('translate(-21 53) scale(.7)',p(sparkle,'#92dbff'))
 case 3:return shirt+p('M-57 -3H57L0 46Z','#1c4684')+stroke('M-43 1L0 38L43 1',snow,3)+
   trim(64,5,'#275991')+both(p('M0 33L-5 35L-13 56L-3 52L0 45Z','#f04d55'))+rect(-6,29,12,11,4,'#c43449')
 case 4:return both(p('M0 26L-15 18Q-26 23 -17 42L-5 49L3 30Z','#b21a3f')+p('M0 21C-24 5 -31 9 -29 25C-30 40 -23 44 0 29Z','#ff3a62')+
   p('M-4 22L-16 19Q-22 26 -4 28Z','#bb3047'))+rect(-7,18,14,15,5,'#ff795f')
 case 5:return both(stroke('M-29 0L0 39','#1563d3',14)+stroke('M-32 0L-4 37','#4da7ef',3))+
   circle(0,42,18,'#e88924')+circle(0,40,16,'#ffcc29')+oval(0,40,12,12,'none','#ffed87',3)+stroke('M-3 39l4 -4v12M-3 47h8','#ba700b',3)+g('translate(11 31) scale(.55)',p(sparkle,white))
 case 6:return shirt+stroke('M-47 4Q0 42 47 4','#141b35',12)+stroke('M-38 7Q0 39 38 7','#42c2cf',5)+stroke('M0 22V82','#79b1c5',3)+
   rect(-3,21,6,9,2,'#c2c9d5')+both(stroke('M-13 21V36',snow,2.5)+circle(-13,36,2.2,snow)+
   p('M-3 44H-19Q-20 52 -29 56V63H-3Z','#121e31'))+trim(69,6,'#146a82')+stroke('M15 35L21 29L27 35','#85f3e7',4)
 case 7:return shirt+trim(35,15,snow)+trim(59,15,snow)+trim(35,4,'#ffd35b')+trim(59,4,'#ffd35b')+p('M-36 1L-14 27L0 17L14 27L36 1Z','#ffdfa8')+circle(0,23,2,snow)
 case 8:return shirt+trim(61,6,'#ffef8e')+rect(-3,9,6,74,2,'#dc801e')+buttons(27,'#72462f')+
   both(rect(-25,44,17,10,3,'#dc801e')+rect(-25,42,17,8,2,'#ffdf8a')+circle(-16.5,46,1.6,'#cc7323')+
    p('M-41 0Q-38 15 -16 25L0 16V0Z','#e8881a')+p('M-41 0Q-38 10 -16 20L0 12V0Z','#ffcc4c'))
 case 9:return shirt+p('M-19 5L0 56L19 5Z',snow)+both(p('M-30 6L-19 23L-26 27L0 59L-18 5Z','#4d506e')+
   p('M0 23L-11 18Q-15 25 -11 32L0 27Z','#ee335a'))+circle(0,25,4,'#aa1742')+circle(0,63,2.3,snow)
 case 10:return shirt+both(p('M-30 -2L-27 64H-36L-49 -2Z','#951345'))+neck('#851139',11)+neck(snow,5)+
   [-15,3].map(x=>g(`translate(${x} 0)`,stroke('M0 29H12L5 53',snow,6))).join('')+trim(67,4,snow)
 case 11:return shirt+trim(19,4,'#f5ba55')+both(stroke('M-25 -2L-21 35','#306ba9',13))+
   rect(-29,28,58,50,5,'#306ba9')+p('M-88 35Q0 66 88 35V104H-88Z','#306ba9')+
   both(circle(21,34,4,'#20588a')+circle(21,33,3.2,gold))+
   p('M-13 41H13V53Q0 64 -13 53Z','#1f527f')+p('M-13 40H13V51Q0 62 -13 51Z','#498ecb')+g('translate(-6 41) scale(.265)',p(gemstar,'#ffe677'))
 default:return ''
 }
}
function dressed(i,raw){
 const f=cleanFit(raw)
 if(f.suit>=9)return coachArt(i,f.suit-8)
 if(f.suit)return costumed(i,f)
 if(i<5)return figure(i,f)
 if(i<8)return guestCoach(i,0,f)
 return svg(ground+rosterArt(i,0,f),avatarFrame(f.look),'mascot figure-'+i)
}
function portrait(i,f,style=0){
 if(f.suit>=9)return portrait(i,{bg:f.bg},f.suit-8)
 if(f.suit)return suitedPortrait(i,f)
 if(i>=8)return coachPortrait(i,style,f)
 const id='portrait'+(++clipCount)
 const lift=f.look===3?26:f.look?13:0
 // Frame the raised ears, spinning propeller and gills within the circular portrait.
 const frames=[[84,.61,7],[87,.58,14],[99,.60,12],[100,.61,9],[85,.59,15],[100,.625,9],[90,.58,13],[86,.69,9]]
 const [center,scale,top]=style&&![1,2,6].includes(i)?[100,.64,6]:frames[i]
 const z=scale-lift*.002
 const y=top+lift
 const pose=style?signaturePose(i,style):i<5?mainPose(i,f):guestPose(i,f)
 return svg(`<defs><clipPath id="${id}">${circle(60,60,60,white)}</clipPath></defs><g clip-path="url(#${id})">`+
  circle(60,60,60,backdrops[f.bg]||'#9fdae5')+g(`translate(${60-center*z} ${y}) scale(${z})`,pose)+'</g>','0 0 120 120','avatar')
}
function avatarFor(i,raw){return portrait(buddies[i]?i:0,cleanFit(raw))}
function avatar(){return avatarFor(state.buddy,state.fit)}

let trial,category,model
const tabTitles={buddy:'Avatar',suit:'Suits',look:'Hats',specs:'Glasses',outfit:'Clothes',bg:'Scenes'}
function swatch(k,n){
 if(k==='buddy')return coachArt(n,0)
 if(k==='suit')return dressed(model,{...trial,suit:n})
 if(k==='bg')return `<i class="material" style="background:${fitBackground({bg:n})}"></i>`
 if(!n)return svg(oval(24,24,17,17,'none','currentColor',3)+stroke('M12 36L36 12','currentColor',3),'0 0 48 48','bare')
 if(k==='look')return svg(hatArt(n,0),['','2 -35 116 80','-7 -42 134 100','-4 -40 134 90','0 -40 120 88','-25 -16 170 105','-13 -33 146 96','-11 -29 152 95','-16 -34 152 99','-9 -53 138 92','-10 -34 140 99','-12 -32 144 94'][n])
 if(k==='specs')return svg(glassesArt(n,0),'-5 16 130 85')
 const outline='M-22 10L-44 16L-59 33L-43 45L-33 35V72H33V35L43 45L59 33L44 16L22 10Q0 26 -22 10Z'
 const jacket=n===4||n===5?cloth(n):p(outline,sleeveColor(n))+trimmed(outline,cloth(n))
 return svg(jacket,n===4?'-42 -4 84 58':n===5?'-50 -2 100 68':'-66 -2 132 87')
}
function showTrial(direction=0){
 const hero=$('.fitting')
 hero.style.background=fitBackground(trial)
 hero.innerHTML=dressed(model,trial)
 el('fit-name').textContent=buddies[model]
 el('fit-options').textContent=fitTitle(trial,model)
 if(direction&&!preferStill.matches){
  hero.firstElementChild.animate([
   {translate:Math.sign(direction)*22+'px 0',opacity:.55},
   {translate:'0 0',opacity:1}
  ],{duration:210,easing:'cubic-bezier(.2,.75,.27,1)'})
 }
}
// Keep the current row in frame after rotating a phone or resizing the dialog.
function trackPickerSize(panel,item){
 const reveal=()=>{
  const row=panel.querySelector(item)
  if(!row||!row.offsetHeight||!panel.clientHeight)return
  if(row.offsetTop<panel.scrollTop+4)panel.scrollTop=row.offsetTop-7
  else if(row.offsetTop+row.offsetHeight+6>panel.scrollTop+panel.clientHeight){
   panel.scrollTop=row.offsetTop+row.offsetHeight+6-panel.clientHeight
  }
 }
 if(!window.ResizeObserver)return reveal
 const watcher=new ResizeObserver(()=>{
  if(!panel.isConnected||!modal.open){watcher.disconnect();return}
  reveal()
 })
 watcher.observe(panel)
 return reveal
}
function rack(){
 const grid=$('.wearGrid')
 grid.classList.toggle('suit-grid',category==='suit')
 grid.dataset.category=category
 grid.setAttribute('aria-label',tabTitles[category])
 const replacing=trial.suit&&(['outfit','look'].includes(category)||(trial.suit>=9&&category==='specs'))
 el('fit-tip').textContent=replacing?'This will replace your suit.':category==='buddy'?'Choose your avatar. Your coach stays the same.':''
 $('.wearTabs').innerHTML=Object.entries(tabTitles).map(([k,name])=>btn(name,'wearTab:'+k,category===k?'on':'','aria-pressed="'+(category===k)+'"')).join('')
 const items=category==='buddy'?buddies:category==='suit'?[...fashion.suit.slice(0,9),...collections[model]]:fashion[category]
 const order=category==='suit'?[0,9,10,1,2,3,4,5,6,7,8]:items.map((_,i)=>i)
 grid.innerHTML=order.map(i=>btn(swatch(category,i)+`<span>${items[i]}</span>${icon('check','worn')}`,'wear:'+i,'','aria-pressed="'+(!replacing&&(category==='buddy'?model:trial[category])===i)+'"')).join('')
 grid.scrollTop=0
 const active=grid.querySelector('[aria-pressed=true]')
 if(active)grid.scrollTop=Math.max(0,active.offsetTop+active.offsetHeight+6-grid.clientHeight)
}
function changeModel(direction){
 model=(model+direction+buddies.length)%buddies.length
 showTrial(direction)
 // Keep the scroller and focused tile intact as the model changes.
 if(category==='suit')$('.wearGrid').querySelectorAll('button').forEach(tile=>{
  const i=Number(tile.dataset.act.split(':')[1])
  tile.querySelector('.mascot').outerHTML=swatch('suit',i)
  if(i>=9)tile.querySelector('span').textContent=collections[model][i-9]
 })
 if(category==='buddy')markWear(model,true)
}
function markWear(n,reveal=false){
 document.querySelectorAll('.wearGrid button').forEach(tile=>{
  const active=tile.dataset.act==='wear:'+n
  tile.setAttribute('aria-pressed',String(active))
  if(active&&reveal)tile.scrollIntoView({block:'nearest',inline:'nearest'})
 })
}
function closet(){
 pop(`<section class="closet" aria-labelledby="closet-title">
  <h2 id="closet-title">Wardrobe</h2>
  <div class="closet-layout">
   <div class="fit-preview">
    <div class="fitting"></div>
    <div class="fit-selector">
     ${btn(icon('arrow'),'tryBuddy:-1','fit-prev','aria-label="Previous avatar"')}
     <strong id="fit-name" aria-live="polite"></strong>
     ${btn(icon('arrow'),'tryBuddy:1','fit-next','aria-label="Next avatar"')}
    </div>
    <small id="fit-options" aria-live="polite"></small>
   </div>
   <div class="collection"><div class="wearTabs" role="group" aria-label="Categories"></div><small id="fit-tip" role="status"></small><div class="wearGrid" role="group"></div></div>
  </div>
  <div class="closet-actions">${link('Reset','wearReset')}${button('Equip outfit','wearEquip','green')}</div>
 </section>`,true)
 showTrial();rack()
 trackPickerSize($('.wearGrid'),'button[aria-pressed=true]')
 const hero=$('.fitting')
 let start
 hero.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  start=e
  hero.setPointerCapture(e.pointerId)
 }
 hero.onlostpointercapture=()=>{start=null}
 hero.onpointerup=e=>{
  if(start?.pointerId!==e.pointerId)return
  const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY
  if(Math.abs(dx)>Math.max(32,Math.abs(dy)*1.5)){changeModel(dx<0?1:-1);chime('switch')}
  else if(Math.hypot(dx,dy)<8)bounce(hero.firstElementChild)
  start=null
 }
}
function wardrobeAction(a,v){
 if(a==='wardrobe'){trial=cleanFit(state.fit);category='suit';model=state.buddy;closet()}
 else if(a==='wearTab'){
  if(category===v)return true
  const focus=document.activeElement?.matches('.wearTabs button:focus-visible')
  category=v;rack()
  if(focus)$('.wearTabs .on').focus({preventScroll:true})
 }else if(a==='wear'){
  if(category==='buddy'){changeModel(+v-model);return true}
  if(['look','outfit'].includes(category)||(category==='specs'&&trial.suit>=9))trial.suit=0
  trial[category]=+v
  markWear(+v)
  showTrial();bounce($('.fitting .mascot'))
 }else if(a==='tryBuddy')changeModel(Number(v))
 else if(a==='wearReset'){trial=cleanFit({});model=state.buddy;showTrial();rack()}
 else if(a==='wearEquip'){state.buddy=model;state.fit=cleanFit(trial);save();closePop();render();chime('equip');toast('Outfit equipped!')}
 else return false
 return true
}
