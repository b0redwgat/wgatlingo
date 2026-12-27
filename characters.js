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
 const fur='#ff7431',rust='#c94329',cream='#fff3d9',cocoa='#492339'
 const ear=p('M2 45Q-5 4 10 1Q21 -2 46 19L28 43Z',cream)+
  p('M10 36Q6 9 14 10Q22 10 34 23Z',cocoa)+p('M9 32L14 23L16 28L24 21L25 33Z','#ffae73')
 const head=p('M2 56C2 27 26 11 60 11C94 11 118 27 118 56Q119 90 60 96Q1 90 2 56Z',fur)
 const mask=paired(p('M14 59Q16 35 31 33C45 31 53 49 50 62L35 75L15 68Z',rust)+
  p('M0 64Q14 69 24 63Q35 70 47 63Q55 58 60.2 59V96Q14 94 3 74L10 73Q2 70 0 64Z',cream))
 const brows=paired(g('rotate(-9 34 30)',oval(34,30,10.6,5,cream)))
 const gaze=style===1?paired(stroke('M23 54Q32 64 42 54',cocoa,4.9)):
  glance(33,53,cocoa,26.5,31,style===2?2:-1,0)
 const smile=style===1?stroke('M51 74Q60 81 69 74',cocoa,3.8):
  p('M46 72Q60 75 74 72C71 88 49 88 46 72',cocoa)+p('M52 81Q60 75 68 81Q60 87 52 81','#ff7b79')
 const nose=p('M52 64C52 59 68 59 68 64Q68 68 60 70Q52 68 52 64',cocoa)
 return ([2,6,7,8,10,11].includes(hats)?'':paired(ear))+head+mask+brows+eyes(gaze)+lips(smile)+nose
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
// The front of Togif is offset from the side panel. Use the same eye line in every outfit.
function propeller(){
 const blade=p('M57 -10C46 -16 22 -25 15 -17C9 -6 20 -3 32 -5L57 -10','#ff5b43')+
  p('M57 -10Q47 -15 35 -17Q28 -12 35 -5Z','#ffb500')
 const other=p('M62 -10C74 -16 98 -25 105 -17C111 -6 100 -3 88 -5L62 -10','#a756ec')+
  p('M62 -10Q73 -15 85 -17Q92 -12 85 -5Z','#12cbe7')
 return rect(56,-10,8,18,3,'#195191')+scope('botRotor',blade+other)+rect(52,-18,16,14,5,'#184679')
}
function togifCap(){
 const crown=p('M2 49Q3 0 58 0Q116 0 117 43Z','#fa4444')+
  p('M29 42C29 17 43 0 58 0Q116 0 117 43Z','#77dc20')+
  p('M62 0Q116 0 117 43H90Q88 10 62 0','#ffcf10')
 const brim=p('M2 51Q27 20 96 32C131 36 144 58 114 57Q67 48 2 51','#1754a1')+
  p('M2 49C23 27 67 24 103 31C121 34 134 43 131 49C128 55 115 49 93 48Q25 43 2 51','#067fed')
 return g('translate(0 -4)',crown+brim+propeller())
}
function togifHead(hat=0,style=0){
 const ink='#162c45'
 const side=p('M2 48Q2 34 17 34H103V117H39Q2 117 2 104Z','#318fe2')
 const front=rect(25,35,92,82,13,'#61c7ff')
 const pupil=style===1?1:style===2?-1.5:0
 const eye=(x)=>rect(x-12,54,24,33,5.5,white)+
  scope('botPupil',rect(x-5+pupil,61,10,19,5,ink))
 const gaze=eyes(eye(47)+eye(93))
 const mouth=scope('mouth robotMouth',rect(51,98,38,3.4,1.7,ink))+scope('botGrin',stroke('M60 95Q70 104 80 95',ink,3.8))
 return side+front+(!hat?togifCap():'')+gaze+mouth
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
  const brush='M99 152C160 152 126 98 162 85C209 67 223 190 116 185L99 182Z'
  const rings=p('M128 105Q171 134 206 105L202 130Q176 156 127 126ZM113 131Q146 158 187 162L158 187Q135 168 110 150Z','#cf4829')+
   p('M133 86Q148 112 203 96L195 63H127Z','#ffcc83')
  return g('translate(14 14) scale(.96 .93)',p(brush,'#ff873b')+trimmed(brush,rings))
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
 if(i===1)return mapleScene(0,head,fit)
 if(i===2)return togifScene(0,head,fit)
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
 const pink='#ffbacd',coral='#fc4675',gum='#ff7595',ink='#552846'
 // Three soft, branching fronds fan away from each cheek.
 const frond=(x,y,r,k)=>g('translate('+x+' '+y+') rotate('+r+') scale('+k+')',
  p('M-4 1Q-12 -5 -10 -13Q-9 -16 -6 -14C-12 -26 -6 -33 -3 -28Q0 -42 6 -34Q10 -28 7 -22Q13 -27 11 -18Q10 -13 8 -12Q14 -14 11 -7L5 2Z',coral)+
  p('M-2 1Q-4 -11 2 -25L3 -24L3 1Z',gum))
 const gills=paired(frond(30,41,-20,.99)+frond(21,56,-66,.79)+frond(23,70,-108,.76))
 const face=p('M16 58C17 33 35 20 60 20S103 33 104 58C107 80 88 93 60 93S13 80 16 58Z',pink)
 const eye=(x,d)=>{
  if(style===1)return stroke('M'+(x-9)+' 56q9 11 18 0',ink,4.8)
  return g('translate('+x+' 55)',oval(0,0,12.9,14.4,white)+g('translate('+((style===2?2:-2)-d)+' '+(style===2?-2:0)+')',
   oval(0,0,9.4,11.5,ink)+circle(-4.8,-5.6,4,white)))
 }
 const cheeks=paired(oval(28,71,7.8,4,'#ff7d96')+circle(54.5,62,1.55,'#cb6481')+
  circle(43,34,2.2,'#ff93a9')+circle(36,37,1.6,'#ff93a9'))
 const smile=p('M44 68Q60 72 76 68C76 86 44 86 44 68Z',ink)+
  p('M51 79Q60 71 69 79Q60 84 51 79Z','#ff6792')+stroke('M44 68Q60 72 76 68',ink,3.1)
 return scope('gills',gills)+face+eyes(eye(37,-1)+eye(83,1))+cheeks+lips(smile)
}
// Hand drawn facing down, from the shoulder to three little fingers.
function mochiArm(x,y,a,k=1,c='#fc8fac'){
 return g('translate('+x+' '+y+') rotate('+a+') scale('+k+')',
  p('M-10 1C-9 -11 7 -10 9 0Q13 12 7 24C11 33 6 37 3 31C2 40 -5 39 -4 31C-10 37 -14 31 -9 24Q-13 9 -10 1Z',c))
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
  const pink='#ffbacd'
  const tail=p('M97 159C170 160 164 125 198 105Q191 117 193 136Q190 184 109 188Z','#ff6b92')+
   p('M100 164Q131 156 148 151C181 139 188 121 198 105Q188 120 190 134C190 159 169 188 111 188Z',pink)+
   p('M119 183C156 176 177 155 185 136Q179 179 119 183','#ffd2df')
  const torso='M42 93Q108 74 126 105Q126 148 155 149Q165 188 111 188Q29 184 42 93Z'
  const body=p(torso,pink)+p('M52 104Q103 102 118 136C145 195 37 180 52 104','#ffeef4')+
   tailored(f,'M40 98H127Q150 167 111 178Q34 188 40 98Z','translate(88 110) scale(1.08 .92)')
  const hands=mochiArm(50,119,21,.83)+mochiArm(122,124,31,.96)
  const feet=mochiArm(67,158,-12,.8,'#ff97b0')+mochiArm(130,160,-42,.82,'#ff93ac')
  const bubbles=oval(167,23,6,6,'none','#60d5fa',3.3)+circle(185,12,4,'#aaefff')+circle(27,171,5,'#66cef4')
  return scope('waterBubbles',bubbles)+scope('wiggleSwim',tail+body+feet+hands+
   gear('translate(0 0) rotate(7 84 81) scale(.89)','translate(10 -4) scale(1.5)'))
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
