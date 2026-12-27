// Avatar and teacher share artwork, but never their saved outfits.
const coaches=['Seal','Red panda','Togif','Capybara','Dragon','Penguin','Axolotl','Ghost',...extendedRoster.map(row=>row[0])]
const buddies=coaches
const coachNames=['Bao','Maple','Togif','Bean','Jade','Pip','Mochi','Boo',...extendedRoster.map(row=>row[1])]
const coachName=()=>coachNames[state.coach]||'Bao'
const pen='#202333',snow='#fffcf2'
const draw=(d,fill,w,line)=>line?`<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round"/>`:p(d,fill)
const oval=(x,y,rx,ry,fill,border='none',width=2.6)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${border}" stroke-width="${width}"/>`
const paired=(art,around=60)=>art+g(`translate(${around*2} 0) scale(-1 1)`,art)
const eyes=art=>`<g class="eyes">${art}</g>`
const lips=art=>`<g class="mouth">${art}</g>`
const wavePaw=art=>`<g class="paw">${art}</g>`
let clipCount=0
function trimmed(shape,art){
 const id='cut'+(++clipCount)
 return `<defs><clipPath id="${id}">${p(shape,white)}</clipPath></defs><g clip-path="url(#${id})">${art}</g>`
}

// Place each iris inside its own sclera. Glints follow the gaze, including in profile crops.
function glance(x,y,colour,w,h,dx=1,dy=1,pose='',radius=w*.5){
 const lid=(cx,side)=>{
  if((pose==='wink'&&side===1)||pose==='laugh')return stroke(`M${cx-8} ${y+3}q8 -13 16 0`,colour,5)
  const iw=w*.61,ih=h*.72
  const ix=cx+dx-side*.9-iw/2,iy=y+dy-ih/2
  const globe=rect(cx-w/2,y-h/2,w,h,radius,white)
  const pupil=rect(ix,iy,iw,ih,iw*.5,colour)+(pose==='focused'?'':circle(ix+iw*.12,iy+ih*.22,w*.156,white))
  const content=globe+pupil
  if(pose==='focused'){
   const l=side<0?-6:2,r=side<0?2:-6
   return trimmed(`M${cx-w/2} ${y+l}Q${cx} ${y-5} ${cx+w/2} ${y+r}v28h-${w}Z`,content)
  }
  return content
 }
 return lid(x,-1)+lid(120-x,1)
}

const sealInk='#193855'
function face(dark=false,smile=false,style=0){
 const ice=dark?'#8badc8':'#d2efff',blue=dark?'#6393b5':'#99d2f5'
 const head=p('M1 62C1 42 13 12 46 8Q41 6 40 1Q49 -2 57 4Q60 -1 71 -1Q72 2 69 8C103 11 119 36 119 62Q119 96 61 96C19 96 1 84 1 62Z',ice)
 const spot=paired(g('rotate(-30 22 32)',oval(18,34,5,3,blue)+circle(29,31,3,blue)))
 const grin=p('M42 62H78C79 94 42 94 42 62',sealInk)+p('M48 80Q58 69 72 79Q61 92 48 80','#fa7489')
 const muzzle=paired(oval(49,61,14,11,'#f9feff')+circle(43,61,1.5,blue)+circle(48,65,1.5,blue))
 const nose=p('M51 52C51 46 69 46 69 52Q68 57 61 59Q55 59 51 52Z',sealInk)
 const fluffs=paired(stroke('M26 66L5 62M24 72L9 76','#6faace',3.4)+oval(25,60,9,4,'#ff9298'))
 const eye=(x,s)=>{
  if(smile||style===2&&s>0)return stroke(`M${x-10} 48q10 -16 20 0`,sealInk,6)
  return g('translate('+x+' 44)',oval(0,0,14,16,white)+
   g('translate('+(style===2?-2:style===1?-s:2-s)+' '+(style===1?2:-1)+')',oval(0,0,10.5,13.4,sealInk)+circle(-5,-6.5,4.9,white)))
 }
 return head+spot+eyes(eye(31,-1)+eye(89,1))+fluffs+lips(grin)+muzzle+nose
}

function pandaFace(hats=0,style=0){
 const fur='#ff7834',rust='#ce482b',cream='#fff1cf',cocoa='#532d36'
 const ear=p('M5 43Q-3 7 7 1Q14 -4 44 17L32 42Z',cream)+p('M12 34Q7 12 12 10Q18 8 34 23Z',cocoa)
 const head=p('M3 53C4 25 28 10 59 11Q114 10 117 53Q120 78 100 85Q80 96 60 96Q30 96 13 82Q0 71 3 53Z',fur)
 const mask=paired(p('M17 52Q19 23 39 35Q51 42 51 60L39 75L16 70Z',rust)+
  p('M3 65Q14 71 26 65L19 60Q37 68 47 62Q53 59 60 61V96Q14 97 3 65Z',cream))
 const brows=paired(g('rotate(-12 35 32)',rect(22,29,22,9,5,cream)))
 const eye=style===1?paired(stroke('M23 56Q32 43 42 56',cocoa,5)):
  glance(33,54,cocoa,27,29,style===2?3:-2,style===2?3:1)
 const smile=p('M45 72Q61 76 77 71C74 87 50 92 45 72',cocoa)+p('M52 82Q61 75 70 82Q61 89 52 82','#ff7b79')
 return ([2,6,7,8,10,11].includes(hats)?'':paired(ear))+head+mask+brows+eyes(eye)+
  lips(smile)+p('M52 64Q52 60 60 60T68 64Q67 68 60 69Q54 68 52 64',cocoa)
}

function capyFace(hide,style=0){
 const sand='#e59e56',coffee='#563035',mocha='#ab5a34'
 const ear=oval(21,30,11,13,mocha)+circle(21,30,6,coffee)
 const orange=p('M55 10Q38 17 34 1Q53 -4 55 10','#58ac4a')+oval(62,10,16,13,'#ff8a21')+
  oval(62,7,15,10,'#ffb31e')+stroke('M53 6L57 4','#ffe878',3)
 const head=p('M4 69C-1 28 21 18 56 18H73Q113 16 116 63Q122 97 66 97H46Q5 97 4 69',sand)
 const muzzle=p('M33 75Q30 46 60 46Q90 46 87 75Q87 89 60 89Q35 89 33 75','#b86837')
 const nose=paired(g('rotate(-21 51 59)',oval(51,59,3.5,6,coffee)))
 const mouth=stroke('M46 74Q53 79 60 73Q67 79 74 74',coffee,4)
 const eye=style===1?paired(stroke('M16 49Q23 55 31 49',coffee,4.5)):
  style===2?glance(25,50,coffee,21,24,-2,2,'wink'):paired(rect(15,49,19,5,2.5,coffee))
 return paired(ear)+head+(hide?'':scope('citrus',orange))+eyes(eye)+paired(oval(21,61,8,4,'#fa815e'))+muzzle+nose+lips(mouth)
}

function dragonFace(hat=0,style=0){
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const deep='#008e89', jade='#2ed7b0', mint='#78edc8', eyeInk='#123b4c'
 const horn=stroke('M40 34Q27 23 27 6M29 19L18 14','#ffac27',9)+stroke('M40 31Q27 22 27 5M30 17L18 12','#ffda53',8)
 const ear=p('M31 44C5 48 1 24 5 24Q22 24 31 36Z',deep)+p('M25 40Q15 40 10 30Q20 31 25 40',mint)
 const mane=p('M24 53Q14 61 6 56C3 67 13 74 17 74L10 79Q20 91 34 88Q47 99 60 97V49Z',deep)
 const head=p('M16 60Q16 22 60 22Q104 22 104 60C117 81 89 93 60 93C31 93 3 81 16 60Z',jade)
 const tuft=p('M39 29Q48 23 42 15Q49 13 54 19Q56 8 69 7Q63 14 66 20Q70 14 80 16Q72 21 78 30Q66 37 60 44Q50 32 39 29Z',deep)
 const eye=glance(35,53,eyeInk,23,27,style===1?-2:2,style===1?2:0,style===2?'wink':'')
 const cheek=rect(21,65,13,6,3,'#ff9794')+circle(21,60,1.8,mint)+circle(25,56,1.6,mint)
 const muzzle=p('M35 76C35 62 45 58 60 58C75 58 85 62 85 76Q85 98 60 98Q35 98 35 76Z','#fff1bb')
 const mouth=`<g class="mouth">${p('M47 77Q60 80 73 77C72 96 48 96 47 77',eyeInk)+p('M52 88Q60 81 68 88Q60 94 52 88','#ff7972')+pair(p('M48 77L54 78Q51 87 48 77',white))}</g>`
 const whisk=stroke('M41 75C27 82 18 64 7 74','#fff1bb',3)
 return pair((hat?'':horn)+ear+mane)+head+(hat?'':tuft)+pair(cheek)+muzzle+pair(whisk+g('rotate(-20 52 69)',rect(50,66,4,6,2,deep)))+mouth+eyes(eye)
}

const scope=(name,html)=>`<g class="${name}">${html}</g>`
// Keep expressions anchored to the eyes, even inside a tilted head.
function reaction(i){
 const [x,y,ink]=[[33,49,sealInk],[33,58,'#4d2936'],[47,69,'#142937'],[27,52,'#684539'],[35,54,'#123b4c'],[38,60,'#193451'],[37,59,'#542742'],[39,50,'#50388f']][i]
 return eyeReactions(x,y,ink,i===2?70:60)
}
function eyeReactions(x,y,ink,center){
 const arc=(d,w)=>paired(g('translate('+x+' '+y+')',stroke(d,ink,w)),center)
 return scope('joyEyes',arc('M-8 3Q0 -11 8 3',5.5))+scope('softEyes',arc('M-7 3Q0 6 7 0',4.5))
}
const toePair=(color)=>paired(rect(62,166,33,29,14,color),100)
const ground=rect(33,192,134,8,4,'#162e492c')
function propeller(){
 const hot=p('M60 -10Q23 -1 18 -9Q14 -22 35 -18Q52 -15 60 -10','#ff583c')+
  p('M60 -10Q47 -6 35 -6Q29 -13 37 -17Q53 -14 60 -10','#ffb100')
 const cool=p('M60 -10Q93 -25 102 -17Q109 -9 98 -6Q82 -3 60 -10','#a966ff')+
  p('M60 -10Q72 -16 86 -18Q93 -14 86 -6Q73 -7 60 -10','#20c7ee')
 return rect(56,-11,8,17,4,'#24528e')+scope('botRotor',hot+cool)+rect(53,-17,14,13,5,'#20507b')
}
function togifCap(){
 const panels=p('M2 47C5 18 25 1 58 1S107 17 114 42Z','#ff5640')+
  p('M29 43Q30 1 60 1Q103 1 114 42Z','#85de27')+
  p('M65 1Q105 2 114 39L90 38Q87 12 65 1','#ffcf18')
 const brim=p('M3 47Q23 31 80 31Q121 31 127 42Q129 50 114 50Q49 42 3 47','#1869bb')+
  p('M2 47Q19 27 76 27C103 27 130 33 127 42Q126 45 112 44Q52 36 2 47','#168af4')
 return panels+brim+propeller()
}
function togifHead(hat=0,style=0){
 const blue='#61c7ff',ink='#183655'
 const side=rect(2,35,109,82,21,'#2e96e3')
 const panel=rect(22,35,95,82,19,blue)
 const cap=!hat?togifCap():''
 const gaze=eyes(g('translate(10 0)',glance(37,68,ink,30,34,style===2?3:style===1?-3:2,style===1?-2:0,style===2?'focused':'',9)))
 const cheeks=rect(29,85,12,5,3,'#27aaf2')+rect(97,85,12,5,3,'#27aaf2')
 const smile=scope('mouth robotMouth',p('M56 91Q70 93 84 91Q86 91 85 95Q82 106 70 106Q58 106 55 95Q54 91 56 91',ink)+
  p('M61 103Q70 95 79 103Q70 110 61 103','#ff7379'))
 return side+panel+cap+gaze+cheeks+smile
}
function characterFace(i,wear={},style=0){
 const hats=wear.look||0,specs=wear.specs||0
 const base=[()=>face(false,false,style),()=>pandaFace(hats,style),()=>togifHead(hats||style,style),()=>capyFace(!!(hats||style),style),()=>dragonFace(hats,style),()=>penguinHead(style),()=>axolotlHead(style),()=>ghostHead(style)][i]()
 const head=specs&&![2,4].includes(specs)?'<g class="covered">'+base+'</g>':base
 return head+reaction(i)+coachBadge(i,style)+(hats?hatArt(hats,i):'')+(specs?glassesArt(specs,i):'')
}
function playerTail(i){
 if(i===0){
  return p('M114 163Q158 178 169 144C158 123 173 108 187 111Q197 116 184 141C207 129 207 150 195 157Q184 165 172 157Q153 187 117 187Z','#bfddec')+p('M170 145Q160 117 180 111Q200 107 186 132Q179 140 170 145M175 150Q193 133 200 141Q207 151 188 152Q180 152 175 150','#f4fbff')
 }
 if(i===1){
  const edge='M104 159C137 158 151 153 154 122C156 99 187 97 193 119Q203 186 110 185Z'
  return p(edge,'#f6863f')+trimmed(edge,p('M148 109Q162 131 201 127L201 92H150Z','#ffedcc')+p('M145 124Q172 151 197 145L193 159Q164 161 141 139ZM130 149Q151 158 154 182L138 187Q139 168 119 153Z','#c75c30'))
 }
 if(i===4)return p('M103 161Q164 179 176 134L187 141Q181 190 103 183Z','#1da987')+p('M175 146Q148 128 163 108L171 118Q174 97 185 94Q184 111 192 116L198 110Q203 131 182 146Z','#ffa82f')+p('M176 139Q166 132 170 123L177 128L182 116L188 133L181 141Z','#ffdc52')
 return ''
}
function sealBody(){
 const d='M68 99Q43 111 42 151C40 187 69 191 100 191Q145 193 170 165Q144 165 141 140Q138 109 123 99Z'
 return p(d,'#e1f1fa')+trimmed(d,oval(90,144,47,40,white)+p('M25 169Q111 192 178 158L181 199H18Z','#143d5e18'))
}
// Each pose has its own center of gravity. Keep the shirt, head and hands in
// that local coordinate system so a learner can still mix hats and glasses.
function tailored(f,path,transform){
 return f.outfit?trimmed(path,g(transform,cloth(f.outfit))):''
}
function mainPose(i,fit){
 const head=t=>g(t,scope('headMotion',characterFace(i,fit)))
 const tee=sleeveColor(fit.outfit)
 if(i===0){
  // A harp seal shooting up from a dive, with a swept, continuous back.
  const torso='M31 87Q24 137 62 165C96 190 145 166 167 134Q150 138 140 122Q131 107 137 90Z'
  const back=p(torso,'#a2d6f6')+trimmed(torso,oval(73,118,60,62,'#f9feff'))+
   tailored(fit,'M31 87Q24 137 62 165Q104 194 142 162L130 88Z','translate(82 102) scale(1.12 1.05)')
  const tail=p('M118 149Q168 144 163 98Q150 70 167 55Q185 46 181 82Q197 55 203 78Q209 104 179 109Q177 148 129 168Z','#a2d6f6')+
   p('M169 101Q150 60 172 54Q185 53 181 81Q195 57 202 75Q208 97 169 101','#d8f3ff')
  const fin=p('M98 115Q109 108 127 118Q154 136 183 122C186 148 142 164 104 143Q84 128 98 115Z','#8ac7f0')+
   p('M98 115Q109 108 127 118Q154 136 183 122Q174 150 120 144C93 141 85 122 98 115','#d0eeff')
  const left=p('M40 114Q19 119 9 99C-7 113 3 166 49 147Z','#b2dcf8')
  const water=stroke('M31 179L20 173M44 172L38 159M143 178L151 167','#36b7f2',7)+circle(168,178,4,'#83deff')
  return scope('surfDroplets',water)+scope('surfRise',scope('diveTail',tail)+left+back+
   head(fit.look?'translate(16 11) rotate(-6 70 82) scale(1.13)':'translate(7 5) rotate(-13 80 82) scale(1.23)')+scope('surfFin',fin))
 }
 if(i===1){
  // Maple peeks over her curled brush.
  const brush='M168 76C198 87 207 130 186 162C161 202 86 193 47 186C25 181 8 163 15 147C25 120 82 137 119 128C146 121 124 80 168 76Z'
  const stripes=p('M9 119L52 119Q26 156 63 198H9ZM87 121Q64 166 99 198H121Q91 156 114 122ZM140 115Q132 152 180 184L197 166Q151 143 156 99Z','#ffb451')+
   p('M117 71Q116 118 203 111V62Z','#fff1ce')
  const body=rect(43,85,112,87,42,'#5a3036')+tailored(fit,'M42 92H153V165Q100 189 42 163Z','translate(97 110) scale(1 .69)')
  const feet=paired(oval(67,174,20,17,'#5c3038'),100)
  const paw=oval(57,135,17,16,'#46232d')+oval(57,131,17,15,'#6b3532')+
   stroke('M52 137L52 144M62 136L62 144','#5b2b33',3)
  return feet+body+scope('peekOver',head(fit.outfit?'translate(23 6) rotate(-6 70 62) scale(1.17)':'translate(17 9) rotate(-8 70 62) scale(1.26)'))+
   scope('brushCurl',g(fit.outfit?'translate(0 89) scale(1 .54)':'translate(0 5) scale(1 .975)',p(brush,'#ff6d26')+trimmed(brush,stripes)))+
   g(fit.outfit?'translate(-17 20)':'translate(0 0)',paw+g(fit.outfit?'translate(109 -3) rotate(-14 57 132)':'translate(75 -4) rotate(-14 57 132)',paw))
 }
 if(i===2){
  const shell='M55 107Q55 95 66 95H128Q141 95 141 108V149Q141 164 125 164H69Q55 164 55 149Z'
  const chest=p(shell,'#168bd3')+rect(70,108,71,52,13,'#58c7ff')+
   (fit.outfit?'':rect(89,128,36,17,7,'#2080bb')+rect(93,132,19,9,3,'#aaff73')+rect(116,132,5,9,2,'#aaff73'))+
   tailored(fit,shell,'translate(101 111) scale(.91 .74)')
  const boots=stroke('M73 146L45 159M118 148L133 172','#1784c6',20)+
   g('rotate(26 46 161)',rect(25,147,38,28,12,'#289de4')+rect(25,147,10,28,5,'#88deff'))+
   g('rotate(-18 145 169)',rect(122,156,45,27,12,'#269ce8')+rect(122,175,45,9,5,'#85e5ff'))
  const right=stroke('M133 123Q174 126 181 86',tee||'#209dec',22)+rect(167,66,32,35,13,'#67d2ff')+rect(161,73,14,18,7,'#67d2ff')
  const left=stroke('M73 117Q46 147 28 146',tee||'#209dec',23)+rect(7,129,34,35,14,'#58c7ff')+circle(30,132,8,'#58c7ff')
  return scope('takeOff',g('rotate(-8 100 108)',scope('botSprint',boots)+scope('botSalute',right)+chest+left+
   head(fit.outfit?'translate(20 21) rotate(3 60 65) scale(1.04 .82)':'translate(16 25) rotate(3 60 65) scale(1.09 .87)')))
 }
 if(i===3){
  const loaf='M21 113Q24 74 77 72H122Q188 72 191 138Q193 182 143 182H62Q1 182 21 113Z'
  const toes=rect(28,164,34,26,13,'#713935')+rect(84,167,33,23,12,'#824138')+rect(149,161,28,28,14,'#824138')
  const flank=p(loaf,'#c67138')+oval(140,115,29,22,'#dc8642')+
   g('rotate(32 155 116)',rect(144,110,21,7,3.5,'#f0af57')+circle(172,114,4,'#ed9c49'))
  const tummy=p('M19 128Q21 181 77 181Q130 181 133 122Z','#ffbd6b')+
   tailored(fit,'M20 98H144Q168 168 117 182H54Q8 182 20 98','translate(81 119) scale(1.38 .85)')
  const arms=paired(g('rotate(-22 38 146)',rect(27,134,24,38,12,tee||'#de8543')),78)
  return toes+scope('loafRest',flank+tummy+arms+head(fit.look?'translate(9 13) scale(1.22)':fit.outfit?'translate(2 6) scale(1.3 1.25)':'translate(2 14) scale(1.3 1.35)'))
 }
 const curl='M27 118C17 168 90 194 139 174C173 160 155 107 176 109Q186 111 182 129C199 121 205 87 177 79C140 65 122 105 123 118C126 155 67 137 94 87Z'
 const scales=p('M145 94Q155 70 145 61Q159 59 167 66Q173 50 191 52L186 70L201 69Q200 91 189 98Z','#ffb32c')
 const body=p(curl,'#00b28c')+trimmed(curl,p('M20 101Q72 175 143 122Q128 223 43 184Z','#ffe9a6')+
   stroke('M59 147L57 159M81 148L85 180M104 147L115 176','#f7c358',5))
 const scarf=tailored(fit,'M24 85Q11 148 54 164Q118 196 130 122L118 90Z','translate(79 103) scale(1 .9)')
 const paw=p('M51 109Q30 108 23 139Q26 150 44 139L55 122Z',tee||'#079d83')+oval(33,141,14,10,'#15dba4')
 const clouds=p('M13 186Q3 185 5 177Q7 169 18 170C17 148 52 148 53 171Q72 164 78 181Q80 188 70 188Z','#b5e9fa')+
  p('M111 191Q103 191 105 181Q108 172 127 174C134 145 166 144 171 169C201 165 206 190 190 190Z','#e1f9ff')
 return scope('skyRide',scales+body+scarf+paw+head(fit.look?'translate(11 8) rotate(-5 70 70) scale(1.19)':'translate(0 3) rotate(-9 70 70) scale(1.29)'))+scope('drakeClouds',clouds)
}

function figure(i,fit={},style=0){
 if(style)return signatureFigure(i,style)
 return svg(ground+mainPose(i,fit),avatarFrame(fit.look),'mascot figure-'+i)
}

function penguinHead(style=0){
 const coat='#28548b',ink='#193451'
 const mask='M60 44C44 19 14 32 14 66C14 92 34 102 60 102S106 92 106 66C106 32 76 19 60 44Z'
 const eye=glance(37,57,ink,25,30,style===2?3:-2,0,style===1?'wink':'')
 const bill=p('M46 73Q60 64 74 73L67 82Q60 89 53 82Z','#ff8a18')+
  p('M46 71Q60 58 74 71Q78 77 70 77H50Q42 77 46 71','#ffc431')
 return p('M3 61C3 26 25 5 60 5S117 26 117 61Q117 103 60 103T3 61Z',coat)+
  p(mask,'#e0f2ff')+eyes(eye)+paired(oval(28,76,7,4,'#ffb391'))+lips(bill)
}
function axolotlHead(style=0){
 const pink='#ffbacd',coral='#ff5378',ink='#542742'
 const gills=paired(
  p('M31 41C14 38 4 19 12 11Q23 3 30 19L37 37Z',coral)+
  p('M23 61C3 61 -5 48 2 41Q9 34 25 46Z',coral)+
  p('M25 79C12 92 -2 83 4 73Q8 66 25 65Z',coral))
 const eye=glance(37,56,ink,24,28,style===1?2:-2,0,style===1?'laugh':'')
 const smile=p('M49 68Q60 71 71 68Q73 68 72 72C69 85 51 85 48 72Q47 68 49 68',ink)+
  p('M53 79Q60 73 67 79Q60 86 53 79','#ff618e')
 return scope('gills',gills)+p('M15 61Q15 21 60 21T105 61Q105 94 60 94T15 61Z',pink)+
  eyes(eye)+paired(oval(29,72,7,4,'#ff839a'))+lips(smile)
}
function ghostHead(style=0){
 const face='#d9ceff',ink='#50388f'
 const eye=glance(38,51,ink,27,31,style===1?-3:2,style===1?3:1)
 const smile=p('M46 67Q60 70 74 67Q76 67 75 71C72 88 48 88 45 71Q44 67 46 67',ink)+
  p('M51 81Q60 72 69 81Q60 89 51 81','#ff77aa')
 return p('M9 56C9 23 29 4 60 4S111 23 111 56V87Q111 100 99 100Q92 100 86 94Q79 88 73 94Q60 107 47 94Q41 88 34 94Q28 100 21 100Q9 100 9 87Z',face)+
  eyes(eye)+paired(oval(29,70,8,4,'#b092ff'))+lips(smile)
}
function guestPose(i,f){
 const full=(transform,tx)=>g(transform,g(tx,characterFace(i,{}))+guestGear(i,f))
 const gear=(t,tx)=>f.specs&&![2,4].includes(f.specs)?scope('covered',full(t,tx)):full(t,tx)
 if(i===5){
  const back=p('M71 92Q181 57 189 130Q186 169 132 172Q31 185 37 120Z','#1e447c')
  const belly=p('M41 112C35 143 79 184 158 160Q181 153 181 130Q144 92 41 112Z','#e0f2ff')+
   tailored(f,'M90 87Q191 80 190 136Q180 165 124 171Q79 171 75 151Z','translate(142 133) rotate(-70) scale(.82 1) translate(0 -39)')
  const feet=p('M158 111C135 88 154 64 166 65C175 67 177 90 172 109C179 87 199 80 202 95C206 108 192 120 167 125Z','#ffb617')
  const wing=p('M89 125Q137 119 154 166Q155 181 106 162Q71 145 89 125','#3363a1')
  const ice=p('M16 185Q3 184 4 176Q5 168 21 168H177Q203 167 197 177Q196 185 183 185Z','#84ccf8')+
   rect(26,166,151,9,5,'#e5fbff')+stroke('M164 175H181','#bbf3ff',4)
  return ice+scope('toboggan',scope('kickFeet',feet)+back+belly+gear(f.look?'translate(-15 6) rotate(-7 98 78)':'translate(-25 4) rotate(-12 98 78)','translate(31 7) scale(1.15)')+
   g(f.outfit?'translate(-24 8) scale(.93 .98)':'translate(0 0)',scope('pipWing',wing)))
 }
 if(i===6){
  const fin=p('M87 117C175 170 168 78 192 79Q211 139 156 172Q96 205 53 146Z','#ff739c')+
   p('M50 130C83 144 171 184 193 102C196 183 116 204 58 168Z','#ffb3cb')
  const body=p('M48 93H130Q140 171 83 171Q32 171 48 93','#ffbaca')+
   oval(88,139,36,27,'#ffedf5')+tailored(f,'M46 99H129Q151 175 82 175Q30 175 46 99Z','translate(87 111) scale(1 .85)')
  const hands=paired(p('M60 115Q45 122 27 110C7 98 12 136 43 140Q56 138 60 115Z','#fc7596'),84)
  const bubbles=oval(173,44,8,8,'none','#47c8f3',4)+circle(187,22,4,'#a7edff')+oval(23,170,7,7,'none','#73dafa',3)
  return scope('waterBubbles',bubbles)+scope('wiggleSwim',fin+body+hands+gear('translate(1 3) rotate(10 94 94) scale(.89)','translate(10 -4) scale(1.5)')+
   g('rotate(28 115 156)',rect(101,149,21,32,11,'#fd92ac'))+oval(54,159,12,17,'#fd92ac'))
 }
 const stream=p('M30 93C30 150 121 211 187 157Q203 141 190 123Q156 162 142 78Z','#b4a0fa')
 const torso=tailored(f,'M28 132Q55 164 100 179Q152 196 160 130Q109 151 28 132Z','translate(97 136) scale(1 .645)')
 const hands=p('M45 113C41 97 18 77 10 90C-5 113 18 139 37 142Q55 145 45 113Z','#bca1ff')+
  p('M110 109C122 84 148 93 148 109Q146 125 119 132Q98 130 110 109Z','#a58af6')
 return scope('guestMotion',g('rotate(-9 100 100)',stream+gear('translate(-5 -3) scale(.92)','translate(10 13) scale(1.5)')+torso+scope('booPeek',hands)))
}
function guestCoach(i,style=0,f={}){
 if(style)return signatureFigure(i,style)
 return svg(ground+guestPose(i,f),avatarFrame(f.look),'mascot figure-'+i)
}

function avatarFrame(hat){
 const extra=hat===3?40:[1,2,4,9].includes(hat)?29:hat?14:0
 const pad=hat===5?6:0
 return (-8-pad)+' '+(-9-extra-pad)+' '+(216+pad*2)+' '+(216+extra+pad*2)
}
function guestGear(i,f){
 const hatScale=[1.15,1.25,1.37][i-5],top=[12,26,18][i-5]
 const hat=f.look?g('translate(100 '+top+') scale('+hatScale+') translate(-60 0)',hatArt(f.look,0)):''
 const [y,scale]=[[73,.99],[80,1.28],[89,1.21]][i-5]
 return hat+(f.specs?g('translate(100 '+y+') scale('+scale+') translate(-60 -49)',glassesArt(f.specs,0)):'')
}

function mascot(){
 const i=state.coach
 return coachArt(i,coachChoice(i))
}
function coachAvatar(){return portrait(state.coach,{},coachChoice(state.coach))}
function pals(){
 const a=g('translate(12 11) rotate(-6 60 60) scale(.73)',face())
 const b=g('translate(88 8) rotate(5 60 60) scale(.73)',penguinHead())
 return svg(a+b+g('translate(80 0) scale(.48)',symbols.heart),'0 0 193 97','pals')
}
