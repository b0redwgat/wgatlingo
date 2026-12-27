// Coastal coaches. Index order is stable because profiles save the integer ID.
const coastRoster=[
 ['Otter','River','Park Ranger','Pâtissier'],
 ['Orca','Echo','Admiral','DJ'],
 ['Shark','Finn','Swim Team','Punk Rock'],
 ['Turtle','Taro','Mail Carrier','Flower Farmer'],
 ['Whale','Blue','Raincoat','Night Sky'],
 ['Octopus','Inky','Painter','Royal Velvet'],
 ['Crab','Snap','Fiesta','Sleuth'],
 ['Puffin','Nori','Flying Ace','Soda Shop']
]

// Necklines follow the cheeks so a shared shirt never covers a mouth or tail.
const coastBodies=[
 'M50 136A37 37 0 0 1 87 99H113A37 37 0 0 1 150 136V146A37 37 0 0 1 113 183H87A37 37 0 0 1 50 146Z',
 'M42 122Q100 148 154 122L151 134Q146 179 104 185Q53 188 42 122Z',
 'M43 134Q100 148 155 134L148 143Q144 187 100 189Q51 187 50 142Z',
 'M56 132A34 34 0 0 1 90 98H110A34 34 0 0 1 144 132V147A34 34 0 0 1 110 181H90A34 34 0 0 1 56 147Z',
 'M15 131Q90 143 161 131Q162 149 171 156Q149 189 95 189Q27 189 15 131Z',
 'M38 119Q100 143 162 119Q163 153 142 163Q100 185 58 163Q37 153 38 119Z',
 'M36 128Q100 143 164 128A52 52 0 0 1 113 177H87A52 52 0 0 1 36 128Z',
 'M52 139A40 40 0 0 1 92 99H107A40 40 0 0 1 147 139V143A40 40 0 0 1 107 183H92A40 40 0 0 1 52 143Z'
]
function coastExtras(i,f,part){
 const j=i-8
 if(part==='body'){
  if(!f.outfit)return ''
  const [cx,ty,sx,sy]=[[100,117,.99,.85],[100,124,.94,.79],[100,129,.95,.78],[100,117,.97,.83],
    [89,125,1.14,.83],[100,122,.98,.69],[100,126,1,.67],[100,119,.95,.83]][j]
  return trimmed(coastBodies[j],g(`translate(${cx} ${ty}) scale(${sx} ${sy})`,cloth(f.outfit)))
 }
 if(!f.look&&!f.specs)return ''
 const [cx,cy,gap,top,width]=[[100,73,33,22,142],[100,86,29,23,138],[100,79,30,31,140],[100,77,31,24,140],
    [89,92,37,36,147],[100,79,35,20,150],[100,79,31,50,130],[100,75,31,19,139]][j]
 let hat=''
 if(f.look){
  let sx=width/119,sy=Math.min(1.16,sx)
  const brim=Math.min(top+26,cy-23)
  // Preserve the brim height and leave room for the tallest pieces.
  const anchor=[0,23,30,10,27,5,29,27,30,0,26,30][f.look]
  const peak=[0,19,22,27,19,0,7,8,6,22,12,9][f.look]
  let edge=brim
  if(f.look===9)edge=top-8
  if(f.look===3){edge=top+4;if(i===14){edge=48;sy=.76}}
  if(f.look===5){sx=width/112;sy=(cy+5-top)/52;edge=top-2}
  sy=Math.min(sy,(edge-1)/(anchor+peak))
  hat=g(`translate(${cx} ${edge}) scale(${sx} ${sy}) translate(-60 ${-anchor})`,hatArt(f.look,0))
 }
 const specs=f.specs?g(`translate(${cx} ${cy}) scale(${gap/27} ${i===14?1.15:1}) translate(-60 -49)`,glassesArt(f.specs,0)):''
 return hat+specs
}

// Keep each learner's eye line fixed inside the suit and frames. The larger
// coach portraits can turn, wink, and look straight at what they are holding.
function coastCoach(i,n=0,f={}){
 if(n)f={}
 const gear=coastExtras(i,f,'head'),shirt=coastExtras(i,f,'body')
 const place=(x,y,a,k,art)=>g('translate('+x+' '+y+') rotate('+a+') scale('+k+') translate(-100 -85)',art)
 const wake=(x,y,size)=>g('translate('+x+' '+y+') scale('+size+')',
  p('M1 0Q-15 -20 -6 -24Q6 -27 1 0M8 2Q14 -17 22 -12Q28 -4 8 2','#48ccfb'))
 const wear=art=>trimmed(coastBodies[i-8],art)
 const coat=color=>p(coastBodies[i-8],color)
 const both=art=>paired(art,100)
 const navy='#172c48',milk='#fff8e6',sun='#ffce32',coral='#ff5651'
 const turn=(d,x,y,art)=>g(`rotate(${d} ${x} ${y})`,art)
 const move=(x,y,art)=>g(`translate(${x} ${y})`,art)
 const star=(x,y,r,c=sun)=>g(`translate(${x} ${y}) scale(${r/24}) translate(-24 -24)`,p(gemstar,c))
 const petal=(x,y,r,c)=>g(`translate(${x} ${y}) scale(${r/16})`,
  [0,72,144,216,288].map(k=>turn(k,0,0,oval(0,-8,6.6,8,c))).join('')+circle(0,0,6.6,sun))
 const pose=(base,art,angle=0)=>base+scope('breathing',turn(angle,100,110,art))
 const smile=(x,y,size=1,ink=navy)=>g(`translate(${x} ${y}) scale(${size})`,lips(
  p('M-17 -5Q-1 -1 17 -6C22 -7 20 15 1 15Q-15 15 -20 0Q-22 -6 -17 -5',ink)+
  p('M-11 11Q-3 1 12 10Q3 20 -11 11','#ff8091')))
 function gaze(gap,cy,ink,dx=0,dy=0,expression='',w=33,h=40,cx=100){
  if(f.specs&&![2,4].includes(f.specs))return ''
  if(f.specs||f.hood){w=29;h=34}
  const eye=(x,right)=>{
   if(expression==='sleep'||right&&expression==='wink'||!right&&expression==='squint'){
    return move(x,cy,stroke(expression==='sleep'?'M-12 1Q0 12 12 1':expression==='squint'?'M-10 -5L10 1L-10 7':'M-12 3Q0 -12 12 1',ink,6))
   }
   const px=dx+(right?-1.8:1.8),py=dy+1
   const pupil=rect(px-w*.305,py-h*.32,w*.61,h*.68,w*.305,ink)+circle(px-w*.088,py-h*.13,w*.122,white)
   const full=rect(-w/2,-h/2,w,h,w/2,white)+pupil
   return move(x,cy,expression==='cool'?trimmed('M-24 -7Q0 -4 24 -7V31H-24Z',full):full)
  }
  return eyes(eye(cx-gap,false)+eye(cx+gap,true))+eyeReactions(cx-gap,cy,ink,cx)
 }
 if(i===8){
  const tan='#d88245',brown='#9f502e',dark='#492637',cream='#ffdda1'
  const ears=both(circle(40,47,20,brown)+circle(40,47,11,'#74332f'))
  const face=ears+rect(28,22,144,108,49,tan)+
   p('M31 85C41 53 72 47 100 72C131 46 160 55 169 85Q166 129 100 129T31 85',cream)+
   both(stroke('M46 94L23 91M46 101L28 107',brown,4)+oval(51,97,9,5,'#ffa180'))+
   (f.look||n?'':both(turn(-16,67,47,rect(59,44,17,6,3,cream))))+
   gaze(33,73,dark,n===2?5:n===1?-4:-4,n===1?6:4,n===2?'wink':'',32,38)+
   smile(100,105,.86,dark)+both(oval(89,95,15,11,'#fff3d3')+circle(84,95,2,brown))+
   p('M87 84Q87 78 100 78T113 84Q112 90 103 95Q98 99 91 90Q87 86 87 84',dark)+rect(92,81,8,3,1.5,'#b57b71')
  if(f.hood)return coat(tan)+face
  const tail=p('M112 160C168 185 161 126 185 123C205 121 193 184 155 187L115 183Z',brown)
  const paw=(d,x,y)=>turn(d,x,y,rect(x-13,y-24,26,48,13,brown))
  if(n===1){
   const hat=turn(-5,100,33,p('M48 43L62 13Q67 3 83 9Q104 16 121 10Q137 5 141 19L151 45Z','#83c35f')+
    rect(55,29,92,15,4,'#176050')+p('M27 36Q99 50 173 36C190 55 133 53 100 53S10 55 27 36','#479452')+star(101,31,16))
   const map=turn(8,97,151,p('M53 127L83 135L111 127L146 136V176L111 167L83 176L53 168Z',milk)+
    p('M83 135L111 127V167L83 176Z','#ffd386')+p('M54 147L72 136L83 146V162L54 159ZM111 128L143 136L132 148L111 145Z','#8ad76b')+
    stroke('M64 162C86 163 90 139 108 153','#40b5da',5)+stroke('M103 146L114 158M114 147L103 159','#e44b40',5))
   const hike=stroke('M95 159L54 174M121 149L157 177',brown,22)+
    turn(-31,55,176,oval(55,176,25,14,brown))+turn(25,151,176,oval(151,176,22,14,brown))
   const pack=turn(-13,143,129,rect(126,76,54,83,18,'#a7512e')+rect(124,74,59,23,9,'#df823f')+rect(152,90,14,18,4,sun))
   return pose(hike,move(0,-25,tail)+pack+place(112,90,16,.92,coat('#276f51'))+
    place(83,73,-13,.88,face+hat)+place(79,87,-18,1.04,map)+paw(-31,45,144)+paw(55,145,145))
  }
  if(n===2){
   const toque=turn(6,100,36,both(circle(72,28,20,white))+circle(100,23,22,white)+rect(59,24,82,26,8,white)+
    rect(56,39,88,12,6,'#dcebf1')+both(rect(82,22,6,16,3,'#dcebf1')))
   const cake=oval(154,163,40,8,'#ffe299')+p('M127 130H182L175 159H134Z','#ba3269')+
    stroke('M143 139L146 154M158 139V154M171 139L168 154','#ff7392',5)+rect(123,119,63,19,9,'#ff93b4')+
    p('M128 121Q128 106 144 106Q142 97 158 88Q157 99 170 103Q181 106 179 121Z','#fff3da')+
    stroke('M158 97Q154 83 167 78','#408255',4)+circle(156,97,10,'#ef3153')+circle(153,94,3,white)
   const skip=turn(35,57,168,oval(57,168,23,14,brown))+turn(-11,121,181,oval(121,181,24,13,brown))
   return pose(skip,stroke('M81 159Q21 199 14 123','#783d30',23)+place(88,80,-7,.96,coat('#eb4858')+
    wear(rect(70,117,60,70,12,milk)+circle(89,147,4,dark)+circle(89,161,4,dark)))+
    place(81,85,12,.9,face+toque)+paw(52,53,132)+turn(-12,130,160,oval(130,160,30,14,brown))+move(3,-8,cake))
  }
  // River floats on her back with her paws raised.
  const drift=p('M19 149C13 200 132 204 163 162Q176 149 160 128Q85 187 19 149',brown)
  const raft=place(126,86,32,1.08,coat(tan)+oval(100,148,38,35,cream)+shirt)
  const toes=turn(-31,34,132,oval(34,132,20,29,brown)+oval(34,136,11,12,'#ffa381')+
   circle(29,119,4,'#ffa381')+circle(41,119,4,'#ffa381'))
  const head=place(125,79,18,.81,face+gear)
  return pose('',drift+raft+head+toes+turn(16,57,165,oval(57,165,20,26,brown)+oval(57,165,11,14,'#ffa381'))+
   stroke('M149 129Q149 150 124 152',brown,24)+turn(-14,74,116,oval(74,116,13,21,brown))+
   wake(19,105,.76)+stroke('M89 188H144M157 181H178','#48ccfb',7))
 }
 if(i===9){
  const blue='#233e6b',ice='#d8f6ff',dark='#112644'
  const head=p('M31 83Q31 23 100 23T169 83Q169 119 151 134Q146 179 104 185Q53 188 42 122Q31 111 31 83Z',blue)+
   both(turn(-27,54,56,oval(54,56,18,9,ice)))+
   p('M37 104Q55 120 80 105Q100 94 120 105Q145 120 163 104Q158 124 137 132Q137 176 100 183Q51 177 50 121Z',milk)+
   gaze(29,86,dark,n===1?-2:n===2?3:-4,n===2?3:n===1?0:-4,n===2?'cool':n===1?'squint':'',32,39)+
   (n===2?lips(stroke('M85 113Q102 126 115 108',dark,5)):smile(100,114,.99,dark))
  if(f.hood)return head
  const fin=p('M81 28Q99 4 134 6Q124 16 129 36Z',blue)
  const flap=p('M141 125C117 124 110 154 124 165C145 171 161 136 141 125',dark)
  if(n===1){
   const hat=turn(6,100,33,p('M48 34C19 -2 181 -2 152 34L141 43H59Z',white)+
    rect(50,30,100,11,5,'#122845')+p('M56 38Q101 66 144 38',dark)+
    stroke('M61 39Q100 58 139 39',sun,4)+circle(100,28,15,'#16457c')+
    stroke('M100 20V36M93 29Q100 43 107 29M95 25H105',sun,3.5))
   const telescope=turn(15,70,87,rect(38,76,46,22,6,'#ca741c')+rect(67,71,14,32,6,sun)+
    rect(21,70,37,34,8,'#ffaa18')+rect(42,72,8,30,4,'#ffde52')+
    oval(22,87,17,23,'#ffd23c')+oval(21,87,12,17,'#1b589a')+oval(19,83,9,12,'#44dfff')+
    stroke('M14 83Q15 78 20 77',white,4))
   const uniform=coat('#175491')+wear(p('M74 128L100 161L124 128Z',milk)+
    p('M93 135H107L100 158Z','#e44253')+both(circle(83,155,4,sun)+circle(86,169,4,sun)))
   const grip=p('M67 138Q24 137 25 94Q33 86 43 100Q49 111 65 113Q85 122 67 138Z',dark)
   const flukes=p('M86 139Q159 169 168 109Q142 81 150 60Q171 65 177 85Q183 65 197 64Q207 100 180 111Q178 188 87 172Z',blue)
   return pose('',flukes+place(89,78,-9,.9,head+uniform+flap+stroke('M136 145L151 150M136 153L148 158',sun,4)+telescope+grip+hat)+
    stroke('M50 186H115M126 181H156','#46bcf6',7)+wake(178,51,.65))
  }
  if(n===2){
   const phones=stroke('M26 86C26 -11 173 -11 173 86','#8b69ef',15)+
    both(rect(15,62,29,49,13,'#ab8fff')+rect(19,66,16,41,8,'#5735c4')+rect(22,73,8,27,4,'#46ffe3'))
   const deck=turn(5,100,159,rect(40,136,124,48,13,'#473599')+rect(40,134,124,37,11,'#9078ff')+
    oval(86,153,36,17,'#121d43')+oval(86,153,15,8,'#47fce0')+oval(86,153,5,3,dark)+
    stroke('M129 146V158M139 144V151M149 144V160',milk,5))
   const reach=p('M56 133Q10 144 11 89Q16 65 28 89Q32 107 57 111Q71 121 56 133Z',dark)
   const booth=place(86,72,-13,1.19,deck)
   return pose('',place(107,80,17,.91,head+phones+coat('#663bdd')+reach)+booth+
    p('M133 114C147 92 165 119 146 137C132 150 99 162 94 149Q90 141 106 137T133 114',dark))
  }
  // Echo breaches, twisting the tail in the opposite direction.
  const flukes=p('M75 144Q142 181 169 114Q150 86 158 70Q178 76 181 100Q186 79 197 77Q208 111 182 123Q166 165 127 173Q77 181 75 144Z',blue)
  const splash=p('M75 185L32 185Q17 183 13 166Q28 167 44 174Q36 163 44 158Q57 159 75 185M123 185Q156 157 177 158L161 174Q182 166 192 173Q184 184 176 185Z','#52d5ff')
  const dive=place(74,79,-19,.88,(f.look?'':fin)+head+shirt+gear+
   p('M35 115C12 104 -5 133 8 138Q25 145 45 136Z',dark)+
   p('M136 121Q144 132 173 103Q190 130 151 150Q124 151 136 121',dark))
  return pose('',flukes+dive+splash+wake(144,59,.87))
 }
 if(i===10){
  const pop='#35c7ee',fin='#128ccd',ink='#122b51'
  const tail=p('M112 171Q147 171 169 148Q157 120 176 107Q187 115 184 140Q198 139 199 163Q190 168 176 158Q150 193 110 189Z',fin)
  const crest=p('M65 39Q77 7 114 5Q103 27 130 43Z',fin)
  const head=p('M30 94Q30 31 100 31T170 94Q174 125 148 143Q144 187 100 189Q51 187 50 142Q27 126 30 94',pop)+
   p('M31 107Q105 76 169 108Q161 131 142 141Q138 185 100 187Q57 182 57 140Q40 132 31 107',milk)+
   both(stroke('M39 84V94M46 81V90',fin,4))+
   (n===1?'':gaze(30,79,ink,n?2:5,n?-1:-3,n===2?'wink':'',32,39))+
   (f.look||f.specs||n===1?'':both(stroke('M57 49L74 53',fin,6)))+
   lips(p('M61 104Q105 110 139 101Q136 132 100 132Q68 132 61 104',ink)+
    p('M81 128Q98 114 120 127Q103 136 81 128','#ff8496')+
    p('M67 104L87 106L78 119ZM114 105L134 102L126 116Z',white))
  if(f.hood)return head
  if(n===1){
   const goggles=stroke('M34 76H167','#d73a45',9)+
    both(rect(46,53,48,47,19,coral)+rect(51,58,38,37,14,'#bafaff'))+
    gaze(30,77,ink,-5,-3,'',28,33)
   const cup=g('translate(32 120) scale(.84)',stroke('M-20 -9H-32Q-31 12 -11 13M20 -9H32Q31 12 11 13','#f79e10',7)+
    rect(-5,15,10,32,5,'#f9a118')+rect(-20,38,40,12,4,'#e88218')+
    p('M-22 -16H22Q23 25 0 25T-22 -16','#ffc900')+rect(-25,-18,50,8,4,'#ffe36c')+star(0,1,12,milk))
   const win=place(107,95,-16,.91,crest+head+goggles+both(stroke('M69 133L100 170','#fa4e5c',10))+
    circle(100,167,15,'#ffc000')+star(100,167,10,white))
   return pose('',p('M114 152Q51 201 41 164Q17 174 7 153Q19 148 29 149Q13 137 17 120Q39 125 51 147Q66 156 99 130Z',fin)+win+
    p('M151 125Q165 123 180 91Q198 80 195 113Q192 139 165 149Q143 145 151 125',fin)+
    g('translate(36 58) scale(1.14) translate(-32 -120)',cup)+p('M75 150Q19 116 30 90Q39 81 46 95Q53 118 88 129Q96 143 75 150','#086fb4')+wake(166,49,.76))
  }
  if(n===2){
   const punk=p('M35 64L45 19L69 37L81 6L103 26L135 7L133 34L159 24L165 62Q99 28 35 64Z','#fb3577')+
    p('M51 46L53 34L76 45L85 23L105 39L125 21L120 47Q90 39 51 46','#ff89af')
   const guitar=turn(-26,105,153,
    p('M59 125Q34 125 32 153Q33 183 63 180L101 176L112 152L97 133Q79 139 59 125','#da275e')+
    p('M55 121Q30 121 28 149Q30 177 62 175L104 170L91 151L108 132Q83 137 55 121','#ff527b')+
    rect(82,145,103,13,3,'#ffb841')+rect(166,141,29,20,7,'#ff5576')+
    p('M46 149L77 133L70 147H85L52 166L59 151Z',milk)+stroke('M97 151H171',milk,3))
   const bass=move(4,-10,guitar)
   return pose('',move(-3,-9,tail)+place(81,80,-13,.89,head+punk+coat('#393260')+
    wear(stroke('M45 136H156','#7b73cd',12)))+bass+
    scope('coastStrum',turn(32,64,132,oval(64,132,27,13,fin)))+turn(-35,145,128,oval(145,128,20,10,fin)))
  }
  // Finn cuts across the water in a tight turn.
  const caudal=p('M132 110Q93 161 44 119Q50 77 9 60Q0 84 19 113Q0 119 9 150Q30 148 41 138Q73 187 123 164Z',fin)+
   p('M41 118Q69 141 117 113L116 150Q57 157 41 118Z',pop)
  const charge=place(126,95,16,.9,(f.look?'':crest)+head+shirt+gear)
  return pose('',caudal+charge+p('M87 136Q56 122 46 175Q51 179 81 160Q105 140 87 136','#0874b9')+
   p('M144 145Q171 148 169 182Q156 187 131 162Z',fin)+stroke('M23 39H56M46 23H74','#77e2ff',6))
 }
 if(i===11){
  const jade='#84d844',leaf='#359d57',light='#c1ed69',ink='#13483b'
  const shell=oval(100,132,77,51,'#227b61')+oval(100,131,69,46,'#46ba60')+
   both(p('M33 126L46 106L67 124L57 147L35 139Z','#248d62'))
  const body=coat(jade)+oval(100,141,36,39,'#fff29a')+
   stroke('M100 136V176M68 149L100 162L132 149','#f7c858',4)
  const head=rect(30,24,140,103,49,jade)+p('M31 93Q100 103 169 93Q163 128 100 128T31 93Z',light)+
   (n||f.look?'':circle(84,47,6,'#53b346')+circle(98,40,5,'#53b346')+circle(109,48,3,'#53b346'))+
   both(oval(54,99,10,6,'#ffa26e'))+gaze(31,77,ink,n===1?-3:n===2?3:-4,n===2?3:1,n===1||!n&&!f.hood&&!f.specs?'wink':'',34,40)+
   both(circle(94,93,2,'#4bae49'))+smile(100,105,1,ink)
  if(f.hood)return body+head
  const hand=(x,y,d)=>turn(d,x,y,rect(x-14,y-24,28,48,14,jade))
  if(n===1){
   const cap=turn(-7,100,43,p('M44 46Q47 10 103 10Q149 10 153 47Z','#4078ff')+
    p('M43 38Q88 40 151 39Q154 57 42 55Q5 49 43 38','#1a4dc4')+star(104,26,13,milk))
   const bag=stroke('M72 116L129 159','#81523e',11)+rect(99,140,64,39,9,'#af5f33')+
    rect(100,137,64,22,7,'#f99d40')+rect(124,153,13,13,4,sun)
   const letter=turn(-15,49,121,rect(13,97,73,48,6,milk)+p('M15 101L49 129L83 101Z','#c7ddfa')+
    stroke('M18 101L49 124L80 101','#408bef',4)+g('translate(37 111) scale(.5)',iconHeart()))
   function iconHeart(){return p('M24 10Q10 -4 2 12Q-1 26 24 44Q50 24 46 12Q39 -4 24 10',coral)}
   const dash=stroke('M109 148L47 164M131 147L175 171',leaf,22)+hand(43,164,-27)+hand(169,173,-53)
   const satchel=place(137,95,21,.85,bag)
   return pose(dash,place(115,93,-11,.92,shell)+place(118,75,23,.95,coat('#7ecaff'))+satchel+
    hand(163,127,-49)+place(87,77,-17,.88,head+cap)+move(-4,-13,letter)+hand(32,133,-64)+
    stroke('M152 47H184M167 60H187','#4dd2f4',6))
  }
  if(n===2){
   const hat=turn(-4,100,42,p('M51 42Q55 9 75 9H119Q139 9 145 42Z','#ffb535')+rect(56,28,87,10,5,'#e95644')+
     stroke('M19 49Q95 33 174 49','#ffe272',15)+petal(130,32,17,milk))
   const flowers=turn(7,149,139,p('M109 122L151 183L173 115Z','#ffb751')+
    p('M133 127Q96 140 101 104Q121 105 133 127M149 128Q179 73 187 107Q182 130 149 128','#1d9c5c')+
    petal(153,103,21,'#ff655d')+petal(174,126,21,milk)+petal(131,128,21,'#f984c6'))
   const sit=hand(42,166,-24)+hand(109,174,25)
   const denim=coat('#478ece')+wear(rect(54,113,98,34,5,'#ffdd79')+both(rect(69,112,15,42,6,'#478ece')+circle(76,141,4,sun)))
   return pose('',place(86,89,16,.93,shell+denim)+place(80,75,9,.89,head+hat)+sit+
    hand(81,139,-54)+move(2,1,flowers)+hand(136,154,54))
  }
  // Taro's neck stretches forward as the back leg pushes off.
  const dome=p('M66 155Q52 68 131 58Q187 52 191 136L194 149Q152 183 66 155',leaf)+
   p('M78 145Q63 73 132 68Q176 66 181 134Q142 165 78 145','#216e55')+
   p('M105 81Q126 63 151 76L167 98L141 111L108 101ZM148 119L173 106L181 134L159 146Z','#55bd6c')+
   stroke('M134 164Q174 160 189 143','#b8e96c',11)
  const stride=turn(-19,137,164,rect(127,146,37,46,15,jade))+
   turn(25,47,163,rect(11,151,66,29,14,leaf))
  const chest=place(109,109,23,.8,body+shirt)
  const reach=place(71,93,-16,.88,head+gear)
  return pose(stride,dome+chest+reach+turn(13,90,169,rect(73,144,33,52,16,jade))+
   p('M175 135Q198 136 198 161L164 150Z',jade))
 }
 if(i===12){
  const blue='#738bf7',dark='#4e57be',aqua='#27c2f8'
  const tail=p('M105 166Q158 171 162 130Q142 104 153 78Q174 87 175 108Q181 89 196 90Q204 120 180 133Q168 187 103 188Z',dark)
  const whale=p('M13 114C13 66 40 36 91 36C142 36 160 69 160 112L161 131Q162 149 171 156Q149 189 95 189Q27 189 15 131Q13 124 13 114Z',blue)
  const chin=p('M15 134Q104 118 161 148L166 161Q142 189 95 189Q28 189 15 134Z','#e6f5ff')+
   stroke('M50 145L59 166M73 142L76 174M96 143V178M118 146L114 171','#a8d9fd',5)
  const face=gaze(37,92,navy,n===1?4:n===2?2:-3,n?-1:-6,n===2?'sleep':'',36,42,89)+
   paired(oval(39,113,10,5,'#ff9cb2'),89)+
   (n===2?lips(stroke('M77 115Q88 126 101 115',navy,5)):smile(89,115,1.18))
  if(f.hood)return whale+chin+face
  if(n===1){
   const umbrella=turn(12,150,64,stroke('M148 2V132Q148 147 138 144','#bc7543',7)+
    p('M100 41Q104 6 148 6T198 41Q181 32 166 43Q148 33 130 43Q117 33 100 41','#f74758')+
    p('M130 43Q130 11 148 6Q167 12 166 43Q148 33 130 43',milk))
   const hat=turn(-6,85,47,p('M34 62Q42 22 67 22H106Q126 22 141 62Z','#ffcc27')+
    stroke('M24 63Q76 51 143 60','#ffad13',15)+stroke('M56 42L63 34','#fff7ae',6))
   const rain=place(87,86,-12,.9,whale+face+coat('#ffb617')+wear(stroke('M87 132V189','#ea8818',6))+
    p('M21 130L88 139L66 157M88 139L139 131L109 157','#ffe693')+circle(87,151,4,navy)+circle(87,169,4,navy)+hat)
   return pose('',turn(12,100,128,move(-7,1,tail))+rain+move(-5,6,umbrella)+
    turn(-37,129,134,oval(129,134,26,15,dark))+stroke('M26 190H97M117 190H140','#55d9f5',7)+
    p('M20 12Q3 35 20 35Q35 35 20 12M42 5Q30 21 42 21Q54 21 42 5',aqua))
  }
  if(n===2){
   const cap=p('M19 67Q47 -10 151 19L175 43L144 35L155 67Q76 38 19 67','#4142a8')+
    stroke('M24 65Q86 40 150 65','#c1d7ff',14)+circle(172,43,13,sun)+star(67,36,13)+star(110,29,8,white)
   const moon=p('M144 108C116 158 172 171 193 141C193 187 131 200 111 159Q99 122 144 108','#ffca30')+star(166,123,14,'#fff6a4')
   const curl=p('M87 143C139 136 194 147 167 89Q142 81 141 61Q160 60 171 73Q174 45 194 47Q202 73 180 88Q227 182 102 174Z',dark)
   const sleep=place(92,89,23,.92,whale+coat('#403999')+wear(star(58,159,11)+star(33,145,6,white))+face+cap)
   return pose('',curl+sleep+move(-6,-7,moon)+turn(16,101,149,oval(101,149,28,15,dark))+star(15,36,8,milk))
  }
  const flukes=p('M83 150Q154 164 153 87C120 75 115 48 121 33Q151 36 160 68Q163 38 196 29Q205 75 173 88Q183 171 105 182Z',dark)+
   p('M159 70Q130 52 128 44Q155 46 159 70M169 69Q178 47 190 43Q188 61 169 69','#a5b9ff')
  const splash=p('M56 63C42 33 8 60 9 35Q13 20 34 31L51 43Q39 11 53 8Q69 6 65 37Q82 10 94 25Q105 40 81 42Q69 40 68 61Z',aqua)+
   circle(24,11,6,aqua)+circle(105,49,6,aqua)
  const float=place(83,100,-11,.89,whale+(sleeveColor(f.outfit)?'':chin)+face+shirt+gear)
  return pose('',flukes+(f.look?'':splash)+float+
   p('M106 132Q125 115 145 137Q170 163 130 157Q100 152 106 132',dark)+
   stroke('M36 186H70M107 188H160','#7eddff',7))
 }
 if(i===13){
  const violet='#b571f2',shade='#8140c9',ink='#462366'
  const head=rect(25,20,150,125,60,violet)+oval(68,41,12,6,'#d8a4ff')+circle(85,34,4,'#d8a4ff')+
   both(oval(52,100,11,6,'#ff9bc8'))+gaze(35,79,ink,n===1?3:n===2?-2:5,n===2?2:n===1?-1:4,n===2?'cool':'',36,43)+
   lips(oval(100,109,17,14,'#ff97cc')+oval(100,108,8,9,ink))
  if(f.hood)return head
  if(n===1){
   const beret=turn(-13,91,30,rect(84,4,12,18,6,'#b82c45')+oval(91,32,61,21,'#ff5057')+rect(41,40,100,13,6,'#bc2945'))
   const brush=turn(20,168,119,rect(161,82,13,103,6,'#ffbf38')+rect(155,78,25,27,4,milk)+
    p('M174 37Q173 46 182 65Q189 86 167 86T153 58Z',navy)+p('M174 37Q172 45 181 63Q166 69 151 62Q154 49 174 37','#1fd5ec'))
   const palette=turn(-20,69,157,oval(69,157,44,26,'#ffdb95')+circle(42,152,8,coral)+circle(65,144,8,'#4485ec')+
    circle(88,150,8,'#48b954')+circle(68,169,8,'#b6724d'))
   const paint=place(79,83,17,.87,head+coat('#395dbc')+beret+circle(53,103,6,'#39dbec')+circle(65,114,4,'#ffcf46'))
   const wiggle=stroke('M91 128Q151 176 182 139M104 135Q117 188 148 177M84 132Q40 181 67 187',shade,18)+
    stroke('M42 89Q7 95 17 59M120 149Q118 192 99 179',violet,17)
   const swipe=turn(-22,165,135,brush)
   return pose('',wiggle+paint+scope('coastBrush',swipe)+move(-11,-10,palette)+
    stroke('M18 149Q29 177 48 154M125 128C134 152 177 146 169 112',violet,18)+
    circle(169,113,5,'#fab1f9')+circle(158,137,5,'#fab1f9'))
  }
  if(n===2){
   const crown=turn(7,100,35,p('M52 45L43 10L78 24L100 3L121 24L158 10L148 45Z',sun)+
    rect(51,36,98,13,6,'#ec8a16')+p('M100 18L113 32L100 46L86 32Z','#ff366f')+circle(98,29,4,white))
   const orb=turn(-9,26,113,rect(21,79,10,102,5,'#ffb932')+circle(26,79,19,'#ffe35c')+star(26,79,14,'#fc3d70'))
   const cape=p('M52 122Q48 157 25 176Q70 195 100 156Q130 195 175 176Q145 154 148 122Z','#d82264')+
    stroke('M45 126Q100 158 155 126',milk,15)+circle(100,142,13,sun)+circle(100,142,7,'#9742d0')
   const train=p('M98 130Q153 152 190 126Q209 155 165 165L80 164Z','#ad1b59')
   const arch=stroke('M120 149Q195 110 173 48M99 131Q42 170 75 185M89 140Q52 148 45 182',shade,18)+
    stroke('M109 130Q50 165 67 183M97 143Q147 205 184 157',violet,20)
   return pose('',train+arch+place(109,92,-14,.94,head+cape+crown)+move(1,-8,orb)+
    stroke('M68 131Q34 167 26 115M139 121Q188 154 185 94',violet,19)+
    circle(185,96,5,'#fab1f9')+circle(172,127,5,'#fab1f9'))
  }
  // Inky balances on one tentacle. The others curl at different heights.
  const lilac='#ffabed'
  const swirl=stroke('M84 121C77 179 121 175 104 187M139 88C174 72 148 24 184 23M117 127Q99 152 152 179M59 90Q28 117 16 75',shade,19)+
   stroke('M60 130Q28 184 12 147M105 123C92 151 36 189 74 185M124 102C154 174 193 135 185 108M133 105C161 103 188 88 169 65',violet,20)+
   circle(20,154,4.8,lilac)+circle(40,148,5.5,lilac)+circle(168,137,5,lilac)+circle(184,122,5,lilac)+circle(180,89,5,lilac)
  const bulb=place(89,80,17,.88,head+shirt+gear)
  return pose('',swirl+bulb+oval(178,22,10,8,shade)+
   oval(101,188,13,8,shade))
 }
 if(i===14){
  const red='#ff5847',dark='#d43546'
  const claw=(x,y,d)=>move(x,y,turn(d,0,0,p('M6 -26C-25 -23 -25 20 -4 21Q24 24 16 -9Q12 -17 9 -9L3 2Q-5 -10 6 -26',red)))
  const face=rect(35,50,130,127,52,red)+oval(100,145,44,27,'#ff9679')+
   both(circle(69,78,28,red)+oval(57,110,10,6,'#ffb67f'))+
   gaze(31,79,navy,n===2?3:n===1?-3:4,n===1?2:n===2?0:-5,n===2?'squint':'',39,45)+
   (n===2?lips(oval(93,115,9,8,navy)):smile(100,113,1.22))
  if(f.hood)return face
  if(n===1){
   const hat=turn(4,100,40,p('M55 45L71 14Q104 0 130 14L145 45Z','#ffb02d')+
    rect(63,26,80,12,5,'#049c84')+p('M23 29Q100 47 177 29Q179 59 100 59T23 29','#ffd947')+
    stroke('M42 43L57 51L72 43L87 52L101 44L117 52L132 43L147 50L160 43',dark,4))
   const maraca=(x,y,d)=>move(x,y,scope('coastMaraca',turn(d,0,0,rect(-5,-1,10,61,5,'#ffbe2a')+oval(0,0,16,22,'#05b894')+
    stroke('M-13 -4Q0 4 13 -4',sun,6)+stroke('M-9 8Q0 12 9 8',milk,4))))
   const poncho=p('M43 129Q100 149 157 129L166 166L98 186L34 165Z','#009b87')+
    stroke('M44 157L100 174L156 157',sun,7)+stroke('M43 143L100 159L157 143','#ff7956',5)
   const cha=stroke('M65 137L42 153L14 139M73 142L43 165L35 189M78 150L62 183M122 145L146 174L168 176M118 135L151 156L186 146M128 136L162 143L173 120',dark,13)
   const shake=stroke('M52 108Q30 141 27 98M144 112Q171 133 171 67',dark,14)
   return pose(cha,shake+place(90,80,-12,.87,face+hat+poncho)+
    maraca(21,69,-9)+maraca(179,31,17)+claw(26,104,19)+claw(169,69,-15))
  }
  if(n===2){
   const cap=turn(-7,100,41,circle(100,16,9,'#835439')+p('M40 54Q47 18 100 18Q153 18 160 54Z','#ce9356')+
    stroke('M80 25L77 47M102 22V48M124 25L127 47M58 36H142','#925b37',5)+rect(26,45,148,14,7,'#745036'))
   const coatArt=coat('#b5723f')+both(p('M40 124L84 135L100 171L61 148L70 144Z','#ffd596'))+
    p('M84 133L100 161L116 133Q100 139 84 133',milk)+circle(100,171,4,navy)
   const lens=stroke('M151 108L181 143','#633a33',13)+oval(131,79,32,32,'#78dfff3d','#854b37',7)+
    stroke('M110 69Q114 61 123 58',white,5)
   const tiptoe=stroke('M82 150L37 133L11 147M86 158L32 164L19 182M87 163L67 188M123 153L167 150L189 133M131 161L174 163L187 180M129 161L149 187',dark,13)
   const peek=place(113,83,14,.94,face+coatArt+cap+lens+stroke('M148 141Q162 150 179 134',dark,13)+claw(176,137,-18))
   return pose(tiptoe,stroke('M64 132Q12 130 34 90',dark,14)+peek+claw(32,86,20))
  }
  const dancing=stroke('M61 141L35 137L11 149M78 157L49 159L34 182M92 162L83 188M127 147L164 138L186 154M112 153L152 160L152 183M112 157L123 187',dark,13)
  const pincer=(x,y,d,size)=>g('translate('+x+' '+y+') scale('+size+')',claw(0,0,d))
  return pose(dancing,stroke('M63 121Q23 115 32 68M139 114Q186 124 170 49',dark,16)+
    place(99,86,12,.89,face+shirt+gear)+pincer(30,67,-29,1.4)+pincer(163,45,-24,1.63))
 }
 if(i===15){
  const blue=n?'#393858':'#4c5286',ink='#19213c',orange='#ffa421'
  const torso=coat(blue)+oval(100,141,41,38,milk)
  const head=p('M28 77Q28 19 95 19Q167 19 167 82Q167 130 105 130Q28 130 28 77Z',blue)+
   (n||f.look?'':p('M101 29L76 7Q110 5 124 23L136 13L132 34Z',blue))+
   p('M39 80C38 40 74 33 98 54C125 30 154 50 155 78Q155 124 100 125T39 80','#cee1ef')+
   gaze(31,75,ink,n===1?4:n===2?-2:5,n?0:3,n===2?'wink':'',34,40)+oval(52,98,10,6,'#ff976d')+
   lips(p('M77 99Q112 70 145 104Q128 120 97 121Q85 116 77 99Z','#ff6325')+
    p('M77 99Q93 83 111 87Q117 103 115 119L97 121Q80 114 77 99',orange)+
    p('M78 99Q87 91 98 90L104 120L97 121Q83 114 78 99',blue)+
    stroke('M107 106Q123 111 139 105','#c1382d',3.5))
  if(f.hood)return torso+head
  const wing=(x,y,d)=>turn(d,x,y,oval(x,y,15,32,blue))
  if(n===1){
   const flight=p('M29 67Q29 9 98 9Q165 9 168 66H151L145 49Q98 42 51 49L45 67Z','#985230')+
    both(rect(51,19,45,34,15,'#f2b268')+rect(56,24,35,24,11,'#67cdf5')+
    p('M60 43L73 24H82L66 47Z','#e3f8ff')+rect(22,53,19,38,8,'#713936'))+rect(94,31,12,8,3,'#f0bf83')
   const plane=p('M20 156L8 124Q18 111 40 138L150 143Q181 162 149 177Q49 190 20 156','#fc4243')+
    rect(131,137,41,43,14,'#ffb729')+rect(169,150,19,17,7,'#1c3852')+star(96,160,15,milk)+
    g('translate(184 157) scale(.38 1) translate(-184 -157)',scope('coastPropeller',turn(23,184,157,rect(170,117,28,80,14,'#67d7ff'))))+circle(184,157,10,sun)+
    p('M58 155H86L62 189H18Z','#da334c')+stroke('M42 174L70 174',milk,5)
   const fuselage=p('M84 116Q45 107 12 98L26 116L10 126L86 139',coral)+torso+
    turn(5,100,75,head+flight)+plane+wing(70,139,78)
   return pose('',place(92,80,-21,.85,fuselage)+stroke('M5 124L29 116M7 108L21 103','#58d8fa',6))
  }
  if(n===2){
   const uniform=coat(milk)+wear([65,86,107,128].map(x=>rect(x,120,8,67,4,'#ff8f82')).join(''))+
    both(p('M100 139Q72 119 76 141Q74 159 100 144Z','#da3449'))+circle(100,141,6,coral)
   const hat=turn(-8,100,33,p('M50 41L45 14L100 21L155 14L150 41Z',milk)+p('M47 14L100 21L58 35Z','#badbe9')+
    rect(46,31,108,15,5,milk)+rect(46,36,108,5,2,coral))
   const shake=stroke('M38 117L25 78H12',coral,6)+rect(11,114,49,42,9,'#f36f9f')+
    rect(8,109,55,12,6,'#ffdceb')+p('M12 110Q12 92 27 95Q36 74 44 96Q59 92 56 110Z',white)+
    circle(40,89,8,coral)+stroke('M20 124L28 146M39 124L47 146',milk,7)+oval(37,158,33,6,'#74c8e9')
   const slide=stroke('M137 145L154 176',orange,16)+turn(46,85,170,oval(85,170,28,14,orange))+turn(-14,159,180,oval(159,180,26,13,orange))
   const balance=p('M139 130Q162 146 182 89Q197 92 191 122Q190 159 143 157Z',blue)
   return pose(slide,balance+place(100,86,-22,.9,torso+uniform)+place(117,81,-13,.86,head+hat)+
    turn(23,64,148,oval(64,148,36,14,blue))+move(6,-24,shake))
  }
  const sail=p('M69 110Q25 84 22 35C3 37 -3 76 12 90Q6 116 53 132Z',blue)+
   p('M119 108Q160 134 192 101Q203 128 180 142Q174 162 138 150Z',blue)
  const kick=stroke('M90 141L60 162M124 135L136 176',orange,16)+
   turn(41,61,162,oval(61,162,27,14,orange))+turn(-17,136,176,oval(136,176,28,15,orange))
  return pose(kick,sail+place(101,79,10,.89,torso+shirt)+place(103,83,17,.91,head+gear)+
   stroke('M29 80L21 61M160 139L179 126','#777fb2',6))
 }
 return ''
}

const woodsRoster=[
 ['Fox','Ember','Courier','Star Mage'],
 ['Raccoon','Bandit','Detective','Street Beat'],
 ['Bunny','Clover','Gardener','Rosebud'],
 ['Bear','Honey','Bumblebee','Pastry Chef'],
 ['Frog','Puddle','Pond Prince','Rainy Day'],
 ['Duck','Sunny','Flight School','Lifeguard'],
 ['Deer','Hazel','Winter Bells','Wildflower']
]
const woodsTorso='M63 111Q50 132 54 158Q57 184 100 184T146 158Q150 132 137 111Z'
function woodsExtras(i,f,part){
 if(part==='body'){
  if(!f.outfit)return ''
  // Preserve the full bib on the rabbit, whose chin sits lower.
  const fit=i===18?'translate(100 132) scale(1.06 .7)':'translate(100 122) scale(1.07 .84)'
  return trimmed(woodsTorso,g(fit,cloth(f.outfit)))
 }
 if(!f.look&&!f.specs)return ''
 const [eyeY,gap,top,width,band]=[
  [76,32,20,1.05,1.21],[79,33,21,1.12,1.26],[91,31,39,1.08,1.18],
  [80,32,22,1.15,1.26],[59,37,17,1.17,1.34],[73,34,18,1.16,1.28],[86,32,28,1.05,1.1]
 ][i-16]
 let hat=''
 if(f.look){
  const headphones=f.look===5,ears=f.look===3,halo=f.look===9
  const y=headphones?eyeY-55:ears?Math.max(top,28):halo?Math.max(23,top-2):i===20?(f.look===1?23:16):top
  const sy=headphones?(i===20?.88:1):i===19&&ears?.76:i===20?(ears?.65:f.look===1?1:.72):ears?1:.95
  const sx=headphones?(i===20?1.23:band):i===19&&ears?.86:ears||halo?1:width
  hat=g(`translate(100 ${y}) scale(${sx} ${sy}) translate(-60 0)`,hatArt(f.look,0))
 }
 const specs=f.specs?g(`translate(100 ${eyeY}) scale(${gap/27} ${i===20?1.33:1.09}) translate(-60 -49)`,glassesArt(f.specs,0)):''
 return hat+specs
}
function woodsCoach(i,n=0,f={}){
 if(n)f={}
 const pair=a=>paired(a,100),tilt=(x,y,angle,art)=>g('rotate('+angle+' '+x+' '+y+')',art)
 const action=(name,x,y,art)=>'<g class="woods'+name+'" style="transform-origin:'+x+'px '+y+'px">'+art+'</g>'
 const cream='#fff3d8',dark='#282840',pink='#ff8c8e',golden='#ffbf2a',leaf='#238c61',sleeve=sleeveColor(f.outfit)
 const star=(x,y,r,color)=>g('translate('+x+' '+y+') scale('+r/22+') translate(-24 -24)',p(gemstar,color))
 const flower=(x,y,color,k=1)=>g('translate('+x+' '+y+') scale('+k+')',
  [0,72,144,216,288].map(a=>g('rotate('+a+')',oval(0,-7,6,7,color))).join('')+circle(0,0,5,'#ffcb34'))
 const nose=(y,c=dark)=>g('translate(100 '+y+')',p('M-11 -2C-12 -10 12 -10 11 -2Q10 3 3 6Q0 8 -3 6Q-10 3 -11 -2',c))
 const grin=(y,k=1,c=dark)=>lips(g('translate(100 '+y+') scale('+k+')',p('M-17 -5Q0 -2 17 -5C22 -6 16 13 0 13S-22 -6 -17 -5',c)+p('M-12 9Q0 -1 12 9Q0 18 -12 9','#ff7182')))
 const cheeks=(x,y,c=pink)=>pair(oval(x,y,10,5,c))
 const gaze=(x,y,c,dx=1,dy=1,wink=0,k=1)=>{
  if(f.specs&&![2,4].includes(f.specs))return ''
  const dot=(a,b,side)=>{
   const scale=f.specs?(i===20?1.03:.84):k
   const xx=dx+side*2
   let open=rect(-16,-20,32,40,16,white)+rect(xx-10,dy-14,20,28,10,c)+circle(xx-3.6,dy-7,4.3,white)
   if(i===17&&!n&&!f.specs)open+=p(side>0?'M-18 -21H18V-9L-18 -15Z':'M-18 -21H18V-17L-18 -8Z','#34405f')
   if(i===19&&!n&&!f.specs)open=f.hood?open:stroke('M-13 -1Q0 12 13 -1',c,7)
   return g('translate('+a+' '+b+') scale('+scale+')',wink===side?stroke('M-12 3Q-2 -12 12 3',c,7):open)
  }
  return eyes(dot(x,y,1)+dot(200-x,y,-1))+eyeReactions(x,y,c,100)
 }
 const arm=(d,fur,border='',shade=fur)=>stroke(d,fur,23)+(border?stroke(border,sleeve||shade,24):'')
 const body=(fur,belly,add='')=>p(woodsTorso,fur)+trimmed(woodsTorso,(belly?oval(100,146,31,33,belly):'')+add)
 const feet=(fur,y=184)=>pair(oval(75,y,18,11,fur))
 const pad=(x,y,c,blush)=>circle(x,y,17,c)+oval(x,y+5,7,5,blush)+circle(x-8,y-4,3,blush)+circle(x,y-7,3,blush)+circle(x+8,y-4,3,blush)
 let back='',legs='',torso='',arms='',cape='',front='',head='',hat='',lean=0
 let headPose='',bodyPose=''
 // Face and eyewear move as one. The wardrobe uses the torso's separate local frame.
 const spring=(x,y,a,k,u,v,b,z)=>{
  headPose='translate('+x+' '+y+') rotate('+a+') scale('+k+') translate(-100 -85)'
  bodyPose='translate('+u+' '+v+') rotate('+b+') scale('+z+') translate(-100 -143)'
 }
 if(i===16){
  const fur='#ff8037',russet='#e75123',cocoa='#66303b',ink='#402339',chest='#fff2d5'
  const ear=p('M28 74Q14 50 21 21Q25 -2 41 8Q69 22 87 47Z',fur)+
   p('M32 70Q25 41 31 23Q33 15 42 21Q65 35 68 48Z',cocoa)+
   p('M33 71L30 37Q39 40 44 50L43 33Q52 39 57 55Z','#ffb89a')
  const face=p('M24 87Q25 26 100 26Q175 26 176 87L188 94Q186 100 174 102L181 108Q157 133 100 135Q43 133 19 108L26 102Q14 100 12 94Z',fur)+
   p('M12 94Q41 76 75 90Q100 105 125 90Q159 76 188 94Q186 100 174 102L181 108Q157 133 100 135Q43 133 19 108L26 102Q14 100 12 94Z',chest)+
   (n||f.look&&![5,9].includes(f.look)?'':pair(stroke('M57 52Q64 47 72 48',chest,6)))
  const smile=lips(stroke('M84 111Q98 126 117 110',ink,5))
  head=(f.look===3?'':pair(ear))+face+gaze(68,76,ink,n===2?3:-2,n===2?-3:1,n===2?-1:0,.97)+
   cheeks(47,102,'#ffaf8a')+nose(98,ink)+(n===2?smile:grin(113,.88,ink))
  // Curl the brush behind the seated haunch. One clipped shape follows the flick.
  const brush='M102 170C152 154 141 124 187 101Q192 99 191 104C186 124 209 144 185 170Q166 194 103 182Z'
  back=scope('tailMotion',p(brush,russet)+trimmed(brush,
   p('M114 166C156 181 194 159 199 129V73H107Z',fur)+
   p('M144 124Q157 124 169 141L173 131Q188 136 200 154L199 85H139Z',chest)))
  const haunch=p('M55 138C27 148 33 183 54 186H128Q162 173 135 136Q104 118 55 138Z',russet)
  const boots=tilt(71,177,4,rect(58,160,24,33,10,cocoa))+tilt(107,177,-3,rect(95,160,24,33,10,cocoa))
  legs=haunch+(n||f.outfit?boots:'')
  if(!n){
   spring(89,85,-5,.91,90,139,-2,.98)
   torso=body(fur,'',p('M61 115Q69 150 88 163L89 157L100 171L111 157L112 163Q131 150 139 115Z',chest))
   if(!f.outfit){
    front=p('M55 128Q52 145 60 170H80L73 145Q66 142 55 128M125 128Q128 145 120 170H100L107 145Q114 142 125 128',fur)+
     p('M58 161Q68 167 78 162L80 177C90 189 81 196 68 196Q47 196 56 178ZM102 162Q112 167 122 161L124 178Q133 196 112 196C99 196 90 189 100 177Z',cocoa)
   }else{
    arms=arm('M59 131L47 162',cocoa,'M59 131L49 150',fur)+arm('M121 131L133 162',cocoa,'M121 131L131 150',fur)
   }
  }else if(n===1){
   spring(86,84,-3,.89,88,139,0,1.04)
   const navy='#213e72',blue='#248bed',tan='#e99440'
   hat=p('M41 39Q21 25 43 14Q99 -11 157 14Q179 25 159 39Z',blue)+
    p('M40 31Q100 21 160 31L150 44Q100 35 50 44Z',navy)+
    p('M36 42Q87 33 150 40Q136 51 84 51Q41 51 36 42Z','#265ba7')+
    stroke('M45 35Q100 26 155 35','#ffca45',4)+
    rect(82,17,36,22,5,navy)+rect(85,19,30,17,3,white)+stroke('M87 22L100 30L113 22',blue,3)
   torso=body(blue,'',stroke('M97 132V188',navy,5)+
    p('M62 123L84 149L99 135L115 149L138 123Z',navy)+circle(97,156,3,golden)+circle(97,170,3,golden))
   arms=arm('M58 128L42 159',cocoa,'M58 128L47 149',blue)+arm('M122 132L144 159',cocoa,'M122 132L138 151',blue)
   const bag=rect(101,138,61,42,9,'#973d27')+rect(101,137,61,38,8,'#c36329')+
    p('M99 144Q99 136 107 136H156Q164 136 164 144V149L138 162Q132 166 126 162L99 149Z',tan)+
    stroke('M105 142L132 158L158 142',chest,4)+circle(132,158,7,'#ffd653')
   cape=stroke('M51 124L124 161','#ad572a',12)+stroke('M51 122L124 159',tan,9)
   front=tilt(130,158,-5,bag)
  }else{
   spring(91,105,-4,.8,93,144,-2,1)
   const plum='#48338e',violet='#7756df',gold='#ffcd45'
   const train=p('M65 106Q52 145 4 161Q24 191 75 185L134 185Q173 180 181 157Q133 159 121 110Z',plum)
   back+=train
   hat=p('M35 38Q63 -6 100 -33Q127 -53 157 -25L192 2Q154 -8 145 6L161 40Z',violet)+
    p('M145 6Q152 -12 192 2L153 20Z',plum)+
    p('M53 18Q96 11 155 21L162 41L38 40Z',plum)+
    p('M-5 46C-2 27 99 25 122 30Q190 34 203 48Q191 58 121 48Q79 44 46 51Q5 58 -5 46',violet)+
    star(98,30,20,gold)
   torso=body(fur,chest)
   cape=p('M94 138Q85 177 48 185L20 175Q52 154 52 122L93 133L130 114Q131 154 172 172L136 184Q104 176 94 138Z',violet)+
    p('M48 120Q94 159 138 119Q127 157 94 150Q60 156 48 120Z',plum)
   front=circle(94,149,12,gold)+circle(94,149,6,plum)+star(48,163,9,gold)+
    g('translate(183 58) scale(1.25)',p(sparkle,gold))
  }
 }else if(i===17){
  const fur='#899ab7',mask='#34405f',ink='#1c2340',milk='#e9f2ff'
  const tail='M119 160Q148 165 157 129C166 98 199 106 196 135Q190 184 115 183Z'
  back=scope('tailMotion',p(tail,mask)+trimmed(tail,stroke('M152 125L191 148M134 147L168 178M116 155L131 188',fur,14)))
  legs=feet(mask)
  const ear=p('M32 64Q16 4 42 12Q66 17 79 43Z',milk)+p('M36 57Q26 14 46 22L64 42Z',mask)
  const tuft=f.look&&![5,9].includes(f.look)?'Q106 24 123 29':'L76 15Q96 13 106 24L111 10Q119 12 123 29'
  head=pair(ear)+p('M24 87Q31 31 86 26'+tuft+'Q169 39 176 87Q191 132 100 135Q9 132 24 87Z',fur)+
   p('M25 83Q69 60 100 80Q131 60 175 83Q191 132 100 135Q9 132 25 83',milk)+
   pair(p('M24 74Q65 35 97 68Q96 109 53 108Q28 104 23 91Z',mask)+stroke('M51 55Q62 48 74 51',milk,7))+
   gaze(67,79,ink,n===1?4:n===2?-2:-5,n?3:1,0,1.02)+cheeks(47,111)+oval(100,112,28,20,white)+nose(100,mask)+
   (n===1?lips(oval(100,117,7,8,ink)):n===2?grin(115,.83):lips(stroke('M90 114Q101 125 114 110',ink,5)))
  if(!n){
   // Bandit peers around the curled tail and asks for quiet.
   spring(78,91,-16,.82,107,146,-18,.97)
   const curl='M105 148C159 156 177 103 142 62C122 31 157 12 176 41C218 105 188 191 116 184Z'
   back=scope('tailMotion',p(curl,mask)+trimmed(curl,stroke('M127 62L191 36M147 100L200 81M141 124L193 139M122 143L151 190',fur,18)))
   legs=tilt(138,178,-24,rect(113,164,53,27,13,mask))+rect(46,169,50,24,12,mask)
   torso=body(fur,milk)
   arms=arm('M133 135Q167 140 151 169',mask,'M137 135L150 144',fur)
   front=stroke('M85 158Q62 156 78 139',mask,23)+rect(72,111,14,47,7,mask)+rect(83,134,18,18,9,mask)
  }else if(n===1){
   spring(91,85,-14,.96,95,137,-7,1.04)
   legs=tilt(57,174,24,rect(29,159,49,28,14,mask))+rect(105,167,49,26,13,mask)
   hat=p('M44 39Q54 8 99 8T155 39Z','#d88a48')+
    stroke('M61 20Q100 13 139 20M85 14V30M115 14V30','#965339',4)+
    oval(100,9,9,5,'#884734')+p('M44 32Q100 24 156 32L164 41Q164 47 151 44Q100 37 49 44Q36 47 36 41Z','#914c32')+
    p('M44 31Q100 23 156 31L162 38Q100 31 38 38Z','#ffd38a')+
    stroke('M149 104L175 157','#784632',14)+circle(133,79,33,'#633145')+circle(133,79,27,'#a7edff')+circle(133,79,21,white)+
    eyes(rect(124,66,23,32,11,ink)+circle(131,74,5,white))+
    scope('joyEyes',stroke('M122 84Q133 65 144 84',ink,6))+scope('softEyes',stroke('M122 82Q133 90 144 78',ink,5))+stroke('M113 72Q114 63 125 60',white,5)
   torso=body('#edac61','',pair(p('M50 119L80 117L96 160L66 145L74 138Z','#995134'))+
    rect(96,142,8,45,4,'#bd653b')+pair(circle(84,166,4,'#633145')))
   arms=arm('M65 125L47 160',mask,'M64 125L50 149','#e6a157')+arm('M136 146L174 120',mask,'M132 148L154 134','#e6a157')
   front=oval(169,117,16,15,mask)+tilt(49,148,-19,rect(19,118,50,59,7,'#5c2a35')+
    rect(24,118,46,54,5,'#fff4ce')+stroke('M33 134H60M33 146H53','#d89566',5)+oval(27,159,14,12,mask))
  }else{
   spring(103,83,13,.91,100,134,15,1.04)
   legs=stroke('M66 153L26 138M114 155L128 176',mask,26)+
    tilt(27,132,24,rect(9,110,31,48,15,'#18d8cd')+rect(9,110,12,48,6,white))+rect(105,167,54,24,12,'#18d8cd')+rect(105,184,55,10,5,white)
   hat=stroke('M24 79C12 -9 188 -9 176 79','#572ac1',14)+stroke('M25 70C20 -6 180 -6 175 70','#ac76ff',8)+
    pair(rect(12,54,28,49,12,'#5030b6')+rect(12,55,21,43,10,'#a984ff')+rect(19,65,7,22,4,'#62ffe4'))
   torso=body('#8d4df4')
   arms=arm('M62 132L29 149',mask,'M61 132L41 145','#9859fc')+
    stroke('M137 141Q188 159 164 103','#9859fc',24)
   front=oval(164,108,15,17,mask)+action('Boom',50,157,g('translate(16 -9)',tilt(88,157,14,
    rect(24,131,126,52,10,'#262455')+rect(24,128,126,50,10,'#5744b3')+
    [51,123].map(x=>circle(x,153,20,'#242352')+circle(x,153,13,'#48e8ef')+circle(x,153,7,'#333069')).join('')+
    rect(73,138,28,12,4,'#ff83c7')+stroke('M78 162H95','#bdaeff',5)+oval(28,147,13,14,mask))))
  }
 }else if(i===18){
  const fur='#fff7ff',rose='#ffa4ba',edge='#f5cddd',ink='#582c4b',candy='#ef4983'
  const ear=tilt(66,64,-13,rect(45,4,39,71,20,fur)+rect(54,13,21,54,11,rose))
  const flop=p('M119 61Q111 5 147 4Q176 4 178 34Q179 47 165 46Q156 46 148 32Q150 49 142 66Z',fur)+
   p('M137 48Q146 19 154 24Q148 27 149 54Z',edge)+
   p('M127 53Q123 8 150 16Q140 15 136 54Z',rose)
  const ears=f.look===3?'':n===2?pair(ear):ear+flop
  head=ears+p('M28 101Q28 40 100 40T172 101Q175 142 100 142T28 101',edge)+
   p('M28 99Q28 40 100 40T172 99Q175 137 100 137T28 99',fur)+
   gaze(69,91,ink,n===1?1:n===2?-1:3,n===1?3:-3,n===2?1:!n&&!f.hood&&!f.specs?-1:0,.94)+cheeks(48,110,'#ff94ae')+
   grin(120,.91,ink)+rect(94,114,12,10,2,white)+pair(oval(91,111,11,7,'#fce0ea'))+
   p('M92 105Q92 98 100 103Q108 98 108 105Q108 109 100 113Q92 109 92 105','#fb6184')
  if(!n){
   // Clover is airborne, one foot kicked out and one tucked underneath.
   spring(94,79,-16,.84,105,126,-19,.9)
   legs=tilt(58,164,44,oval(58,164,21,33,edge)+oval(58,161,19,31,fur)+oval(58,165,11,15,rose))+
    stroke('M132 145L157 134',edge,24)+tilt(168,129,48,oval(168,129,26,16,fur)+oval(173,126,14,8,rose))
   torso=body(edge,white)
   arms=arm('M74 125Q28 163 16 111',fur,'M73 126L51 136')+
    arm('M132 117Q184 114 179 65',fur,'M130 117L155 111')
   front=pad(179,64,fur,rose)
  }else if(n===1){
   spring(93,87,-13,.91,98,140,7,1.08)
   legs=pair(tilt(46,166,-26,oval(46,166,20,30,edge)+oval(46,162,18,28,fur)+oval(46,166,11,16,rose)))
   hat=p('M48 53Q54 23 99 23T152 53Z','#f2b340')+stroke('M54 43Q100 36 146 43',leaf,10)+
    oval(100,54,73,11,'#ffcf62')+flower(63,43,'#fff8d2',1.28)
   torso=body('#60c46e','',pair(stroke('M65 128L80 157','#347dd8',13))+rect(64,147,72,39,9,'#347dd8'))
   arms=pair(stroke('M73 133Q38 150 56 166','#58be62',23))
   const carrot=p('M43 166Q38 155 115 133Q137 127 143 150Q148 177 122 179Q50 182 43 166Z','#ff762c')+
    p('M43 166Q38 155 115 133Q137 127 143 150Q110 165 43 166Z','#ff9d39')+
    stroke('M87 147L91 156M110 166L113 175','#ed5a29',5)
   front=g('translate(-21 -15) scale(1.16 1.06)',tilt(104,153,-16,stroke('M135 153L172 137M136 152L149 124M135 153L171 156','#279756',13)+
    stroke('M135 151L161 134','#89dc44',12)+carrot)+
    tilt(67,158,28,oval(67,158,15,12,fur))+tilt(140,165,-25,oval(140,165,15,12,fur)))
  }else{
   spring(89,85,14,.88,98,133,14,.98)
   hat=p('M47 56Q77 25 110 45Q142 20 159 47Q136 62 119 54Q87 50 47 56','#44ae6c')+
    flower(66,44,'#ff88a3')+flower(97,39,'#ff547c',1.3)+flower(127,44,'#ffa5b2')
   legs=rect(98,161,19,33,10,edge)+oval(107,188,14,8,candy)+
    tilt(65,162,-38,rect(30,153,50,19,10,edge)+oval(34,160,14,10,candy))
   arms=arm('M68 131Q20 157 16 101',fur)+arm('M126 133Q154 149 174 117',fur)
   torso=body('#ef528c')
   cape=tilt(100,147,14,p('M68 134Q54 153 37 157Q42 184 76 172Q96 195 125 173Q159 181 164 160Q145 154 131 135Z','#fb608f')+
    pair(p('M97 139Q84 167 57 163Q70 144 77 136Z','#ff95bb'))+p('M81 140Q100 202 119 140Z','#ffb4ce'))
   front=flower(100,149,'#db295b',.86)+tilt(169,119,7,stroke('M171 147L169 75',leaf,5)+
    p('M172 125Q189 111 191 123Q184 135 172 132Z',leaf)+flower(169,78,'#f94a84',1.9)+circle(171,130,11,fur))
  }
 }else if(i===19){
  const fur='#c47840',honey='#e9a05b',coffee='#5e3329',choc='#45252c',tan='#ffdeb0'
  const ear=circle(46,43,25,fur)+circle(46,43,14,'#88432d')
  head=pair(ear)+rect(24,24,152,116,54,fur)+rect(24,24,152,110,54,honey)+
   pair(stroke('M57 53L71 50','#9a552f',7))+gaze(68,80,choc,n===2?3:n===1?-1:-3,n===2?2:4,n===2?1:0)+
   cheeks(44,103,'#fa8f6b')+oval(100,108,34,25,tan)+
   (n===1?lips(stroke('M90 115Q100 123 111 114',coffee,5)+oval(109,118,7,6,pink)):n===2?grin(115,.86,coffee):f.hood?lips(stroke('M88 114Q100 124 112 114',coffee,5)):lips(oval(100,118,12,10,coffee)+oval(100,123,8,4,pink)))+nose(99,coffee)
  if(!n){
   // Honey is mid-yawn, seated low with one paw at the cheek.
   spring(94,79,17,.9,109,143,11,1.22)
   torso=body(fur,tan)
   arms=arm('M146 134Q187 167 150 169',honey,'M151 137L161 151')
   const toe=tilt(53,165,-20,oval(53,165,28,33,fur)+oval(53,166,24,28,coffee)+
    oval(53,173,14,11,'#eea566')+circle(44,156,5,'#eea566')+circle(58,153,5,'#eea566'))
   front=arm('M68 150Q38 150 53 110',honey,'M63 148L48 139',fur)+tilt(55,110,21,oval(55,110,15,19,honey))+
    toe+tilt(161,171,20,oval(161,171,27,25,coffee)+oval(161,174,16,12,'#eea566'))
  }else if(n===1){
   spring(109,77,13,.82,94,127,13,.98)
   back=g('translate(0 -37)',pair(tilt(39,151,-18,oval(34,132,22,43,'#7fdafa')+oval(34,133,16,34,'#b3f0ff')+
    oval(41,162,16,23,'#89dfff'))))
   hat=pair(stroke('M91 35Q81 11 65 13',coffee,6)+circle(65,13,10,'#ffbd23'))+
    p('M34 45Q47 21 100 21T166 45Q100 33 34 45','#ffe038')+circle(100,34,11,coffee)+star(100,34,10,'#fff3a5')
   torso=body('#ffd132','',stroke('M50 137Q100 162 150 137M51 162Q100 185 149 162',choc,11))
   legs=stroke('M75 151L29 165M106 149L117 173',choc,26)+tilt(29,160,19,oval(29,160,16,22,choc))+oval(117,178,21,13,choc)
      arms=pair(stroke('M75 124L56 153',choc,23))
   front=g('translate(-11 -12) scale(1.12 1.04)',tilt(100,155,13,action('Honey',100,155,rect(69,143,62,44,20,'#ad4a19')+rect(68,135,64,12,6,'#9d421f')+
    rect(68,134,64,11,5,'#ffb317')+rect(78,137,10,18,5,'#ffb317')+
    rect(92,140,14,23,7,'#ffb317')+stroke('M98 146V152','#ffeb7d',4)+oval(102,172,15,7,'#f98d35')+pair(oval(63,159,15,12,honey)))))
  }else{
   spring(85,80,-11,.87,91,136,-13,1.05)
   legs=rect(39,167,44,26,13,coffee)+tilt(133,164,-32,rect(108,148,55,27,12,coffee))
   hat=tilt(93,35,-6,circle(62,21,19,'#e6f3ff')+circle(93,22,22,white)+circle(123,23,18,white)+
    rect(54,22,78,18,4,white)+rect(51,33,84,12,5,'#cfe6ef')+rect(51,30,84,11,5,white)+stroke('M74 27V32M100 24V32','#deedf4',5))
   torso=body('#fffefa','',pair(circle(80,157,4,coffee)+circle(80,170,4,coffee)))
   cape=stroke('M60 128Q100 155 140 128','#e23e44',11)+p('M93 141L89 160L100 153L109 160L107 141Z','#f73d4c')
   arms=stroke('M123 140L158 162',white,20)+stroke('M65 129Q40 146 24 124',white,24)
   const pancakes=[138,125,112].map((y,j)=>rect(130-j, y,62,17,8,'#bf5922')+rect(129-j,y-2,64,14,7,'#ffe6a0')).join('')
   const syrup=rect(132,106,56,8,4,'#ee8c18')+rect(142,109,9,21,4.5,'#ee8c18')+rect(170,109,12,30,6,'#ee8c18')+
    stroke('M174 115V123','#ffc834',3)+tilt(160,104,-7,rect(149,98,24,11,3,'#ffcc2b')+rect(149,98,24,5,2,'#fff787'))
   front=oval(152,163,17,12,honey)+tilt(158,148,7,rect(116,150,82,11,6,'#479ad5')+pancakes+syrup)+
    stroke('M32 147L15 68','#985332',8)+tilt(16,68,-13,oval(16,68,13,22,'#ffb549')+oval(16,68,7,15,'#c46525'))+oval(25,118,16,15,honey)
  }
 }else if(i===20){
  const moss='#16b67f',green='#70e260',lime='#d1ffab',ink='#163c46'
  const underHat=n===2||f.look&&![5,9].includes(f.look)
  head=rect(19,49,162,87,44,moss)+rect(19,47,162,84,42,green)+(underHat?rect(80,31,40,25,8,green):'')+
   pair(circle(63,59,35,green))+gaze(63,59,ink,n===1?2:n===2?-2:-5,n?0:-3,n===2?-1:0,1.31)+
   p('M30 113Q39 136 100 135Q161 136 170 113Q100 92 30 113',lime)+
   pair(circle(94,85,3,'#1aa968'))+cheeks(44,92,'#ff967c')+
   (n===1?lips(stroke('M82 100Q104 118 126 95',ink,6)):grin(102,1.46,ink))
  const foot=oval(60,182,25,10,green)+circle(37,183,8,green)+circle(48,186,8,green)+circle(60,186,8,green)
  if(!n){
   // Puddle stretches out into a long jump.
   spring(78,75,-17,.85,107,119,-40,.84)
   torso=body(moss,lime)
   const web=(x,y,a)=>tilt(x,y,a,oval(x,y,15,13,green)+[0,1,2].map(k=>circle(x-12+k*12,y+9,7,green)).join(''))
   legs=stroke('M115 132L152 111L175 136',moss,24)+web(175,135,-22)+
    stroke('M110 138L144 176L169 173',moss,23)+web(170,175,-49)
   arms=arm('M83 105Q62 132 23 125',green,'M68 99L44 114',moss)+web(22,125,61)
   front=arm('M81 132L45 156',green,'M80 132L61 146',moss)+web(38,158,19)
  }else if(n===1){
   spring(118,81,10,.87,110,137,16,1.03)
   back=p('M83 94Q32 151 1 112Q15 174 87 185Q112 178 157 172L134 109Z','#733db4')+
    stroke('M12 137Q37 171 87 178',golden,6)
   legs=stroke('M85 156L36 176M124 155L135 177',moss,26)+g('translate(-9 0)',foot)+g('translate(208 0) scale(-1 1)',foot)
   hat=p('M75 38L66 12L88 22L100 6L112 22L134 12L125 38Z','#ffda39')+
    rect(74,32,52,10,5,'#ffa826')+pair(circle(67,11,5,'#ffcf4c'))+circle(100,6,5,'#ffcf4c')+
    p('M100 18L108 27L100 36L92 27Z','#f64578')
   torso=body('#a555e7','',stroke('M86 135V178M114 135V178',golden,4))
   cape=pair(stroke('M55 126Q72 146 100 142','#fff8df',15))+circle(100,146,11,golden)+circle(100,146,7,'#ec4186')
   arms=stroke('M65 129L35 147','#a555e7',23)+stroke('M134 127Q164 152 138 161','#a555e7',23)
   front=oval(136,160,13,11,green)+tilt(34,136,-5,stroke('M34 170V49',golden,10)+circle(34,51,29,golden)+
    circle(34,51,21,'#cf45a1')+circle(29,45,7,'#ffb4db')+rect(19,79,30,10,5,'#ef8b25')+oval(34,143,15,12,green))
  }else{
   spring(116,80,12,.84,119,133,15,1)
   back=g(headPose,rect(12,18,176,123,60,'#ffb42b'))+stroke('M25 188Q44 173 63 188M149 181L158 172M160 188L177 183','#42c7fb',8)
   hat=p('M15 56Q17 7 100 7T185 56Q154 29 100 42Q46 29 15 56Z','#ffd036')+
    p('M15 35Q100 8 185 35Q199 44 187 50Q100 23 13 50Q1 44 15 35Z','#ffe46e')+
    stroke('M58 32Q72 27 91 27','#fff7b9',5)
   torso=body('#ffcf29','',stroke('M100 121V184','#f18724',4)+pair(rect(64,149,22,18,5,'#ff9b29')+rect(64,148,22,7,3,'#ffec7c')))
   arms=stroke('M84 129L38 130M146 138L177 113','#ffc92d',24)
   legs=tilt(65,172,36,rect(53,147,22,40,6,'#378adc')+rect(27,172,48,20,10,'#47b3f6'))+
    tilt(132,164,-33,rect(117,147,22,37,6,'#378adc')+rect(117,168,48,20,10,'#47b3f6'))
   const canopy=p('M3 107Q3 50 58 50T113 107Q89 88 77 107Q60 86 39 107Q22 88 3 107','#186cdc')+
    p('M39 107Q39 61 58 50Q77 67 77 107Q60 86 39 107','#53cffa')+
    stroke('M22 77Q26 70 32 68','#82dcff',5)
   front=tilt(42,135,-1,stroke('M43 149Q43 168 61 157M43 150V93',ink,8)+
    g('translate(2 33) scale(.71)',canopy)+oval(43,132,14,12,green))+oval(177,113,14,12,green)
  }
 }else if(i===21){
  const yellow='#ffda39',orange='#ff9229',sun='#ffb521',ink='#422838',red='#f6424b'
  const beak=lips(p('M66 102Q66 125 100 125T134 102','#ed7627')+
    (n===1?'':p('M71 102Q71 119 100 119T129 102','#88343c')+oval(100,115,13,5,'#ff7c78'))+
    p('M69 97Q100 78 131 97Q150 106 133 110Q100 105 67 110Q50 106 69 97',orange)+
    stroke('M79 98Q84 95 90 95','#ffca4e',4))
  head=p('M23 92Q23 24 100 24Q177 24 177 92Q177 135 100 135T23 92',yellow)+
   (n||f.look&&f.look!==5?'':p('M94 30Q66 5 81 5Q98 6 103 20Q111 2 123 8Q128 13 111 32Z',yellow))+
   gaze(66,73,ink,n===1?-3:n===2?3:-5,n?1:3,n===2?-1:0)+cheeks(43,94,'#ff9870')+beak
  if(!n){
   // Sunny waddles left, chest forward and one webbed foot in the air.
   spring(74,78,-10,.86,114,135,-23,1.06)
   torso=body(sun,'#fff8c3')
   legs=stroke('M126 155L148 184M91 155L48 165',orange,16)+rect(115,176,43,20,10,orange)+
    tilt(39,164,48,p('M15 173C-2 161 8 146 19 151Q24 141 36 151Q50 143 58 153C80 183 32 186 15 173',orange))
   arms=p('M140 117Q184 128 195 99Q200 143 147 159Z',sun)+p('M83 96Q32 97 15 71Q4 91 22 112Q17 126 46 133L83 122Z',sun)
   const flap='M124 116Q150 123 183 76Q197 94 180 111Q192 114 172 134Q158 153 133 148Q117 140 124 116'
   front=p(flap,yellow)+(sleeve?trimmed(flap,rect(116,100,37,59,14,sleeve)):'')+
    stroke('M165 114L179 104','#ffb51b',4)
  }else if(n===1){
   spring(95,75,-15,.92,102,129,-12,.95)
   back=p('M100 120Q136 135 194 109L185 125L199 136Q163 151 105 136Z','#df213f')
   const lens=rect(47,15,47,34,15,'#ffc168')+rect(51,19,39,26,11,'#226195')+stroke('M60 34L69 25','#71e1f9',5)
   hat=p('M22 78Q22 6 100 6T178 78Q163 45 100 45Q37 45 22 78','#9b5637')+
    pair(rect(15,58,18,36,9,'#673224')+rect(16,62,10,24,5,'#ffce82'))+
    stroke('M31 57Q62 31 100 31T169 57','#6a3426',11)+pair(lens)
   torso=body('#a75330')
   cape=stroke('M54 124Q100 147 146 124',red,14)
   const plane=pair(p('M91 151L19 136Q0 137 11 151L75 173Z','#c42c43')+
    p('M90 149L21 133Q3 133 11 145L71 161Z','#ff6350')+stroke('M28 137L21 149','#ffe068',7))+
    rect(63,136,74,52,23,'#e53341')+rect(62,134,76,46,22,'#ff614e')+
    circle(100,159,23,'#fbd25b')+circle(100,159,17,'#733456')+
    action('PlaneProp',100,159,[0,120,240].map(a=>tilt(100,159,a,rect(94,125,12,36,6,'#d3f7ff'))).join(''))+circle(100,159,10,'#ed8a35')
   front=tilt(100,146,-17,plane+pair(oval(57,139,14,10,yellow)))
  }else{
   spring(107,79,10,.93,94,130,12,1)
   hat=p('M37 46Q45 9 100 9T163 46Z',red)+oval(100,10,8,4,'#ce2549')+
    p('M27 47Q100 25 173 47Q174 56 165 55Q100 42 35 55Q26 56 27 47','#d42440')+
    rect(90,23,20,7,2,white)+rect(96.5,17,7,19,2,white)
   legs=tilt(55,171,-24,oval(55,171,26,18,orange))+tilt(145,166,23,oval(145,166,28,15,orange))+
    p('M7 153Q30 173 94 176Q143 179 192 141Q199 192 104 192Q25 192 7 153','#32bfe9')+
    stroke('M22 181Q44 196 79 193M155 187L175 178','#97f3ff',7)
   torso=body('#3bb4df')
   arms=stroke('M71 137Q31 175 21 116',sun,24)+stroke('M135 139Q168 158 172 127',sun,24)
   front=tilt(100,156,-5,stroke('M38 149C28 183 172 183 162 149','#d6314a',29)+
    stroke('M38 145C28 178 172 178 162 145','#ff514b',27)+
    pair(p('M53 142Q62 151 78 153L72 178Q57 177 43 166Z',white)+
     stroke('M32 144Q34 139 40 140','#ff9b95',5))+oval(151,149,18,12,yellow))+
    p('M11 124Q-4 99 24 77Q38 65 43 78L34 93Q52 90 43 105L27 128Z',sun)+
    p('M10 117Q1 95 26 75Q40 65 39 81L27 96Q46 89 39 102L23 120Z',yellow)
  }
 }else if(i===22){
  const fur='#c58049',tan='#ee9e5f',silk='#fff2cf',cocoa='#693538',pine='#168276'
  const ear=p('M53 91Q5 78 10 40Q36 37 63 60Z',fur)+p('M45 78Q21 67 20 51Q41 53 53 64Z','#ffb7a7')
  const antler=stroke('M73 51Q45 34 49 12M52 32Q31 30 28 18M60 39Q72 30 71 14','#84412f',10)
  head=pair(antler+ear)+rect(33,32,134,108,49,fur)+rect(33,32,134,103,49,tan)+
   p('M100 118Q71 93 48 113Q63 138 100 138Q137 138 152 113Q129 93 100 118',silk)+
   pair(oval(73,56,4,6,silk)+oval(90,46,4,6,silk)+circle(93,64,3.4,silk))+
   gaze(68,86,'#4e2b2d',n===1?-2:n===2?3:4,n?1:-4,n===1?-1:0,.96)+cheeks(49,107,'#ff8b7a')+
   oval(100,114,26,22,silk)+grin(119,.78,cocoa)+nose(104,cocoa)
  if(!n){
   // Hazel rears up on two slender legs with front hooves lifted.
   spring(122,79,11,.79,88,137,25,.98)
   torso=body(fur,silk)
   back=p('M59 136Q14 144 11 91Q55 96 59 136Z',fur)+p('M14 94Q28 122 48 129Q18 127 14 94Z',silk)
   legs=stroke('M70 155L35 180M100 154L85 181',fur,20)+
    tilt(34,179,42,rect(23,167,22,27,9,cocoa))+rect(75,174,26,21,8,cocoa)
   arms=arm('M114 126L171 137',cocoa,'M112 126L150 132',tan)+rect(160,126,22,28,10,cocoa)
   front=arm('M106 144L141 158',cocoa,'M105 144L127 152',tan)+rect(135,149,22,28,10,cocoa)
   if(!f.outfit)front+=circle(60,133,4,silk)+circle(67,149,4,silk)
  }else if(n===1){
   spring(116,81,12,.86,99,135,13,1.05)
   back=p('M93 124Q142 150 192 107L188 124L197 139Q157 159 97 137Z','#d72f52')+
    stroke('M169 125L174 145','#fff3d8',9)
   legs=stroke('M85 155L58 178M126 149L161 159',tan,23)+rect(33,168,41,25,12,cocoa)+
    tilt(160,155,19,rect(146,133,30,45,13,cocoa))
   hat=p('M133 46Q113 42 105 19Q126 17 133 46M132 45Q151 16 167 36Q159 52 132 45',leaf)+
    circle(126,44,9,'#cc2241')+circle(141,46,8,'#f34457')+circle(135,34,8,'#ff6060')
   torso=body(pine,'',stroke('M54 158L68 170L84 158L100 170L116 158L132 170L146 158',cream,7))
   arms=arm('M60 141L36 100',cocoa,'M60 141L44 115',pine)+arm('M142 130L169 151',cocoa,'M139 128L152 140',pine)
   cape=stroke('M57 127Q100 156 143 127','#e93c51',15)
   const bell=rect(31,83,11,44,6,'#a0522d')+circle(36,159,10,'#c56c2d')+
    p('M8 151Q15 145 16 127Q17 108 36 108T56 127Q57 145 64 151Z','#ffca33')+
    rect(6,147,60,12,6,'#ff990c')+stroke('M24 134Q24 122 31 121','#fff8b7',6)+oval(36,101,14,11,cocoa)
   front=action('Bell',38,101,tilt(36,103,-15,bell))
  }else{
   spring(81,85,-12,.83,89,138,-8,1.05)
   legs=tilt(55,175,-34,rect(32,157,45,33,14,cocoa))+tilt(125,167,24,rect(99,152,51,35,14,cocoa))
   hat=pair(stroke('M49 62Q56 30 92 31','#298e64',7)+flower(58,46,'#fd8baa',1.17)+flower(78,33,'#fff5db',.9))+
    flower(100,28,'#c396ff',1.3)
   torso=body('#985bd5')
   arms=arm('M59 124Q38 174 111 162',cocoa,'M56 128L63 150','#ad72ec')+stroke('M129 124L177 153','#ad72ec',27)
   cape=pair(p('M100 144Q91 158 67 158Q53 146 63 121Q91 121 100 144','#f2c3fc'))
   const sprout=stroke('M148 159Q136 118 167 82',leaf,7)+
    p('M153 141Q128 143 125 126Q148 123 153 141',leaf)+p('M154 142Q162 126 188 132Q176 146 154 142','#74bf47')+
    g('translate(168 76) scale(1.23)',[0,45,90,135,180,225,270,315].map(a=>tilt(0,0,a,oval(0,-14,8,13,'#ffcd30'))).join('')+
     circle(0,0,13,'#9e5029')+circle(-4,-4,3,'#d97a33'))
   const pot=g('translate(-28 -28) scale(1.18 1.16)',p('M119 150H175L169 177Q168 184 161 184H133Q126 184 125 177Z','#cf562b')+
    rect(115,145,64,13,5,'#ff9555')+p('M136 158H159L157 184H140Z','#f57639'))
   front=action('Flower',148,146,sprout)+pot+oval(112,162,15,13,cocoa)+oval(180,150,15,13,cocoa)
  }
 }
 if(f.hood)return head
 const shade=trimmed(woodsTorso,p('M46 162Q100 192 154 162V190H46Z','#54194116'))
 const trunk=torso+woodsExtras(i,f,'body')+shade
 const clothes=(bodyPose?g(bodyPose,trunk):trunk)+cape
 const features=head+hat+woodsExtras(i,f,'head')
 const face=headPose?g(headPose,features):tilt(100,104,lean,features)
 return back+legs+scope('breathing',arms+clothes+'<g class="headMotion" style="transform-origin:100px 122px">'+face+'</g>'+front)
}

// Safari and city coaches. Geometry is local to the unscaled 200 × 200 stage.
const safariRoster=[
 ['Panda','Boba','Bamboo Club','Dumpling Chef'],
 ['Lion','Sol','Sun King','Jazz Night'],
 ['Tiger','Dash','Track Star','Snow Patrol'],
 ['Elephant','Nila','Monsoon','Maharaja'],
 ['Orange cat','Miso','Art Class','Fish Market'],
 ['Corgi','Biscuit','Post Office','Super Pup'],
 ['Koala','Gumdrop','Outback','Bedtime']
]
const safariTorso='M64 101Q50 128 51 151Q51 183 100 183Q149 183 149 151Q150 128 136 101Z'
function safariExtras(i,f,part){
 // Eyes, half-spacing, forehead width and crown baseline in portrait space.
 const [eye,gap,width,top]=[
  [75,32,1.25,21],[75,27,1.04,26],[76,33,1.25,20],[76,28,1.06,19],
  [74,33,1.19,22],[78,33,1.14,26],[73,32,1.08,18]
 ][i-23]
 if(part==='body'){
  if(!f.outfit)return ''
  // Leave room for the lion's mane and elephant's trunk above the neckline.
  const low=i===24||i===26
  const y=(low?128:122)+(f.outfit===4?3:0)
  return trimmed(safariTorso,g(`translate(100 ${y}) scale(.99 ${low?.72:.81})`,cloth(f.outfit)))
 }
 let gear=''
 if(f.look){
  const ears=f.look===3,phones=f.look===5,halo=f.look===9
  const y=ears?27:phones?top-2:halo?23:Math.max(24,top)
  const h=ears?.8:phones?(eye-y)/57:halo?.83:.93
  const w=ears?width*.97:phones?width:width*(f.look===1?.92:1)
  gear+=g(`translate(100 ${y}) scale(${w} ${h}) translate(-60 0)`,hatArt(f.look,0))
 }
 if(f.specs)gear+=g(`translate(100 ${eye}) scale(${gap/27} 1) translate(-60 -49)`,glassesArt(f.specs,0))
 return gear
}

// Eyelids, brows and gaze can change with the activity. Clear frames use a
// smaller version of the same eyes. Opaque frames replace the eyes entirely.
function safariGaze(i,f,ink,dx=0,dy=0,pose=''){
 if(f.specs&&f.specs!==2&&f.specs!==4)return ''
 const [gap,y]=[[32,75],[27,75],[33,76],[28,76],[33,74],[33,78],[32,73]][i-23]
 const lid=i===23?white:ink
 const eye=side=>{
  const shift=dx-side*2
  const pupil=rect(shift-10,dy-13,20,28,10,ink)+circle(shift-4,dy-6,4,white)
  const wink=stroke('M-12 4Q0 -11 12 4',lid,7)
  let shape=rect(-17,-20,34,40,17,white)+pupil
  if(pose==='wink'&&side===1)shape=wink
  if(pose==='sleep')shape=stroke('M-12 1Q0 13 12 1',lid,6)
  if(pose==='focus')shape+=g('scale('+side+' 1)',stroke('M-12 -12Q2 -13 15 -20',ink,6))
  if(pose==='brow')shape+=g('scale('+side+' 1)',stroke('M-6 -24Q1 -28 10 -26',ink,5))
  return g('translate('+(100+side*gap)+' '+y+')'+(f.specs?' scale(.85)':''),shape)
 }
 return eyes(eye(-1)+eye(1))+eyeReactions(100-gap,y,lid,100)
}

// The classic poses share the costume face coordinates. Each animal is drawn
// around its own line of motion, including its shirt and slanted neckline.
function safariClassic(i,f){
 const pair=a=>paired(a,100)
 const turn=(x,y,a,art)=>g('rotate('+a+' '+x+' '+y+')',art)
 const put=(x,y,art,k=1)=>g('translate('+x+' '+y+') scale('+k+')',art)
 const motion=(cls,x,y,art)=>'<g class="'+cls+'" style="transform-origin:'+x+'px '+y+'px">'+art+'</g>'
 const gear=safariExtras(i,f,'head')
 const sleeve=f.outfit?sleeveColor(f.outfit):''
 const dress=(d,c,mark,x,y,w,h,a=0)=>{
  const jacket=f.outfit?g('translate('+x+' '+y+') rotate('+a+') scale('+w+' '+h+')',cloth(f.outfit)):''
  return p(d,c)+trimmed(d,(sleeve?'':mark)+jacket)
 }
 const arm=(line,color,width,top)=>stroke(line,color,width)+(sleeve&&top?stroke(top,sleeve,width+3):'')
 const foot=(x,y,a,c,size=1)=>turn(x,y,a,put(x,y,rect(-20,-14,40,28,13,c),size))
 const palm=(x,y,a,fur,pad,k=1)=>turn(x,y,a,put(x,y,oval(0,0,19,21,fur)+
  oval(0,6,9,7,pad)+circle(-9,-5,3.5,pad)+circle(0,-10,3.5,pad)+circle(9,-5,3.5,pad),k))
 const milk='#fff5df',pink='#ff8c94'
 const nose=(x,y,c,k=1)=>put(x,y,p('M-12 -2C-12 -10 12 -10 12 -2Q11 2 4 6Q0 9 -4 6Q-11 2 -12 -2Z',c),k)
 const headAt=(x,y,k,a,art)=>motion('headMotion',x,y, g('translate('+x+' '+y+') rotate('+a+') scale('+k+') translate(-100 -75)',art+gear))
 const group=(back,body,face,front='')=>back+scope('breathing',body+face+front)
 if(i===23){
  // Boba rocks back onto the soft rump, one foot in the air.
  const ink='#192541',fur='#2c3956',ivory='#fffcef',blue='#475779'
  const face=pair(circle(44,33,27,fur)+circle(44,33,14,blue))+
   p('M24 86C24 46 50 16 100 16S176 42 176 89Q176 137 98 135Q24 135 24 86Z',ivory)+
   pair(turn(65,76,24,oval(65,76,25,30,fur)))+safariGaze(i,f,ink,-4,-1)+
   pair(oval(42,99,11,5,'#ffb5bd'))+nose(98,94,ink,.86)+
   lips(p('M77 103Q94 109 117 102C117 127 85 134 77 103Z',ink)+p('M86 119Q95 108 110 118Q98 130 86 119Z','#ff7182'))
  const d='M48 98C13 137 25 192 83 191Q135 191 155 120Q97 76 48 98Z'
  const belly=dress(d,fur,oval(82,143,46,43,ivory),102,104,1.25,1.1,30)
  const legs=arm('M31 101L56 129',fur,30)
  const hug=arm('M132 133Q134 169 91 159',fur,28,'M132 133Q133 148 120 154')+
   turn(91,157,21,oval(91,157,18,14,fur))+stroke('M84 153L81 160M92 155L90 162',blue,3)
  return group(legs,belly+motion('paw',130,130,
   arm('M125 132Q167 177 173 131',fur,23,'M125 132L144 144')+palm(174,131,19,fur,'#ff99a8',.94)),
   headAt(108,75,.88,14,face),hug+palm(27,101,-33,fur,'#ff9eab',1.13)+palm(49,169,-32,fur,'#ff9eab',1.21))
 }
 if(i===24){
  // Sol throws both paws up for a full-throated roar.
  const fur='#ffbb3f',mane='#eb5b26',dark='#582724',shade='#ec8731'
  const tuft='M29 90Q1 76 21 45L14 33Q25 34 40 22Q54 9 76 16Q101 -1 127 16Q145 8 170 18L163 27Q188 33 184 63L194 71Q189 94 173 99Q184 121 149 135L151 145Q125 145 101 152Q73 148 47 142L48 134Q20 130 19 104Z'
  const face=p(tuft,mane)+pair(circle(52,43,17,fur)+circle(52,43,9,shade))+
   rect(40,28,120,110,49,fur)+p('M68 28Q101 29 119 15Q126 29 103 43L101 34Q91 44 76 41Z','#e87b21')+
   pair(oval(77,107,24,19,milk))+
   safariGaze(i,f,dark,0,-3,'focus')+
   lips(p('M69 105Q98 91 131 105C136 156 64 156 69 105Z','#6f242d')+
    pair(p('M73 104L82 119L89 101Z',white))+
    p('M80 132Q98 111 120 132Q101 154 80 132Z','#ff6c78'))+
   nose(100,94,dark,1.07)+pair(oval(54,94,9,5,'#ff9270'))
  const tail=motion('tailMotion',145,165,stroke('M124 177Q173 190 178 151',shade,10)+
   p('M176 161Q147 137 187 122Q201 155 176 161Z','#d75020'))
  const feet=pair(stroke('M79 159L57 180',shade,27)+foot(56,181,-8,fur))
  const chest=dress('M60 108Q51 157 67 177Q102 191 138 174Q147 146 138 112Z',fur,oval(100,154,33,29,milk),100,120,.92,.83)
  const fore=pair(arm('M74 144Q34 147 25 105',fur,24,'M74 144Q50 143 43 135'))
  return group(tail+feet,chest+fore,headAt(100,68,.89,-5,face),
   palm(26,101,-26,fur,'#bc582c')+palm(172,90,32,fur,'#bc582c',1.09)+
   stroke('M33 66L19 54M163 50L177 34','#ffbc32',6))
 }
 if(i===25){
  // Dash bounds left. The back feet are still off the ground.
  const fur='#ff8d29',shade='#e46627',ink='#41242a',cream='#ffefcf'
  const skull='M24 82C24 29 61 18 102 18Q175 18 175 87L186 94L166 106L172 114Q138 139 84 134Q33 130 17 101L26 98Z'
  const face=pair(circle(45,33,24,ink)+circle(45,33,18,fur)+circle(45,33,10,cream))+p(skull,fur)+
   trimmed(skull,pair(p('M14 63Q44 69 44 78Q30 78 16 74M57 11L80 13Q83 40 77 46Q68 42 57 11Z',ink))+
    p('M90 15H110Q108 44 100 52Q92 45 90 15Z',ink)+
    p('M14 90Q58 112 80 94Q95 81 122 98Q139 103 184 87V143H13Z',cream))+
   safariGaze(i,f,ink,-4,-1,'focus')+nose(92,94,ink)+
   lips(p('M71 104Q96 112 122 101Q104 141 71 104Z',ink)+p('M107 106L112 114L117 103Z',white)+p('M86 117Q98 109 108 116Q98 125 86 117Z',pink))
  const tail=motion('tailMotion',151,109,stroke('M147 111C198 94 169 31 145 27',fur,21)+
   stroke('M144 27L152 31',ink,21)+stroke('M161 58L177 51M166 77L180 79',ink,7))
  const torso=dress('M67 101C98 79 159 72 165 111Q171 141 124 149L86 152Z',fur,
   p('M80 132Q129 136 158 118V156H71Z',cream)+p('M121 70L130 74L123 109L113 79M139 72L151 78L139 107L135 74Z',ink),
   119,90,.82,.81,-40)
  const jump=stroke('M111 129Q138 125 149 167',shade,25)+foot(142,172,28,cream,.91)+
   stroke('M137 106L177 126',fur,29)+stroke('M150 126L158 112',ink,7)+foot(175,132,70,cream,.87)
  const reach=arm('M84 124Q69 154 39 165',fur,29,'M84 124L68 144')+
   stroke('M51 147L60 165',ink,7)+foot(30,168,-22,cream,1.17)+stroke('M13 173L17 179M20 169L24 175','#f6c493',3)+
   arm('M100 130Q115 175 85 171',shade,25,'M100 130L105 146')+foot(82,173,-13,cream,.86)
  return group(tail+jump,torso+reach,headAt(74,87,.81,-14,face))
 }
 if(i===26){
  // Nila pirouettes on one foot and tosses a little fountain with the trunk.
  const fur='#96bdf3',shadow='#638fda',ink='#2d407b',pale='#d6eaff'
  const ear=p('M70 45C-6 -33 -18 97 24 125Q49 136 64 102Z',fur)+
   p('M63 56C20 -1 0 81 35 107Q54 120 65 86Z','#ceb8ed')
  const face=turn(51,72,-12,ear)+g('translate(200 16) scale(-1 .94)',ear)+
   rect(41,15,119,121,51,fur)+
   (!f.look?p('M88 25Q74 14 77 4Q96 4 100 14Q114 4 125 8Q123 20 102 29Z',shadow):'')+
   pair(p('M72 100L63 123Q77 127 85 111Z',milk))+safariGaze(i,f,ink,4,-2)+
   pair(oval(56,98,9,5,'#f994ad'))+
   lips(p('M103 110Q90 140 76 112Z',ink)+p('M83 121Q89 114 96 122Q89 128 83 121Z',pink))+
   p('M86 100Q87 86 101 86Q114 86 122 103Q138 132 157 110Q164 101 164 87L185 87Q189 147 141 147Q106 148 86 100Z',shadow)+
   p('M85 99Q87 86 101 86Q114 86 122 101Q141 132 159 109Q168 98 164 86L185 86Q184 138 145 141Q105 143 85 99Z','#aaceff')+
   stroke('M99 99L107 95M105 110L113 106','#75a0e2',4)+
   turn(175,86,11,oval(175,86,14,9,'#79a2e5')+oval(175,85,8,5,ink))
  const leg=rect(105,148,35,47,14,shadow)+foot(124,181,0,fur)+oval(117,189,5,6,pale)+oval(129,189,5,6,pale)
  const step=turn(57,163,25,rect(45,142,47,37,17,shadow)+oval(47,160,19,22,fur)+oval(43,162,12,14,'#bedafa')+
   stroke('M35 153L36 153M43 149L44 149',pale,6))
  const torso=dress('M55 155Q52 119 108 94Q153 114 139 162Q112 192 55 155Z',fur,
   oval(98,147,32,28,'#bdd8fb'),96,109,1,.89,-9)
  const dance=arm('M67 117Q52 146 21 129',shadow,23,'M67 117L55 128')+oval(22,126,14,14,fur)+
   arm('M132 128Q153 159 170 143',shadow,22,'M132 128L146 142')+oval(173,140,14,14,fur)
  const spray=put(165,38,p('M0 17Q-17 -1 -8 -6Q1 -10 0 17Z','#24bce6')+
   p('M7 19Q6 -10 18 -7Q30 -4 7 19Z','#54d8fa')+circle(24,13,5,'#24bce6'))
  return group(leg,torso+dance,headAt(94,74,.85,-8,face),step+spray)
 }
 if(i===27){
  // Miso balances on tiptoe, stretching one paw high for a catch.
  const fur='#ff8440',rust='#c4492e',dark='#663431',cream='#fff6d9'
  const d='M33 66Q16 5 35 6Q48 8 73 30Q106 20 136 32Q165 -1 175 10Q181 19 168 75Q187 128 106 136Q12 136 33 66Z'
  const whisk=pair(stroke('M52 101L19 101M51 109L25 117',dark,3.4))
  const face=p(d,fur)+pair(p('M42 55L33 18Q46 21 61 37Z','#ffb69f'))+
   trimmed(d,pair(stroke('M81 18L84 40',rust,8))+stroke('M100 18L101 46',rust,9)+
    p('M24 85Q63 118 88 94Q106 82 123 96Q148 105 180 86V141H18Z',cream))+
   safariGaze(i,f,dark,4,-4)+pair(oval(49,99,10,5,'#ff9d8f'))+
   whisk+nose(104,94,'#b5353b',.85)+lips(stroke('M88 104Q96 116 105 103Q119 116 126 101',dark,5))
  const tail=motion('tailMotion',75,164,stroke('M93 160C15 206 0 114 33 115',fur,22)+
   stroke('M27 117L36 115',cream,22)+stroke('M15 144L32 142',rust,7))
  const legs=stroke('M89 140Q107 164 87 182',rust,25)+foot(86,184,0,cream,.87)+
   stroke('M115 143Q108 165 143 158',fur,28)+foot(149,161,24,cream,.97)
  const torso=dress('M54 97Q112 71 139 110Q156 155 102 167Q74 173 69 132Z',fur,
   p('M67 102Q82 126 97 153Q141 145 120 99Z',cream),91,99,.91,.9,-21)
  const reach=arm('M113 110Q167 99 171 58',fur,22,'M113 110L136 101')+
    stroke('M153 80L171 88',rust,6)+palm(174,48,14,cream,'#ff929c',1.04)
  const tuck=arm('M70 130Q50 135 67 143',fur,22,'M70 130L61 136')+foot(77,147,22,cream,.77)
  return group(tail+legs,torso+reach,headAt(81,72,.78,11,face),tuck)
 }
 if(i===28){
  // Biscuit's hindquarters are up while the front paws slide into a play bow.
  const fur='#f3a24d',shade='#d97434',cream='#fff6e2',dark='#40263a'
  const ear=p('M43 83Q-4 -1 29 0Q54 2 82 47Z',fur)+p('M44 59Q27 33 28 13Q50 23 60 40Z','#ffafa0')
  const flop=p('M128 38Q164 -5 183 13Q205 42 176 69L149 54Z',shade)+
   p('M132 37Q176 -11 183 18Q188 44 168 57Z',fur)
  const face=ear+flop+rect(30,27,140,114,52,fur)+
   p('M99 27Q88 32 87 68Q85 100 34 98C37 153 160 154 166 98Q117 100 113 68Q111 32 99 27Z',cream)+
   (!f.look?pair(turn(67,50,-12,oval(67,50,10,5,'#ffdb9f'))):'')+
   safariGaze(i,f,dark,-2,-4)+pair(oval(53,100,9,5,'#ff9287'))+
   nose(100,96,dark,1.28)+lips(p('M73 108Q99 102 127 108Q103 151 73 108Z',dark)+
    turn(107,132,-11,rect(94,114,27,34,13,'#ff7383')+stroke('M107 116V132','#e54c6b',3)))
  const tail=motion('tailMotion',48,82,stroke('M59 95Q20 79 29 37',shade,27)+stroke('M28 48L31 32',cream,28))
  const haunch=stroke('M50 95L40 152',shade,27)+foot(40,153,1,cream,.87)
  const torso=dress('M21 108Q22 57 71 67Q122 80 133 152Q98 185 58 145Q16 145 21 108Z',fur,
   p('M19 112Q62 119 86 101L109 144Q69 168 19 126Z',cream),37,74,.88,.84,-12)
  const arms=arm('M100 145L78 179',fur,26,'M100 145L89 161')+arm('M142 141L163 175',fur,25,'M142 141L154 158')+
   foot(75,181,-9,cream)+foot(167,177,9,cream)+stroke('M70 186V193M80 185V192M162 181V188M172 182V188','#f0ca9e',3)
  const collar=f.outfit?'':stroke('M79 144Q100 172 149 144','#149f98',12)
  return group(tail+haunch,torso+arms+collar,headAt(120,106,.84,-9,face))
 }
 if(i===29){
  // Gumdrop clings to the tree with one foot tucked under the other.
  const fur='#a9bfd7',shadow='#7494b6',dark='#243a54',mist='#e7f0fa'
  const ear=circle(39,54,36,shadow)+circle(38,49,35,fur)+circle(36,53,24,'#ffb5bc')+
   p('M5 49L21 39L14 49L23 48L14 62L8 63Z',fur)
  const face=pair(ear)+rect(39,18,122,117,54,fur)+
   (!f.look?p('M80 23Q72 12 76 10Q88 8 97 18Q102 6 114 8L122 27Z',fur):'')+
   oval(100,108,35,24,mist)+safariGaze(i,f,dark,-4,2,'wink')+
   rect(85,67,30,39,15,dark)+oval(94,76,4,6,'#6884a3')+pair(oval(57,98,10,5,'#ffa3ac'))+
   lips(p('M85 111Q101 115 115 108Q115 124 101 124Q90 124 85 111Z',dark)+p('M94 122Q100 115 109 121Q103 127 94 122Z',pink))
  const rear=stroke('M106 149Q149 193 155 157',shadow,27)+foot(158,154,-45,mist,.92)
  const belly=dress('M48 148Q52 91 125 102Q165 113 141 168Q101 208 48 148Z',fur,
   oval(91,146,35,31,mist),110,108,1.18,.99,23)
  const tree=stroke('M74 181L34 49','#8c5741',28)+stroke('M67 185L27 51','#af7150',11)+
   p('M36 61Q38 17 75 19Q75 53 36 61Z','#52bd76')+p('M34 57Q2 53 9 17Q39 16 34 57Z','#22996e')
  const hug=arm('M104 127Q91 144 53 128',shadow,23,'M104 127Q96 141 74 137')+foot(52,130,18,fur,.87)+
   stroke('M49 125L44 131M57 129L54 135',shadow,3)
  return group(rear,belly+tree+foot(36,84,-28,fur,.78),headAt(117,69,.77,12,face),hug+
   stroke('M112 170Q96 195 62 170',shadow,23)+palm(61,173,-24,fur,'#e7edf6',.9))
 }
}
function safariCoach(i,n=0,f={}){
 if(!n&&!f.hood)return safariClassic(i,f)
 if(n)f={}
 const pair=a=>paired(a,100)
 const tilt=(x,y,a,art)=>g('rotate('+a+' '+x+' '+y+')',art)
 const at=(x,y,art,k=1)=>g('translate('+x+' '+y+') scale('+k+')',art)
 const milk='#fff4d9',yellow='#ffca33',red='#f74254',navy='#23314c',pink='#ff8287'
 const star=(x,y,size,color=yellow)=>at(x-size/2,y-size/2,p(gemstar,color),size/48)
 const dot=(x,y,k,color=white)=>at(x,y,p(sparkle,color),k)
 const leaf=(x,y,a,c,k=1)=>tilt(x,y,a,at(x,y,p('M0 0Q-6 -26 25 -28Q27 -5 0 0Z',c),k))
 const blush=(x,y,c=pink)=>pair(oval(x,y,10,5,c))
 const nose=(x,y,c,k=1)=>at(x,y,p('M-11 -2C-11 -10 11 -10 11 -2Q10 2 3 6Q0 8 -3 6Q-10 2 -11 -2',c),k)
 const smile=(x,y,c,k=1,fang=false)=>lips(at(x,y,
  p('M-16 -4Q0 -1 16 -4C17 -4 16 13 0 13S-17 -4 -16 -4',c)+
  (fang?paired(p('M-13 -3L-9 4L-5 -3Z',white),0):'')+
  p('M-10 10Q0 1 10 10Q0 17 -10 10','#ff7285'),k))
 const paw=(x,y,a,c,pad)=>tilt(x,y,a,oval(x,y,16,18,c)+
  (pad?at(x,y,oval(0,5,8,6,pad)+circle(-8,-4,3,pad)+circle(0,-8,3,pad)+circle(8,-4,3,pad)):''))
 const foot=(x,y,a,c,top='')=>tilt(x,y,a,rect(x-18,y-14,36,28,13,c)+(top?oval(x,y+5,15,8,top):''))
 const feet=(c,top='')=>pair(foot(76,181,-6,c,top))
 const sleeve=f.outfit?sleeveColor(f.outfit):''
 const arm=(d,c,start='',clothColor=sleeve)=>stroke(d,c,24)+(clothColor&&start?stroke(start,clothColor,27):'')
 const body=(c,art='')=>p(safariTorso,c)+trimmed(safariTorso,art)+safariExtras(i,f,'body')+
  trimmed(safariTorso,p('M45 157Q100 187 155 157V189H45Z','#24174316'))
 const tummy=c=>oval(100,155,34,29,c)
 const clipHead='M27 83C27 40 55 18 100 18S173 40 173 83Q173 133 100 133T27 83Z'
 let tail='',rear='',legs='',chest='',arms='',head='',hat='',front='',lean=0
 let hx=100,hy=76,scale=1
 const pose=(x,y,k,a)=>{hx=x;hy=y;scale=k;lean=a}
 const headPose=art=>g('translate('+hx+' '+hy+') rotate('+lean+') scale('+scale+') translate(-100 -76)',art)
 if(i===23){
  const ink='#202b46',black='#2b3955',snow='#fffbef'
  head=pair(circle(43,32,26,black)+circle(43,32,13,'#526180'))+p(clipHead,snow)+
   pair(tilt(66,76,24,oval(66,76,24,29,black)))+
   safariGaze(i,f,ink,n===1?-3:0,n===2?3:0,n===1?'wink':'')+
   blush(43,99,'#ffabb0')+nose(100,94,ink,.91)+smile(100,107,ink,n===2?.82:1)
  legs=pair(tilt(68,176,-24,oval(68,176,20,20,black)+oval(68,180,11,10,'#57627b')))
  if(n===1){
   pose(95,77,.87,-11)
   legs=stroke('M79 153L68 180M126 152L170 136',black,27)+
    foot(67,181,-9,black)+paw(171,134,55,black,'#fea0b0')
   rear=p('M117 144Q166 130 182 162L151 156Q164 172 174 174Q150 185 118 155Z','#3bbe90')
   const jade='#13876e'
   chest=body(jade,p('M65 126L103 159L135 124Z','#f1f8cb')+stroke('M131 126L81 175','#79cd75',12)+stroke('M52 166Q101 179 148 166','#104f57',10))
   chest=tilt(98,146,-12,chest)
   hat=stroke('M35 50Q100 27 165 50',jade,13)+leaf(105,39,-55,'#4fbb59',.84)+leaf(106,37,0,'#a6da52',.89)
   arms=arm('M61 133L43 151',black,'M61 133L53 141',jade)+arm('M126 136Q149 122 160 105',black,'M126 136L142 129',jade)
   front=tilt(40,140,-16,rect(30,87,20,103,9,'#8aca46')+rect(33,93,5,89,2,'#c6ee70')+
    [111,165].map(y=>rect(27,y,26,7,3,'#349855')).join('')+leaf(39,112,-65,'#52b74d',.79)+leaf(44,109,13,'#92d647',.75))+
    tilt(44,147,-12,rect(27,135,34,25,12,black)+stroke('M34 143L49 140','#526180',3.5))+
    paw(158,106,41,black,'#fea0b0')
  }else if(n===2){
   pose(115,79,.89,9)
   legs=stroke('M85 156L64 167M126 166L140 179',black,25)+foot(61,171,-15,black)+foot(141,180,6,black)
   hat=rect(53,23,94,29,10,'#d6e6f1')+pair(circle(67,27,20,white))+circle(100,26,22,white)+
    rect(54,22,92,25,8,white)+pair(stroke('M83 23L85 35','#d6e6f1',5))+rect(55,42,90,6,3,red)
   chest=g('translate(16 0)',body(white,stroke('M64 123Q98 157 143 122',red,12)+rect(99,137,11,24,5,red)))
   arms=arm('M89 133Q53 132 36 157',black,'M89 133L59 136','#c0d6e7')+
    arm('M148 134Q150 153 122 150',black,'M148 134L143 148','#c0d6e7')
   // An oversized steamed dumpling, served in a round bamboo basket.
   front=oval(100,157,53,15,'#b56937')+
    p('M56 157C56 137 85 142 96 126Q100 120 104 126C116 142 144 137 144 157Q101 171 56 157Z','#fff0c7')+
    pair(stroke('M94 136Q88 139 87 144','#e5b877',4))+stroke('M100 135V142','#e5b877',4)+
    p('M47 155Q100 167 153 155L149 178Q100 194 51 178Z','#d98838')+stroke('M49 156Q100 169 151 156','#ffa74a',9)+
    stroke('M55 173Q100 185 145 173','#ffbf65',5)+pair(tilt(50,166,-17,oval(50,166,14,12,black)))
   front=g('translate(-23 -9)',tilt(100,157,-10,front))+stroke('M24 130Q15 122 22 115M37 124Q30 117 36 110','#7ddbdd',5)
  }else{
   chest=body(black,tummy(snow))
   arms=arm('M136 136Q152 148 133 156',black,'M136 136L144 142')+
    wavePaw(arm('M63 136Q38 151 24 116',black,'M63 136L50 140')+paw(23,113,-25,black,'#ff9ba5'))
  }
 }
 if(i===24){
  const fur='#ffc14d',mane='#ed672d',dark='#633021',gold='#ec9d16'
  tail=stroke('M132 168Q174 189 177 143','#f6a136',11)+p('M176 156Q145 140 184 112Q202 145 176 156Z','#d65326')
  const ruff='M22 84Q5 50 38 41Q43 11 76 20Q104 -6 128 19Q165 10 165 42Q196 50 178 82Q191 109 157 118Q135 148 100 136Q62 147 45 119Q10 116 22 84Z'
  head=p(ruff,mane)+pair(circle(53,43,18,fur)+circle(53,43,10,'#ed8442'))+
   rect(41,31,118,101,46,fur)+p('M77 31Q90 36 122 17Q125 36 103 45L101 37Q94 44 83 43Z','#f39126')+
   oval(100,108,35,23,milk)+blush(57,97,'#f98d68')+
   safariGaze(i,f,dark,n===2?-4:1,n===1?-1:1,n===2?'wink':'')+
   nose(100,94,dark,1.08)+pair(circle(78,106,2,'#dc9658')+circle(82,111,2,'#dc9658'))+
   (n===2?lips(oval(100,109,9,7,dark)):smile(100,108,dark,1.08,true))
  legs=feet('#ec9037',milk)
  if(n===1){
   pose(105,80,.9,8)
   legs=pair(tilt(58,171,-14,oval(58,171,21,23,fur)+oval(58,176,12,10,'#dc6e34')))
   rear=p('M53 105Q54 145 19 177Q100 190 176 172Q143 147 145 111Z','#7626a2')
   rear=rect(34,35,133,154,24,'#d48a27')+rect(40,40,121,139,19,'#802f90')+pair(circle(40,37,12,yellow))+rear
   chest=body('#a048c0',p('M68 129L100 180L132 129Z','#ee5466')+pair(stroke('M73 134L96 180',yellow,6)))
   arms=arm('M63 134L36 153',fur,'M63 134L51 143','#9c3db4')+arm('M135 135Q172 165 170 129',fur,'M135 135L154 143','#9c3db4')
   hat=p('M62 15L82 26L100 10L118 26L138 15L131 48H69Z',yellow)+
    pair(circle(62,14,5,'#ffe16c'))+circle(100,10,5,'#ffe16c')+rect(68,39,64,10,5,'#fff093')+
    p('M100 23L110 34L100 45L90 34Z','#19b4ad')+p('M100 23V34H90Z','#71f7d6')
   front=stroke('M62 132Q102 161 138 132',white,14)+circle(100,147,12,yellow)+circle(100,147,7,'#15bfa7')+
    tilt(32,149,-8,rect(27,115,10,70,5,gold)+star(32,107,52,yellow)+circle(32,108,9,'#00b89c')+circle(29,105,3,'#91f9e1'))+
    oval(36,151,15,12,fur)+paw(170,124,20,fur,'#ca6127')
  }else if(n===2){
   pose(111,82,.90,14)
   legs=stroke('M80 154Q55 155 46 169M119 163L136 181','#354077',25)+
    foot(43,171,-27,navy,'#6285ad')+foot(137,181,4,navy,'#6285ad')
   tail=''
   chest=body('#354077',p('M70 124L100 177L130 124Z',white)+pair(p('M64 137L84 135L100 175L72 151L80 149Z','#627bb7')))
   arms=pair(arm('M61 133Q40 145 68 161',fur,'M61 133L52 145','#414d86'))
   hat=tilt(100,28,10,rect(59,10,82,38,12,navy)+rect(59,29,82,14,2,'#32d4cb')+
    rect(39,39,122,11,6,'#345275')+p('M125 35Q126 14 147 9Q144 31 125 35Z','#ef5469'))
   // The mouthpiece meets the muzzle and the bell points out to the left.
   front=stroke('M103 111Q119 113 118 127',navy,8)+
    stroke('M117 123Q113 175 82 175Q61 175 60 153','#ea8b1b',21)+
    stroke('M119 121Q112 170 81 170Q63 170 60 151',yellow,17)+
    p('M75 152L55 165Q48 141 26 138L52 117Q53 132 75 152Z',yellow)+
    tilt(40,126,-38,rect(17,119,46,14,7,'#ffe37e')+rect(21,122,38,7,4,'#d87d1c'))+
    circle(106,145,4,white)+circle(99,155,4,white)+
    oval(126,150,16,12,fur)+oval(69,168,15,11,fur)+
    stroke('M162 148V124L186 119V141','#32cac7',6)+oval(155,149,10,7,'#32cac7')+oval(179,142,10,7,'#32cac7')+dot(24,102,1.1,yellow)
  }else{
   chest=body(fur,tummy(milk))
   arms=arm('M64 132Q39 143 55 157',fur,'M64 132L53 142')+arm('M134 132Q156 148 134 158',fur,'M134 132L145 142')
   front=oval(60,157,14,12,fur)+oval(135,158,14,12,fur)
  }
 }
 if(i===25){
  const fur='#ff932b',ink='#512e28',cheek='#fff5de',blue='#1e699f'
  const stripes=pair(p('M29 66Q43 68 48 78Q39 81 25 78M25 89Q37 87 44 91Q40 97 29 99ZM66 19L83 16Q84 40 78 45Q71 41 66 19Z',ink))+
   p('M90 15H110Q108 46 100 50Q92 46 90 15Z',ink)
  tail=stroke('M129 160C171 190 194 150 178 125',fur,19)+stroke('M178 125L181 132',ink,19)+
   stroke('M173 146L188 149M162 160L170 174',ink,7)
  head=pair(circle(47,34,24,ink)+circle(47,34,18,fur)+circle(47,34,10,cheek))+
   p(clipHead,fur)+trimmed(clipHead,stripes+p('M24 95Q51 109 74 94Q100 80 126 94Q149 109 176 95V135H24Z',cheek))+
   safariGaze(i,f,ink,n===1?-3:1,0,n===1?'focus':'')+
   blush(52,100,'#ffab82')+nose(100,95,ink)+smile(100,109,ink,1.04,true)
  if(n===1){
   pose(83,78,.84,-13)
   rear=stroke('M146 95H184M158 110H175','#ffac3f',7)
   const shoe=(x,y,a)=>tilt(x,y,a,rect(x-20,y-13,40,26,11,red)+rect(x-21,y+5,42,9,4,'#5bcdeb')+stroke('M'+(x-9)+' '+(y-4)+'h10',white,4))
   legs=stroke('M76 150L40 164M125 160Q156 172 164 144',fur,24)+shoe(39,171,-28)+shoe(166,145,58)
   tail=p('M142 42Q181 60 196 40Q194 64 163 65Q188 70 188 93Q155 81 130 50Z','#e52a46')
   chest=body('#ef334c',pair(stroke('M68 130L78 173',white,6))+rect(77,138,46,31,8,white)+at(87,141,bolt,.55))
   hat=stroke('M35 50Q99 32 165 50','#ef344c',17)+stroke('M35 50Q99 32 165 50',white,5)
   arms=arm('M133 133Q156 119 161 101',fur,'M133 133L149 134','#b52440')
   front=arm('M77 151Q43 169 32 128',fur,'M77 151L59 157','#c52339')+tilt(35,143,-23,rect(20,136,30,14,7,white))+
    paw(32,125,-26,fur)+stroke('M22 125L29 121M29 130L36 126','#dc6424',3)
  }else if(n===2){
   pose(108,72,.86,12)
   legs=tilt(100,167,8,foot(66,160,-10,'#405981')+foot(139,160,11,'#405981')+
    rect(12,167,175,14,7,'#0d6288')+rect(12,163,175,13,6,'#48dbc0')+star(145,169,12,white))
   tail=p('M66 124Q22 96 6 123Q26 119 33 135L10 141Q44 155 70 135Z','#19b49e')
   chest=body(blue,stroke('M100 130V183',navy,6)+rect(96,147,8,12,4,white)+star(124,156,24,white))
   chest=g('translate(0 -12)',tilt(100,133,10,chest))
   arms=arm('M64 125L28 104',navy,'M64 125L42 113',blue)+arm('M137 129L176 145',navy,'M137 129L156 137',blue)
   hat=stroke('M39 36H161',navy,12)+rect(48,14,104,37,15,'#eafaff')+
    rect(54,19,92,26,11,'#354a94')+rect(59,21,82,18,9,'#32c9e4')+stroke('M77 25L68 35M90 25L81 35','#c7faff',5)
   front=stroke('M66 132Q100 149 134 132','#32dbc8',14)+
    oval(27,104,17,14,navy)+oval(177,147,16,13,navy)+dot(22,69,1.35,'#66dafa')+dot(44,51,.72,'#8aebfc')
  }else{
   legs=feet(fur,cheek)
   chest=body(fur,oval(100,156,26,26,cheek))
   arms=arm('M65 134L54 155',fur,'M65 134L60 142')+arm('M137 130Q165 157 142 166',fur,'M137 130L150 146')
   front=oval(55,163,17,12,cheek)+oval(142,167,17,12,cheek)+(!f.outfit?p('M46 136L62 142L44 142ZM150 136L137 144L154 143Z',ink):'')
  }
 }
 if(i===26){
  const fur='#90baf1',shadow='#6391d8',dark='#273e74',tip='#9ecbfa'
  const ear=p('M64 45C17 0 -10 56 9 98Q5 143 47 136Q64 133 73 104Z',shadow)+
   p('M63 44C20 4 -5 55 10 93Q10 137 45 129Q62 122 68 95Z',fur)+
   p('M52 57C25 32 11 62 23 92Q21 119 42 117Q59 112 61 94Z','#d8b8ea')
  const curl=p('M83 102Q82 87 100 87Q118 87 118 104L113 132Q105 160 74 154Q54 148 56 128Q59 118 71 124L81 129Q90 134 88 121Z',shadow)+
   p('M83 102Q82 87 100 87Q117 87 115 101L110 128Q104 150 78 149Q56 146 56 129Q60 115 74 125Q86 136 89 125Z',tip)+
   oval(66,126,10,7,'#739cdf')+oval(66,125,6,4,dark)+stroke('M95 101H105M96 111H104','#729fdc',4)
  head=pair(ear)+rect(40,19,120,114,50,fur)+
   (n||f.look?'':p('M92 25Q79 18 81 9Q96 9 99 17Q105 5 122 10Q114 24 104 27Z',shadow))+
   pair(p('M69 106Q72 118 60 125Q74 132 82 113Z',milk))+
   safariGaze(i,f,dark,n===1?3:-1,n===2?3:0,n===2?'wink':'')+blush(56,100,'#ffa6b7')+
   (n===2?pair(oval(36,122,10,12,yellow)+circle(36,122,5,'#cf4686')):'')+
   (n===2?p('M84 101Q84 87 100 87Q118 87 118 102Q127 151 90 160Q69 162 56 151L67 133Q87 148 89 130Z',tip)+
    stroke('M95 101H105M96 112H106','#729fdc',4):curl)
  legs=pair(rect(60,161,37,34,14,shadow)+[69,79,89].map(x=>oval(x,190,5,5,'#c5defd')).join(''))
  if(n===1){
   const rain='#ffd447',orange='#f6a51c'
   pose(99,76,.9,-8)
   legs=oval(97,187,80,9,'#3acdf6')+rect(71,160,31,29,8,orange)+rect(59,177,45,14,7,rain)+
    tilt(145,158,-36,rect(127,140,30,31,6,orange)+rect(128,159,42,15,7,rain))+
    stroke('M57 189L42 181M113 189L125 179','#95f3ff',5)
   chest=body(rain,stroke('M100 137V182',orange,6)+rect(96,147,8,13,3,white)+rect(113,155,19,16,4,orange))
   arms=arm('M65 136L29 151',fur,'M65 136L43 145',orange)+arm('M135 136Q154 158 170 140',shadow,'M135 136L152 147',orange)
   const canopy='M9 55Q30 13 100 10Q170 13 191 55Q169 42 146 55Q124 42 100 55Q76 42 54 55Q31 42 9 55Z'
   hat=rect(95,4,10,16,5,'#5e3ea8')+p(canopy,'#7150cd')+trimmed(canopy,p('M54 55Q63 18 100 10Q137 18 146 55Z','#a378f7'))+
    stroke('M71 32Q76 25 83 23','#dcc9ff',5)
   front=stroke('M29 62V163Q29 184 47 171','#513884',8)+oval(28,148,16,13,shadow)+
    pair(at(30,20,p('M0 -12C-3 -6 -13 4 0 9C13 4 3 -6 0 -12','#43c9ef')))
  }else if(n===2){
   pose(108,78,.86,11)
   rear=rect(24,171,152,22,11,'#b32a78')+rect(22,168,156,14,7,'#eb4c91')
   legs=pair(tilt(53,164,25,oval(53,164,21,22,shadow)+oval(52,166,14,14,fur)))
   chest=body('#8536a1',stroke('M64 140Q98 192 136 140',yellow,10)+circle(100,165,12,'#ffde6c')+circle(100,165,7,'#27c3b1'))
   arms=pair(arm('M64 134Q35 158 79 158',fur,'M64 134L53 151','#ac60c6'))
   hat=rect(49,16,102,36,18,'#e33173')+p('M56 42Q93 4 142 25Q100 30 97 49Z','#fd6990')+
    stroke('M54 40Q101 58 146 40','#ffda6a',6)+p('M99 42Q92 15 125 5Q127 36 99 42Z','#039887')+
    oval(113,22,7,8,'#71e3c4')+circle(113,22,4,navy)+p('M100 26L115 42L100 59L85 42Z','#ffda6a')+circle(100,42,7,'#7e3baa')
   front=leaf(54,157,-87,'#0b957d',.85)+leaf(48,160,34,'#2abf96',1.1)+
    p('M46 155Q17 126 48 106Q76 129 46 155Z','#ff97ba')+
    p('M46 154Q18 154 14 124Q37 125 46 149Q55 122 81 120Q75 151 46 154Z','#f54d85')+
    oval(72,155,15,10,tip)
   front=g('translate(-1 -12)',tilt(58,141,-9,front))
  }else{
   chest=body(fur,tummy('#cadffc'))
   arms=arm('M62 133Q45 147 59 160',shadow,'M62 133L53 145')+arm('M137 132Q156 160 130 160',shadow,'M137 132L144 144')
  }
 }
 if(i===27){
  const fur='#fb8439',dark='#67352b',rust='#cf4e2a',sky='#417ed6'
  const d='M31 72Q19 4 38 8Q53 12 70 28Q100 19 130 28Q148 11 162 8Q180 5 169 72Q183 131 100 133Q17 131 31 72Z'
  tail=stroke('M135 159C191 189 198 126 168 123',fur,20)+stroke('M174 124L167 122',milk,20)
  head=p(d,fur)+pair(p('M38 50Q32 16 40 20L59 34Z','#ffb297'))+
   trimmed(d,(n===2?'':pair(stroke('M81 20L84 39',rust,8))+stroke('M100 19V44',rust,10))+
    p('M26 91Q55 119 79 96Q100 78 121 96Q145 119 174 91V138H26Z',milk))+
   safariGaze(i,f,dark,n===1?3:-2,n===2?2:0,n===2?'wink':'')+
   blush(49,95,'#ffb18d')+pair(stroke('M49 105L22 102M49 112L26 118',rust,4))+
   nose(100,94,'#b4433f',.9)+lips(stroke('M84 104Q91 116 100 103Q109 116 116 104',dark,5))
  legs=feet('#de662d',milk)
  if(n===1){
   pose(85,74,.84,-12)
   rear=stroke('M97 39Q121 3 166 43','#15bec7',16)+circle(185,64,6,'#15bec7')+circle(170,76,4,'#15bec7')
   legs=foot(64,180,6,rust,milk)+foot(133,174,-24,rust,milk)
   head+=p('M61 95Q51 92 52 100Q53 106 71 103Q77 99 67 98Z','#12c0c5')
   hat=tilt(100,24,-10,oval(94,30,52,20,'#ee3f55')+stroke('M89 14L88 8','#ab3042',8)+
    rect(55,35,86,13,6,'#bf2845')+oval(114,22,10,4,'#ff8189'))
   chest=body(sky,pair(stroke('M79 126L85 149','#92c1f3',10)+circle(86,149,4,yellow)))
   arms=arm('M63 134L51 154',fur,'M63 134L54 144','#9fcffa')+arm('M123 145Q169 151 151 103',fur,'M123 145Q147 153 155 133','#9fcffa')
   front=tilt(56,157,-15,oval(56,157,43,29,'#f4bc76')+circle(33,162,8,'#29abd5')+
    circle(48,144,8,red)+circle(70,143,8,'#fff371')+oval(81,168,13,10,fur))+
    g('translate(8 -47)',tilt(149,150,9,rect(142,123,13,62,6,'#7d3933')+rect(138,118,21,19,6,'#8faecc')+
     p('M138 121Q122 103 153 86C146 106 173 98 159 121Z','#15bec7')+
     stroke('M139 113L143 107','#91fafb',4))+
    tilt(143,153,16,oval(143,153,16,13,fur)))
  }else if(n===2){
   pose(114,83,.84,12)
   legs=foot(63,174,19,rust,milk)+foot(127,181,-4,rust,milk)
   const ocean='#1f5595'
   chest=body(ocean,pair(stroke('M73 122L86 177','#fff2cf',7)))
   hat=stroke('M33 47Q100 28 167 47','#fffdf0',16)+stroke('M34 47Q100 28 166 47',ocean,5)+
    p('M155 43Q158 13 186 18L169 38Q188 29 193 53L164 47Z','#94def6')+circle(162,42,10,ocean)
   arms=pair(arm('M62 133Q36 151 62 166',fur,'M62 133L47 149','#428dc1'))
   front=tilt(101,157,-6,
    p('M122 156Q155 140 169 135Q174 148 162 156Q172 167 169 178Q150 178 122 156Z','#0fa5b4')+
    p('M63 143L82 124Q107 124 116 145Z','#0fa5b4')+
    p('M34 155Q67 104 146 156Q71 211 34 158Z','#30cec9')+
    p('M34 159Q95 170 146 156Q74 210 34 159Z','#a6f0d9')+
    circle(59,148,8,white)+circle(58,148,5,navy)+p('M91 153L113 146Q111 165 91 153Z','#029dae'))+
    pair(oval(69,175,15,10,fur))
   front=tilt(100,152,15,g('translate(-10 -10)',front))
  }else{
   chest=body(fur,tummy(milk))
   arms=arm('M63 136Q45 137 23 117',fur,'M63 136L44 134')+arm('M137 133Q160 157 128 161',fur,'M137 133L146 145')
   front=paw(26,113,-27,milk,pink)+(!f.outfit?stroke('M72 131Q100 141 128 131','#22ad97',9)+circle(100,145,11,yellow)+circle(100,149,3,'#a66528'):'')
  }
 }
 if(i===28){
  const fur='#ed9e4b',dark='#462c37',cream='#fff8e9',blue='#346bd8'
  const d='M36 74Q9 4 31 6Q45 6 70 34Q100 24 130 34Q157 5 170 6Q192 6 164 74Q187 133 100 133Q13 133 36 74Z'
  head=p(d,fur)+pair(p('M41 58Q28 18 35 19Q47 24 59 41Z','#ffafa1'))+
   trimmed(d,p('M100 30C85 37 100 72 76 94Q53 109 26 91V142H174V91Q147 109 124 94C100 72 115 37 100 30Z',cream))+
   (n===2?p('M37 54Q71 61 100 52Q129 61 163 54L157 91Q138 110 112 93Q100 83 88 93Q62 110 43 91Z',red):pair(oval(68,50,10,5,'#ffe4ac'))) +
   safariGaze(i,f,dark,n===2?3:-1,n===1?3:-2,n===2?'focus':'')+
   blush(50,100,'#ff9887')+nose(100,94,navy,1.11)
  if(n!==1)head+=lips(rect(90,103,20,22,10,'#ff798d')+stroke('M100 108V116','#e84e69',3)+
   stroke('M83 103Q91 113 100 103Q109 113 117 103',dark,4))
  legs=feet(fur,cream)
  if(n===1){
   pose(84,82,.86,-8)
   legs=stroke('M82 158L39 172M123 157L167 130',fur,23)+foot(36,173,28,fur,cream)+foot(170,128,50,fur,cream)
   const coat='#3171c9'
   hat=oval(100,24,47,19,coat)+rect(61,19,78,21,9,'#499af2')+
    p('M63 36Q100 32 137 36Q132 52 100 52Q68 52 63 36Z','#253d75')+
    rect(87,13,26,17,4,white)+stroke('M89 16L100 23L111 16',yellow,3)
   chest=body(coat,pair(stroke('M66 121L100 161','#b1daff',6)))
   arms=pair(arm('M66 134L53 157',cream,'M66 134L57 145','#4499df'))
   front=stroke('M72 128L146 163','#934431',10)+tilt(134,162,10,rect(107,145,54,37,10,'#a24b31')+
    rect(107,143,54,23,8,'#d67637')+rect(128,158,11,13,4,yellow))+
    headPose(tilt(95,129,-9,rect(49,109,92,47,7,'#eed3a7')+rect(49,105,92,47,7,'#fff3c5')+
     p('M50 111Q52 105 56 105H134Q139 105 140 111L95 138Z',white)+
     stroke('M52 112L95 138L138 112','#ebae61',4)+circle(95,137,11,red)+star(95,137,14,white))+
    lips(stroke('M84 103Q92 112 100 103Q108 112 116 103',dark,4)))
  }else if(n===2){
   pose(113,74,.80,11)
   rear=p('M121 116Q58 136 10 86Q-4 128 25 165L27 144Q68 179 118 134Z','#d82547')+
    p('M77 120Q34 121 10 86Q14 121 49 136Z','#fb4552')
   legs=foot(42,164,34,'#204fa9',cream)+foot(87,177,14,'#204fa9',cream)
   chest=tilt(107,100,31,body(blue,p('M76 138H124Q124 160 100 173Q77 160 76 138Z',yellow)+at(88,142,p(gemstar,red),.5)))
   arms=arm('M66 129L31 128',cream,'M66 129L45 128',blue)+paw(30,128,-83,cream)
   front=stroke('M76 116Q102 137 132 131',red,11)+
    arm('M124 142Q179 125 176 68',cream,'M124 142Q162 131 172 98',blue)+tilt(174,94,12,rect(157,87,35,13,6,yellow))+
    paw(176,69,12,cream)+stroke('M171 63L169 70M179 64L177 71','#edb174',3.5)
  }else{
   chest=body(fur,oval(100,151,25,32,cream))
   arms=arm('M63 132Q38 145 56 160',fur,'M63 132L54 141')+arm('M137 131Q166 159 179 117',fur,'M137 131L152 137')
   front=paw(176,113,26,cream,'#ff9894')+tilt(60,160,10,oval(60,160,15,12,cream))
   if(!f.outfit)front+=stroke('M65 129Q100 145 135 129','#0e978e',8)+circle(100,146,11,'#16afa6')+star(100,146,15,white)
  }
 }
 if(i===29){
  const fur='#a9bed4',shade='#7995b4',dark='#233b53',soft='#e5eef8'
  head=pair(circle(40,56,35,shade)+circle(40,51,34,fur)+circle(36,54,24,'#ffb9b4')+
   p('M3 55Q10 39 25 40L16 48L25 49Q14 56 13 65Z',fur))+
   rect(39,19,122,115,50,fur)+(n||f.look?'':p('M81 24Q70 18 74 12Q84 10 95 19Q93 10 103 8Q119 8 124 27Z',fur))+
   oval(100,107,32,23,soft)+safariGaze(i,f,dark,n?2:-2,2,n===2?'sleep':'')+
   blush(58,97,'#f7a0ac')+rect(86,67,28,37,14,dark)+oval(95,76,4,6,'#64839f')+
   (n===2?lips(stroke('M90 110Q100 121 110 110',dark,5)):smile(100,111,dark,.85))
  legs=feet(shade)
  if(n===1){
   pose(98,78,.88,-8)
   legs=foot(64,178,12,shade,soft)+foot(129,178,-12,shade,soft)
   const sand='#dc9951'
   hat=tilt(100,33,-5,p('M54 33Q61 2 81 8L100 12L119 8Q139 2 146 33Z',sand)+rect(54,21,92,15,6,'#97542c')+
    p('M17 20Q43 38 100 30Q157 38 183 20Q176 56 132 49Q100 46 68 49Q24 56 17 20Z','#faba61')+
    leaf(133,35,-25,'#2da577',.77)+circle(131,36,6,'#97542c'))
   chest=body(sand,pair(rect(63,143,29,24,6,'#ffdb89')+stroke('M67 150L80 156L91 150','#a76135',4)))
   arms=pair(arm('M62 139Q33 135 46 85',fur,'M62 133L47 125','#bc7743'))
   front=headPose(pair(stroke('M67 87L91 145',dark,5))+rect(69,69,62,13,4,navy)+
    pair(circle(68,73,25,dark)+circle(68,73,18,'#37ccdb')+oval(62,68,9,6,'#b6fcff')+circle(76,80,4,white)+oval(41,86,13,15,fur)))
  }else if(n===2){
   pose(112,82,.80,17)
   legs=foot(140,164,-18,shade,soft)+foot(160,153,-28,shade,soft)
   chest=body('#7766db',pair(stroke('M73 133L88 147L100 135','#c7bfff',7))+star(118,153,22))
   hat=p('M46 39Q65 1 120 7Q164 9 174 33Q155 28 139 43Z','#7155d3')+
    stroke('M51 42Q101 27 149 42','#bdadff',15)+circle(173,35,14,'#ffedb6')+
    star(99,22,22)+dot(131,24,.8,'#fff5bc')
   arms=pair(arm('M63 132Q37 150 65 162',fur,'M63 132L50 147','#a492f3'))
   front=p('M35 59C-25 160 71 227 158 180Q184 163 194 127Q104 214 35 59Z','#ffb830')+
    p('M35 59C-15 155 76 218 158 174Q184 157 194 127Q110 196 35 59Z','#ffe16d')+
    star(52,145,31,'#ffa526')+dot(28,38,.89,'#ffda65')+dot(159,25,.61,'#ffda65')+
    arm('M122 144Q115 166 89 151',fur,'M122 144Q115 159 101 155','#a492f3')+oval(86,150,16,12,fur)
  }else{
   chest=body(fur,tummy(soft))
   arms=pair(arm('M65 135Q43 147 64 158',shade,'M65 135L53 145'))
   front=stroke('M71 178L29 111','#246d5d',6)+leaf(44,134,-95,'#3ac193')+leaf(51,143,-37,'#6cdca1',.8)+
    leaf(33,120,-22,'#16a787',.7)+oval(62,155,15,12,shade)
  }
 }

 const face=headPose(head+hat+safariExtras(i,f,'head'))
 if(f.hood)return face
 return scope('tailMotion',tail)+rear+legs+scope('breathing',chest+arms+
  '<g class="headMotion" style="transform-origin:'+hx+'px '+hy+'px">'+face+'</g>'+(n?scope('featuredProp',front):front))
}

const extendedRoster=[...coastRoster,...woodsRoster,...safariRoster]

function rosterArt(i,n=0,f={}){
 if(i<16)return scope('guestMotion',coastCoach(i,n,f))
 return i<23?woodsCoach(i,n,f):safariCoach(i,n,f)
}

function coachPortrait(i,style=0,f={}){
 const id='portrait'+(++clipCount)
 const crop=circle(60,60,60,white)
 // Blue's face sits left of center to make space for the tail.
 const lift=f.look===3?22:[1,2,4,9].includes(f.look)?13:0
 const k=(i===12?.6:.62)-lift*.002
 const framing='translate('+(60-(i===12?89:100)*k)+' '+((i===12?7:i===28&&!style?-2:11)+lift)+') scale('+k+')'
 return svg(`<defs><clipPath id="${id}">${crop}</clipPath></defs><g clip-path="url(#${id})">`+
  circle(60,60,60,backdrops[f.bg]||'#9fdae5')+g(framing,rosterArt(i,style,f))+'</g>','0 0 120 120','avatar')
}
