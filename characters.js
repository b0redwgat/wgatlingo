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

const sealInk='#203449'
function face(dark=false,smile=false,style=0){
 const fur=dark?'#8faac2':'#e1f2ff', shade=dark?'#6a88a8':'#c6dfef'
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const base=p('M2 62C2 30 24 7 60 7S118 30 118 62C118 88 94 98 60 98S2 88 2 62Z',shade)
 const top=p('M2 60C2 30 24 7 60 7S118 30 118 60Q118 92 60 92T2 60Z',fur)
 const spot=g('rotate(-16 35 26)',rect(28,24,13,5,2.5,shade))+circle(44,22,2.5,shade)
 const eye=smile?stroke('M24 54Q30 44 37 54',sealInk,5):glance(34,48,sealInk,28,32,style===2?-3:2,style===1?2:0,style===2?'wink':'')
 const cheek=rect(16,62,14,6,3,'#ffaca8')
 const whiskers=stroke('M25 71L7 73M26 76L14 81',dark?'#47637e':'#7e9fb8',2.5)
 const mouth=`<g class="mouth">${p('M47 67Q60 65 73 67Q72 84 60 84Q48 84 47 67',sealInk)+p('M52 81Q60 72 68 81Q60 87 52 81','#ff8990')}</g>`
 const muzzle=pair(circle(51,62,10.5,dark?'#dfebf4':'#fff')+circle(47,62,1.3,'#96b2c6')+circle(51,66,1.3,'#96b2c6'))
 const nose=p('M52 56C51 49 69 49 68 56Q67 59 62 62Q60 63 58 62Q53 59 52 56Z',sealInk)
 return base+top+spot+pair(cheek+whiskers)+mouth+muzzle+nose+`<g class="eyes">${smile?pair(eye):eye}</g>`
}

function pandaFace(hats=0,style=0){
 const fur='#fa8545',shade='#dc5d32',cream='#fff2d9'
 const side=p('M10 41C4 26 3 1 11 1Q23 0 42 19Z',cream)+p('M15 35Q9 8 15 8Q24 9 35 21Z','#8b4938')
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const patch=p('M4 59Q13 64 25 55Q35 47 48 58Q60 66 72 58Q85 47 95 55Q107 64 116 59C118 80 98 93 60 93C22 93 2 80 4 59',cream)
 const eyes=glance(33,57,ink,26,31,style===2?2:-2,style===2?3:0,style===1?'laugh':'')
 const base=p('M2 55C5 27 23 13 60 13S115 27 118 55Q126 96 60 96Q-6 96 2 55',fur)
 const brows=g('rotate(-16 33 36)',rect(24,32,18,7,4,cream))
 const markings=p('M3 49Q14 53 24 48L12 68L2 61Q1 54 3 49',shade)
 const muzzle=p('M44 72Q48 59 60 59Q72 59 76 72Q76 89 60 91Q44 89 44 72',cream)
 return ([2,6,7,8,10,11].includes(hats)?'':pair(side))+base+pair(markings+brows)+patch+muzzle+
 `<g class="eyes">${eyes}</g>`+
 lips(p('M48 73Q60 75 72 72Q70 87 60 87Q50 87 48 73',ink)+p('M53 84Q60 77 67 84Q60 90 53 84','#f37c78'))+p('M54 65C51 60 69 60 66 65Q60 72 54 65',ink)
}

function capyFace(hide,style=0){
 const sand='#d99b63', coffee='#684539', mocha='#995938'
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const ear=circle(22,26,12,mocha)+circle(22,26,6.5,coffee)
 const rind=p('M59 11Q54 0 39 2Q43 17 59 11','#6cae46')+circle(63,14,13,'#ff9a16')+rect(49,5,29,19,9,'#ffaf17')+stroke('M56 11L59 10','#ffe579',3)
 const head=rect(8,22,104,74,30,mocha)+rect(8,20,104,72,30,sand)
 const mouth=rect(35,50,50,40,18,'#a76440')+rect(39,51,42,30,15,'#b37549')+
 pair(g('rotate(-20 53 60)',rect(50,54,5,10,3,coffee)))+
 lips(stroke('M49 74Q56 78 60 73Q64 78 71 74',coffee,3.5))
 return pair(ear)+head+(hide?'':rind)+`<g class="eyes">${style===1?pair(stroke('M19 50Q26 56 33 50',coffee,4.8)):glance(27,50,coffee,21,24,style===2?-2:2,2,style===2?'wink':'')}</g>`+pair(rect(15,63,14,6,3,'#f7aa79'))+mouth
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
const cranial=[
 'translate(27 9) rotate(-7 60 66) scale(1.15)',
 'translate(34 11) rotate(6 60 66) scale(1.11)',
 'translate(33 27) rotate(-6 60 70) scale(1.07 .9)',
 'translate(30 8) rotate(-4 60 65) scale(1.15)',
 'translate(30 9) rotate(6 60 66) scale(1.16)'
]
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
const torsoShapes=[
 'M68 99Q43 111 42 151C40 187 69 191 100 191Q145 193 170 165Q144 165 141 140Q138 109 123 99Z',
 'M72 100Q56 124 56 150Q56 178 88 179H113Q144 178 144 150Q143 111 121 100Z',
 'M69 109H127Q147 120 147 152Q149 181 111 183H87Q51 183 51 153Q51 123 69 109Z',
 'M66 103Q51 125 51 153Q51 186 101 186Q150 186 150 153Q149 122 132 104Z',
 'M71 104Q54 119 54 153Q54 183 106 183Q132 183 154 167Q144 150 142 126L134 100Z'
]
const bodyInk=['#e1f1fa','#633a30','#61c7ff','#da995e','#42cfa5']
function bodyArt(i,f){
 const d=torsoShapes[i]
 const bib=[
  oval(90,144,47,40,'#fff'),
  rect(72,111,56,57,25,'#ffedcc'),
  p('M50 114H83C62 140 69 182 103 185H50Z','#329cea')+rect(90,141,29,9,4.5,'#91dfff')+rect(98,155,14,8,4,'#91dfff'),
  oval(100,150,33,30,'#eebc83'),
  oval(97,145,32,31,'#fff2c6')+stroke('M70 142Q88 147 121 141M74 156Q89 161 116 157','#f5ce74',4)
 ][i]
 const shade=p('M25 169Q111 192 178 158L181 199H18Z','#143d5e18')
 return p(d,bodyInk[i])+trimmed(d,bib+garment(i,f.outfit||0)+shade)
}
function playerLimbs(i,style){
 const tee=sleeveColor(style)
 if(i===0)return wavePaw(p('M62 130Q36 125 25 104C18 89 4 90 4 106Q6 140 48 151C66 155 72 135 62 130Z','#bfdeef')+p('M59 131Q33 121 24 102C17 90 4 92 5 105Q10 132 48 145Q73 151 59 131Z','#fbfdff'))+
 scope('rest-fin',p('M135 122C158 133 151 161 122 174Q109 178 114 161Q122 143 121 136Q121 119 135 122Z','#b4d7ea')+p('M135 122C150 130 144 155 120 168Q111 172 114 161Q123 143 121 136Q121 119 135 122Z','#d8eefb'))
 if(i===2){
  const wave=stroke('M63 132Q34 143 16 117','#3398e4',20)+
   oval(12,111,13,16,'#61c7ff')+circle(22,105,6,'#61c7ff')+(tee?stroke('M63 134Q51 136 44 131',tee,23):'')
  const rest=stroke('M133 131Q153 138 153 151','#2f9be8',20)+circle(155,156,15,'#4bb6fa')+circle(142,153,6,'#4bb6fa')+(tee?stroke('M133 131Q146 135 149 142',tee,23):'')
  return wavePaw(wave)+rest
 }
 const shade=i===4?'#2cba91':i===1?'#513232':'#b97641'
 const arm=stroke('M67 129Q52 145 62 157',shade,21)
 const cuff=tee?stroke('M67 128Q59 136 59 145',tee,22):''
 if(i===3)return paired(g('rotate(-13 67 127)',arm+cuff),100)
 if(i===4)return wavePaw(stroke('M68 126Q45 144 27 118',shade,21)+
  (tee?stroke('M68 126L48 132',tee,23):'')+circle(25,114,14,'#2fd6a4')+circle(30,105,7,'#2fd6a4'))+g('translate(200 0) scale(-1 1)',arm+cuff)
 return wavePaw(stroke('M63 130Q36 139 18 111',shade,21)+circle(18,110,15,shade)+oval(18,114,6,5,'#de9478')+circle(11,106,2.4,'#de9478')+circle(18,102,2.4,'#de9478')+circle(25,105,2.4,'#de9478')+
 (tee?stroke('M65 129Q53 135 43 134',tee,23):''))+g('translate(200 0) scale(-1 1)',arm+cuff)
}
function mainPose(i,fit){
 const feet=['',rect(101,166,34,29,14,'#56313a')+g('rotate(28 65 176)',rect(43,162,39,25,12,'#56313a')),
  g('rotate(18 76 183)',rect(50,170,42,23,11,'#257fcf'))+g('rotate(-25 122 177)',rect(104,164,42,23,11,'#257fcf')),
  paired(g('rotate(-18 74 177)',oval(73,178,21,15,'#a45836')),100),toePair('#129578')][i]
 const head=g(cranial[i],scope('headMotion',characterFace(i,fit)))
 const tail=scope('tailMotion',playerTail(i))
 const body=bodyArt(i,fit)+playerLimbs(i,fit.outfit)+head
 return tail+feet+scope('breathing',body)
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
 const gear=guestGear(i,f)
 const faceArt=art=>f.specs&&![2,4].includes(f.specs)?scope('covered',art):art
 const shirt=(shape,t)=>f.outfit?trimmed(shape,g(t,cloth(f.outfit))):''
 let art
 if(i===5){
  const coat='#28548b'
  const feet=g('rotate(20 70 177)',oval(65,174,26,12,'#ffae1a'))+g('rotate(-7 127 184)',oval(127,184,25,12,'#ffae1a'))
  const arms=wavePaw(p('M61 112C29 119 24 87 12 93C1 100 15 149 57 145Z',coat))+
   p('M132 110C158 105 186 125 186 144C184 159 154 144 134 135Z',coat)
  const body=p('M45 86C45 125 36 181 100 185C164 181 155 125 155 86Z',coat)
  const belly=p('M60 108C51 144 56 178 100 178S149 144 140 108Z','#e0f2ff')
  const clothes=shirt('M45 102Q100 126 155 102C157 146 148 185 100 185S43 146 45 102Z','translate(100 104) scale(1.08 1)')
  art=feet+scope('breathing',arms+body+g('translate(31 7) scale(1.15)',faceArt(penguinHead()+reaction(5)))+belly+clothes+gear)
 }else if(i===6){
  const pink='#ffbacd'
  const tail=p('M122 160Q154 166 169 143Q178 129 190 134Q198 168 152 180L118 181Z','#ff728c')+
   p('M118 163Q177 178 190 134Q205 190 119 187Z',pink)
  const legs=g('rotate(-28 73 177)',oval(72,177,17,12,'#ff92ae'))+oval(116,184,17,11,'#ff92ae')
  const body=p('M68 101Q33 182 100 184Q167 182 132 101Z',pink)+oval(100,151,27,29,'#ffedf1')
  const arms=wavePaw(p('M67 122C26 136 35 103 17 109C-2 122 38 169 67 146Z','#ff96af'))+g('rotate(34 131 140)',rect(119,119,23,42,12,'#ff96af'))
  const clothes=shirt('M60 127Q100 143 140 127Q153 184 100 184Q47 184 60 127Z','translate(100 122) scale(.86 .79)')
  art=scope('tailMotion',tail)+legs+scope('breathing',body+clothes+arms+g('translate(10 -4) scale(1.5)',faceArt(axolotlHead()+reaction(6)))+gear)
 }else{
  const arms=wavePaw(p('M37 117Q18 109 16 97C14 86 0 89 1 103Q4 138 34 142C50 146 56 121 37 117Z','#bca9ff'))+p('M158 123Q174 135 184 122C197 109 206 126 193 142C183 154 157 157 148 143Z','#bca9ff')
  const clothes=shirt('M24 134Q100 152 176 134Q180 161 156 176Q143 183 129 179Q115 178 100 186Q86 178 71 179Q57 183 44 176Q20 161 24 134Z','translate(100 132) scale(1.16 .76)')
  art=g('translate(10 13) scale(1.5)',faceArt(ghostHead()+reaction(7)))+(f.outfit===5?g('translate(100 134) scale(1 .56)',cloth(5)):clothes)+arms+gear
 }
 return scope('guestMotion',art)
}
function guestCoach(i,style=0,f={}){
 if(style)return signatureFigure(i,style)
 return svg(ground+guestPose(i,f),avatarFrame(f.look),'mascot figure-'+i)
}

function avatarFrame(hat){
 const extra=hat===3?40:[1,2,4,9].includes(hat)?29:hat?14:0
 return '-8 '+(-9-extra)+' 216 '+(216+extra)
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
