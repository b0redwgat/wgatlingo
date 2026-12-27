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
function coastCoach(i,n=0,f={}){
 if(n)f={}
 const gear=coastExtras(i,f,'head'),shirt=coastExtras(i,f,'body')
 const showEyes=!f.specs||f.specs===2||f.specs===4
 const wear=art=>trimmed(coastBodies[i-8],art)
 const coatFill=color=>p(coastBodies[i-8],color)
 const gaze=(...args)=>showEyes?coachEyes(...args):''
 const both=a=>paired(a,100)
 const milk='#fffaf1',navy='#213559',sun='#ffc337',red='#fa5057'
 const star=(x,y,r,c)=>g('translate('+x+' '+y+') scale('+r/24+') translate(-24 -24)',p(gemstar,c))
 const smile=(x,y,s=1,color=navy)=>g('translate('+x+' '+y+') scale('+s+')',
  lips(p('M-14 -4Q0 -1 14 -4Q17 -4 15 1C11 17 -11 17 -15 1Q-17 -4 -14 -4Z',color)+
   p('M-10 8Q0 1 10 8Q0 17 -10 8','#ff8197')))
 const blossom=(x,y,r,c)=>g('translate('+x+' '+y+') scale('+r/15+')',
  [0,72,144,216,288].map(k=>g('rotate('+k+')',oval(0,-8,6,8,c))).join('')+circle(0,0,6,sun))
 const transform=art=>scope('breathing',art)
 if(i===8){
  const brown='#ae6442',tan='#d78750',cream='#ffdda4',ink='#492c36'
  const feet=both(oval(73,183,20,11,brown))
  const tail=p('M119 164Q156 177 176 147C187 131 201 143 191 161Q170 198 116 186Z',brown)
  const chest=coatFill(tan)+oval(100,146,36,35,cream)
  const ears=both(circle(45,52,21,brown)+circle(45,52,12,'#783d34'))
  const face=rect(29,22,142,107,50,tan)+
   p('M43 89C43 56 79 50 100 76C121 50 157 56 157 89Q157 127 100 127T43 89Z',cream)+
   both(stroke('M42 89L25 86M43 97L27 101',brown,4))+
   gaze(67,73,ink,15,22)+smile(100,102,.92,ink)+
   both(oval(89,92,15,12,'#fff1cb')+circle(84,92,1.8,brown)+circle(88,96,1.8,brown))+
   p('M89 84C87 77 113 77 111 84Q109 89 102 93Q100 94 98 93Q91 89 89 84',ink)
  const paws=n||f.outfit?both(g('rotate(23 54 141)',rect(40,119,27,49,13,brown))):
   both(g('rotate(-43 66 145)',rect(52,119,28,49,14,brown)))
  const shell=p('M85 169Q59 151 77 144Q79 133 90 136Q100 124 110 136Q121 133 123 144Q141 151 115 169Z','#ff8b8e')+
   both(stroke('M96 165L88 143','#ffcec5',4))+rect(88,166,24,6,3,'#ed606d')
  const ranger=coatFill('#489c64')+p('M68 122Q100 130 132 122L101 147Z',red)+
   p('M97 138L108 155L95 151Z','#dc313d')+rect(93,134,14,11,5,'#c52a39')+
   both(rect(70,150,18,15,4,'#2b7353')+rect(69,148,20,7,3,'#8cc67b')+circle(79,154,2.2,sun))
  const hat=p('M51 46L65 12Q71 4 85 10Q100 16 115 10Q129 4 135 12L149 46Z','#69ae63')+
   rect(55,31,90,13,4,'#245d4b')+rect(27,39,146,13,6,'#449558')+star(100,33,13,sun)
  const apron=coatFill('#ec5350')+wear(rect(72,118,56,67,15,milk)+
   both(p('M100 138Q75 122 85 147L100 142',red)+circle(94,154,2.5,navy)+circle(94,166,2.5,navy))+circle(100,139,5,'#cd303a'))
  const toque=both(circle(72,29,19,milk))+circle(100,24,22,milk)+rect(61,26,78,26,9,milk)+
   both(rect(82,22,6,19,3,'#e0eaf3'))+rect(56,39,88,13,6,'#dbe9f3')
  if(f.hood)return chest+ears+face
  return feet+transform(tail+chest+(n===1?ranger:n===2?apron:shirt||shell)+paws+ears+face+(n===1?hat:n===2?toque:gear))
 }
 if(i===9){
  const coat='#293e63',shade='#172c4e',ice='#e1f5ff'
  const tail=p('M123 165Q167 172 176 126Q171 110 177 93Q191 102 188 119Q198 119 199 134Q191 141 184 137Q173 190 110 184Z',coat)
  const fins=p('M57 109Q34 106 13 131Q-4 159 20 153Q43 147 63 129Q70 115 57 109Z',shade)+p('M130 122C108 139 124 174 142 162C152 155 156 137 145 122Q137 115 130 122Z',shade)
  const head=p('M31 83Q31 23 100 23T169 83Q169 119 151 134Q146 179 104 185Q53 188 42 122Q31 111 31 83Z',coat)+
   both(g('rotate(-33 58 56)',oval(58,56,20,10,ice)))+
   p('M43 108Q51 115 74 105Q100 94 126 105Q149 115 161 105Q154 124 137 132Q137 176 100 183Q51 177 50 121Z',milk)+
   (showEyes?both(oval(71,85,13,17,white)):'')+gaze(71,86,shade,16,25)+smile(100,112)
  const dorsal=p('M89 27Q99 6 127 6Q123 23 129 37Z',coat)
  const cap=rect(57,26,86,22,6,shade)+p('M59 36Q35 15 64 11Q100 -2 136 11Q165 15 141 36Z',milk)+
   rect(51,36,98,10,5,'#172c4e')+circle(100,26,13,sun)+star(100,26,9,shade)
  const uniform=coatFill('#1a2a50')+wear(p('M60 124L100 168L140 124Z',white)+
   p('M93 133H107L103 141L106 155L100 162L94 155L97 141Z',red)+
   both(p('M62 128L84 133L95 166L71 148L77 146Z','#436497')+circle(83,159,3.6,sun)+circle(87,171,3.6,sun)))+
   star(100,175,6,sun)
  const phones=stroke('M30 78Q30 15 100 15T170 78','#7255e8',14)+both(
   rect(16,64,28,47,13,'#ad88ff')+rect(19,69,15,36,8,'#6e43cc')+rect(22,76,7,22,4,'#49fcdf'))
  const record=coatFill('#6145b4')+wear(both(stroke('M62 128L94 151','#b795ff',6)+
   stroke('M71 155V161M78 152V167','#57ebd3',3.5)))+circle(100,157,20,'#132445')+
   circle(100,157,10,'#55f5d9')+circle(100,157,4,'#1d3378')+stroke('M94 144Q87 147 86 153','#af8aff',3)
  if(f.hood)return head
  return transform(tail+(n||f.look?'':dorsal)+head+(n===1?uniform+cap:n===2?record+phones:shirt)+fins+gear)
 }
 if(i===10){
  const coat='#45baeb',shade='#2185c6'
  const tail=p('M118 168Q145 174 165 146Q155 121 170 109Q188 118 181 144Q200 142 198 165Q188 172 176 160Q149 194 112 190Z',shade)
  const fin=p('M66 39Q72 9 109 4Q119 3 114 14Q110 27 122 39Z',n===2?'#ff5389':shade)
  const head=p('M30 100Q30 31 100 31T170 100Q170 131 148 143Q144 187 100 189Q51 187 50 142Q30 131 30 100Z',coat)+
   p('M34 108Q100 77 166 108Q154 139 141 140Q138 185 100 187Q57 182 57 140Q40 132 34 108',milk)+
   both(stroke('M41 86V95M48 83V92',shade,3.7))+gaze(70,79,navy,16,24)+
   lips(p('M66 102Q100 107 134 102Q128 131 100 131T66 102',navy)+
    p('M83 126Q100 115 117 126Q100 136 83 126','#ff8d9d')+
    both(p('M74 103L88 104L81 114Z',white)))
  const arms=p('M53 125Q35 121 12 146Q0 162 23 159Q40 157 56 147Z',shade)+
   p('M134 129Q164 129 160 165Q156 176 145 166Q133 155 134 129Z',shade)
  const goggles=both(rect(52,61,36,35,14,'#d1faff55')+stroke('M57 70L61 66',white,3)+stroke('M35 78H51',red,8)+
    stroke('M65 61H76Q89 61 89 75V83Q89 96 76 96H65Q51 96 51 83V75Q51 61 65 61Z','#ff5d54',5))+
    stroke('M90 79Q100 71 110 79',red,5)
  const medal=coatFill('#f2fbff')+both(stroke('M71 134L96 157','#3784ed',10))+
   circle(100,163,17,'#e5942e')+circle(100,161,16,sun)+star(100,161,11,milk)
  const punk=p('M44 57L55 22L74 36L78 13L99 26L121 10L125 33L149 19L155 62Q100 29 44 57Z','#ff5183')+
   p('M54 48L58 35L79 45L84 26L102 37L116 23L121 46Q94 38 54 48','#ff91a0')+
   coatFill('#303658')+wear(p('M76 132L99 173L123 132Z','#fff4da')+
    both(p('M54 133L80 137L97 174L66 155L75 151Z','#606b90')+circle(78,146,3,sun))+
    stroke('M99 173L97 191','#9ab9d0',3)+star(124,160,7,'#fa5896'))
  if(f.hood)return head
  return transform(tail+(n===2||f.look?'':fin)+head+(n===1?goggles+medal:n===2?punk:shirt)+arms+gear)
 }
 if(i===11){
  const green='#91d743',dark='#359757',belly='#fff096'
  const shell=oval(100,134,70,52,dark)+oval(100,133,65,48,'#60bd65')+
   both(p('M38 128L49 106L68 119V144L46 147Z',dark)+p('M41 151L63 148L77 168L65 174Q48 167 41 151',dark))
  const feet=both(oval(73,181,21,13,green))
  const body=coatFill(green)+oval(100,141,36,38,belly)+
   stroke('M100 142V177M68 149L100 161L132 149M74 133L100 143L126 133','#edc858',4)
  const arms=both(g('rotate(35 53 143)',rect(39,121,28,48,14,green)))
  const head=rect(30,24,140,103,48,green)+p('M33 90Q100 112 167 90Q161 129 100 129T33 90Z','#c0ee6c')+
   both(circle(81,46,5,'#64b94c')+circle(91,40,3,'#64b94c')+oval(56,94,9,5,'#ffab75'))+
   gaze(69,77,'#204c41',17,26)+smile(100,100,1.05,'#215745')
  const cap=p('M40 51Q45 9 103 9Q153 9 160 51Z','#377df0')+stroke('M81 14Q71 22 72 42','#205dbc',3)+
   p('M40 41Q95 34 157 42Q183 48 162 56Q103 47 39 54Z','#204fa9')+
   rect(84,16,32,19,4,milk)+stroke('M87 20L100 29L113 20','#478cec',3)
  const bag=coatFill('#87dfff')+wear(both(p('M99 126L85 142L71 123Z','#fffcf2'))+
    stroke('M132 120L82 160','#325a99',10))+
   rect(60,140,53,37,8,'#315fc4')+rect(66,134,41,24,4,milk)+stroke('M70 137L87 147L103 137','#77a4ee',3)+
   rect(60,147,53,19,6,'#4998ff')+circle(87,163,4,sun)
  const straw=p('M54 45Q58 8 78 8H122Q143 8 146 45Z','#f9bc4c')+rect(55,26,90,11,5,red)+
   rect(19,35,162,14,7,'#ffdc78')+blossom(139,33,14,milk)
  const flower=wear(both(stroke('M77 117V150','#367abb',10))+
   rect(71,140,58,50,7,'#3887ca')+both(circle(77,145,3,sun)))
  const pot=stroke('M100 158V145','#319764',5)+both(p('M99 156Q80 157 81 144Q92 143 99 156','#39945d'))+
   blossom(100,140,14,'#fa528d')+p('M80 155H120L116 176Q115 181 108 181H92Q85 181 84 176Z','#cc623f')+rect(77,153,46,10,5,'#ff9268')
  return feet+transform(shell+body+(n===1?bag:n===2?flower:shirt)+arms+head+(n===1?cap:n===2?straw+pot:gear))
 }
 if(i===12){
  const violet='#7a89f1',dark='#5765ce',aqua='#38c6f1'
  const tail=p('M105 166Q158 171 162 130Q142 104 153 78Q174 87 175 108Q181 89 196 90Q204 120 180 133Q168 187 103 188Z',dark)
  const whale=p('M13 114C13 66 40 36 91 36C142 36 160 69 160 112L161 131Q162 149 171 156Q149 189 95 189Q27 189 15 131Q13 124 13 114Z',violet)
  const chin=p('M15 136Q101 110 161 151L165 169Q139 189 95 189Q29 189 15 136Z','#e1f2ff')+
   stroke('M52 144L57 163M73 139L76 171M94 139V174M114 143L112 170','#b2d8f6',5)
  const face=g('translate(-11 0)',gaze(63,92,navy,17,26)+smile(100,115)+both(oval(52,108,9,5,'#ffa6a7')))
  const spout=stroke('M90 36Q87 16 68 16M90 36Q93 16 112 16',aqua,10)+circle(66,16,9,aqua)+
   circle(115,16,9,aqua)+circle(48,28,5,aqua)+circle(135,29,5,aqua)
  const fin=p('M122 134Q137 122 157 137Q173 154 164 170Q144 173 123 151Q116 141 122 134','#494fae')
  const slicker=p('M35 63Q44 13 70 13H111Q135 13 143 63Z','#ffca36')+
   p('M38 49Q90 43 142 49L144 57H36Z','#e88e0e')+stroke('M20 64Q88 51 158 64','#ffbc24',14)+
   stroke('M57 34Q60 25 69 25','#fff5a6',5)+coatFill('#ffbd1a')+
   wear(stroke('M91 135V193','#eb8e1a',5)+rect(43,154,22,15,5,'#e99217')+rect(42,153,24,8,3,'#ffe788'))+
   p('M24 130L91 137L68 154Q36 145 24 130M91 137L144 129L112 154Z','#ffea8b')+circle(91,151,3.5,navy)+circle(91,168,3.5,navy)
  const night=p('M23 70Q47 -6 152 19L174 40Q178 50 166 46L145 36L155 68Q90 41 23 70Z','#3d429e')+
   stroke('M24 66Q85 41 152 65','#c3ceff',13)+circle(172,43,12,sun)+star(75,35,14,sun)+star(108,29,9,milk)+
   coatFill('#353476')+wear(p('M12 128L55 167L90 141L118 163L162 126Z','#5957c1')+
   star(47,167,8,'#9b9af9')+star(120,177,6,milk))+
   stroke('M25 135Q86 154 145 135','#c3ceff',9)+star(90,147,14,sun)+circle(90,171,3.5,'#aba9ff')
  if(f.hood)return whale+chin+face
  return transform(tail+whale+(n||sleeveColor(f.outfit)?'':chin)+face+(n===1?slicker:n===2?night:shirt+(f.look?'':spout))+fin+gear)
 }
 if(i===13){
  const violet='#b271f4',shade='#8451cf',purple='#492e79'
  const legs=both(p('M95 114Q64 126 46 167C41 185 65 198 75 181L100 142Z',shade)+
   p('M68 113Q36 116 20 141Q8 164 36 165L66 156Z',shade)+
   stroke('M64 138Q37 184 15 155',violet,22)+circle(18,160,5,'#ffacd5')+circle(27,167,4,'#ffacd5')+
   p('M74 124Q55 145 68 177Q80 206 97 184L100 131Z',violet))
  const head=rect(25,20,150,125,60,violet)+oval(67,45,11,6,'#d9a9ff')+circle(84,39,4,'#d9a9ff')+
   both(oval(52,99,10,5,'#ff9ac5'))+gaze(65,79,purple,16,25)+lips(circle(100,106,14,'#f49ccf')+oval(100,105,7,8,purple))
  const beret=g('rotate(-11 90 33)',rect(84,5,12,18,6,'#c4394a')+oval(91,33,59,20,'#fb474f')+rect(45,42,95,12,6,'#cb3646'))
  const brush=g('rotate(28 158 151)',rect(155,119,10,67,5,'#e5a43d')+rect(153,113,14,20,3,milk)+
   p('M160 94Q182 124 160 124Q138 124 160 94',navy)+p('M160 94L170 111Q157 117 150 111Z','#3acdf0'))
  const paint=coatFill('#ffecce')+wear(rect(73,123,55,64,9,'#356ad1')+both(circle(79,140,3,sun)))
  const palette=g('rotate(-12 73 156)',oval(73,156,32,21,'#ffe19a')+circle(57,151,6,red)+circle(74,147,6,'#4ca0eb')+
   circle(90,154,6,'#55b550')+circle(68,164,6,'#a66a4a'))
  const grips=oval(51,167,11,7,'#a562e4')+g('rotate(23 153 157)',rect(143,149,25,15,7,'#a562e4'))
  const crown=p('M63 44L55 11L82 25L100 5L118 25L145 11L137 44Z',sun)+rect(61,37,78,10,5,'#f59614')+
   circle(100,32,10,red)+circle(97,29,3,milk)
  const velvet=p('M51 123Q50 165 21 180Q68 189 100 154Q132 189 179 180Q150 165 149 123Z','#a92055')+
   both(p('M51 123Q50 158 32 177Q73 177 99 147Z','#e2366b')+star(62,157,7,'#ffde74'))+
   stroke('M49 127Q100 160 151 127',milk,12)+circle(100,143,12,sun)+circle(100,143,7,'#c93870')
  return transform(legs+head+(n===1?paint+beret+palette+brush+grips:n===2?crown+velvet:shirt)+gear)
 }
 if(i===14){
  const coral='#ff5948',dark='#cf374c'
  const legs=both(stroke('M55 159L31 160L22 175M73 168L53 178L50 187M85 171L78 188',dark,13))
  const claws=both(stroke('M51 145Q20 146 18 117',dark,11)+
   p('M28 70C14 68 1 80 1 98Q1 119 20 119Q39 118 33 93Q30 84 26 89L20 99Q13 86 28 74Q31 71 28 70Z',coral))
  const face=rect(35,50,130,127,52,coral)+oval(100,145,44,27,'#ff9476')+
   both(circle(69,78,28,coral)+(showEyes?circle(69,78,21,milk):'')+oval(57,110,9,5,'#ffbd8f'))+
   gaze(69,79,navy,17,27)+smile(100,115,1.1)
  const fiesta=p('M56 46L70 15Q77 7 100 7Q123 7 130 15L144 46Z','#ffbe24')+
   rect(61,26,78,11,5,'#069f92')+p('M22 32Q100 48 178 32Q183 61 100 61T22 32Z','#ffce42')+
   stroke('M40 43L53 53L67 45L82 55L100 46L118 55L133 45L147 53L160 43',dark,4.5)
  const poncho=p('M43 129Q100 145 157 129L167 160Q168 165 162 167L100 185L38 167Q32 165 33 160Z','#008590')+
   stroke('M44 159L100 175L156 159','#ffcf4e',7)+stroke('M44 147L100 161L156 147','#ff715e',5)+
   p('M45 127Q100 138 155 127Q135 147 100 150Q65 147 45 127Z','#13c4ad')+
   p('M91 137L100 130L109 137L100 148Z',sun)
  const cap=rect(96,10,10,20,5,'#71412e')+p('M40 54Q47 18 100 18Q153 18 160 54Z','#c88b51')+
   stroke('M80 25L77 47M102 22V48M124 25L127 47M58 36H142','#8e5c37',5)+
   rect(26,45,148,14,7,'#775039')
  const detective=coatFill('#b5723f')+
   both(p('M40 124L84 135L100 171L61 148L70 144Z','#ffd596'))+
   p('M84 133L100 161L116 133Q100 139 84 133',milk)+p('M94 136H106L103 141L105 151L100 161L95 151L97 141Z',red)+circle(100,170,3.5,navy)+
   stroke('M146 101L169 127','#603a35',10)+circle(131,79,27,'#aff5ff3d')+
   '<circle cx="131" cy="79" r="27" stroke="#865334" stroke-width="6"/>'+stroke('M114 74L121 64',white,4)
  return legs+transform(claws+face+(n===1?fiesta+poncho:n===2?cap+detective:shirt+gear))
 }
 if(i===15){
  const coat='#39385a',ice='#fffbef'
  const feet=both(oval(75,184,22,10,'#f79721'))
  const torso=coatFill(coat)+oval(97,141,42,39,ice)
  const wings=both(g('rotate(30 51 145)',rect(38,115,26,57,13,coat)))
  const head=p('M28 77Q28 19 95 19Q167 19 167 82Q167 130 105 130Q28 130 28 77Z',coat)+
   (n||f.look?'':p('M101 29L84 7Q112 7 124 23L136 15L132 34Z',coat))+
   p('M43 81C45 48 70 38 92 51Q110 38 138 54Q170 83 137 117Q116 132 82 121Q43 115 43 81Z',ice)+
   (showEyes?both(p('M62 62Q69 46 76 62V90L69 97L62 89Z','#b3c4dc')):'')+
   gaze(69,75,coat,15,23)+oval(53,94,9,6,'#ffa079')+
   lips(p('M77 98Q113 69 150 106Q116 116 95 120Q84 115 77 98Z','#ff6c30')+
    p('M77 98Q93 82 109 86Q117 101 116 115L95 120Q80 111 77 98','#ffbe22')+
    p('M79 98Q88 88 100 88L105 114L95 120Q83 111 79 98',coat)+
    stroke('M107 106Q123 109 143 106','#cb3c26',3))
  const flight=p('M29 67Q29 9 98 9Q165 9 168 66H151L145 49Q98 42 51 49L45 67Z','#975338')+
   both(rect(51,21,44,30,14,'#e5af6e')+rect(56,25,34,22,11,'#73d5f5')+
   p('M60 43L73 25H82L66 47Z','#dcf9ff')+rect(23,53,18,38,8,'#643936'))+
   rect(94,31,12,8,3,'#f0bf83')
  const silk=p('M128 129Q165 139 189 112L180 133L193 142Q168 157 125 142Z',red)+
   stroke('M61 125Q100 145 138 125','#e13940',16)+rect(121,121,21,24,9,'#ff6566')
  const jacket=coatFill('#8e4a35')+wear(stroke('M100 132V185','#efb875',4)+
   both(p('M57 129L83 149L97 135L78 125Z','#ffc88c')+rect(71,151,17,13,4,'#683228')+rect(70,150,19,7,3,'#bb7347')))
  const uniform=coatFill(milk)+wear([60,77,94,111,128,145].map(x=>rect(x-3,119,7,67,3,'#ff8e83')).join('')+
   rect(84,140,32,50,6,milk)+both(p('M100 139Q72 119 76 141Q74 159 100 144Z','#da3449'))+
   circle(100,141,6,red)+circle(100,156,3,coat)+circle(100,168,3,coat))
  const paper=g('rotate(-4 100 33)',p('M50 36L45 11L100 18L155 11L150 36Z',milk)+
   p('M47 12L100 18L62 33Z','#cfe7f0')+rect(46,28,108,15,5,milk)+rect(46,33,108,5,2,red))
  return feet+transform(torso+(n===1?jacket:n===2?uniform:shirt)+wings+head+(n===1?flight+silk:n===2?paper:gear))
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
 const pair=a=>paired(a,100)
 const cream='#fff3d8',dark='#402a37',pink='#ff8c8e',amber='#ffbd24',leaf='#228e68'
 const star=(x,y,size,color)=>g('translate('+x+' '+y+') scale('+size+')',p(sparkle,color))
 const flower=(x,y,color,k=1)=>g('translate('+x+' '+y+') scale('+k+')',
  [0,72,144,216,288].map(a=>g('rotate('+a+')',oval(0,-7,6,7,color))).join('')+circle(0,0,5,'#ffe45c'))
 const lipsAt=(y,k=1,c=dark)=>lips(g('translate(100 '+y+') scale('+k+')',
  p('M-14 -4Q0 -1 14 -4C16 -4 14 11 0 11S-16 -4 -14 -4',c)+p('M-9 8Q0 -1 9 8Q0 15 -9 8','#ff7182')))
 const nose=(y,c=dark)=>g('translate(100 '+y+')',p('M-10 -2C-11 -10 11 -10 10 -2Q9 3 3 6Q0 8 -3 6Q-9 3 -10 -2',c))
 const blush=(x,y,c=pink)=>pair(oval(x,y,10,4.6,c))
 const feet=(c,y=184)=>pair(oval(75,y,18,12,c))
 const paws=(fur,pad,coat=fur)=>{
  const sleeve=sleeveColor(f.outfit)||coat
  const up=stroke('M71 135Q37 149 20 118',fur,23)+stroke('M65 135Q58 138 48 137',sleeve,24)+circle(20,116,16,fur)
  const dots=pad?oval(20,120,7,5,pad)+circle(12,112,2.7,pad)+circle(20,109,2.7,pad)+circle(28,112,2.7,pad):''
  const rest=stroke('M131 130Q154 142 154 160',fur,24)+stroke('M132 130Q146 136 150 147',sleeve,25)
  return wavePaw(up+dots)+rest
 }
 const body=(fur,bib,coat='')=>p(woodsTorso,fur)+trimmed(woodsTorso,(bib?oval(100,143,32,35,bib):'')+coat)
 const coat=c=>rect(49,109,102,78,20,c)
 let back='',legs='',torso='',arms='',accessory='',head='',hat=''
 if(i===16){
  const fur='#fa652c',boots='#692f3c',orange='#ff8540'
  const tail='M109 168Q157 171 159 139Q163 109 195 106Q187 116 194 136Q205 182 122 182Z'
  back=scope('tailMotion',p(tail,fur)+trimmed(tail,p('M151 121L172 137L176 129L193 141L204 112V91H151',cream)))
  legs=feet(boots)
  const suit=[fur,'#238fe0','#6d4ddd'][n]
  arms=paws(boots,'#ed918a',suit)
  torso=body(fur,cream,n?coat(suit):'')
  const ear=p('M32 69Q17 -9 36 10L79 41Z',fur)+p('M33 49Q26 9 34 11L60 38Z',boots)+p('M38 48Q31 11 56 45Z','#ffc093')
  const cheeks=p('M23 84Q53 68 79 91Q91 97 100 97Q109 97 121 91Q147 68 177 84L171 89L177 99Q136 132 100 135Q64 132 23 99L29 89Z',cream)
  head=pair(ear)+p('M29 77Q38 24 100 24Q162 24 171 77L184 84L171 89L177 99Q136 132 100 135Q64 132 23 99L29 89L16 84Z',orange)+
   cheeks+pair(g('rotate(-14 65 57)',rect(56,53,18,7,3.5,cream)))+coachEyes(68,76,boots)+blush(54,94,'#ffb29a')+lipsAt(111,.85)+nose(97,boots)
  if(n===1){
   hat=p('M49 32Q57 6 100 6T151 32Z','#39aeff')+p('M49 28Q99 23 151 28L153 40H47Z','#1c65b6')+
    p('M46 38Q99 32 154 38Q148 47 100 47Q52 47 46 38','#208ddd')+
    rect(86,13,28,17,3,white)+stroke('M88 15L100 23L112 15','#48aff6',3)
   accessory=stroke('M137 121L68 166','#683844',11)+rect(56,146,45,32,8,'#974c28')+
    rect(56,142,45,20,8,'#ffac48')+rect(74,155,9,11,3,cream)+rect(119,144,17,6,3,white)
  }else if(n===2){
   hat=p('M58 31Q60 10 91 4Q119 -1 146 20L126 22L135 40Z','#543aba')+
    p('M58 33Q74 5 103 5L126 35Z','#8868ed')+oval(96,34,54,10,'#6849d9')+
    star(96,24,1.48,'#ffda4e')+circle(145,19,6,'#ffcc40')
   accessory=pair(p('M54 119Q68 139 100 142Q85 159 53 158Q49 144 54 119Z','#44299d')+
    stroke('M56 146Q75 149 100 142','#9f8afa',4))+
    circle(100,146,11,'#ffcd4c')+circle(100,146,6,'#6df6f6')+star(77,164,.72,cream)+star(113,169,.7,'#ffde5e')
  }
 }else if(i===17){
  const fur='#8595b1',mask='#38445f',light='#e4edfa',suit=[fur,'#e8ae69','#9255f5'][n]
  const tail='M119 159Q152 162 158 126C163 99 200 106 196 133Q191 181 119 182Z'
  back=scope('tailMotion',p(tail,mask)+trimmed(tail,stroke('M151 131L191 150M133 149L167 177M112 150L131 188',fur,13)))
  legs=feet(mask);arms=paws(mask,'#c290aa',suit);torso=body(fur,light,n?coat(suit):'')
  const ear=p('M34 59Q16 4 42 12Q64 17 78 43Z',light)+p('M39 56Q25 13 46 22L63 41Z',mask)
  const tuft=f.look&&![5,9].includes(f.look)?'Q106 23 123 29':'L78 17Q96 15 106 24L111 13Q119 13 123 29'
  head=pair(ear)+p('M24 87Q31 31 86 26'+tuft+'Q169 39 176 87Q191 131 100 135Q9 131 24 87Z',fur)+
   p('M25 83Q69 60 100 80Q131 60 175 83Q191 131 100 135Q9 131 25 83',light)+
   pair(p('M24 77Q62 38 93 67Q91 106 56 106Q36 105 24 90Z',mask)+
    stroke('M52 56Q62 49 74 53',light,7)+oval(67,79,14,17,white))+
   coachEyes(67,79,'#242638',15,24)+oval(100,108,27,21,'#fffdf7')+lipsAt(115,.78,mask)+nose(100,mask)+blush(50,112)
  if(n===1){
   hat=p('M46 37Q51 8 100 8T154 37Z','#c17944')+
    p('M70 36Q73 8 100 8T130 36Z','#edaa66')+
    stroke('M61 20Q100 13 139 20M85 14V30M115 14V30','#965339',4)+
    oval(100,9,9,5,'#884734')+p('M44 32Q100 24 156 32L164 41Q164 47 151 44Q100 37 49 44Q36 47 36 41Z','#914c32')+
    p('M44 31Q100 23 156 31L162 38Q100 31 38 38Z','#ffd38a')
   accessory=pair(p('M57 123L74 142L69 148L99 162L85 128Z','#9e5937')+
     circle(85,169,3,'#7e482f'))+stroke('M100 158V181','#bf7941',4)+
    stroke('M138 149L155 166','#704038',11)+circle(133,146,19,'#71402d')+circle(133,146,14.5,'#89dcf4')+
    stroke('M124 148Q123 140 132 137',white,4)+circle(155,165,10,mask)
  }else if(n===2){
   hat=stroke('M25 78C14 -8 186 -8 175 78','#552ec1',13)+stroke('M25 70C20 -6 180 -6 175 70','#ab76ff',8)+
    pair(rect(14,55,25,45,12,'#5b36c9')+rect(14,56,20,38,10,'#b492ff')+rect(21,67,6,17,3,'#63ffe3'))
   accessory=stroke('M73 129L76 147M127 129L124 147',white,4)+rect(70,150,60,21,9,'#6535c5')+
    [0,1,2,3,4].map(k=>{const h=[10,20,29,17,11][k];return rect(81+k*8,157-h/2,6,h,3,'#6affdb')}).join('')
  }
 }else if(i===18){
  const fur='#fff7fa',rose='#ffa5ba',petal='#f58fb3',suit=[fur,'#7ecc69','#f869a0'][n]
  const ear=g('rotate(-12 66 64)',rect(45,3,39,73,20,fur)+rect(54,13,21,55,11,rose))
  legs=feet('#f7cede');arms=paws(fur,rose,suit)
  torso=body('#f6d8e2',white,n?coat(suit):'')
  head=(f.look===3?'':pair(ear))+p('M30 103Q26 42 100 42T170 103Q174 144 100 144T30 103','#facfdf')+
   p('M30 99Q26 42 100 42T170 99Q174 139 100 139T30 99',fur)+coachEyes(69,91,'#5a3b53')+blush(54,109)+
   lipsAt(120,.83,'#633749')+rect(94,115,12,9,2,white)+pair(oval(91,111,10,7,'#fbe1ea'))+
   p('M92 105Q92 98 100 103Q108 98 108 105Q108 109 100 113Q92 109 92 105','#fc738f')
  if(n===1){
   hat=p('M52 52L63 36Q71 26 100 26T137 36L148 52Z','#f2b448')+
    p('M55 42Q100 37 145 42V54H55Z',leaf)+oval(100,56,63,10,'#ffda75')+flower(138,44,'#fff8de',.87)
   accessory=pair(stroke('M65 132L77 154','#317fcb',11))+rect(66,147,68,33,10,'#4093e2')+
    pair(circle(77,153,3.5,'#ffffa1'))+p('M89 159Q94 154 111 159L102 174Q100 177 98 174Z','#ff8539')+
    stroke('M100 157L96 150M100 157L105 149','#98f15b',5)
  }else if(n===2){
   hat=p('M38 64Q51 40 80 45Q102 24 119 45Q145 40 163 64Q135 55 103 56Q70 55 38 64',leaf)+
    flower(60,54,'#ff99b3')+flower(100,45,'#ff638b',1.3)+flower(140,54,'#ff99b3')
   accessory=p('M69 147Q55 157 46 177Q55 191 77 181Q100 194 123 181Q145 191 154 177Q145 157 131 147Z',petal)+
    pair(p('M100 153Q81 145 73 179Q88 182 100 170Z','#ffafce')+
      p('M100 151C68 130 66 176 100 157Z','#d52d6c'))+circle(100,153,7,'#ffc7cf')
  }

 }else if(i===19){
  const fur='#c57c43',amberFur='#df9954',coffee='#5b342a',suit=[fur,'#ffd536','#fffcf2'][n]
  const ear=circle(48,43,24,fur)+circle(48,43,14,'#9a552f')
  legs=feet('#9b552d');arms=paws(fur,'#f4b38a',suit)
  torso=body(fur,'#f5c788',n?coat(suit):'')
  head=pair(ear)+rect(26,25,148,114,54,fur)+rect(26,25,148,108,54,amberFur)+
   pair(stroke('M59 57L72 54','#9a552f',6))+coachEyes(68,80,coffee)+blush(46,99,'#fb9879')+
   oval(100,106,31,24,'#ffe4b2')+lipsAt(113,.88,coffee)+nose(97,coffee)
  if(n===1){
   back=pair(g('rotate(-31 39 154)',oval(42,146,19,33,'#a2deff')+oval(42,145,13,24,'#d3faff')))
   hat=pair(stroke('M87 35Q80 13 66 12',coffee,5)+circle(66,12,9,'#ffbd23'))+
    p('M35 48Q47 21 100 21T165 48Q100 29 35 48','#ffda27')+
    circle(100,31,12,coffee)+star(100,31,.95,'#fff3a5')
   torso=body(fur,null,coat('#ffda2a')+stroke('M52 139Q100 149 148 139M54 160Q100 170 146 160',coffee,11))
  }else if(n===2){
   hat=g('rotate(-7 100 30)',circle(71,22,17,'#f2f7ff')+circle(100,23,21,white)+circle(128,23,16,'#f9fcff')+
    rect(65,22,70,20,4,white)+rect(63,34,74,12,5,'#d4e5ee')+rect(63,32,74,10,5,white))
   accessory=stroke('M60 128Q100 153 140 128','#de3941',10)+
    p('M95 143L83 161L96 158L100 152L106 163L117 161L105 142Z','#ef4653')+rect(92,137,16,12,5,'#ff6974')+
    pair(circle(75,153,3.5,coffee)+circle(75,167,3.5,coffee))
  }
 }else if(i===20){
  const moss='#1db67a',green='#71e563',lime='#cdffa0',suit=[moss,'#b158eb','#ffcf2e'][n]
  legs=pair(oval(61,176,23,17,moss)+oval(66,187,23,8,green)+circle(45,187,7,green))
  arms=paws(green,null,suit)
  torso=body(moss,lime,n?coat(suit):'')
  const underHat=n===2||f.look&&![5,9].includes(f.look)
  head=rect(21,49,158,86,42,moss)+rect(21,47,158,83,41,green)+(underHat?rect(80,31,40,25,8,green):'')+
   pair(circle(63,59,34,green)+circle(63,58,24,'#fcfff0'))+coachEyes(63,59,'#153c40',18,30)+
   p('M32 115Q42 136 100 135Q158 136 168 115C147 100 53 100 32 115',lime)+
   pair(circle(94,85,2.8,'#29b574'))+blush(46,91,'#ff9987')+
   lips(g('translate(100 101)',p('M-26 -5Q0 3 26 -5Q30 -6 29 -3Q23 17 0 17T-29 -3Q-30 -6 -26 -5','#264148')+
    p('M-15 14Q0 0 15 14Q0 21 -15 14','#ff7289')))
  if(n===1){
   back=pair(p('M58 118Q41 142 23 166Q11 183 29 182Q69 181 100 164V119Z','#7f39ac')+
    stroke('M49 147Q45 156 35 168','#9c52d0',6))
   hat=p('M79 45L74 13L91 23L100 7L109 23L126 13L121 45Z','#ffcd39')+
    rect(77,38,46,10,5,'#ffa823')+circle(74,13,5,'#ffcf4c')+circle(100,8,5,'#ffcf4c')+circle(126,13,5,'#ffcf4c')+
    p('M100 24L107 32L100 40L93 32Z','#fa5984')
   accessory=pair(stroke('M58 128Q72 148 100 145','#fff8df',15)+
    stroke('M61 137Q78 153 100 151','#ffcd46',3))+
    circle(100,148,11,'#ffc044')+circle(100,148,7,'#eb4b8c')+circle(100,168,4,'#ffda50')
  }else if(n===2){
   back=rect(13,15,174,128,61,'#f6a42f')
   hat=p('M15 58Q17 6 100 6T185 58Q168 42 145 39Q109 37 100 48Q91 37 55 39Q32 42 15 58Z','#ffcb1e')+
    p('M16 39Q100 12 184 39Q195 46 184 54Q100 29 16 54Q5 46 16 39Z','#e79323')+
    p('M15 35Q100 8 185 35Q199 44 187 50Q100 23 13 50Q1 44 15 35Z','#ffe271')+
    stroke('M56 32Q72 27 92 27','#fff5ae',5)
   accessory=stroke('M100 136V180','#ef933b',4)+pair(rect(63,152,23,17,6,'#f89935')+rect(63,151,23,7,3,'#ffe888')+
    p('M53 124L99 134L74 147Q64 144 53 124Z','#ffac1b'))+circle(100,147,5,'#fff6bf')
  }
 }else if(i===21){
  const yellow='#ffda39',orange='#ff9229',sun='#ffb521',suit=[yellow,'#975034','#ff615b'][n]
  legs=pair(p('M87 175Q96 194 83 194H46Q37 192 45 184Q51 178 68 177L70 170Z',orange))
  const wing='M66 126Q44 132 23 108Q7 97 8 117Q9 127 17 133Q21 151 53 150Q69 149 66 126'
  const rest='M138 127C171 123 184 143 184 159Q183 166 172 164Q145 165 133 146'
  const sleeve=sleeveColor(f.outfit)||(n===1?suit:null)
  arms=wavePaw(p(wing,yellow)+(sleeve?trimmed(wing,p('M28 153Q44 146 45 120H74V156Z',sleeve)):''))+
   p(rest,sun)+(sleeve?trimmed(rest,p('M133 122H169Q166 148 149 160H128Z',sleeve)):'')
  torso=body(sun,'#fff8c3',n?coat(suit):'')
  head=p('M24 92Q24 24 100 24Q176 24 176 92Q176 135 100 135T24 92',yellow)+
   (n||f.look&&f.look!==5?'':p('M91 30Q72 6 84 6Q98 8 102 20Q112 1 122 8Q127 12 111 32Z',yellow))+
   coachEyes(66,73,'#412935',16,29)+blush(48,91,'#ff9b57')+
   lips(p('M67 102Q67 121 100 121T133 102','#f27424')+
    p('M69 97Q100 79 131 97Q151 107 132 111Q100 106 68 111Q49 107 69 97',orange)+
    stroke('M77 98Q82 95 89 95','#ffbd44',4))
  if(n===1){
   const glass=rect(52,15,43,34,15,'#814329')+rect(55,17,37,28,13,'#ffd59a')+rect(59,21,29,20,10,'#2c6996')+
    stroke('M66 32L71 27','#7cdbfc',4)
   hat=p('M24 78Q24 8 100 8T176 78Q154 45 100 45Q46 45 24 78','#9b5637')+
    pair(rect(17,58,18,34,9,'#673224')+rect(18,62,10,24,5,'#ffcc88'))+
    stroke('M36 52Q100 12 164 52','#6a3426',10)+pair(glass)
   accessory=stroke('M100 140V182','#663223',4)+pair(p('M61 124L91 135L98 169L70 149Z',cream))+
    stroke('M66 128Q100 145 134 128','#e8414a',12)+
    p('M106 141Q93 169 68 162L80 156L74 150Q94 152 96 139Z','#ff5a52')+rect(94,133,15,13,5,'#ff6858')
  }else if(n===2){
   hat=p('M37 46Q45 9 100 9T163 46Z','#fa4347')+oval(100,10,8,4,'#ce2549')+
    p('M27 47Q100 25 173 47Q174 56 165 55Q100 42 35 55Q26 56 27 47','#d42440')+
    rect(90,23,20,7,2,white)+rect(96.5,17,7,19,2,white)
   accessory=stroke('M39 149C27 182 173 182 161 149','#d8394c',26)+stroke('M39 146C27 178 173 178 161 146','#ff5451',24)+
    pair(p('M53 144Q62 152 77 152L72 175Q57 173 43 167Z',white)+
     stroke('M34 146Q36 141 41 142','#ff9b95',5))+stroke('M88 163H112','#ff9488',4)
  }
 }else if(i===22){
  const fur='#cb8150',tan='#f1ac6f',silk='#fff1d4',cocoa='#653736',suit=[fur,'#238978','#a359c8'][n]
  legs=feet(cocoa)
  arms=paws(cocoa,null,suit)
  torso=body(fur,silk,n?coat(suit):'')
  const ear=p('M53 91Q7 81 12 41Q35 38 63 60Z',fur)+p('M45 78Q23 68 22 51Q41 54 53 64Z','#ffb5a3')
  const antler=stroke('M73 51Q45 34 49 13M52 32Q31 30 28 18M60 39Q72 30 71 14','#945038',10)
  head=pair(antler+ear)+rect(35,32,130,107,49,fur)+rect(35,32,130,102,49,tan)+
   p('M99 126Q71 93 52 115Q66 138 100 138Q134 138 148 115Q129 93 99 126',silk)+
   pair(oval(73,57,4,6,silk)+oval(89,47,3.8,5.6,silk)+circle(93,65,3,silk))+
   coachEyes(68,86,cocoa)+blush(52,106,'#ff9f8c')+oval(100,111,24,22,silk)+lipsAt(117,.73,cocoa)+nose(103,cocoa)
  if(n===1){
   hat=p('M133 46Q113 42 105 19Q126 17 133 46M132 45Q151 16 167 36Q159 52 132 45',leaf)+
    circle(126,44,9,'#cc2241')+circle(141,46,8,'#f34457')+circle(135,34,8,'#ff6060')
   torso=body(fur,null,coat(suit)+stroke('M58 160L70 170L82 160L94 170L106 160L118 170L130 160L142 170',cream,7))
   accessory=stroke('M60 130Q100 154 140 130','#da3545',13)+
    circle(100,150,14,'#ffb62b')+circle(100,148,12,'#ffda39')+stroke('M100 153V161','#cf782b',3)+circle(100,152,4,'#9b552d')
  }else if(n===2){
   hat=pair(stroke('M51 64Q51 32 92 31','#298e64',6)+flower(58,44,'#fd8baa',1.02)+flower(78,32,'#fff5db',.82))+
    flower(100,29,'#c396ff',1.12)
   accessory=pair(p('M100 144Q91 158 67 158Q53 146 63 121Q91 121 100 144','#f2c3fc'))+
    flower(100,149,'#ff9caf',.92)+circle(100,168,3.4,'#ffe799')
  }
 }
 if(f.specs&&![2,4].includes(f.specs))head=scope('covered',head)
 const shade=trimmed(woodsTorso,p('M46 162Q100 193 154 162V190H46Z','#54194116'))
 const outfit=torso+woodsExtras(i,f,'body')+shade+accessory
 return back+legs+scope('breathing',arms+outfit+`<g class="headMotion" style="transform-origin:100px 122px">${head+hat+woodsExtras(i,f,'head')}</g>`)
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
function safariCoach(i,n=0,f={}){
 if(n)f={}
 const both=a=>paired(a,100)
 const cream='#fff4d7',yellow='#ffcb43',navy='#27324a',rose='#ff8789'
 const star=(x,y,size,color=yellow)=>g('translate('+(x-size/2)+' '+(y-size/2)+') scale('+(size/48)+')',p(gemstar,color))
 const dot=(x,y,size,color=white)=>g('translate('+x+' '+y+') scale('+size+')',p(sparkle,color))
 const tilt=(x,y,a,art)=>g('rotate('+a+' '+x+' '+y+')',art)
 const pink=(x,y,color=rose)=>both(oval(x,y,9,5,color))
 const nose=color=>p('M91 92C91 87 109 87 109 92Q109 96 100 101Q91 96 91 92Z',color)
 const grin=(color,wide=1)=>lips(g('translate(100 105) scale('+wide+')',
  p('M-13 0Q0 3 13 0C13 17 -13 17 -13 0',color)+p('M-8 9Q0 2 8 9Q0 15 -8 9','#fe787b')))
 const whisker=(x,y,color)=>both(g('translate('+x+' '+y+')',stroke('M0 0L-17 -3M0 6L-15 11',color,3)))
 const leaf=(x,y,a,color)=>g('translate('+x+' '+y+') rotate('+a+')',p('M0 0Q-4 -21 20 -22Q20 -3 0 0Z',color))
 const collar=(a,b)=>p('M66 119L100 149L134 119Z',a)+both(p('M65 121L100 149L78 144L75 133Z',b))
 const tie=(color,center)=>p('M100 141Q71 119 77 149Q78 157 100 145Q122 157 123 149Q129 119 100 141Z',color)+circle(100,143,7,center)
 const zip=(color)=>stroke('M100 129V181',color,4)+rect(96,144,8,12,3,white)
 const body=(fur,paw,bib,coat='',detail='',sleeve=coat)=>{
  const back=p(safariTorso,coat||fur)
  const chest=trimmed(safariTorso,coat?detail:oval(100,152,33,30,bib))
  const shade=trimmed(safariTorso,p('M48 162Q100 186 152 162V190H48Z','#33295514'))
  const cuff=f.outfit?sleeveColor(f.outfit):sleeve
  const arm=stroke('M65 130Q49 142 53 157',paw,22)+(cuff?stroke('M65 130Q57 137 55 144',cuff,25):'')
  return back+chest+safariExtras(i,f,'body')+shade+both(arm)
 }
 const feet=(color,pads='')=>both(rect(61,165,34,29,13,color)+(pads?oval(77,186,15,8,pads):''))
 const headShape='M28 86C28 39 56 20 100 20S172 39 172 86Q172 134 100 134T28 86Z'
 const patches=color=>p('M28 84Q44 91 68 88Q100 68 132 88Q156 91 172 84Q172 134 100 134T28 84Z',color)
 const stripes=(color)=>both(
  p('M25 70Q47 72 50 82Q38 85 26 81M26 91Q41 90 47 94Q42 101 26 101Z',color)+
  p('M69 18L85 18Q85 42 79 46Q72 42 69 18Z',color))+
  p('M91 16H109Q107 49 100 53Q93 49 91 16Z',color)
 let legs='',tail='',bodyArt='',head='',hat='',extras='',front=''
 if(i===23){
  // Round panda ears and teardrop eye patches.
  const charcoal='#30394b',fur='#fffbef'
  legs=feet(charcoal)
  const ears=both(circle(45,34,26,charcoal)+circle(45,34,14,'#59647c'))
  const mask=both(tilt(66,77,26,oval(66,77,21,26,charcoal))+
   oval(68,75,12,15,white))
  head=ears+p(headShape,fur)+mask+coachEyes(68,75,'#182238',13,21)+
   pink(45,97,'#ffac9e')+nose(charcoal)+grin(charcoal,.9)
  if(n===1){
   const green='#499e51'
   bodyArt=body(fur,charcoal,fur,green,collar('#fff6c8','#abdc66')+
    stroke('M80 165L110 136M93 172L122 144','#358653',7),'#76bd4e')
   hat=tilt(100,34,-5,stroke('M40 50Q100 24 160 50','#8bc84c',13)+
    p('M76 35Q98 30 138 37Q122 53 84 46Z',green)+
    leaf(107,34,-57,'#62b841')+leaf(105,34,12,'#a7d943'))
   front=tilt(47,150,-15,rect(39,115,14,67,6,'#add849')+
    stroke('M39 137H53M39 163H53','#699c3e',4)+leaf(46,129,-82,'#4eac48')+
    leaf(46,126,-46,'#8acd47')+oval(54,151,14,11,charcoal))
  }else if(n===2){
   bodyArt=body(fur,charcoal,fur,'#fffdf8',stroke('M108 130V182','#d7e1e6',4)+
    [151,166].map(y=>both(circle(90,y,3,charcoal))).join(''),'#dee8ee')
   extras=stroke('M70 131Q100 146 130 131','#ec5149',10)+
    p('M99 139L90 151L100 158L107 143L117 152L121 142Z','#df413d')+
    rect(120,146,52,29,9,'#d68739')+rect(120,151,52,10,4,'#f4b459')+
    p('M124 148Q126 141 135 138Q142 136 146 128Q149 136 158 138Q167 141 168 148Z','#fff1c7')+
    stroke('M146 137V142M136 140L134 143M156 140L158 143','#e3af6b',3)+
    rect(117,145,58,7,3.5,'#ffca6b')+oval(135,169,12,8,charcoal)
   hat=tilt(100,30,3,rect(58,18,84,36,10,'#dbeaf2')+
    rect(59,17,82,32,9,white)+both(circle(68,27,18,white))+circle(100,27,21,white)+
    both(stroke('M83 26L85 36','#dee8eb',4))+rect(58,42,84,5,2,'#ff7163'))
  }else bodyArt=body(charcoal,charcoal,fur)
 }
 if(i===24){
  const mane='#cf522b',fur='#ffbd4b',dark='#71341e'
  legs=feet('#f59836',cream)
  tail=stroke('M134 165Q179 182 177 148','#f69432',11)+
   p('M175 155Q156 140 174 126Q188 119 189 110Q203 142 175 155Z',mane)
  let locks=''
  for(let k=0;k<12;k++)locks+=g('rotate('+30*k+' 100 75)',oval(100,27,25,22,'#e8682e'))
  const ruff=g('translate(100 75) scale(1.18 1) translate(-100 -75)',locks)
  const ears=both(circle(55,42,16,fur)+circle(55,42,9,'#dd7943'))
  head=ruff+ears+rect(42,31,116,102,44,fur)+
   p('M78 31Q99 28 111 20Q114 32 103 41L97 37L84 43Z','#ef8b27')+
   oval(100,105,34,24,cream)+pink(57,94,'#fb896b')+coachEyes(73,75,dark,14,23)+
   grin(dark,1.2)+nose(dark)+both(circle(77,101,2,'#d69855')+circle(82,105,2,'#d69855'))
  if(n===1){
   const robe='#a24087'
   tail+=p('M59 113Q54 149 26 172Q100 194 174 172Q146 149 141 113Z','#923173')
   bodyArt=body(fur,fur,cream,robe,p('M71 122L100 180L129 122Z','#df5264')+
    both(stroke('M74 132L93 180','#ffc14b',5)),'#ce4270')
   extras=stroke('M62 140Q100 164 138 140',white,12)+both(circle(69,145,7,white)+circle(82,150,7,white))+
    circle(100,152,11,yellow)+circle(100,152,7,'#15bfa7')+circle(97,149,2,'#a5f9df')
   hat=tilt(100,32,-5,p('M64 14L84 27L100 10L116 27L136 14L130 46H70Z',yellow)+
    [64,100,136].map((x,j)=>circle(x,j===1?10:14,4.5,'#ffde67')).join('')+
    rect(68,39,64,9,4,'#ffec8e')+p('M100 23L108 33L100 43L92 33Z','#00bca7')+
    p('M100 23V33H92Z','#95ffe2'))
  }else if(n===2){
   bodyArt=body(fur,fur,cream,'#2d406a',p('M74 124L100 170L126 124Z',white)+
    both(p('M62 132L88 137L100 172L72 152L81 150Z','#5875a0')),'#42618b')
   extras=g('translate(0 8)',tie('#ef4e56','#b3303a'))
   hat=tilt(100,30,6,rect(60,10,80,39,14,navy)+rect(60,30,80,12,2,'#ee5254')+
    rect(43,39,114,11,6,'#3b4d68')+p('M126 35Q126 13 148 10Q145 35 126 35Z','#6dd1d0'))
   front=tilt(52,157,9,stroke('M70 152H44V162Q44 169 50 169H65Q70 169 70 164V152','#e9a328',6)+
    p('M73 147H43Q32 147 24 137V166Q32 156 43 156H73Z',yellow)+rect(20,135,8,33,4,'#ffe67b')+
    stroke('M51 143V153M61 143V153','#fff4a2',4)+rect(71,146,8,11,3,'#ed9c32')+oval(56,166,11,8,fur))
  }else bodyArt=body(fur,fur,cream)
 }
 if(i===25){
  const fur='#ff9834',dark='#583330'
  legs=feet('#e77a30',cream)
  tail=stroke('M138 164Q183 183 179 137',fur,19)+stroke('M179 135V129',dark,19)+
   stroke('M171 151L184 156M155 162V175',dark,6)
  const ears=both(circle(47,34,24,dark)+circle(47,34,18,fur)+circle(47,34,11,'#ffdfb0'))
  head=ears+p(headShape,fur)+trimmed(headShape,stripes(dark))+patches('#fff0d2')+
   both(stroke('M57 60Q64 53 74 56',cream,8))+coachEyes(67,76,dark,14,23)+
   pink(53,97,'#ffa086')+grin(dark)+nose(dark)+both(circle(78,105,2,'#c38a63')+circle(72,109,2,'#c38a63'))
  if(n===1){
   bodyArt=body(fur,fur,cream,'#ed4747',both(stroke('M64 126L77 179',white,6))+
    g('translate(87 142) scale(.55)',bolt),'#c32b3c')
   hat=stroke('M36 50Q100 33 164 50','#ed4747',15)+stroke('M36 50Q100 33 164 50',white,5)
   extras=both(tilt(53,145,15,rect(40,141,26,10,5,white)))+
    rect(80,141,40,29,7,'#fff5eb')+g('translate(88 143) scale(.5)',bolt)
  }else if(n===2){
   bodyArt=body(fur,fur,cream,'#2967ac',zip('#132e60')+both(stroke('M76 156L81 165','#a2f7f2',5)),'#21bdbc')
   extras=p('M123 134Q144 125 163 130Q171 134 184 123L180 145Q164 155 150 144L123 143Z','#149baf')+
    stroke('M169 133L166 146','#9cf2eb',4)+stroke('M66 131Q100 150 134 131','#46e6d9',14)+stroke('M68 130Q100 145 132 130','#148eb1',4)
   hat=stroke('M41 37H159','#283e70',12)+rect(48,16,104,35,15,'#e1fbff')+
    rect(54,21,92,25,11,'#4369b1')+rect(59,24,82,16,8,'#45d6f1')+
    stroke('M75 27L68 35M87 27L80 35','#c2faff',5)+p('M87 51Q100 30 113 51V55H87Z',fur)
  }else bodyArt=body(fur,fur,cream)
 }

 if(i===26){
  const fur='#86aeea',paw='#648dd3',dark='#324981'
  legs=feet(paw,'#b6d9f8')
  const ears=both(oval(41,81,39,52,paw)+oval(38,78,35,48,fur)+oval(36,80,25,35,'#bcb6e9'))
  head=ears+rect(40,18,120,116,53,fur)+
   (n||f.look?'':p('M92 25Q79 17 81 9Q94 8 99 17Q106 6 120 10Q115 23 104 27Z',paw))+
   both(p('M71 104Q75 122 62 131Q82 130 88 109Z',cream))+
   pink(58,99,'#f5a8b8')+coachEyes(72,76,dark,14,24)+
   p('M84 101Q84 87 100 87Q117 87 117 99V118C117 146 83 154 72 136Q64 124 78 120Q87 117 89 128Q95 129 91 119Z',paw)+
   p('M84 99Q85 86 100 86Q116 86 116 99L112 120Q109 141 85 142Q70 141 70 132Q68 121 79 121Q87 122 88 129Q98 130 92 119Z','#95bcf2')+
   stroke('M96 97H105M98 107H105',paw,4)+oval(78,125,6,4,dark)
  if(n===1){
   const rubber='#ffd649'
   bodyArt=body(fur,paw,white,rubber,zip('#e99928')+
    both(rect(70,151,16,17,4,'#f9a528')+rect(69,149,18,6,3,'#fff1a0')),'#f8b931')
   hat=p('M47 46Q54 7 100 7T153 46Z',rubber)+
    p('M43 31Q100 13 157 31L171 49Q174 55 165 54Q100 43 35 54Q26 55 29 49Z','#ffbf35')+
    stroke('M44 46Q100 36 156 46','#fff397',6)+circle(100,12,6,'#ffb424')
   extras=both(g('translate(18 27)',p('M0 -13C-6 -4 -12 6 0 9C12 6 6 -4 0 -13','#54c1ff')+circle(-3,3,2,'#ccf6ff')))
  }else if(n===2){
   const violet='#884ac6'
   bodyArt=body(fur,paw,white,violet,stroke('M63 140Q100 188 137 140',yellow,8)+
    circle(100,165,10,'#ffbd3f')+circle(100,165,6,'#52eee1'),'#b473db')
   extras=both(circle(35,119,9,'#ffd355')+circle(35,119,5,'#df4c93'))
   hat=rect(50,14,100,39,20,'#e44685')+p('M61 29Q93 30 121 13Q89 11 61 29Z','#ff8a9a')+
    stroke('M53 40Q100 61 147 40','#ffd455',6)+
    p('M100 42Q87 18 120 5Q136 26 100 42Z','#00a999')+
    oval(112,17,7,8,'#52efc8')+circle(112,17,4,'#9e52b8')+
    p('M100 25L114 43L100 61L86 43Z','#ffe173')+circle(100,43,7,'#9866d9')
  }else bodyArt=body(fur,paw,'#accdf8')
 }
 if(i===27){
  const fur='#f68234',dark='#733530'
  const d='M31 72Q19 7 36 8Q48 8 70 28Q100 21 130 28Q152 8 164 8Q181 7 169 72Q183 131 100 135Q17 131 31 72Z'
  legs=feet('#e77631',cream)
  tail=stroke('M136 163C180 192 204 134 177 130',fur,18)+stroke('M180 131L174 128',cream,18)
  head=p(d,fur)+both(p('M38 49L35 19Q38 13 59 33Z','#ffb09c'))+
   trimmed(d,both(stroke('M82 20L85 40','#d6532c',8))+stroke('M100 20V44','#d6532c',9))+
   p('M30 84Q51 121 80 95Q100 76 120 95Q149 121 170 84Q170 134 100 135Q30 134 30 84Z',cream)+
   coachEyes(67,74,dark,13,23)+pink(53,91,'#ffa47b')+whisker(47,95,'#a44831')+
   lips(stroke('M86 102Q92 112 100 101Q108 112 114 102',dark,4))+nose('#ad4a3f')
  if(n===1){
   bodyArt=body(fur,fur,cream,'#4579c1',both(stroke('M81 126L88 154','#bfddfb',7))+rect(77,141,46,27,7,'#72a4eb')+
    both(circle(85,147,3,yellow))+circle(108,158,4,'#38d5b4')+circle(102,153,2,'#38d5b4'),'#9ac7f3')
   hat=tilt(100,29,-9,oval(97,30,46,20,'#e8434e')+rect(62,37,70,12,6,'#bc3142')+
    stroke('M93 15L90 9','#9b3647',7)+oval(116,22,9,4,'#ff7272'))
   extras=tilt(52,154,-16,oval(52,154,23,17,'#edbc77')+circle(38,154,5,'#45b6db')+
    circle(47,146,5,'#ef5154')+circle(59,146,5,'#fff17c')+oval(68,161,8,7,fur))
   front=tilt(150,157,23,rect(146,133,8,46,4,'#92463a')+rect(143,127,14,14,4,'#7591b0')+
    p('M144 131Q134 118 150 111Q150 119 158 121Q162 126 156 131Z','#35c0c8')+oval(148,158,12,10,fur))
  }else if(n===2){
   const sea='#235584'
   bodyArt=body(fur,fur,cream,sea,both(stroke('M74 128L81 178',white,5))+
     p('M84 155Q99 136 110 152L120 146V165L110 159Q99 175 84 155Z','#5cd5e3')+circle(93,154,2,sea)+
     stroke('M84 174Q93 179 100 174Q107 179 116 174','#73e2ec',3),'#62abcd')
   hat=stroke('M31 48Q100 27 169 48','#f7f6ec',14)+
    stroke('M31 48Q100 27 169 48',sea,4)+
    p('M155 42Q164 17 183 24L166 42Q193 35 190 56L159 48Z','#84ddff')+circle(161,44,8,sea)+
    rect(89,24,22,26,6,sea)+stroke('M94 38Q100 27 106 38M94 43Q100 33 106 43',white,3)
  }else{
   bodyArt=body(fur,fur,cream)
   if(!f.outfit)extras=stroke('M67 128Q100 142 133 128','#35a79a',10)+circle(100,139,9,yellow)+circle(100,141,2.5,'#b57128')
  }
 }
 if(i===28){
  const fur='#e79a48',dark='#553236',milky='#fffaf1'
  const d='M36 74Q10 7 31 6Q44 6 70 35Q100 26 130 35Q156 6 169 6Q190 7 164 74Q187 132 100 134Q13 132 36 74Z'
  legs=feet(fur,milky)
  head=p(d,fur)+both(p('M42 59Q30 29 33 17Q45 22 58 42Z','#ffb0a2'))+
   p('M100 31C84 38 98 76 78 91Q54 105 33 89Q33 135 100 134Q167 135 167 89Q146 105 122 91C102 76 116 38 100 31Z',milky)+
   both(oval(68,59,9,4,'#ffe5ad'))+coachEyes(67,78,dark,14,22)+pink(50,98,'#f8937c')+
   lips(rect(91,103,18,21,9,'#ff8190')+stroke('M100 108V116','#ec5e73',3)+
    stroke('M84 103Q91 112 100 103Q109 112 116 103',dark,4))+nose(navy)
  if(n===1){
   bodyArt=body(fur,milky,cream,'#4487d5',collar('#f9fcff','#2965a3')+stroke('M72 128L134 172','#81422b',8),'#649fe6')
   hat=oval(100,26,46,20,'#2d65b5')+rect(62,21,76,20,9,'#4487d5')+
    p('M63 38Q100 34 137 38Q131 54 100 54Q69 54 63 38Z','#263e74')+
    rect(89,17,22,14,3,white)+stroke('M90 19L100 26L110 19','#e9ac37',3)
   extras=tilt(131,159,6,rect(108,144,47,34,8,'#9b572e')+tilt(131,146,-17,rect(112,131,39,24,3,'#fff8dc')+
    stroke('M114 133L131 144L149 133','#e9ac37',2.5))+rect(108,146,47,19,7,'#ca7a3a')+
    rect(127,159,9,10,3,'#ffde7b'))
  }else if(n===2){
   tail=p('M62 116Q48 151 10 170Q52 194 102 166Q140 183 172 172L139 120Z','#de3543')
   bodyArt=body(fur,milky,cream,'#2662cb',p('M78 142Q100 133 122 142Q121 165 100 175Q79 165 78 142Z',yellow)+
    star(100,154,25,'#f44146'),'#468bf1')
   hat=p('M43 42Q58 35 82 37L100 24L118 37Q142 35 157 42L144 53H56Z','#ef4849')+
    rect(85,29,30,28,10,'#ce3041')+star(100,42,25)
   extras=stroke('M67 129Q100 145 133 129','#c72940',10)+both(tilt(53,146,15,rect(40,143,25,10,5,yellow)))
  }else bodyArt=body(fur,milky,milky)
 }
 if(i===29){
  const fur='#a2b6ca',paw='#809bb6',dark='#2d4057'
  legs=feet(paw)
  const ear=circle(36,58,33,paw)+circle(35,52,31,fur)+circle(34,55,22,'#ffc0bb')+
   p('M2 61L8 43L20 46L11 55Z',fur)
  head=both(ear)+rect(39,19,122,115,50,fur)+(n||f.look?'':p('M81 24Q70 18 74 12Q84 10 95 19Q93 10 103 8Q119 8 124 27Z',fur))+
   oval(100,104,33,25,'#e7edf3')+coachEyes(68,73,dark,14,23)+pink(58,92,'#f7abae')+
   grin(dark,.8)+rect(85,65,30,38,15,dark)+oval(94,74,4,5,'#6f859a')
  if(n===1){
   bodyArt=body(fur,paw,'#eef5fd','#b78347',collar('#dae5ae','#fff8c7')+
    both(rect(69,143,20,20,4,'#e1b371')),'#c69759')
   hat=tilt(100,31,4,p('M51 35Q63 5 85 11L100 15L115 11Q137 5 149 35Z','#d8a44d')+rect(54,25,92,13,5,'#996633')+
    p('M20 22Q45 40 100 33Q155 40 180 22Q179 54 144 53Q100 49 56 53Q21 54 20 22Z','#eac470')+
    leaf(134,37,-19,'#51b078')+stroke('M146 41L160 33','#90663a',4))
   extras=both(stroke('M77 130L93 160',dark,4)+rect(81,150,18,25,7,dark)+circle(90,167,6,'#67adaf')+circle(88,165,2,'#c3f6ff'))
  }else if(n===2){
   bodyArt=body(fur,paw,white,'#8272d8',zip('#5a4ca8')+star(83,151,17)+dot(119,158,.95,'#ffec90')+
    both(stroke('M68 132L88 144L100 134','#c7beff',7)),'#9b8aea')
   hat=p('M46 39Q65 -1 120 5Q164 9 174 33Q155 28 139 43Z','#7762d5')+
    stroke('M51 42Q101 27 149 42','#c7beff',14)+circle(173,35,14,'#ffedb6')+
    star(99,21,19)+dot(129,22,.7,'#fff5bc')
   extras=p('M37 130C13 148 30 183 62 175Q78 171 80 153Q52 164 37 130Z','#ffda6e')+
    oval(58,160,12,10,paw)+dot(31,124,.7,'#ffda6e')
  }else{
   bodyArt=body(fur,paw,'#e7edf3')
   if(!f.outfit)extras=stroke('M56 172L42 113','#367b6e',5)+leaf(44,130,-106,'#53b586')+
    leaf(47,142,-85,'#75d691')+leaf(43,121,-39,'#6ccb9b')+oval(55,154,13,11,paw)
  }
 }
 return scope('tailMotion',tail)+legs+scope('breathing',bodyArt+extras+`<g class="headMotion" style="transform-origin:100px 122px">${head+hat+safariExtras(i,f,'head')}</g>`+front)
}

const extendedRoster=[...coastRoster,...woodsRoster,...safariRoster]

function coachEyes(x,y,ink,width=15,height=26){
 const pupil=rect(x-width/2,y-height/2,width,height,width/2,ink)+circle(x-width*.17,y-height*.21,width/5,white)
 return eyes(paired(pupil,100))+eyeReactions(x,y,ink,100)
}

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
