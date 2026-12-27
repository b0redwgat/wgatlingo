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
 const fur='#eaa354',ink='#552c2a'
 const ear=oval(19,27,12,13,'#b36437')+oval(19,28,7.5,8,'#71372d')
 const fruit=p('M56 11Q37 16 32 2Q47 -3 56 11','#45a946')+oval(61,10,17,14,'#ff8c15')+
  oval(61,7,16,11,'#ffb720')+stroke('M52 6Q54 3 58 3','#ffe686',3.4)
 const head=p('M3 64C3 30 26 17 60 17S117 30 117 64Q117 98 60 98T3 64Z',fur)
 const eye=style===1?paired(stroke('M16 50Q26 60 36 50',ink,4.5)):
  glance(26,50,ink,21.5,26.5,style===2?-2:0,1,style===2?'wink':'')
 const cheeks=paired(oval(22,68,8,4,'#fb8657'))
 const snout=p('M35 72Q35 46 60 46T85 72Q85 89 60 89T35 72Z','#b7683d')
 const nose=paired(g('rotate(-23 51 59)',oval(51,59,3.7,5.5,ink)))
 const smile=stroke('M46 73Q51 80 60 73Q69 80 74 73',ink,3.8)
 return paired(ear)+head+(hide?'':scope('citrus',fruit))+cheeks+snout+nose+lips(smile)+eyes(eye)
}

function dragonFace(hat=0,style=0){
 const deep='#008675',jade='#28d7aa',mint='#81f8c8',cream='#fff2b8',ink='#12434a'
 const horn=stroke('M36 28Q26 22 26 5M28 17L17 12','#ffce3c',9)
 const ear=p('M30 46Q9 52 3 27Q19 23 30 39Z',deep)+p('M26 44Q16 44 10 32Q22 33 26 44',mint)
 const mane=p('M16 53Q12 60 3 60Q4 73 15 76L8 80Q23 94 44 88L59 68V48Z',deep)
 const head=p('M12 63C12 34 30 21 60 21S108 34 108 63Q108 90 60 90T12 63Z',jade)
 const tuft=p('M41 26Q47 22 42 15Q50 15 53 18Q56 7 68 7Q64 14 66 19Q72 14 80 17Q74 21 78 26Q69 29 60 39Q53 30 41 26Z',deep)
 const eye=glance(34.5,50.5,ink,24,28,style===1?-2:0,1,style===2?'wink':'')
 const cheek=oval(23,69,7,3.6,'#ff9783')
 const muzzle=p('M34 76Q34 61 60 61T86 76Q86 96 60 96T34 76Z',cream)
 const fangs=p('M47 77H54Q51 87 47 77',white)
 const mouth=p('M45 76Q60 78 75 76C73 96 47 96 45 76Z',ink)+p('M51 87Q60 81 69 87Q60 94 51 87','#ff7c79')+paired(fangs)
 const whisk=stroke('M38 75C25 83 16 68 5 76',cream,3.3)
 const nostril=g('rotate(-23 51 68)',oval(51,68,2.2,3.5,deep))
 return paired((hat?'':horn)+ear+mane)+head+(hat?'':tuft)+eyes(eye)+paired(cheek)+muzzle+paired(whisk+nostril)+lips(mouth)
}

const scope=(name,html)=>`<g class="${name}">${html}</g>`
// Keep expressions anchored to the eyes, even inside a tilted head.
function reaction(i){
 const [x,y,ink]=[[33,49,sealInk],[33,58,'#4d2936'],[47,69,'#142937'],[26,50,'#552c2a'],[34.5,50.5,'#12434a'],[37,57,'#162e50'],[37,59,'#542742'],[39,50,'#50388f']][i]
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
  // Flippers rest on the floor and the tail curls behind the shoulder.
  const torso='M32 89Q19 144 47 175Q61 191 100 190Q158 190 176 141Q138 157 135 89Z'
  const back=p(torso,'#a2d6f6')+trimmed(torso,oval(78,131,55,59,'#f9feff'))+
   tailored(fit,'M32 89Q19 144 47 175Q62 191 103 189Q138 185 147 163Q135 128 135 89Z','translate(82 114) scale(1.04 .98)')
  const tail=p('M127 164Q176 157 167 128Q154 77 170 78Q182 76 185 101C205 74 211 119 184 134Q173 177 129 183Z','#a2d6f6')+
   p('M167 128Q154 77 170 78Q182 76 185 101C205 74 211 119 175 131Z','#d8f3ff')
  const fin=p('M122 122C144 133 134 166 171 173C157 195 103 169 105 133Q106 116 122 122Z','#8ac7f0')+
   p('M122 119C145 129 139 165 171 173C153 183 107 161 106 130Q106 114 122 119Z','#d0eeff')
  const left=p('M49 111Q10 117 7 168Q5 182 24 171Q45 158 49 111Z','#b2dcf8')
  return tail+left+back+head(fit.look?'translate(14 14) scale(1.15)':'translate(5 7) scale(1.26)')+fin
 }
 if(i===1)return mapleScene(0,head,fit)
 if(i===2)return togifScene(0,head,fit)
 if(i===3){
  // Bean sits facing forward, with two haunches tucked around the belly.
  const body='M37 107Q13 138 26 169C37 193 72 190 100 190S163 193 174 169Q187 138 163 107Z'
  const fur=p(body,'#c7783e')+oval(100,136,61,52,'#eaa354')+oval(100,145,43,39,'#ffd394')
  const shirt=tailored(fit,'M41 100H159V148Q159 183 100 183Q41 183 41 148Z','translate(100 126) scale(1.09 .75)')
  const foot=p('M34 174Q35 160 55 160Q78 160 79 181Q79 194 56 194Q31 194 34 174','#935035')+
   stroke('M47 183V191M58 184V192','#77402e',3)
  const forepaw=p('M43 104C25 106 26 136 51 150Q64 159 75 146Q80 139 69 126L62 105Z',tee||'#c06b36')+
   p('M51 150Q50 136 68 132C88 144 68 168 51 150Z','#9e5332')+
   stroke('M59 146L64 153M66 141L72 147','#80402c',2.5)
  return fur+shirt+paired(foot+forepaw,100)+head(fit.look?'translate(20 7) scale(1.33 1.26)':'translate(18 7) scale(1.37 1.27)')
 }
 // Jade's back sweeps into the tail in one curve. The front paws rest on the coil.
 const curl='M39 95C11 139 25 188 90 190C152 194 190 172 178 113L160 114C161 150 139 153 126 148Q117 119 127 97Z'
 const tail='M168 130C147 123 141 104 159 86L161 99Q168 89 178 74Q180 87 184 96L196 90C199 112 189 127 168 130Z'
 const tuft=scope('tailMotion',g('translate(20 8) scale(.92)',p(tail,'#ff9c23')+p('M169 124Q155 117 158 104L166 110L177 91L181 108L191 103Q188 118 169 124Z','#ffda4d')))
 const back=p(curl,'#069e83')
 const neck=oval(79,114,36,17,'#0fad88')
 const belly=p('M46 128Q78 136 110 128Q106 147 125 168Q75 181 59 163Q45 146 46 111Z','#fff0b6')+
  stroke('M51 137Q78 145 105 137M58 151Q78 160 108 151','#ffcc61',5)
 const coil=trimmed(curl,p('M24 154Q44 158 79 157C136 157 162 152 170 124C168 165 135 195 74 190L18 188Z','#12bc94')+
  p('M34 156C82 148 139 176 165 139C151 172 80 190 36 168Z','#2bdbac'))
 const shirt=tailored(fit,'M29 96H123L128 166Q95 180 40 165Z','translate(80 113) scale(1 .77)')
 const paw=p('M38 113C13 114 19 159 40 164Q57 166 53 149L51 125Z',tee||'#039b83')+
  p('M35 159Q37 143 54 145Q65 148 62 158Q59 169 44 168Q34 168 35 159Z','#43e4b8')+
  stroke('M43 161L42 165M51 161V166','#0ab893',2.8)
 return back+neck+belly+shirt+tuft+coil+paired(paw,79)+head(fit.look?'translate(8 7) scale(1.2 1.26)':'translate(2 4) scale(1.28 1.26)')
}

function figure(i,fit={},style=0){
 if(style)return signatureFigure(i,style)
 return svg(ground+mainPose(i,fit),avatarFrame(fit.look),'mascot figure-'+i)
}

function penguinFeatures(style=0){
 const eye=glance(37,57,'#162e50',27,34,style===2?3:0,1,style===1?'wink':'')
 const bill=p('M45 72Q60 64 75 72Q72 86 60 86Q48 86 45 72','#f58a16')+
  p('M44 71Q60 57 76 71Q80 77 68 77H52Q40 77 44 71','#ffca24')
 return eyes(eye)+paired(oval(28,78,7,4,'#ffb599'))+lips(bill)
}
function penguinHead(style=0){
 const mask='M60 44C44 19 14 32 14 66C14 92 34 102 60 102S106 92 106 66C106 32 76 19 60 44Z'
 return p('M3 61C3 26 25 5 60 5S117 26 117 61Q117 103 60 103T3 61Z','#28548b')+
  p(mask,'#edf9ff')+penguinFeatures(style)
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
  // Pip has a continuous bib from the eyes down to the belly.
  const back='M100 13C154 13 172 50 172 105Q172 186 100 186T28 105C28 50 46 13 100 13Z'
  const plumage=p(back,'#28548b')+(f.look?'':p('M84 21Q74 8 79 4Q90 1 99 13Q103 1 119 3Q117 15 111 20Z','#28548b'))
  const bib=p('M100 58C74 26 44 46 44 83Q44 101 54 113C44 145 56 180 100 180S156 145 146 113Q156 101 156 83C156 46 126 26 100 58Z','#edf9ff')
  const feet=paired(p('M57 165Q77 162 89 180Q96 194 66 194H49C27 194 38 174 57 165','#ffb325'),100)
  const wing=p('M34 103C18 116 6 147 15 156C23 164 46 142 47 114Q47 97 34 103Z','#203f72')
  const shirt=tailored(f,'M28 104Q100 139 172 104Q172 186 100 186T28 104Z','translate(100 122) scale(1.37 .86)')
  const details=g('translate(31 8) scale(1.15)',penguinFeatures()+reaction(i))
  const face=f.specs&&![2,4].includes(f.specs)?scope('covered',details):details
  return feet+plumage+bib+shirt+paired(wing,100)+face+guestGear(i,f)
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
  return tail+body+feet+hands+gear('translate(0 0) scale(.89)','translate(10 -4) scale(1.5)')
 }
 const stream='M21 98Q22 168 42 178Q59 189 79 173Q104 194 130 175Q172 195 189 144Q198 119 178 136Q151 150 151 97Z'
 const body=p(stream,'#bba9fc')
 const shirt=tailored(f,'M22 122Q22 168 42 178Q59 189 79 173Q104 194 130 175Q154 165 151 122Q86 158 22 122Z','translate(86 134) scale(1.04 .65)')
 const hands=paired(p('M35 114C9 117 9 162 29 161C49 161 56 125 35 114Z','#a58af6'),86)
 return body+gear('translate(-6 -4) scale(.92)','translate(10 13) scale(1.5)')+shirt+hands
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
