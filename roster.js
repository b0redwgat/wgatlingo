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
   gaze(33,73,dark,n===2?3:0,n===1?3:0,n===2?'wink':'',32,38)+
   smile(100,105,.86,dark)+both(oval(89,95,15,11,'#fff3d3')+circle(84,95,2,brown))+
   p('M87 84Q87 78 100 78T113 84Q112 90 103 95Q98 99 91 90Q87 86 87 84',dark)+rect(92,81,8,3,1.5,'#b57b71')
  if(f.hood)return coat(tan)+face
  const tail=p('M112 160C168 185 161 126 185 123C205 121 193 184 155 187L115 183Z',brown)
  const feet=turn(n===1?-24:10,70,181,oval(70,181,22,13,brown))+turn(-17,130,181,oval(130,181,20,12,brown))
  const paw=(d,x,y)=>turn(d,x,y,rect(x-13,y-24,26,48,13,brown))
  if(n===1){
   const hat=turn(-5,100,33,p('M48 43L62 13Q67 3 83 9Q104 16 121 10Q137 5 141 19L151 45Z','#83c35f')+
    rect(55,29,92,15,4,'#176050')+p('M27 36Q99 50 173 36C190 55 133 53 100 53S10 55 27 36','#479452')+star(101,31,16))
   const map=turn(8,97,151,p('M53 127L83 135L111 127L146 136V176L111 167L83 176L53 168Z',milk)+
    p('M83 135L111 127V167L83 176Z','#ffd386')+p('M54 147L72 136L83 146V162L54 159ZM111 128L143 136L132 148L111 145Z','#8ad76b')+
    stroke('M64 162C86 163 99 133 125 153','#40b5da',5)+stroke('M113 146L124 158M124 147L113 159','#e44b40',5))
   return pose(feet,tail+coat('#399963')+turn(3,100,90,face+hat)+map+paw(-43,49,151)+paw(56,149,159))
  }
  if(n===2){
   const toque=turn(6,100,36,both(circle(72,28,20,white))+circle(100,23,22,white)+rect(59,24,82,26,8,white)+
    rect(56,39,88,12,6,'#dcebf1')+both(rect(82,22,6,16,3,'#dcebf1')))
   const cake=oval(154,163,40,8,'#ffe299')+p('M127 130H182L175 159H134Z','#ba3269')+
    stroke('M143 139L146 154M158 139V154M171 139L168 154','#ff7392',5)+rect(123,119,63,19,9,'#ff93b4')+
    p('M128 121Q128 106 144 106Q142 97 158 88Q157 99 170 103Q181 106 179 121Z','#fff3da')+
    stroke('M158 97Q154 83 167 78','#408255',4)+circle(156,97,10,'#ef3153')+circle(153,94,3,white)
   return pose(feet,coat('#eb4858')+wear(rect(70,117,60,70,12,milk)+circle(89,147,4,dark)+circle(89,161,4,dark))+
    turn(-5,100,81,face+toque)+paw(24,51,144)+turn(24,135,168,oval(135,168,25,12,brown))+cake)
  }
  const shell=p('M76 169Q41 151 68 140Q69 126 85 130Q100 117 115 130Q131 126 132 140Q159 151 124 169Q100 182 76 169Z','#ff8d99')+
   both(stroke('M94 166L81 140','#ffdabc',5))+circle(100,147,13,'#fff6e7')+circle(104,143,7,white)
  return pose(feet,tail+coat(tan)+oval(100,148,38,34,cream)+shirt+turn(f.look||f.specs?0:-5,100,87,face+gear)+
   (shirt?paw(26,51,149)+paw(-37,146,146):shell+paw(-50,63,150)+paw(50,137,150)))
 }
 if(i===9){
  const blue='#233e6b',ice='#d8f6ff',dark='#112644'
  const tail=p('M105 166Q160 174 166 132Q154 106 165 89Q184 93 182 119Q192 108 199 112Q204 136 181 144Q166 194 105 183Z',blue)
  const head=p('M31 83Q31 23 100 23T169 83Q169 119 151 134Q146 179 104 185Q53 188 42 122Q31 111 31 83Z',blue)+
   both(turn(-27,54,56,oval(54,56,18,9,ice)))+
   p('M37 104Q55 120 80 105Q100 94 120 105Q145 120 163 104Q158 124 137 132Q137 176 100 183Q51 177 50 121Z',milk)+
   gaze(29,86,dark,n===1?-2:3,n===2?3:0,n===2?'cool':n===1?'squint':'',32,39)+
   (n===2?lips(stroke('M85 113Q102 126 115 108',dark,5)):smile(100,114,.99,dark))
  if(f.hood)return head
  const fin=p('M81 28Q99 4 134 6Q124 16 129 36Z',blue)
  const wave=p('M48 119C24 114 21 84 7 89C-7 97 9 149 49 147Q64 137 48 119',dark)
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
   return pose('',tail+head+uniform+flap+stroke('M136 145L151 150M136 153L148 158',sun,4)+telescope+grip+hat)
  }
  if(n===2){
   const phones=stroke('M26 86C26 -11 173 -11 173 86','#8b69ef',15)+
    both(rect(15,62,29,49,13,'#ab8fff')+rect(19,66,16,41,8,'#5735c4')+rect(22,73,8,27,4,'#46ffe3'))
   const deck=turn(5,100,159,rect(40,136,124,48,13,'#473599')+rect(40,134,124,37,11,'#9078ff')+
    oval(86,153,36,17,'#121d43')+oval(86,153,15,8,'#47fce0')+oval(86,153,5,3,dark)+
    stroke('M129 146V158M139 144V151M149 144V160',milk,5))
   return pose('',head+phones+coat('#663bdd')+deck+
    p('M56 133Q10 144 11 89Q16 65 28 89Q32 107 57 111Q71 121 56 133Z',dark)+
    turn(-22,121,141,oval(121,141,26,12,dark)),-4)
  }
  return pose('',tail+(f.look?'':fin)+head+shirt+wave+flap+gear,f.look||f.specs?0:-4)
 }
 if(i===10){
  const pop='#35c7ee',fin='#128ccd',ink='#122b51'
  const tail=p('M112 171Q147 171 169 148Q157 120 176 107Q187 115 184 140Q198 139 199 163Q190 168 176 158Q150 193 110 189Z',fin)
  const crest=p('M65 39Q77 7 114 5Q103 27 130 43Z',fin)
  const head=p('M30 94Q30 31 100 31T170 94Q174 125 148 143Q144 187 100 189Q51 187 50 142Q27 126 30 94',pop)+
   p('M31 107Q105 76 169 108Q161 131 142 141Q138 185 100 187Q57 182 57 140Q40 132 31 107',milk)+
   both(stroke('M39 84V94M46 81V90',fin,4))+
   (n===1?'':gaze(30,79,ink,2,-1,n===2?'wink':'',32,39))+
   (f.look||f.specs||n===1?'':both(stroke('M57 49L74 53',fin,6)))+
   lips(p('M61 104Q105 110 139 101Q136 132 100 132Q68 132 61 104',ink)+
    p('M81 128Q98 114 120 127Q103 136 81 128','#ff8496')+
    p('M67 104L87 106L78 119ZM114 105L134 102L126 116Z',white))
  if(f.hood)return head
  const left=p('M57 129Q34 116 8 139Q-3 154 19 156Q44 158 61 143Z',fin)
  const arm=p('M136 124Q165 125 173 162Q158 181 135 149Q125 128 136 124Z',fin)
  if(n===1){
   const goggles=stroke('M34 76H167','#d73a45',9)+
    both(rect(46,53,48,47,19,coral)+rect(51,58,38,37,14,'#bafaff'))+
    gaze(30,77,ink,-2,0,'',28,33)
   const cup=g('translate(32 120) scale(.84)',stroke('M-20 -9H-32Q-31 12 -11 13M20 -9H32Q31 12 11 13','#f79e10',7)+
    rect(-5,15,10,32,5,'#f9a118')+rect(-20,38,40,12,4,'#e88218')+
    p('M-22 -16H22Q23 25 0 25T-22 -16','#ffc900')+rect(-25,-18,50,8,4,'#ffe36c')+star(0,1,12,milk))
   return pose('',tail+crest+head+goggles+both(stroke('M69 133L100 170','#fa4e5c',10))+
    circle(100,167,15,'#ffc000')+star(100,167,10,white)+arm+cup+
    turn(-26,45,148,oval(45,148,23,12,fin)))
  }
  if(n===2){
   const punk=p('M35 64L45 19L69 37L81 6L103 26L135 7L133 34L159 24L165 62Q99 28 35 64Z','#fb3577')+
    p('M51 46L53 34L76 45L85 23L105 39L125 21L120 47Q90 39 51 46','#ff89af')
   const guitar=turn(-26,105,153,
    p('M59 125Q34 125 32 153Q33 183 63 180L101 176L112 152L97 133Q79 139 59 125','#da275e')+
    p('M55 121Q30 121 28 149Q30 177 62 175L104 170L91 151L108 132Q83 137 55 121','#ff527b')+
    rect(82,145,103,13,3,'#ffb841')+rect(166,141,29,20,7,'#ff5576')+
    p('M46 149L77 133L70 147H85L52 166L59 151Z',milk)+stroke('M97 151H171',milk,3))
   return pose('',head+punk+coat('#393260')+guitar+
    scope('coastStrum',turn(19,64,138,oval(64,138,24,11,fin)))+turn(-25,144,143,oval(144,143,20,10,fin)))
  }
  return pose('',tail+(f.look?'':crest)+head+shirt+left+arm+gear,f.look||f.specs?0:6)
 }
 if(i===11){
  const jade='#84d844',leaf='#359d57',light='#c1ed69',ink='#13483b'
  const shell=oval(100,132,77,51,'#227b61')+oval(100,131,69,46,'#46ba60')+
   both(p('M33 126L46 106L67 124L57 147L35 139Z','#248d62'))
  const body=coat(jade)+oval(100,141,36,39,'#fff29a')+
   stroke('M100 136V176M68 149L100 162L132 149','#f7c858',4)
  const head=rect(30,24,140,103,49,jade)+p('M31 93Q100 103 169 93Q163 128 100 128T31 93Z',light)+
   (n||f.look?'':circle(84,47,6,'#53b346')+circle(98,40,5,'#53b346')+circle(109,48,3,'#53b346'))+
   both(oval(54,99,10,6,'#ffa26e'))+gaze(31,77,ink,n===1?-3:3,n===2?3:1,n===1?'wink':'',34,40)+
   both(circle(94,93,2,'#4bae49'))+smile(100,105,1,ink)
  if(f.hood)return body+head
  const toes=turn(-35,61,177,oval(61,177,26,14,jade))+oval(132,183,22,11,jade)
  const hand=(x,y,d)=>turn(d,x,y,rect(x-14,y-24,28,48,14,jade))
  if(n===1){
   const cap=turn(-7,100,43,p('M44 46Q47 10 103 10Q149 10 153 47Z','#4078ff')+
    p('M43 38Q88 40 151 39Q154 57 42 55Q5 49 43 38','#1a4dc4')+star(104,26,13,milk))
   const bag=stroke('M72 116L129 159','#81523e',11)+rect(99,140,64,39,9,'#af5f33')+
    rect(100,137,64,22,7,'#f99d40')+rect(124,153,13,13,4,sun)
   const letter=turn(-15,49,121,rect(13,97,73,48,6,milk)+p('M15 101L49 129L83 101Z','#c7ddfa')+
    stroke('M18 101L49 124L80 101','#408bef',4)+g('translate(37 111) scale(.5)',iconHeart()))
   function iconHeart(){return p('M24 10Q10 -4 2 12Q-1 26 24 44Q50 24 46 12Q39 -4 24 10',coral)}
   return pose(toes,shell+coat('#7ecaff')+bag+hand(155,136,-28)+turn(5,100,75,head+cap)+letter+hand(48,149,-55))
  }
  if(n===2){
   const hat=turn(-4,100,42,p('M51 42Q55 9 75 9H119Q139 9 145 42Z','#ffb535')+rect(56,28,87,10,5,'#e95644')+
     stroke('M19 49Q95 33 174 49','#ffe272',15)+petal(130,32,17,milk))
   const flowers=turn(7,149,139,p('M109 122L151 183L173 115Z','#ffb751')+
    p('M133 127Q88 131 97 97Q119 97 133 127M149 128Q179 73 187 107Q182 130 149 128','#1d9c5c')+
    petal(153,103,21,'#ff655d')+petal(174,126,21,milk)+petal(131,128,21,'#f984c6'))
   return pose(oval(68,183,22,11,jade)+oval(132,183,22,11,jade),shell+coat('#478ece')+
    hand(61,148,-45)+head+hat+flowers+hand(132,151,55))
  }
  return pose(toes,shell+body+shirt+hand(149,140,-28)+turn(f.look||f.specs?0:5,100,77,head+gear)+
   stroke('M57 138Q26 140 17 108',jade,28))
 }
 if(i===12){
  const blue='#738bf7',dark='#4e57be',aqua='#27c2f8'
  const tail=p('M105 166Q158 171 162 130Q142 104 153 78Q174 87 175 108Q181 89 196 90Q204 120 180 133Q168 187 103 188Z',dark)
  const whale=p('M13 114C13 66 40 36 91 36C142 36 160 69 160 112L161 131Q162 149 171 156Q149 189 95 189Q27 189 15 131Q13 124 13 114Z',blue)
  const chin=p('M15 134Q104 118 161 148L166 161Q142 189 95 189Q28 189 15 134Z','#e6f5ff')+
   stroke('M50 145L59 166M73 142L76 174M96 143V178M118 146L114 171','#a8d9fd',5)
  const face=gaze(37,92,navy,n===1?4:2,-1,n===2?'sleep':'',36,42,89)+
   paired(oval(39,113,10,5,'#ff9cb2'),89)+
   (n===2?lips(stroke('M77 115Q88 126 101 115',navy,5)):smile(89,115,1.18))
  if(f.hood)return whale+chin+face
  const spout=p('M82 42C83 20 51 38 55 15Q62 -1 79 16L89 29Q108 -7 123 15Q130 31 108 29Q96 31 96 42Z',aqua)+
   circle(39,31,6,aqua)+circle(135,32,6,aqua)
  const flap=p('M123 135Q143 121 168 145T153 170Q115 160 123 135',dark)
  if(n===1){
   const umbrella=turn(12,150,64,stroke('M148 2V132Q148 147 138 144','#bc7543',7)+
    p('M100 41Q104 6 148 6T198 41Q181 32 166 43Q148 33 130 43Q117 33 100 41','#f74758')+
    p('M130 43Q130 11 148 6Q167 12 166 43Q148 33 130 43',milk))
   const hat=turn(-6,85,47,p('M34 62Q42 22 67 22H106Q126 22 141 62Z','#ffcc27')+
    stroke('M24 63Q76 51 143 60','#ffad13',15)+stroke('M56 42L63 34','#fff7ae',6))
   return pose('',tail+whale+face+coat('#ffb617')+wear(stroke('M87 132V189','#ea8818',6))+
    p('M21 130L88 139L66 157M88 139L139 131L109 157','#ffe693')+circle(87,151,4,navy)+circle(87,169,4,navy)+
    umbrella+hat+turn(-16,136,137,oval(136,137,25,14,dark))+
    p('M26 10Q9 33 26 33Q41 33 26 10M48 3Q36 19 48 19Q60 19 48 3',aqua))
  }
  if(n===2){
   const cap=p('M19 67Q47 -10 151 19L175 43L144 35L155 67Q76 38 19 67','#4142a8')+
    stroke('M24 65Q86 40 150 65','#c1d7ff',14)+circle(172,43,13,sun)+star(67,36,13)+star(110,29,8,white)
   const moon=p('M144 108C116 158 172 171 193 141C193 187 131 200 111 159Q99 122 144 108','#ffca30')+star(166,123,14,'#fff6a4')
   return pose('',tail+whale+coat('#403999')+wear(star(58,159,11)+star(33,145,6,white))+face+cap+moon+
    turn(18,112,154,oval(112,154,27,12,dark)),-3)
  }
  return pose('',tail+whale+(sleeveColor(f.outfit)?'':chin)+face+shirt+(f.look?'':spout)+flap+gear,f.look||f.specs?0:-5)
 }
 if(i===13){
  const violet='#b571f2',shade='#8140c9',ink='#462366'
  const legs=both(p('M95 114Q64 126 46 167C41 185 65 198 75 181L100 142Z',shade)+
   p('M74 124Q55 145 68 177Q80 206 97 184L100 131Z',violet))
  const curl=stroke('M63 127Q21 154 16 108',violet,24)+circle(16,113,5,'#f5a7eb')+circle(23,129,4,'#f5a7eb')
  const curl2=stroke('M137 127Q170 182 185 147',violet,25)+circle(184,150,5,'#f5a7eb')+circle(174,160,4,'#f5a7eb')
  const head=rect(25,20,150,125,60,violet)+oval(68,41,12,6,'#d8a4ff')+circle(85,34,4,'#d8a4ff')+
   both(oval(52,100,11,6,'#ff9bc8'))+gaze(35,79,ink,n===1?3:-2,n===2?2:-1,n===2?'cool':'',36,43)+
   lips(oval(100,109,17,14,'#ff97cc')+oval(100,108,8,9,ink))
  if(f.hood)return head
  if(n===1){
   const beret=turn(-13,91,30,rect(84,4,12,18,6,'#b82c45')+oval(91,32,61,21,'#ff5057')+rect(41,40,100,13,6,'#bc2945'))
   const brush=turn(20,168,119,rect(161,82,13,103,6,'#ffbf38')+rect(155,78,25,27,4,milk)+
    p('M174 37Q173 46 182 65Q189 86 167 86T153 58Z',navy)+p('M174 37Q172 45 181 63Q166 69 151 62Q154 49 174 37','#1fd5ec'))
   const palette=turn(-20,69,157,oval(69,157,44,26,'#ffdb95')+circle(42,152,8,coral)+circle(65,144,8,'#4485ec')+
    circle(88,150,8,'#48b954')+circle(68,169,8,'#b6724d'))
   return pose('',legs+head+coat('#395dbc')+beret+scope('coastBrush',brush)+palette+stroke('M37 164Q47 180 54 163',violet,16)+
    stroke('M140 139Q163 174 171 133',shade,18)+circle(53,103,6,'#39dbec')+circle(65,114,4,'#ffcf46'))
  }
  if(n===2){
   const crown=turn(7,100,35,p('M52 45L43 10L78 24L100 3L121 24L158 10L148 45Z',sun)+
    rect(51,36,98,13,6,'#ec8a16')+p('M100 18L113 32L100 46L86 32Z','#ff366f')+circle(98,29,4,white))
   const orb=turn(-9,26,113,rect(21,79,10,102,5,'#ffb932')+circle(26,79,19,'#ffe35c')+star(26,79,14,'#fc3d70'))
   const cape=p('M52 122Q48 157 25 176Q70 195 100 156Q130 195 175 176Q145 154 148 122Z','#d82264')+
    stroke('M45 126Q100 158 155 126',milk,15)+circle(100,142,13,sun)+circle(100,142,7,'#9742d0')
   return pose('',legs+head+cape+orb+stroke('M52 135Q35 151 20 126',violet,17)+curl2+crown)
  }
  return pose('',legs+head+curl+curl2+shirt+gear)
 }
 if(i===14){
  const red='#ff5847',dark='#d43546'
  const legs=both(stroke('M55 159L31 160L22 175M73 168L53 178L50 187M85 171L78 188',dark,13))
  const claw=(x,y,d)=>move(x,y,turn(d,0,0,p('M6 -26C-25 -23 -25 20 -4 21Q24 24 16 -9Q12 -17 9 -9L3 2Q-5 -10 6 -26',red)))
  const face=rect(35,50,130,127,52,red)+oval(100,145,44,27,'#ff9679')+
   both(circle(69,78,28,red)+oval(57,110,10,6,'#ffb67f'))+
   gaze(31,79,navy,n===2?3:-3,n===1?2:0,n===2?'squint':'',39,45)+
   (n===2?lips(oval(93,115,9,8,navy)):smile(100,113,1.22))
  if(f.hood)return face
  const limbs=stroke('M55 146Q15 143 18 99M142 145Q182 172 181 116',dark,13)
  if(n===1){
   const hat=turn(4,100,40,p('M55 45L71 14Q104 0 130 14L145 45Z','#ffb02d')+
    rect(63,26,80,12,5,'#049c84')+p('M23 29Q100 47 177 29Q179 59 100 59T23 29','#ffd947')+
    stroke('M42 43L57 51L72 43L87 52L101 44L117 52L132 43L147 50L160 43',dark,4))
   const maraca=(x,y,d)=>move(x,y,scope('coastMaraca',turn(d,0,0,rect(-5,-1,10,61,5,'#ffbe2a')+oval(0,0,16,22,'#05b894')+
    stroke('M-13 -4Q0 4 13 -4',sun,6)+stroke('M-9 8Q0 12 9 8',milk,4))))
   const poncho=p('M43 129Q100 149 157 129L166 166L98 186L34 165Z','#009b87')+
    stroke('M44 157L100 174L156 157',sun,7)+stroke('M43 143L100 159L157 143','#ff7956',5)
   return legs+pose('',limbs+face+hat+poncho+maraca(19,65,-8)+maraca(180,84,8)+claw(21,103,7)+claw(177,120,-10))
  }
  if(n===2){
   const cap=turn(-7,100,41,circle(100,16,9,'#835439')+p('M40 54Q47 18 100 18Q153 18 160 54Z','#ce9356')+
    stroke('M80 25L77 47M102 22V48M124 25L127 47M58 36H142','#925b37',5)+rect(26,45,148,14,7,'#745036'))
   const coatArt=coat('#b5723f')+both(p('M40 124L84 135L100 171L61 148L70 144Z','#ffd596'))+
    p('M84 133L100 161L116 133Q100 139 84 133',milk)+circle(100,171,4,navy)
   const lens=stroke('M151 108L181 143','#633a33',13)+oval(131,79,32,32,'#78dfff3d','#854b37',7)+
    stroke('M110 69Q114 61 123 58',white,5)
   return legs+pose('',face+coatArt+stroke('M44 142Q21 164 72 133M153 144Q170 150 177 133',dark,12)+cap+lens+
    claw(176,137,-18)+claw(69,130,43))
  }
  return legs+pose('',limbs+face+shirt+claw(21,84,-18)+claw(179,108,21)+gear)
 }
 if(i===15){
  const blue='#393858',ink='#19213c',orange='#ffa421'
  const feet=turn(-20,71,180,oval(71,180,24,11,orange))+oval(128,183,22,11,orange)
  const torso=coat(blue)+oval(100,141,41,38,milk)
  const head=p('M28 77Q28 19 95 19Q167 19 167 82Q167 130 105 130Q28 130 28 77Z',blue)+
   (n||f.look?'':p('M101 29L76 7Q110 5 124 23L136 13L132 34Z',blue))+
   p('M39 80C38 40 74 33 98 54C125 30 154 50 155 78Q155 124 100 125T39 80','#cee1ef')+
   gaze(31,75,ink,n===1?4:-2,0,n===2?'wink':'',34,40)+oval(52,98,10,6,'#ff976d')+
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
    p('M58 155H86L62 189H18Z','#da334c')+stroke('M35 178L69 178',milk,5)
   return pose('',p('M84 116Q45 107 12 98L26 116L10 126L86 139',coral)+torso+
    turn(4,100,75,head+flight)+plane+wing(70,139,78))
  }
  const right=wing(150,139,-31)
  if(n===2){
   const uniform=coat(milk)+wear([65,86,107,128].map(x=>rect(x,120,8,67,4,'#ff8f82')).join(''))+
    both(p('M100 139Q72 119 76 141Q74 159 100 144Z','#da3449'))+circle(100,141,6,coral)
   const hat=turn(-8,100,33,p('M50 41L45 14L100 21L155 14L150 41Z',milk)+p('M47 14L100 21L58 35Z','#badbe9')+
    rect(46,31,108,15,5,milk)+rect(46,36,108,5,2,coral))
   const shake=stroke('M38 117L25 78H12',coral,6)+rect(11,114,49,42,9,'#f36f9f')+
    rect(8,109,55,12,6,'#ffdceb')+p('M12 110Q12 92 27 95Q36 74 44 96Q59 92 56 110Z',white)+
    circle(40,89,8,coral)+stroke('M20 124L28 146M39 124L47 146',milk,7)+oval(37,158,33,6,'#74c8e9')
   return pose(feet,torso+right+uniform+head+hat+wing(57,166,78)+shake)
  }
  return pose(feet,torso+shirt+right+wing(39,127,-63)+turn(f.look||f.specs?0:-4,100,77,head+gear))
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
  const sy=headphones?1:i===20?(ears?.65:f.look===1?1:.72):ears?1:.95
  const sx=headphones?band:ears||halo?1:width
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
   if(i===19&&!n&&!f.specs)open+=p('M-17 -21H17V-11Q0 -8 -17 -11Z','#e9a05b')
   return g('translate('+a+' '+b+') scale('+scale+')',wink===side?stroke('M-12 3Q-2 -12 12 3',c,7):open)
  }
  return eyes(dot(x,y,1)+dot(200-x,y,-1))+eyeReactions(x,y,c,100)
 }
 const arm=(d,fur,border='',shade=fur)=>stroke(d,fur,23)+(border?stroke(border,sleeve||shade,24):'')
 const body=(fur,belly,add='')=>p(woodsTorso,fur)+trimmed(woodsTorso,(belly?oval(100,146,31,33,belly):'')+add)
 const feet=(fur,y=184)=>pair(oval(75,y,18,11,fur))
 const pad=(x,y,c,blush)=>circle(x,y,17,c)+oval(x,y+5,7,5,blush)+circle(x-8,y-4,3,blush)+circle(x,y-7,3,blush)+circle(x+8,y-4,3,blush)
 let back='',legs='',torso='',arms='',cape='',front='',head='',hat='',lean=0
 if(i===16){
  const fur='#ff792d',russet='#e45123',ink='#49283b',paw='#70313a'
  const tail='M112 168Q139 168 147 139Q160 114 195 111Q188 122 194 138Q206 190 118 183Z'
  back=scope('tailMotion',p(tail,russet)+trimmed(tail,p('M127 144Q168 166 201 110V82H119Z',fur)+p('M151 119L169 140L175 131L195 147L201 92H144',cream)))
  const ear=p('M31 70Q17 -5 39 7L86 38Z',russet)+p('M35 51Q27 7 40 17L67 39Z',ink)+p('M39 53Q34 23 57 41Z','#ffb79b')
  head=pair(ear)+p('M27 83Q34 23 100 23T173 83L185 93L170 95L178 106Q135 134 100 134T22 106L30 95L15 93Z',fur)+
   p('M15 93Q37 76 73 89Q100 104 127 89Q163 76 185 93L170 95L178 106Q135 134 100 134T22 106L30 95Z',cream)+
   pair(tilt(66,50,-12,rect(54,46,21,7,3.5,cream)))+
   gaze(68,76,ink,n===1?-4:3,n===1?5:-2,n===2?-1:0)+cheeks(48,100,'#ffab80')+nose(98,ink)+grin(113,n===1?.83:1,ink)
  if(!n){
   legs=feet(paw)
   arms=wavePaw(arm('M68 138Q36 158 19 121',paw,'M66 137L47 140',fur)+pad(19,120,paw,'#ff9794'))+
    arm('M134 128Q152 146 148 162',paw,'M134 128L146 143',fur)
   torso=body(fur,cream)
  }else if(n===1){
   lean=-5
   hat=p('M44 38Q46 8 94 7Q144 5 156 33L148 41Z','#33bbff')+
    p('M47 31Q100 24 154 31L153 40Q100 37 46 43Z','#1751a8')+
    p('M127 37Q104 53 32 48Q16 46 29 41Q83 30 127 37','#2089df')+
    rect(83,13,29,17,4,white)+stroke('M85 16L97 23L110 16','#33a9ee',3)
   legs=tilt(65,177,23,rect(40,166,41,27,12,paw))+tilt(142,164,-41,rect(120,152,46,26,12,paw))
   torso=body('#188ddd','',stroke('M60 124L125 177','#ffb24d',10))
   arms=arm('M70 130L39 151',paw,'M70 132L53 142','#27a9ff')+arm('M128 125L156 140',paw,'M127 126L143 135','#27a9ff')
   front=rect(110,144,47,35,10,'#bc5127')+rect(108,140,51,22,9,'#ffab38')+rect(128,156,10,11,4,cream)+
    g('translate(-3 15) scale(.94)',tilt(54,139,-14,rect(12,113,84,56,8,'#a6def9')+rect(12,110,84,54,8,white)+
     stroke('M15 116L54 144L93 116','#b7dbf0',5)+circle(54,140,12,'#fc4859')+star(54,140,8,white)+oval(28,158,15,11,paw)))
  }else{
   lean=3
   back+=p('M69 106Q38 170 15 178Q74 198 140 163L131 112Z','#5037b5')
   hat=p('M54 34Q63 2 108 4Q146 4 159 24L137 20L146 40Z','#7c5cf1')+circle(157,24,8,golden)+
    stroke('M60 27Q100 21 138 27','#45269f',10)+oval(100,38,62,10,'#6845da')+star(100,27,17,'#ffe15e')
   legs=feet(paw);torso=body('#7648e6','',pair(star(77,164,7,'#ffdd4d')))
   arms=arm('M68 132Q38 151 29 128',paw,'M66 132L47 140','#5934bf')+
    arm('M133 131L158 160',paw,'M132 132L146 149','#5934bf')
   front=stroke('M57 130Q100 158 143 130','#5633ac',15)+circle(100,144,11,golden)+circle(100,144,6,'#74efff')+
    action('Wand',155,147,stroke('M145 175L173 88','#60357e',10)+stroke('M149 167L172 91','#ffae25',6)+
    tilt(171,91,15,star(171,91,27,'#ffc92a')+star(171,91,14,'#fff6a6')))+oval(155,147,14,12,paw)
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
   gaze(67,79,ink,n===1?4:-2,3,0,1.02)+cheeks(47,111)+oval(100,112,28,20,white)+nose(100,mask)+
   (n===1?lips(oval(100,117,7,8,ink)):n===2?grin(115,.83):lips(stroke('M90 114Q101 125 114 110',ink,5)))
  if(!n){
   torso=body(fur,milk)
   arms=arm('M66 125Q41 134 47 160',mask,'M61 131L48 148',fur)+arm('M137 129L150 158',mask,'M139 133L146 145',fur)
   if(!f.outfit)front=stroke('M47 159Q53 167 106 150',mask,21)+stroke('M148 160Q135 168 90 154','#455370',21)
  }else if(n===1){
   lean=3
   hat=p('M44 39Q54 8 99 8T155 39Z','#d88a48')+
    stroke('M61 20Q100 13 139 20M85 14V30M115 14V30','#965339',4)+
    oval(100,9,9,5,'#884734')+p('M44 32Q100 24 156 32L164 41Q164 47 151 44Q100 37 49 44Q36 47 36 41Z','#914c32')+
    p('M44 31Q100 23 156 31L162 38Q100 31 38 38Z','#ffd38a')+
    stroke('M149 104L170 153','#784632',14)+circle(133,79,33,'#633145')+circle(133,79,27,'#a7edff')+circle(133,79,21,white)+
    eyes(rect(124,66,23,32,11,ink)+circle(131,74,5,white))+
    scope('joyEyes',stroke('M122 84Q133 65 144 84',ink,6))+scope('softEyes',stroke('M122 82Q133 90 144 78',ink,5))+stroke('M113 72Q114 63 125 60',white,5)
   torso=body('#edac61','',pair(p('M50 119L80 117L96 160L66 145L74 138Z','#995134'))+
    rect(96,142,8,45,4,'#bd653b')+pair(circle(84,166,4,'#633145')))
   arms=arm('M65 125L47 160',mask,'M64 125L50 149','#e6a157')+arm('M139 146L160 135',mask,'M127 148L146 143','#e6a157')
   front=oval(158,137,15,14,mask)
  }else{
   lean=-5
   hat=stroke('M24 79C12 -9 188 -9 176 79','#572ac1',14)+stroke('M25 70C20 -6 180 -6 175 70','#ac76ff',8)+
    pair(rect(12,54,28,49,12,'#5030b6')+rect(12,55,21,43,10,'#a984ff')+rect(19,65,7,22,4,'#62ffe4'))
   torso=body('#8d4df4')
   arms=arm('M62 132L29 149',mask,'M61 132L41 145','#9859fc')+
    stroke('M137 141Q186 163 178 96','#9859fc',24)
   front=oval(175,100,15,17,mask)+action('Boom',50,157,g('translate(0 4)',tilt(88,157,-5,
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
   gaze(69,91,ink,n===1?1:-1,n===1?3:-1,n===2?1:0,.94)+cheeks(48,110,'#ff94ae')+
   grin(120,.91,ink)+rect(94,114,12,10,2,white)+pair(oval(91,111,11,7,'#fce0ea'))+
   p('M92 105Q92 98 100 103Q108 98 108 105Q108 109 100 113Q92 109 92 105','#fb6184')
  if(!n){
   legs=tilt(69,178,-31,oval(69,178,17,21,edge)+oval(70,179,10,14,rose))+
    tilt(136,182,-18,oval(136,182,22,12,edge))
   torso=body(edge,white)
   arms=pair(arm('M67 133Q42 160 20 139',fur,'M65 133L49 145'))
  }else if(n===1){
   lean=3
   legs=feet(edge)
   hat=p('M48 53Q54 23 99 23T152 53Z','#f2b340')+stroke('M54 43Q100 36 146 43',leaf,10)+
    oval(100,54,73,11,'#ffcf62')+flower(63,43,'#fff8d2',1.28)
   torso=body('#60c46e','',pair(stroke('M65 128L80 157','#347dd8',13))+rect(64,147,72,39,9,'#347dd8'))
   arms=pair(stroke('M73 133Q38 150 56 166','#58be62',23))
   const carrot=p('M43 166Q38 155 115 133Q137 127 143 150Q148 177 122 179Q50 182 43 166Z','#ff762c')+
    p('M43 166Q38 155 115 133Q137 127 143 150Q110 165 43 166Z','#ff9d39')+
    stroke('M87 147L91 156M110 166L113 175','#ed5a29',5)
   front=tilt(104,153,-6,stroke('M135 153L172 137M136 152L149 124M135 153L171 156','#279756',13)+
    stroke('M135 151L161 134','#89dc44',12)+carrot)+
    tilt(67,158,28,oval(67,158,15,12,fur))+tilt(140,165,-25,oval(140,165,15,12,fur))
  }else{
   lean=-4
   hat=p('M47 56Q77 25 110 45Q142 20 159 47Q136 62 119 54Q87 50 47 56','#44ae6c')+
    flower(66,44,'#ff88a3')+flower(97,39,'#ff547c',1.3)+flower(127,44,'#ffa5b2')
   legs=rect(98,161,19,33,10,edge)+oval(107,188,14,8,candy)+
    tilt(65,162,-38,rect(30,153,50,19,10,edge)+oval(34,160,14,10,candy))
   arms=arm('M68 131Q33 157 13 123',fur)+arm('M126 133Q154 149 174 117',fur)
   torso=body('#ef528c')
   cape=p('M68 134Q54 153 37 157Q42 184 76 172Q96 195 125 173Q159 181 164 160Q145 154 131 135Z','#fb608f')+
    pair(p('M97 139Q84 167 57 163Q70 144 77 136Z','#ff95bb'))+p('M81 140Q100 202 119 140Z','#ffb4ce')
   front=flower(100,149,'#db295b',.86)+tilt(169,119,15,stroke('M171 147L169 107',leaf,5)+
    p('M172 125Q189 111 191 123Q184 135 172 132Z',leaf)+flower(169,97,'#f94a84',1.53)+circle(171,130,11,fur))
  }
 }else if(i===19){
  const fur='#c47840',honey='#e9a05b',coffee='#5e3329',choc='#45252c',tan='#ffdeb0'
  const ear=circle(46,43,25,fur)+circle(46,43,14,'#88432d')
  head=pair(ear)+rect(24,24,152,116,54,fur)+rect(24,24,152,110,54,honey)+
   pair(stroke('M57 53L71 50','#9a552f',7))+gaze(68,80,choc,n===2?3:n===1?-1:-4,n===2?2:4,n===2?1:0)+
   cheeks(44,103,'#fa8f6b')+oval(100,108,34,25,tan)+
   (n===1?lips(stroke('M90 115Q100 123 111 114',coffee,5)+oval(109,118,7,6,pink)):n===2?grin(115,.86,coffee):lips(stroke('M88 114Q100 124 112 114',coffee,5)))+nose(99,coffee)
  if(!n){
   legs=pair(oval(59,178,21,17,coffee)+oval(59,177,13,10,'#ebae70'))
   torso=body(fur,tan)
   arms=pair(arm('M68 126Q29 140 51 160',honey,'M63 130L46 144'))
   if(!f.outfit)front=pair(tilt(66,150,-20,oval(66,150,18,13,honey)))
  }else if(n===1){
   lean=5
   back=pair(tilt(39,151,-18,oval(34,132,22,43,'#7fdafa')+oval(34,133,16,34,'#b3f0ff')+
    oval(41,162,16,23,'#89dfff')))
   hat=pair(stroke('M91 35Q81 11 65 13',coffee,6)+circle(65,13,10,'#ffbd23'))+
    p('M34 45Q47 21 100 21T166 45Q100 33 34 45','#ffe038')+circle(100,34,11,coffee)+star(100,34,10,'#fff3a5')
   torso=body('#ffd132','',stroke('M50 137Q100 162 150 137M51 162Q100 185 149 162',choc,11))
   legs=tilt(72,179,26,oval(72,179,20,12,choc))+tilt(135,177,-32,oval(135,177,21,12,choc))
   arms=pair(stroke('M75 124L56 153',choc,23))
   front=action('Honey',100,155,rect(69,143,62,44,20,'#ad4a19')+rect(68,135,64,12,6,'#9d421f')+
    rect(68,134,64,11,5,'#ffb317')+rect(78,137,10,18,5,'#ffb317')+
    rect(92,140,14,23,7,'#ffb317')+stroke('M98 146V152','#ffeb7d',4)+oval(102,172,15,7,'#f98d35')+pair(oval(63,159,15,12,honey)))
  }else{
   lean=-4
   legs=feet(coffee)
   hat=tilt(93,35,-6,circle(62,21,19,'#e6f3ff')+circle(93,22,22,white)+circle(123,23,18,white)+
    rect(54,22,78,18,4,white)+rect(51,33,84,12,5,'#cfe6ef')+rect(51,30,84,11,5,white)+stroke('M74 27V32M100 24V32','#deedf4',5))
   torso=body('#fffefa','',pair(circle(80,157,4,coffee)+circle(80,170,4,coffee)))
   cape=stroke('M60 128Q100 155 140 128','#e23e44',11)+p('M93 141L89 160L100 153L109 160L107 141Z','#f73d4c')
   arms=stroke('M128 135L152 167',white,20)+stroke('M65 129Q40 146 24 124',white,24)
   const pancakes=[138,125,112].map((y,j)=>rect(130-j, y,62,17,8,'#bf5922')+rect(129-j,y-2,64,14,7,'#ffe6a0')).join('')
   const syrup=rect(132,106,56,8,4,'#ee8c18')+rect(142,109,9,21,4.5,'#ee8c18')+rect(170,109,12,30,6,'#ee8c18')+
    stroke('M174 115V123','#ffc834',3)+tilt(160,104,-7,rect(149,98,24,11,3,'#ffcc2b')+rect(149,98,24,5,2,'#fff787'))
   front=oval(152,163,17,12,honey)+rect(122,153,76,10,5,'#479ad5')+pancakes+syrup+pad(20,116,honey,'#8a4a31')
  }
 }else if(i===20){
  const moss='#16b67f',green='#70e260',lime='#d1ffab',ink='#163c46'
  const underHat=n===2||f.look&&![5,9].includes(f.look)
  head=rect(19,49,162,87,44,moss)+rect(19,47,162,84,42,green)+(underHat?rect(80,31,40,25,8,green):'')+
   pair(circle(63,59,35,green))+gaze(63,59,ink,n===1?2:-2,0,n===2?-1:0,1.31)+
   p('M30 113Q39 136 100 135Q161 136 170 113Q100 92 30 113',lime)+
   pair(circle(94,85,3,'#1aa968'))+cheeks(44,92,'#ff967c')+
   (n===1?lips(stroke('M82 100Q104 118 126 95',ink,6)):grin(102,1.46,ink))
  const foot=oval(60,182,25,10,green)+circle(37,183,8,green)+circle(48,186,8,green)+circle(60,186,8,green)
  if(!n){
   legs=pair(oval(51,170,27,19,moss)+foot)
   torso=body(moss,lime)
   arms=pair(arm('M66 125Q46 149 55 172',green,'M64 130L54 145',moss))
   if(!f.outfit)front=pair(stroke('M77 139L75 173',green,17)+oval(73,173,15,8,green))
  }else if(n===1){
   lean=3
   back=p('M76 102Q45 134 19 170Q39 192 173 169Q155 127 126 111Z','#733db4')+
    stroke('M69 117L28 169Q60 176 85 165',golden,6)
   legs=pair(oval(62,175,23,18,moss)+foot)
   hat=p('M75 38L66 12L88 22L100 6L112 22L134 12L125 38Z','#ffda39')+
    rect(74,32,52,10,5,'#ffa826')+pair(circle(67,11,5,'#ffcf4c'))+circle(100,6,5,'#ffcf4c')+
    p('M100 18L108 27L100 36L92 27Z','#f64578')
   torso=body('#a555e7','',stroke('M86 135V178M114 135V178',golden,4))
   cape=pair(stroke('M55 126Q72 146 100 142','#fff8df',15))+circle(100,146,11,golden)+circle(100,146,7,'#ec4186')
   arms=stroke('M65 129L35 147','#a555e7',23)+stroke('M134 127Q164 152 138 161','#a555e7',23)
   front=oval(136,160,13,11,green)+tilt(34,136,-13,stroke('M34 175V87',golden,10)+circle(34,90,19,golden)+
    circle(34,90,13,'#cf45a1')+circle(30,85,4,'#ffb4db')+rect(21,107,26,8,4,'#ef8b25')+oval(34,143,15,12,green))
  }else{
   lean=-3
   back=rect(12,18,176,123,60,'#ffb42b')+stroke('M25 188Q44 173 63 188M149 181L158 172M160 188L177 183','#42c7fb',8)
   hat=p('M15 56Q17 7 100 7T185 56Q154 29 100 42Q46 29 15 56Z','#ffd036')+
    p('M15 35Q100 8 185 35Q199 44 187 50Q100 23 13 50Q1 44 15 35Z','#ffe46e')+
    stroke('M58 32Q72 27 91 27','#fff7b9',5)
   torso=body('#ffcf29','',stroke('M100 121V184','#f18724',4)+pair(rect(64,149,22,18,5,'#ff9b29')+rect(64,148,22,7,3,'#ffec7c')))
   arms=pair(stroke('M61 128L40 148','#ffc92d',24))
   legs=tilt(65,172,25,rect(53,147,22,40,6,'#378adc')+rect(27,172,48,20,10,'#47b3f6'))+
    tilt(132,164,-33,rect(117,147,22,37,6,'#378adc')+rect(117,168,48,20,10,'#47b3f6'))
   const canopy=p('M3 107Q3 50 58 50T113 107Q89 88 77 107Q60 86 39 107Q22 88 3 107','#186cdc')+
    p('M39 107Q39 61 58 50Q77 67 77 107Q60 86 39 107','#53cffa')+
    stroke('M22 77Q26 70 32 68','#82dcff',5)
   front=tilt(43,146,-3,stroke('M43 155Q43 174 62 163M43 156V124',ink,7)+
    g('translate(3 60) scale(.65)',canopy)+oval(43,145,14,12,green))+oval(160,148,14,12,green)
  }
 }else if(i===21){
  const yellow='#ffda39',orange='#ff9229',sun='#ffb521',ink='#422838',red='#f6424b'
  const beak=lips(p('M66 102Q66 125 100 125T134 102','#ed7627')+
    (n===1?'':p('M71 102Q71 119 100 119T129 102','#88343c')+oval(100,115,13,5,'#ff7c78'))+
    p('M69 97Q100 78 131 97Q150 106 133 110Q100 105 67 110Q50 106 69 97',orange)+
    stroke('M79 98Q84 95 90 95','#ffca4e',4))
  head=p('M23 92Q23 24 100 24Q177 24 177 92Q177 135 100 135T23 92',yellow)+
   (n||f.look&&f.look!==5?'':p('M94 30Q66 5 81 5Q98 6 103 20Q111 2 123 8Q128 13 111 32Z',yellow))+
   gaze(66,73,ink,n===1?-3:3,1,n===2?-1:0)+cheeks(43,94,'#ff9870')+beak
  if(!n){
   const wing='M65 125Q42 135 20 111Q6 103 8 120Q10 152 53 151Q70 149 65 125'
   const rest='M138 127C171 123 184 143 184 159Q183 166 172 164Q145 165 133 146'
   arms=wavePaw(p(wing,yellow)+(sleeve?trimmed(wing,p('M28 153Q44 146 45 120H74V156Z',sleeve)):''))+
    p(rest,sun)+(sleeve?trimmed(rest,p('M133 122H169Q166 148 149 160H128Z',sleeve)):'')
   legs=tilt(62,166,28,rect(63,146,16,34,8,orange)+rect(21,164,55,22,11,orange))+
    p('M113 170Q107 194 117 194H157Q166 191 155 184Q146 178 135 178V165',orange)
   torso=body(sun,'#fff8c3')
  }else if(n===1){
   lean=-4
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
   front=tilt(100,157,-7,plane+pair(oval(57,139,14,10,yellow)))
  }else{
   lean=-2
   hat=p('M37 46Q45 9 100 9T163 46Z',red)+oval(100,10,8,4,'#ce2549')+
    p('M27 47Q100 25 173 47Q174 56 165 55Q100 42 35 55Q26 56 27 47','#d42440')+
    rect(90,23,20,7,2,white)+rect(96.5,17,7,19,2,white)
   legs=pair(oval(72,181,24,12,orange))
   torso=body('#3bb4df')
   arms=stroke('M71 137Q31 175 21 116',sun,24)+stroke('M135 139Q168 158 172 127',sun,24)
   front=tilt(100,156,7,stroke('M38 149C28 183 172 183 162 149','#d6314a',29)+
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
   gaze(68,86,'#4e2b2d',n===1?-2:3,1,n===1?-1:0,.96)+cheeks(49,107,'#ff8b7a')+
   oval(100,114,26,22,silk)+grin(119,.78,cocoa)+nose(104,cocoa)
  if(!n){
   legs=tilt(76,181,9,rect(62,158,28,36,12,cocoa))+tilt(129,169,-38,rect(118,152,25,36,10,cocoa))
   if(!f.outfit)front=tilt(130,156,39,rect(114,132,23,51,11,fur)+rect(114,134,23,21,10,cocoa))
   torso=body(fur,silk)
   arms=arm('M66 127L43 153',cocoa,'M66 127L54 142',fur)+(f.outfit?arm('M137 127L164 146',cocoa,'M137 127L150 138',fur):'')
  }else if(n===1){
   lean=-3
   back=p('M93 124Q142 150 192 107L188 124L197 139Q157 159 97 137Z','#d72f52')+
    stroke('M169 125L174 145','#fff3d8',9)
   legs=feet(cocoa)
   hat=p('M133 46Q113 42 105 19Q126 17 133 46M132 45Q151 16 167 36Q159 52 132 45',leaf)+
    circle(126,44,9,'#cc2241')+circle(141,46,8,'#f34457')+circle(135,34,8,'#ff6060')
   torso=body(pine,'',stroke('M54 158L68 170L84 158L100 170L116 158L132 170L146 158',cream,7))
   arms=arm('M60 141L31 131',cocoa,'M60 141L44 137',pine)+arm('M142 130L169 151',cocoa,'M139 128L152 140',pine)
   cape=stroke('M57 127Q100 156 143 127','#e93c51',15)
   const bell=rect(31,83,11,44,6,'#a0522d')+circle(36,159,10,'#c56c2d')+
    p('M8 151Q15 145 16 127Q17 108 36 108T56 127Q57 145 64 151Z','#ffca33')+
    rect(6,147,60,12,6,'#ff990c')+stroke('M24 134Q24 122 31 121','#fff8b7',6)+oval(36,101,14,11,cocoa)
   front=action('Bell',38,101,tilt(36,128,8,bell))
  }else{
   lean=3
   legs=feet(cocoa)
   hat=pair(stroke('M49 62Q56 30 92 31','#298e64',7)+flower(58,46,'#fd8baa',1.17)+flower(78,33,'#fff5db',.9))+
    flower(100,28,'#c396ff',1.3)
   torso=body('#985bd5')
   arms=pair(arm('M69 132Q42 149 54 164',cocoa,'M69 132L53 153','#ad72ec'))
   cape=pair(p('M100 144Q91 158 67 158Q53 146 63 121Q91 121 100 144','#f2c3fc'))
   const sprout=stroke('M148 159Q149 136 171 117',leaf,7)+
    p('M153 141Q128 143 125 126Q148 123 153 141',leaf)+p('M154 142Q162 126 188 132Q176 146 154 142','#74bf47')+
    g('translate(173 111) scale(.83)',[0,45,90,135,180,225,270,315].map(a=>tilt(0,0,a,oval(0,-14,8,13,'#ffcd30'))).join('')+
     circle(0,0,13,'#9e5029')+circle(-4,-4,3,'#d97a33'))
   const pot=p('M119 150H175L169 177Q168 184 161 184H133Q126 184 125 177Z','#cf562b')+
    rect(115,145,64,13,5,'#ff9555')+p('M136 158H159L157 184H140Z','#f57639')
   front=action('Flower',148,146,sprout)+pot+oval(120,164,14,12,cocoa)+oval(174,162,14,12,cocoa)
  }
 }
 if(f.hood)return head
 const shade=trimmed(woodsTorso,p('M46 162Q100 192 154 162V190H46Z','#54194116'))
 const clothes=torso+woodsExtras(i,f,'body')+shade+cape
 const face=tilt(100,104,lean,head+hat+woodsExtras(i,f,'head'))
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
function safariCoach(i,n=0,f={}){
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
 if(i===23){
  const ink='#202b46',black='#2b3955',snow='#fffbef'
  head=pair(circle(43,32,26,black)+circle(43,32,13,'#526180'))+p(clipHead,snow)+
   pair(tilt(66,76,24,oval(66,76,24,29,black)))+
   safariGaze(i,f,ink,n===1?-3:0,n===2?3:0,n===1?'wink':'')+
   blush(43,99,'#ffabb0')+nose(100,94,ink,.91)+smile(100,107,ink,n===2?.82:1)
  legs=pair(tilt(68,176,-24,oval(68,176,20,20,black)+oval(68,180,11,10,'#57627b')))
  if(n===1){
   lean=2
   const jade='#13876e'
   chest=body(jade,p('M65 126L103 159L135 124Z','#f1f8cb')+stroke('M131 126L81 175','#79cd75',12)+stroke('M52 166Q101 179 148 166','#104f57',10))
   hat=stroke('M35 50Q100 27 165 50',jade,13)+leaf(105,39,-55,'#4fbb59',.84)+leaf(106,37,0,'#a6da52',.89)
   arms=arm('M61 133L43 151',black,'M61 133L53 141',jade)+arm('M136 133Q152 153 131 161',black,'M136 133L145 146',jade)
   front=tilt(40,140,-16,rect(30,87,20,103,9,'#8aca46')+rect(33,93,5,89,2,'#c6ee70')+
    [111,165].map(y=>rect(27,y,26,7,3,'#349855')).join('')+leaf(39,112,-65,'#52b74d',.79)+leaf(44,109,13,'#92d647',.75))+
    tilt(44,147,-12,rect(27,135,34,25,12,black)+stroke('M34 143L49 140','#526180',3.5))+
    oval(127,158,17,13,black)
  }else if(n===2){
   lean=-3
   hat=rect(53,23,94,29,10,'#d6e6f1')+pair(circle(67,27,20,white))+circle(100,26,22,white)+
    rect(54,22,92,25,8,white)+pair(stroke('M83 23L85 35','#d6e6f1',5))+rect(55,42,90,6,3,red)
   chest=body(white)
   arms=pair(arm('M60 134Q38 154 60 169',black,'M60 133L48 150','#c0d6e7'))
   // An oversized steamed dumpling, served in a round bamboo basket.
   front=oval(100,157,53,15,'#b56937')+
    p('M56 157C56 137 85 142 96 126Q100 120 104 126C116 142 144 137 144 157Q101 171 56 157Z','#fff0c7')+
    pair(stroke('M94 136Q88 139 87 144','#e5b877',4))+stroke('M100 135V142','#e5b877',4)+
    p('M47 155Q100 167 153 155L149 178Q100 194 51 178Z','#d98838')+stroke('M49 156Q100 169 151 156','#ffa74a',9)+
    stroke('M55 173Q100 185 145 173','#ffbf65',5)+pair(tilt(50,166,-17,oval(50,166,14,12,black)))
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
   lean=2
   rear=p('M53 105Q54 145 19 177Q100 190 176 172Q143 147 145 111Z','#7626a2')
   chest=body('#a048c0',p('M68 129L100 180L132 129Z','#ee5466')+pair(stroke('M73 134L96 180',yellow,6)))
   arms=arm('M63 134L36 153',fur,'M63 134L51 143','#9c3db4')+arm('M135 135Q154 154 138 159',fur,'M135 135L145 145','#9c3db4')
   hat=p('M62 15L82 26L100 10L118 26L138 15L131 48H69Z',yellow)+
    pair(circle(62,14,5,'#ffe16c'))+circle(100,10,5,'#ffe16c')+rect(68,39,64,10,5,'#fff093')+
    p('M100 23L110 34L100 45L90 34Z','#19b4ad')+p('M100 23V34H90Z','#71f7d6')
   front=stroke('M62 132Q102 161 138 132',white,14)+circle(100,147,12,yellow)+circle(100,147,7,'#15bfa7')+
    tilt(32,149,-8,rect(27,115,10,70,5,gold)+star(32,107,52,yellow)+circle(32,108,9,'#00b89c')+circle(29,105,3,'#91f9e1'))+
    oval(36,151,15,12,fur)
  }else if(n===2){
   lean=-4
   tail=''
   chest=body('#354077',p('M70 124L100 177L130 124Z',white)+pair(p('M64 137L84 135L100 175L72 151L80 149Z','#627bb7')))
   arms=pair(arm('M61 133Q40 145 68 161',fur,'M61 133L52 145','#414d86'))
   hat=tilt(100,28,10,rect(59,10,82,38,12,navy)+rect(59,29,82,14,2,'#32d4cb')+
    rect(39,39,122,11,6,'#345275')+p('M125 35Q126 14 147 9Q144 31 125 35Z','#ef5469'))
   // The mouthpiece meets the muzzle and the bell points out to the left.
   front=stroke('M99 110Q119 113 118 127',navy,8)+
    stroke('M117 123Q113 175 82 175Q61 175 60 153','#ea8b1b',21)+
    stroke('M119 121Q112 170 81 170Q63 170 60 151',yellow,17)+
    p('M75 152L55 165Q48 141 26 138L52 117Q53 132 75 152Z',yellow)+
    tilt(40,126,-38,rect(17,119,46,14,7,'#ffe37e')+rect(21,122,38,7,4,'#d87d1c'))+
    circle(106,145,4,white)+circle(99,155,4,white)+
    oval(126,150,16,12,fur)+oval(69,168,15,11,fur)+
    stroke('M162 148V124L186 119V141','#32cac7',6)+oval(155,149,10,7,'#32cac7')+oval(179,142,10,7,'#32cac7')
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
   lean=-6
   const shoe=(x,y,a)=>tilt(x,y,a,rect(x-20,y-13,40,26,11,red)+rect(x-21,y+5,42,9,4,'#5bcdeb')+stroke('M'+(x-9)+' '+(y-4)+'h10',white,4))
   legs=stroke('M76 150L57 173M125 160Q139 171 154 155',fur,24)+shoe(56,177,-18)+shoe(159,158,47)
   tail=p('M142 42Q181 60 196 40Q194 64 163 65Q188 70 188 93Q155 81 130 50Z','#e52a46')
   chest=body('#ef334c',pair(stroke('M68 130L78 173',white,6))+rect(77,138,46,31,8,white)+at(87,141,bolt,.55))
   hat=stroke('M35 50Q99 32 165 50','#ef344c',17)+stroke('M35 50Q99 32 165 50',white,5)
   arms=arm('M133 133Q161 141 173 120',fur,'M133 133L149 134','#b52440')
   front=arm('M77 151Q43 169 32 128',fur,'M77 151L59 157','#c52339')+tilt(35,143,-23,rect(20,136,30,14,7,white))+
    paw(32,125,-26,fur)+stroke('M22 125L29 121M29 130L36 126','#dc6424',3)
  }else if(n===2){
   lean=3
   legs=feet(navy,'#51d6ed')
   chest=body(blue,stroke('M100 130V183',navy,6)+rect(96,147,8,12,4,white)+star(124,156,24,white))
   arms=pair(arm('M64 132L54 157',navy,'M64 132L57 145',blue))
   hat=stroke('M39 36H161',navy,12)+rect(48,14,104,37,15,'#eafaff')+
    rect(54,19,92,26,11,'#354a94')+rect(59,21,82,18,9,'#32c9e4')+stroke('M77 25L68 35M90 25L81 35','#c7faff',5)
   front=stroke('M66 132Q100 149 134 132','#32dbc8',14)+
    tilt(30,144,-9,rect(12,81,36,111,18,'#28cde2')+rect(12,143,36,14,0,'#078db4')+
     p('M12 105L30 121L48 105V120L30 136L12 120Z',white)+star(30,101,23,white))+
    oval(45,149,16,13,navy)+oval(146,161,15,12,navy)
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
   legs=pair(rect(63,165,31,21,7,orange)+rect(53,179,42,16,7,rain))
   chest=body(rain,stroke('M100 137V182',orange,6)+rect(96,147,8,13,3,white)+rect(113,155,19,16,4,orange))
   arms=arm('M65 136L29 151',fur,'M65 136L43 145',orange)+arm('M135 136Q154 158 170 140',shadow,'M135 136L152 147',orange)
   const canopy='M9 55Q30 13 100 10Q170 13 191 55Q169 42 146 55Q124 42 100 55Q76 42 54 55Q31 42 9 55Z'
   hat=rect(95,4,10,16,5,'#5e3ea8')+p(canopy,'#7150cd')+trimmed(canopy,p('M54 55Q63 18 100 10Q137 18 146 55Z','#a378f7'))+
    stroke('M71 32Q76 25 83 23','#dcc9ff',5)
   front=stroke('M23 53V163Q23 184 41 171','#513884',8)+oval(28,148,16,13,shadow)+
    pair(at(30,20,p('M0 -12C-3 -6 -13 4 0 9C13 4 3 -6 0 -12','#43c9ef')))
  }else if(n===2){
   lean=1
   chest=body('#8536a1',stroke('M64 140Q98 192 136 140',yellow,10)+circle(100,165,12,'#ffde6c')+circle(100,165,7,'#27c3b1'))
   arms=pair(arm('M64 134Q35 158 79 158',fur,'M64 134L53 151','#ac60c6'))
   hat=rect(49,16,102,36,18,'#e33173')+p('M56 42Q93 4 142 25Q100 30 97 49Z','#fd6990')+
    stroke('M54 40Q101 58 146 40','#ffda6a',6)+p('M99 42Q92 15 125 5Q127 36 99 42Z','#039887')+
    oval(113,22,7,8,'#71e3c4')+circle(113,22,4,navy)+p('M100 26L115 42L100 59L85 42Z','#ffda6a')+circle(100,42,7,'#7e3baa')
   front=leaf(54,157,-87,'#0b957d',.85)+leaf(48,160,34,'#2abf96',1.1)+
    p('M46 155Q17 126 48 106Q76 129 46 155Z','#ff97ba')+
    p('M46 154Q18 154 14 124Q37 125 46 149Q55 122 81 120Q75 151 46 154Z','#f54d85')+
    oval(72,155,15,10,tip)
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
   lean=-2
   head+=p('M61 95Q51 92 52 100Q53 106 71 103Q77 99 67 98Z','#12c0c5')
   hat=tilt(100,24,-10,oval(94,30,52,20,'#ee3f55')+stroke('M89 14L88 8','#ab3042',8)+
    rect(55,35,86,13,6,'#bf2845')+oval(114,22,10,4,'#ff8189'))
   chest=body(sky,pair(stroke('M79 126L85 149','#92c1f3',10)+circle(86,149,4,yellow)))
   arms=pair(arm('M63 134L51 154',fur,'M63 134L54 144','#9fcffa'))
   front=tilt(56,157,-15,oval(56,157,43,29,'#f4bc76')+circle(33,162,8,'#29abd5')+
    circle(48,144,8,red)+circle(70,143,8,'#fff371')+oval(81,168,13,10,fur))+
    tilt(149,150,19,rect(142,123,13,62,6,'#7d3933')+rect(138,118,21,19,6,'#8faecc')+
     p('M138 121Q122 103 153 86C146 106 173 98 159 121Z','#15bec7')+
     stroke('M139 113L143 107','#91fafb',4))+
    tilt(143,153,16,oval(143,153,16,13,fur))
  }else if(n===2){
   lean=3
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
   const coat='#3171c9'
   hat=oval(100,24,47,19,coat)+rect(61,19,78,21,9,'#499af2')+
    p('M63 36Q100 32 137 36Q132 52 100 52Q68 52 63 36Z','#253d75')+
    rect(87,13,26,17,4,white)+stroke('M89 16L100 23L111 16',yellow,3)
   chest=body(coat,pair(stroke('M66 121L100 161','#b1daff',6)))
   arms=pair(arm('M66 134L53 157',cream,'M66 134L57 145','#4499df'))
   front=stroke('M72 128L146 163','#934431',10)+tilt(134,162,10,rect(107,145,54,37,10,'#a24b31')+
    rect(107,143,54,23,8,'#d67637')+rect(128,158,11,13,4,yellow))+
    tilt(95,129,-9,rect(49,109,92,47,7,'#eed3a7')+rect(49,105,92,47,7,'#fff3c5')+
     p('M50 111Q52 105 56 105H134Q139 105 140 111L95 138Z',white)+
     stroke('M52 112L95 138L138 112','#ebae61',4)+circle(95,137,11,red)+star(95,137,14,white))+
    lips(stroke('M84 103Q92 112 100 103Q108 112 116 103',dark,4))
  }else if(n===2){
   lean=2
   rear=p('M104 114Q56 127 5 165L32 166L20 186Q55 185 76 170L70 190Q117 176 131 126Z','#d82547')+
    p('M104 122Q47 139 20 171Q66 156 111 149Z','#fb4552')
   legs=tilt(78,161,20,foot(64,171,-30,'#204fa9',cream)+foot(109,170,-8,'#204fa9',cream))
   chest=tilt(100,135,16,body(blue,p('M76 138H124Q124 160 100 173Q77 160 76 138Z',yellow)+at(88,142,p(gemstar,red),.5)))
   arms=arm('M75 141L46 152',cream,'M75 141L56 148',blue)
   front=stroke('M70 130Q100 141 130 130',red,11)+
    arm('M135 146Q171 147 175 110',cream,'M135 146Q155 146 169 132',blue)+tilt(171,129,18,rect(154,122,35,13,6,yellow))+
    paw(176,106,25,cream)+stroke('M171 100L169 107M179 101L177 108','#edb174',3.5)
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
   const sand='#dc9951'
   hat=tilt(100,33,-5,p('M54 33Q61 2 81 8L100 12L119 8Q139 2 146 33Z',sand)+rect(54,21,92,15,6,'#97542c')+
    p('M17 20Q43 38 100 30Q157 38 183 20Q176 56 132 49Q100 46 68 49Q24 56 17 20Z','#faba61')+
    leaf(133,35,-25,'#2da577',.77)+circle(131,36,6,'#97542c'))
   chest=body(sand,pair(rect(63,143,29,24,6,'#ffdb89')+stroke('M67 150L80 156L91 150','#a76135',4)))
   arms=pair(arm('M61 134Q31 155 79 160',fur,'M61 134L49 148','#bc7743'))
   front=pair(stroke('M71 127L95 158',dark,6)+tilt(78,150,7,rect(61,131,34,39,10,'#32547a')))+
    rect(69,147,62,12,4,navy)+pair(circle(78,160,22,dark)+circle(78,160,15,'#2bb7c8')+
     oval(74,156,8,6,'#8df4ff')+circle(82,164,3,'#66effa')+oval(48,152,14,12,fur))
  }else if(n===2){
   lean=-3
   legs=pair(foot(70,180,-18,shade,soft))
   chest=body('#7766db',pair(stroke('M73 133L88 147L100 135','#c7bfff',7))+star(118,153,22))
   hat=p('M46 39Q65 1 120 7Q164 9 174 33Q155 28 139 43Z','#7155d3')+
    stroke('M51 42Q101 27 149 42','#bdadff',15)+circle(173,35,14,'#ffedb6')+
    star(99,22,22)+dot(131,24,.8,'#fff5bc')
   arms=pair(arm('M63 132Q37 150 65 162',fur,'M63 132L50 147','#a492f3'))
   front=p('M53 103C-7 113 12 193 67 184Q94 182 108 155Q49 169 53 103Z','#ffb830')+
    p('M53 103C-3 115 19 184 66 177Q92 175 108 155Q53 169 53 103Z','#ffe16d')+
    star(74,134,31,'#ffa526')+dot(23,93,.89,'#ffda65')+
    arm('M132 147Q124 171 89 163',fur,'M132 147Q129 158 114 161','#a492f3')+oval(85,164,16,12,fur)
  }else{
   chest=body(fur,tummy(soft))
   arms=pair(arm('M65 135Q43 147 64 158',shade,'M65 135L53 145'))
   front=stroke('M71 178L29 111','#246d5d',6)+leaf(44,134,-95,'#3ac193')+leaf(51,143,-37,'#6cdca1',.8)+
    leaf(33,120,-22,'#16a787',.7)+oval(62,155,15,12,shade)
  }
 }

 const face=tilt(100,76,lean,head+hat+safariExtras(i,f,'head'))
 if(f.hood)return face
 return scope('tailMotion',tail)+rear+legs+scope('breathing',chest+arms+
  '<g class="headMotion" style="transform-origin:100px 120px">'+face+'</g>'+(n?scope('featuredProp',front):front))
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
 const framing='translate('+(60-(i===12?89:100)*k)+' '+((i===12?7:11)+lift)+') scale('+k+')'
 return svg(`<defs><clipPath id="${id}">${crop}</clipPath></defs><g clip-path="url(#${id})">`+
  circle(60,60,60,backdrops[f.bg]||'#9fdae5')+g(framing,rosterArt(i,style,f))+'</g>','0 0 120 120','avatar')
}
