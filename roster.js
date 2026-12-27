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
function coastCoach(i,n=0){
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
  const chest=rect(50,99,100,84,37,tan)+oval(100,146,36,35,cream)
  const ears=both(circle(45,52,21,brown)+circle(45,52,12,'#783d34'))
  const face=rect(29,22,142,107,50,tan)+
   p('M43 89C43 56 79 50 100 76C121 50 157 56 157 89Q157 127 100 127T43 89Z',cream)+
   both(stroke('M42 89L25 86M43 97L27 101',brown,4))+
   coachEyes(67,73,ink,15,22)+smile(100,102,.92,ink)+
   both(oval(89,92,15,12,'#fff1cb')+circle(84,92,1.8,brown)+circle(88,96,1.8,brown))+
   p('M89 84C87 77 113 77 111 84Q109 89 102 93Q100 94 98 93Q91 89 89 84',ink)
  const paws=both(g('rotate(-43 66 145)',rect(52,119,28,49,14,brown)))
  const shell=p('M85 169Q59 151 77 144Q79 133 90 136Q100 124 110 136Q121 133 123 144Q141 151 115 169Z','#ff8b8e')+
   both(stroke('M96 165L88 143','#ffcec5',4))+rect(88,166,24,6,3,'#ed606d')
  const ranger=p('M63 115L100 135L137 115L139 177Q99 193 61 177Z','#4a9664')+
   p('M66 117H134L100 150Z',red)+rect(93,137,14,14,5,'#cc3439')+both(rect(73,154,18,15,3,'#236e58')+circle(82,158,2.6,sun))
  const hat=p('M51 46L65 12Q71 4 85 10Q100 16 115 10Q129 4 135 12L149 46Z','#69ae63')+
   rect(55,31,90,13,4,'#245d4b')+rect(27,39,146,13,6,'#449558')+star(100,33,13,sun)
  const apron=rect(61,117,78,66,21,'#e74446')+rect(75,129,50,50,12,milk)+
   p('M80 143Q86 133 100 141Q114 133 120 143Q112 158 100 147Q88 158 80 143',red)+both(circle(94,162,3,navy))
  const toque=both(circle(72,29,19,milk))+circle(100,24,22,milk)+rect(61,26,78,26,9,milk)+
   both(rect(82,22,6,19,3,'#e0eaf3'))+rect(56,39,88,13,6,'#dbe9f3')
  return feet+transform(tail+chest+(n===1?ranger:n===2?apron:shell)+paws+ears+face+(n===1?hat:n===2?toque:''))
 }
 if(i===9){
  const coat='#293e63',shade='#172c4e',ice='#e1f5ff'
  const tail=p('M123 165Q167 172 176 126Q171 110 177 93Q191 102 188 119Q198 119 199 134Q191 141 184 137Q173 190 110 184Z',coat)
  const fins=p('M57 109Q34 106 13 131Q-4 159 20 153Q43 147 63 129Q70 115 57 109Z',shade)+p('M130 122C108 139 124 174 142 162C152 155 156 137 145 122Q137 115 130 122Z',shade)
  const head=p('M31 83Q31 23 100 23T169 83Q169 119 151 134Q146 179 104 185Q53 188 42 122Q31 111 31 83Z',coat)+
   both(g('rotate(-33 58 56)',oval(58,56,20,10,ice)))+
   p('M39 105Q51 115 74 105Q100 94 126 105Q149 115 161 105Q154 124 137 132Q137 176 100 183Q51 177 50 121Z',milk)+
   both(oval(71,85,13,17,white))+coachEyes(71,86,shade,16,25)+smile(100,112)
  const dorsal=p('M89 27Q99 6 127 6Q123 23 129 37Z',coat)
  const cap=rect(57,26,86,22,6,shade)+p('M59 36Q35 15 64 11Q100 -2 136 11Q165 15 141 36Z',milk)+
   rect(51,36,98,10,5,'#172c4e')+circle(100,26,13,sun)+star(100,26,9,shade)
  const uniform=p('M51 123L100 145L148 123Q151 188 100 187Q53 187 51 123Z',navy)+
   p('M62 125L100 165L138 125L100 136Z',white)+p('M93 135H107L103 141L106 155L100 162L94 155L97 141Z',red)+
   both(circle(78,158,3.6,sun)+circle(82,170,3.6,sun))
  const phones=stroke('M30 78Q30 15 100 15T170 78','#7255e8',14)+both(
   rect(16,64,28,47,13,'#ad88ff')+rect(19,69,15,36,8,'#6e43cc')+rect(22,76,7,22,4,'#49fcdf'))
  const record=circle(100,157,25,'#5d47bd')+circle(100,157,19,navy)+circle(100,157,10,'#55f5d9')+circle(100,157,4,navy)+
   stroke('M94 143Q87 146 86 152','#af8aff',3)
  return transform(tail+(n?'':dorsal)+head+(n===1?uniform+cap:n===2?record+phones:'')+fins)
 }
 if(i===10){
  const coat='#45baeb',shade='#2185c6'
  const tail=p('M118 168Q145 174 165 146Q155 121 170 109Q188 118 181 144Q200 142 198 165Q188 172 176 160Q149 194 112 190Z',shade)
  const fin=p('M66 39Q72 9 109 4Q119 3 114 14Q110 27 122 39Z',n===2?'#ff5389':shade)
  const head=p('M30 100Q30 31 100 31T170 100Q170 131 148 143Q144 187 100 189Q51 187 50 142Q30 131 30 100Z',coat)+
   p('M34 108Q100 77 166 108Q154 139 141 140Q138 185 100 187Q57 182 57 140Q40 132 34 108',milk)+
   both(stroke('M41 86V95M48 83V92',shade,3.7))+coachEyes(70,79,navy,16,24)+
   lips(p('M66 102Q100 107 134 102Q128 131 100 131T66 102',navy)+
    p('M83 126Q100 115 117 126Q100 136 83 126','#ff8d9d')+
    both(p('M74 103L88 104L81 114Z',white)))
  const arms=p('M53 125Q35 121 12 146Q0 162 23 159Q40 157 56 147Z',shade)+
   p('M134 129Q164 129 160 165Q156 176 145 166Q133 155 134 129Z',shade)
  const goggles=both(rect(52,61,36,35,14,'#ffffff24')+stroke('M35 78H51',red,8)+
    stroke('M65 61H76Q89 61 89 75V83Q89 96 76 96H65Q51 96 51 83V75Q51 61 65 61Z','#ff5d54',5))+
    stroke('M90 79Q100 71 110 79',red,5)
  const medal=both(stroke('M69 130L95 157','#3784ed',10))+circle(100,162,17,'#ed922e')+circle(100,160,16,sun)+star(100,160,11,milk)
  const punk=p('M44 57L55 22L74 36L78 13L99 26L121 10L125 33L149 19L155 62Q100 29 44 57Z','#ff5183')+
   p('M53 126L86 137L100 180L114 137L147 126Q154 187 100 189Q49 188 53 126Z','#344368')+
   both(p('M60 129L83 137L96 173L67 150L75 147Z','#58698b')+circle(77,142,3,'#ffe580'))
  return transform(tail+(n===2?'':fin)+head+(n===1?goggles+medal:n===2?punk:'')+arms)
 }
 if(i===11){
  const green='#91d743',dark='#359757',belly='#fff096'
  const shell=oval(100,134,70,52,dark)+oval(100,133,65,48,'#60bd65')+
   both(p('M38 128L49 106L68 119V144L46 147Z',dark)+p('M41 151L63 148L77 168L65 174Q48 167 41 151',dark))
  const feet=both(oval(73,181,21,13,green))
  const body=rect(56,98,88,83,34,green)+oval(100,141,36,38,belly)+
   stroke('M100 142V177M68 149L100 161L132 149M74 133L100 143L126 133','#edc858',4)
  const arms=both(g('rotate(35 53 143)',rect(39,121,28,48,14,green)))
  const head=rect(30,24,140,103,48,green)+p('M33 90Q100 112 167 90Q161 129 100 129T33 90Z','#c0ee6c')+
   both(circle(81,46,5,'#64b94c')+circle(91,40,3,'#64b94c')+oval(56,94,9,5,'#ffab75'))+
   coachEyes(69,77,'#204c41',17,26)+smile(100,100,1.05,'#215745')
  const cap=p('M40 51Q45 9 103 9Q153 9 160 51Z','#377df0')+rect(42,40,119,13,6,'#265aae')+
   rect(84,16,32,21,4,milk)+stroke('M87 20L100 29L113 20','#478cec',3)
  const bag=stroke('M139 114L78 165','#325a99',11)+rect(51,140,53,37,8,'#315fc4')+
   rect(57,133,41,24,4,white)+stroke('M61 136L78 146L94 136','#77a4ee',3)+rect(51,147,53,19,6,'#4998ff')+circle(78,163,4,sun)
  const straw=p('M54 45Q58 8 78 8H122Q143 8 146 45Z','#f9bc4c')+rect(55,26,90,11,5,red)+
   rect(19,35,162,14,7,'#ffdc78')+blossom(139,33,14,milk)
  const flower=stroke('M100 158V142','#319764',5)+blossom(99,140,16,'#fa528d')+
   p('M80 155H120L116 176Q115 181 108 181H92Q85 181 84 176Z','#cc623f')+rect(77,153,46,10,5,'#ff9268')
  return feet+transform(shell+body+arms+head+(n===1?cap+bag:n===2?straw+flower:''))
 }
 if(i===12){
  const violet='#7a89f1',dark='#5765ce',aqua='#38c6f1'
  const tail=p('M105 166Q158 171 162 130Q140 112 149 86Q172 91 175 113Q181 96 196 97Q204 120 180 133Q168 187 103 188Z',dark)
  const whale=p('M13 114C13 66 40 36 91 36C142 36 160 69 160 112Q161 159 178 158Q148 189 95 189Q13 189 13 114Z',violet)
  const chin=p('M15 136Q101 110 161 151L165 169Q139 189 95 189Q29 189 15 136Z','#e1f2ff')+
   stroke('M52 144L57 163M73 139L76 171M94 139V174M114 143L112 170','#b2d8f6',5)
  const face=g('translate(-11 0)',coachEyes(63,92,navy,17,26)+smile(100,115)+both(oval(52,108,9,5,'#ffa6a7')))
  const spout=stroke('M90 36Q87 16 68 16M90 36Q93 16 112 16',aqua,10)+circle(66,16,9,aqua)+
   circle(115,16,9,aqua)+circle(48,28,5,aqua)+circle(135,29,5,aqua)
  const fin=p('M122 134Q137 122 157 137Q173 154 164 170Q144 173 123 151Q116 141 122 134','#494fae')
  const slicker=p('M35 63Q44 13 70 13H111Q135 13 143 63Z','#ffca36')+rect(22,55,137,14,7,'#f89d13')+
   p('M16 137Q74 154 92 133Q119 146 160 139Q150 190 95 190Q28 190 16 137Z','#ffbd1a')+
   p('M20 131L93 136L69 157ZM92 136L143 130L112 157Z','#ffe589')+circle(92,153,4,navy)+circle(92,169,4,navy)
  const night=p('M23 70Q47 -6 152 19L174 40Q178 50 166 46L145 36L155 68Q90 41 23 70Z','#3d429e')+
   stroke('M24 66Q85 41 152 65','#c3ceff',13)+circle(172,43,12,sun)+star(75,35,14,sun)+star(108,29,9,milk)+
   stroke('M26 136Q69 177 139 144','#474fa5',17)+star(90,155,14,sun)
  return transform(tail+whale+chin+face+(n===1?slicker:n===2?night:spout)+fin)
 }
 if(i===13){
  const violet='#b271f4',shade='#8451cf',purple='#492e79'
  const legs=both(p('M95 114Q64 126 46 167C41 185 65 198 75 181L100 142Z',shade)+
   p('M68 113Q36 116 20 141Q8 164 36 165L66 156Z',shade)+
   stroke('M64 138Q37 184 15 155',violet,22)+circle(18,160,5,'#ffacd5')+circle(27,167,4,'#ffacd5')+
   p('M74 124Q55 145 68 177Q80 206 97 184L100 131Z',violet))
  const head=rect(25,20,150,125,60,violet)+oval(67,45,11,6,'#d9a9ff')+circle(84,39,4,'#d9a9ff')+
   both(oval(52,99,10,5,'#ff9ac5'))+coachEyes(65,79,purple,16,25)+lips(circle(100,106,14,'#f49ccf')+oval(100,105,7,8,purple))
  const beret=g('rotate(-13 88 33)',rect(84,4,12,18,6,'#c4394a')+oval(91,33,59,20,'#fb474f')+rect(45,42,95,12,6,'#cb3646'))
  const brush=g('rotate(28 158 151)',rect(155,119,10,67,5,'#e5a43d')+rect(153,113,14,20,3,milk)+
   p('M160 94Q182 124 160 124Q138 124 160 94',navy)+p('M160 94L170 111Q157 117 150 111Z','#3acdf0'))
  const palette=g('rotate(-12 73 156)',oval(73,156,32,21,'#ffe19a')+circle(57,151,6,red)+circle(74,147,6,'#4ca0eb')+
   circle(90,154,6,'#55b550')+circle(68,164,6,'#a66a4a'))
  const crown=p('M63 44L55 11L82 25L100 5L118 25L145 11L137 44Z',sun)+rect(61,37,78,10,5,'#f59614')+
   circle(100,32,10,red)+circle(97,29,3,milk)
  const velvet=p('M51 125Q50 165 21 180Q68 189 100 148Q132 189 179 180Q150 165 149 125Z','#c62d62')+
   stroke('M49 127Q100 160 151 127',milk,12)+circle(100,143,12,sun)+circle(100,143,7,'#c93870')
  return transform(legs+head+(n===1?beret+palette+brush:n===2?crown+velvet:''))
 }
 if(i===14){
  const coral='#ff5948',dark='#cf374c'
  const legs=both(stroke('M55 159L31 160L22 175M73 168L53 178L50 187M85 171L78 188',dark,13))
  const claws=both(stroke('M51 145Q20 146 18 117',dark,11)+
   p('M28 70C14 68 1 80 1 98Q1 119 20 119Q39 118 33 93Q30 84 26 89L20 99Q13 86 28 74Q31 71 28 70Z',coral))
  const face=rect(35,50,130,127,52,coral)+oval(100,145,44,27,'#ff8770')+
   both(circle(69,78,28,coral)+circle(69,78,21,milk)+oval(57,110,9,5,'#ffbd8f'))+
   coachEyes(69,79,navy,17,27)+smile(100,115,1.1)
  const fiesta=p('M56 46L70 15Q77 7 100 7Q123 7 130 15L144 46Z','#ffbe24')+
   rect(61,26,78,11,5,'#069f92')+p('M22 32Q100 48 178 32Q183 61 100 61T22 32Z','#ffce42')+
   stroke('M40 43L53 53L67 45L82 55L100 46L118 55L133 45L147 53L160 43',dark,4.5)
  const poncho=p('M41 135Q100 150 159 135L166 166L100 186L34 166Z','#039e9c')+
   stroke('M44 159L100 175L156 159','#ffcf4e',7)+stroke('M44 147L100 161L156 147','#fa6962',5)
  const cap=rect(96,10,10,20,5,'#71412e')+p('M40 54Q47 18 100 18Q153 18 160 54Z','#c88b51')+
   stroke('M80 25L77 47M102 22V48M124 25L127 47M58 36H142','#8e5c37',5)+
   rect(26,45,148,14,7,'#775039')
  const detective=p('M47 125L100 144L153 125L157 166Q100 193 43 166Z','#bd8147')+
   both(p('M40 121L85 139L100 172L58 147L66 142Z','#ffcc86'))+circle(100,150,5,navy)+
   stroke('M146 101L169 127','#603a35',10)+circle(131,79,27,'#aff5ff3d')+
   '<circle cx="131" cy="79" r="27" stroke="#865334" stroke-width="6"/>'+stroke('M114 74L121 64',white,4)
  return legs+transform(claws+face+(n===1?fiesta+poncho:n===2?cap+detective:''))
 }
 if(i===15){
  const coat='#39385a',ice='#fffbef'
  const feet=both(oval(75,184,22,10,'#f79721'))
  const torso=rect(52,99,95,84,40,coat)+oval(97,141,42,39,ice)
  const wings=both(g('rotate(30 51 145)',rect(38,115,26,57,13,coat)))
  const head=p('M28 77Q28 19 95 19Q167 19 167 82Q167 130 105 130Q28 130 28 77Z',coat)+
   (n?'':p('M101 29L84 7Q112 7 124 23L136 15L132 34Z',coat))+
   p('M43 81C45 48 70 38 92 51Q110 38 138 54Q170 83 137 117Q116 132 82 121Q43 115 43 81Z',ice)+
   both(p('M62 62Q69 46 76 62V90L69 97L62 89Z','#b3c4dc'))+
   coachEyes(69,75,coat,15,23)+oval(53,94,9,6,'#ffa079')+
   lips(p('M77 98Q113 69 150 106Q116 116 95 120Q84 115 77 98Z','#ff6c30')+
    p('M77 98Q93 82 109 86Q117 101 116 115L95 120Q80 111 77 98','#ffbe22')+
    p('M79 98Q88 88 100 88L105 114L95 120Q83 111 79 98',coat)+
    stroke('M107 106Q123 109 143 106','#cb3c26',3))
  const flight=p('M29 67Q29 9 98 9Q165 9 168 66H151L145 49H51L45 67Z','#975338')+
   both(rect(51,21,44,30,14,'#e5af6e')+rect(56,25,34,22,11,'#73d5f5')+
   p('M60 43L73 25H82L66 47Z','#dcf9ff')+rect(23,53,18,38,8,'#643936'))+
   rect(94,31,12,8,3,'#f0bf83')
  const silk=p('M128 129Q165 139 189 112L180 133L193 142Q168 157 125 142Z',red)+
   stroke('M61 125Q100 145 138 125','#e13940',16)+rect(121,121,21,24,9,'#ff6566')
  const uniform=rect(58,116,78,58,20,milk)+[69,89,109,129].map(x=>rect(x,125,7,46,3,'#ff8e83')).join('')+
   both(p('M99 139Q72 119 76 141Q74 159 99 142Z','#da3449'))+circle(100,140,7,red)
  const paper=g('rotate(-7 100 33)',p('M50 36L45 8L100 16L155 8L150 36Z',milk)+
   rect(46,27,108,12,4,'#cee8ef')+rect(46,31,108,5,2,red))
  return feet+transform(torso+(n===2?uniform:'')+wings+head+(n===1?flight+silk:n===2?paper:''))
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
function woodsCoach(i,n=0){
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
 const paws=(fur,pad,sleeve=fur)=>{
  const up=stroke('M71 135Q37 149 20 118',fur,23)+stroke('M65 135Q58 138 49 137',sleeve,24)+circle(20,116,16,fur)
  const dots=pad?oval(20,120,7,5,pad)+circle(12,112,2.7,pad)+circle(20,109,2.7,pad)+circle(28,112,2.7,pad):''
  return wavePaw(up+dots)+stroke('M131 132Q146 144 144 161',fur,24)+stroke('M132 132Q141 140 142 147',sleeve,25)
 }
 const shape='M63 111Q50 132 54 158Q57 184 100 184T146 158Q150 132 137 111Z'
 const body=(fur,bib,coat='')=>p(shape,fur)+trimmed(shape,(bib?oval(100,143,32,35,bib):'')+coat+p('M46 162Q100 193 154 162V190H46Z','#54194116'))
 const coat=c=>rect(49,109,102,78,20,c)
 let back='',legs='',torso='',arms='',accessory='',head='',hat=''
 if(i===16){
  const fur='#fa652c',boots='#692f3c',orange='#ff8540'
  const tail='M109 168Q159 170 157 127Q155 93 194 90Q185 96 193 119Q209 181 122 182Z'
  back=scope('tailMotion',p(tail,fur)+trimmed(tail,p('M146 112L170 123L172 115L190 126L201 114V79H151',cream)))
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
   accessory=stroke('M133 119L70 168','#683844',11)+rect(53,146,45,30,8,'#974c28')+
    rect(53,142,45,20,8,'#ffac48')+rect(72,155,8,11,3,cream)+rect(119,144,17,6,3,white)
  }else if(n===2){
   hat=p('M58 31Q60 10 91 4Q119 -1 146 20L126 22L135 40Z','#543aba')+
    p('M58 33Q74 5 103 5L126 35Z','#8868ed')+oval(96,34,54,10,'#6849d9')+
    star(96,24,1.48,'#ffda4e')+circle(145,19,6,'#ffcc40')
   accessory=p('M54 122Q68 145 100 141Q132 145 146 122L151 160Q124 160 100 146Q76 160 49 160Z','#44299d')+
    circle(100,141,11,'#ffcd4c')+circle(100,141,6,'#6df6f6')+star(77,162,.72,cream)+star(113,169,.7,'#ffde5e')
  }
 }else if(i===17){
  const fur='#8595b1',mask='#38445f',light='#e4edfa',suit=[fur,'#e8ae69','#9255f5'][n]
  const tail='M119 159Q152 162 158 126C163 99 200 106 196 133Q191 181 119 182Z'
  back=scope('tailMotion',p(tail,mask)+trimmed(tail,stroke('M151 131L191 150M133 149L167 177M112 150L131 188',fur,13)))
  legs=feet(mask);arms=paws(mask,'#c290aa',suit);torso=body(fur,light,n?coat(suit):'')
  const ear=p('M34 59Q16 4 42 12Q64 17 78 43Z',light)+p('M39 56Q25 13 46 22L63 41Z',mask)
  head=pair(ear)+p('M24 87Q31 31 86 26L78 17Q96 15 106 24L111 13Q119 13 123 29Q169 39 176 87Q191 131 100 135Q9 131 24 87Z',fur)+
   p('M25 83Q69 60 100 80Q131 60 175 83Q191 131 100 135Q9 131 25 83',light)+
   pair(p('M24 77Q62 38 93 67Q91 106 56 106Q36 105 24 90Z',mask)+
    stroke('M52 56Q62 49 74 53',light,7)+oval(67,79,14,17,white))+
   coachEyes(67,79,'#242638',15,24)+oval(100,108,27,21,'#fffdf7')+lipsAt(115,.78,mask)+nose(100,mask)+blush(50,112)
  if(n===1){
   hat=p('M46 35Q55 8 97 9Q140 8 149 37Z','#ad633f')+
    p('M70 35Q71 9 98 9T125 35Z','#df9850')+
    oval(98,9,9,5,'#8c5138')+p('M47 33Q100 25 149 33L162 45Q135 38 99 47Q63 38 34 45Z','#f1bd79')+
    stroke('M57 33L77 42M88 32L103 43M119 31L136 40','#ca8347',5)
   accessory=pair(p('M62 125L96 157L91 131Z','#985134'))+rect(95,138,10,38,4,'#b87042')+
    stroke('M86 155L69 174','#704038',9)+circle(94,149,17,'#71402d')+circle(94,149,13,'#8ae2f8')+stroke('M86 151Q85 143 93 141',white,4)
  }else if(n===2){
   hat=stroke('M25 78C14 -8 186 -8 175 78','#552ec1',13)+stroke('M25 70C20 -6 180 -6 175 70','#ab76ff',8)+
    pair(rect(14,55,25,45,12,'#5b36c9')+rect(14,56,20,38,10,'#b492ff')+rect(21,67,6,17,3,'#63ffe3'))
   accessory=stroke('M81 133L85 151M119 133L115 151',white,4)+rect(73,157,54,16,8,'#6535c5')+
    [0,1,2,3,4].map(k=>{const h=[10,20,29,17,11][k];return rect(83+k*7,154-h/2,5,h,2.5,'#6affdb')}).join('')
  }
 }else if(i===18){
  const fur='#fff7fa',rose='#ffa5ba',petal='#f58fb3',suit=[fur,'#7ecc69','#f869a0'][n]
  const ear=g('rotate(-12 66 64)',rect(45,3,39,73,20,fur)+rect(54,13,21,55,11,rose))
  legs=feet('#f7cede');arms=paws(fur,rose,suit)
  torso=body('#f6d8e2',white,n?coat(suit):'')
  head=pair(ear)+p('M30 103Q26 42 100 42T170 103Q174 144 100 144T30 103','#facfdf')+
   p('M30 99Q26 42 100 42T170 99Q174 139 100 139T30 99',fur)+coachEyes(69,91,'#5a3b53')+blush(54,109)+
   lipsAt(120,.83,'#633749')+rect(94,115,12,9,2,white)+pair(oval(91,111,10,7,'#fbe1ea'))+
   p('M92 105Q92 98 100 103Q108 98 108 105Q108 109 100 113Q92 109 92 105','#fc738f')
  if(n===1){
   hat=p('M52 52L63 36Q71 26 100 26T137 36L148 52Z','#f2b448')+
    p('M55 42Q100 37 145 42V54H55Z',leaf)+oval(100,56,63,10,'#ffda75')+flower(138,44,'#fff8de',.87)
   accessory=pair(stroke('M70 127L82 157','#417bcd',10))+rect(68,144,64,35,11,'#479cf1')+
    pair(circle(81,151,3.5,'#ffffa1'))+p('M88 158Q94 152 111 158L100 175Q97 178 88 158','#ff8235')+
    stroke('M100 155L96 148M100 155L105 147','#85ed65',5)
  }else if(n===2){
   hat=p('M38 64Q51 40 80 45Q102 24 119 45Q145 40 163 64Q135 55 103 56Q70 55 38 64',leaf)+
    flower(60,54,'#ff99b3')+flower(100,45,'#ff638b',1.3)+flower(140,54,'#ff99b3')
   accessory=p('M69 147Q55 157 46 177Q55 191 77 181Q100 194 123 181Q145 191 154 177Q145 157 131 147Z',petal)+
    pair(p('M100 146Q64 124 75 161Q79 169 100 152Z','#d52d6c'))+circle(100,148,8,'#ffc7cf')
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
   hat=pair(stroke('M84 36Q79 19 65 14',coffee,5)+circle(65,14,10,'#ffca32'))+
    p('M35 48Q47 19 100 19T165 48Q100 30 35 48','#ffda27')+star(101,33,1.1,white)
   torso=body(fur,null,coat('#ffda2a')+stroke('M52 139Q100 149 148 139M54 160Q100 170 146 160',coffee,11))
  }else if(n===2){
   hat=g('rotate(-7 100 30)',circle(71,22,17,'#f2f7ff')+circle(100,23,21,white)+circle(128,23,16,'#f9fcff')+
    rect(65,22,70,20,4,white)+rect(63,34,74,12,5,'#d4e5ee')+rect(63,32,74,10,5,white))
   accessory=p('M59 123Q98 143 141 123Q138 146 109 147L119 156L105 154L100 163L94 146Q64 146 59 123','#ee4455')+
    pair(circle(84,155,4,coffee)+circle(84,169,4,coffee))
  }
 }else if(i===20){
  const moss='#1db67a',green='#71e563',lime='#cdffa0',suit=[moss,'#b158eb','#ffcf2e'][n]
  legs=pair(oval(61,176,23,17,moss)+oval(66,187,23,8,green)+circle(45,187,7,green))
  arms=paws(green,null,suit)
  torso=body(moss,lime,n?coat(suit):'')
  head=rect(21,49,158,86,42,moss)+rect(21,47,158,83,41,green)+
   pair(circle(63,59,34,green)+circle(63,58,24,'#fcfff0'))+coachEyes(63,59,'#153c40',18,30)+
   p('M32 115Q42 136 100 135Q158 136 168 115C147 100 53 100 32 115',lime)+
   pair(circle(94,85,2.8,'#29b574'))+blush(46,91,'#ff9987')+
   lips(g('translate(100 101)',p('M-26 -5Q0 3 26 -5Q30 -6 29 -3Q23 17 0 17T-29 -3Q-30 -6 -26 -5','#264148')+
    p('M-15 14Q0 0 15 14Q0 21 -15 14','#ff7289')))
  if(n===1){
   back=p('M56 124Q24 161 24 188H176Q176 149 144 124Z','#7f39ac')
   hat=p('M79 45L74 13L91 23L100 7L109 23L126 13L121 45Z','#ffcd39')+
    rect(77,38,46,10,5,'#ffa823')+circle(74,13,5,'#ffcf4c')+circle(100,8,5,'#ffcf4c')+circle(126,13,5,'#ffcf4c')+
    p('M100 24L107 32L100 40L93 32Z','#fa5984')
   accessory=pair(stroke('M60 129Q68 143 100 145','#fff8df',15))+circle(100,145,11,'#ffc044')+circle(100,145,7,'#eb4b8c')+
    circle(100,166,4,'#ffda50')
  }else if(n===2){
   back=rect(14,24,172,120,57,'#f6a42f')
   hat=p('M14 66Q14 5 100 5T186 66Q173 58 159 45Q143 30 116 33Q100 36 84 33Q56 30 41 45Q27 58 14 66','#ffd22b')+
    p('M13 42Q100 3 187 42Q194 47 189 51Q100 21 11 51Q6 47 13 42','#ffe368')+stroke('M30 44Q100 23 170 44','#f9ad25',5)
   accessory=stroke('M100 136V180','#ef933b',4)+pair(rect(62,152,24,17,6,'#f89935')+rect(62,151,24,7,3,'#ffe888'))+
    circle(100,147,5,'#fff6bf')
  }
 }else if(i===21){
  const yellow='#ffda39',orange='#ff9229',sun='#ffb521',suit=[yellow,'#975034','#ff615b'][n]
  legs=pair(p('M87 175Q96 194 83 194H46Q37 192 45 184Q51 178 68 177L70 170Z',orange))
  arms=wavePaw(p('M66 126Q44 132 23 108Q7 97 8 117Q9 127 17 133Q21 151 53 150Q69 149 66 126',yellow))+
   p('M138 127C171 123 184 143 184 159Q183 166 172 164Q145 165 133 146',sun)
  torso=body(sun,'#fff8c3',n?coat(suit):'')
  head=p('M24 92Q24 30 91 24Q72 6 84 6Q98 8 102 20Q112 1 122 8Q127 12 116 25Q176 32 176 92Q176 135 100 135T24 92',yellow)+
   coachEyes(66,73,'#412935',16,29)+blush(48,91,'#ff9b57')+
   lips(p('M67 102Q67 121 100 121T133 102','#f27424')+
    p('M69 97Q100 79 131 97Q151 107 132 111Q100 106 68 111Q49 107 69 97',orange)+
    stroke('M77 98Q82 95 89 95','#ffbd44',4))
  if(n===1){
   const glass=rect(52,15,43,34,15,'#814329')+rect(55,17,37,28,13,'#ffd59a')+rect(59,21,29,20,10,'#2c6996')+
    stroke('M66 32L71 27','#7cdbfc',4)
   hat=p('M26 76Q26 18 99 18Q174 18 174 76Q154 45 100 45Q46 45 26 76','#9b5637')+
    stroke('M40 46Q100 18 160 46','#6a3426',9)+pair(glass)
   accessory=stroke('M100 140V182','#663223',4)+pair(p('M64 128L91 132L98 165L72 146Z',cream))+
    p('M66 128Q81 139 137 127Q138 144 101 145Q62 145 66 128','#e8414a')+stroke('M99 139Q90 153 81 154','#ff5a52',12)
  }else if(n===2){
   hat=p('M37 48Q45 16 99 16T163 48Z','#fa4347')+p('M27 51Q100 22 173 51Q174 58 165 57Q100 48 35 57Q26 58 27 51','#ea3540')+
    rect(90,24,20,7,2,white)+rect(96.5,18,7,19,2,white)
   accessory=stroke('M38 149C28 180 172 180 162 149','#d8394c',27)+stroke('M38 145C28 176 172 176 162 145','#ff5451',24)+
    pair(p('M55 144Q64 149 77 149L72 173Q57 171 43 165Z',white))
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
   accessory=stroke('M65 129Q100 146 135 129','#da3545',13)+
    circle(100,148,15,'#ffb62b')+circle(100,146,13,'#ffda39')+stroke('M100 151V160','#cf782b',3)+circle(100,150,4,'#9b552d')
  }else if(n===2){
   hat=pair(stroke('M51 64Q51 32 92 31','#298e64',6)+flower(58,44,'#fd8baa',1.02)+flower(78,32,'#fff5db',.82))+
    flower(100,29,'#c396ff',1.12)
   accessory=pair(p('M100 142Q91 157 68 157L61 123Q91 121 100 142','#f2c3fc'))+
    flower(100,145,'#ff9caf',.8)+circle(100,165,3.4,'#ffe799')
  }
 }
 return back+legs+scope('breathing',arms+torso+accessory+`<g class="headMotion" style="transform-origin:100px 122px">${head+hat}</g>`)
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
function safariCoach(i,n=0){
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
 const trunkShape='M64 101Q50 128 51 151Q51 183 100 183Q149 183 149 151Q150 128 136 101Z'
 const body=(fur,paw,bib,coat='',detail='',sleeve=coat)=>{
  const back=p(trunkShape,coat||fur)
  const chest=trimmed(trunkShape,(coat?detail:oval(100,152,33,30,bib))+p('M48 162Q100 186 152 162V190H48Z','#33295514'))
  const arm=stroke('M65 130Q49 142 53 157',paw,22)+(sleeve?stroke('M65 130Q57 137 55 144',sleeve,25):'')
  return back+chest+both(arm)
 }
 const feet=(color,pads='')=>both(rect(61,165,34,29,13,color)+(pads?oval(77,186,15,8,pads):''))
 const headShape='M28 86C28 39 56 20 100 20S172 39 172 86Q172 134 100 134T28 86Z'
 const patches=color=>p('M28 84Q44 91 68 88Q100 68 132 88Q156 91 172 84Q172 134 100 134T28 84Z',color)
 const stripes=(color)=>both(
  p('M25 70Q47 72 50 82Q38 85 26 81M26 91Q41 90 47 94Q42 101 26 101Z',color)+
  p('M69 18L85 18Q85 42 79 46Q72 42 69 18Z',color))+
  p('M91 16H109Q107 49 100 53Q93 49 91 16Z',color)
 let legs='',tail='',bodyArt='',head='',hat='',extras=''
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
   extras=tilt(54,151,-12,rect(47,114,13,67,6,'#acd64a')+
    stroke('M47 139H60M47 158H60','#73aa38',4)+leaf(52,130,-107,'#4eac48')+
    leaf(56,127,-72,'#8acd47')+oval(58,152,14,10,charcoal))
  }else if(n===2){
   bodyArt=body(fur,charcoal,fur,'#fffdf8',stroke('M108 130V182','#d7e1e6',4)+
    [151,166].map(y=>both(circle(90,y,3,charcoal))).join(''),'#dee8ee')
   extras=stroke('M70 131Q100 146 130 131','#ec5149',10)+
    p('M99 139L90 151L100 158L107 143L117 152L121 142Z','#df413d')
   hat=tilt(100,27,4,rect(58,14,84,36,10,'#dbeaf2')+
    rect(59,13,82,32,9,white)+both(circle(68,23,18,white))+circle(100,23,21,white)+
    both(stroke('M83 22L85 32','#dee8eb',4))+rect(58,38,84,5,2,'#ff7163'))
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
   bodyArt=body(fur,fur,cream,robe,p('M71 122L100 180L129 122Z','#df5264')+
    both(stroke('M74 132L93 180','#ffc14b',5)),'#ce4270')
   extras=stroke('M67 139Q100 162 133 139',white,13)+circle(100,150,10,yellow)+circle(100,150,6,'#15bfa7')
   hat=tilt(100,32,-5,p('M66 9L85 22L100 5L115 22L134 9L129 41H71Z',yellow)+
    [66,100,134].map((x,j)=>circle(x,j===1?6:10,4,'#ffde67')).join('')+
    rect(69,34,62,9,4,'#ffec8e')+p('M100 18L108 28L100 38L92 28Z','#00bca7'))
  }else if(n===2){
   bodyArt=body(fur,fur,cream,'#2d406a',p('M74 124L100 170L126 124Z',white)+
    both(p('M62 132L88 137L100 172L72 152L81 150Z','#5875a0')),'#42618b')
   extras=tie('#ef4e56','#b3303a')
   hat=tilt(100,30,8,rect(60,5,80,39,14,navy)+rect(60,25,80,12,2,'#ee5254')+
    rect(43,34,114,11,6,'#3b4d68')+p('M126 30Q126 8 148 5Q145 30 126 30Z','#6dd1d0'))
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
   hat=stroke('M36 53Q100 36 164 53','#ed4747',15)+stroke('M36 53Q100 36 164 53',white,5)
   extras=both(tilt(53,145,15,rect(40,141,26,10,5,white)))
  }else if(n===2){
   bodyArt=body(fur,fur,cream,'#2967ac',zip('#132e60')+both(stroke('M76 156L81 165','#a2f7f2',5)),'#21bdbc')
   extras=stroke('M66 131Q100 143 134 131','#46e6d9',12)+stroke('M68 130Q100 141 132 130','#148eb1',4)
   hat=stroke('M41 37H159','#283e70',12)+rect(48,16,104,35,15,'#e1fbff')+
    rect(54,21,92,25,11,'#4369b1')+rect(59,24,82,16,8,'#45d6f1')+
    stroke('M75 27L68 35M87 27L80 35','#c2faff',5)+p('M89 47Q100 31 111 47V52H89Z','#ffe8bd')
  }else bodyArt=body(fur,fur,cream)
 }

 if(i===26){
  const fur='#86aeea',paw='#648dd3',dark='#324981'
  legs=feet(paw,'#b6d9f8')
  const ears=both(oval(41,81,39,52,paw)+oval(38,78,35,48,fur)+oval(36,80,25,35,'#bcb6e9'))
  head=ears+rect(40,18,120,116,53,fur)+
   p('M92 25Q79 17 81 9Q94 8 99 17Q106 6 120 10Q115 23 104 27Z',paw)+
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
   extras=both(g('translate(18 30)',p('M0 -11C-4 -4 -10 5 0 7C10 5 4 -4 0 -11','#54c1ff')))
  }else if(n===2){
   const violet='#884ac6'
   bodyArt=body(fur,paw,white,violet,stroke('M63 140Q100 188 137 140',yellow,8)+
    circle(100,165,10,'#ffbd3f')+circle(100,165,6,'#52eee1'),'#b473db')
   hat=rect(50,14,100,39,20,'#e44685')+p('M61 29Q93 30 121 13Q89 11 61 29Z','#ff8a9a')+
    stroke('M53 40Q100 61 147 40','#ffd455',6)+
    p('M100 42Q87 18 120 2Q136 26 100 42Z','#00a999')+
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
   bodyArt=body(fur,fur,cream,'#4579c1',both(stroke('M81 126L88 154','#fbf0dd',7))+rect(77,141,46,27,7,'#72a4eb')+
    both(circle(85,147,3,yellow)),cream)
   hat=tilt(100,29,-9,oval(97,27,46,20,'#e8434e')+rect(62,34,70,12,6,'#bc3142')+
    stroke('M93 11L90 5','#9b3647',7)+oval(116,19,9,4,'#ff7272'))
   extras=tilt(52,154,-16,oval(52,154,23,17,'#edbc77')+circle(38,154,5,'#45b6db')+
    circle(47,146,5,'#ef5154')+circle(59,146,5,'#fff17c')+oval(68,161,8,7,fur))
  }else if(n===2){
   const sea='#235584'
   bodyArt=body(fur,fur,cream,sea,both(stroke('M78 128L87 178',white,5))+
     p('M87 155Q102 139 110 153L119 147V164L110 159Q102 171 87 155Z','#5cd5e3')+circle(95,154,2,sea),'#62abcd')
   hat=stroke('M31 48Q100 27 169 48','#f7f6ec',14)+
    stroke('M31 48Q100 27 169 48',sea,4)+
    p('M155 42Q164 17 183 24L166 42Q193 35 190 56L159 48Z','#e9f7ff')+circle(161,44,8,'#79c8ee')
  }else{
   bodyArt=body(fur,fur,cream)
   extras=stroke('M67 128Q100 142 133 128','#35a79a',10)+circle(100,139,9,yellow)+circle(100,141,2.5,'#b57128')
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
   extras=tilt(131,159,6,rect(108,144,47,34,8,'#9b572e')+rect(108,142,47,23,7,'#ca7a3a')+
    rect(127,159,9,10,3,'#ffde7b'))
  }else if(n===2){
   tail=p('M62 116Q48 151 10 170Q52 194 102 166Q140 183 172 172L139 120Z','#de3543')
   bodyArt=body(fur,milky,cream,'#2662cb',p('M76 138H124L100 174Z',yellow)+
    p('M87 143H113L100 161Z','#fb4644'),'#468bf1')
   hat=p('M48 42L91 37L100 16L109 37L152 42L140 54L100 51L60 54Z','#ef4849')+
    star(100,40,24)
   extras=stroke('M67 129Q100 139 133 129','#c72940',10)+both(rect(40,143,25,10,5,yellow))
  }else bodyArt=body(fur,milky,milky)
 }
 if(i===29){
  const fur='#a2b6ca',paw='#809bb6',dark='#2d4057'
  legs=feet(paw)
  const ear=circle(36,58,33,paw)+circle(35,52,31,fur)+circle(34,55,22,'#ffc0bb')+
   p('M2 61L8 43L20 46L11 55Z',fur)
  head=both(ear)+rect(39,19,122,115,50,fur)+p('M81 24Q70 18 74 12Q84 10 95 19Q93 10 103 8Q119 8 124 27Z',fur)+
   oval(100,104,33,25,'#e7edf3')+coachEyes(68,73,dark,14,23)+pink(58,92,'#f7abae')+
   grin(dark,.8)+rect(85,65,30,38,15,dark)+oval(94,74,4,5,'#6f859a')
  if(n===1){
   bodyArt=body(fur,paw,'#eef5fd','#b78347',collar('#dae5ae','#fff8c7')+
    both(rect(69,143,20,20,4,'#e1b371')),'#c69759')
   hat=tilt(100,31,5,p('M51 31Q63 -4 85 7L100 11L115 7Q137 -4 149 31Z','#d8a44d')+rect(54,21,92,13,5,'#996633')+
    p('M20 19Q45 36 100 29Q155 36 180 19Q179 50 144 49Q100 45 56 49Q21 50 20 19Z','#eac470')+
    stroke('M146 35L160 27','#90663a',4))
   extras=both(stroke('M77 130L93 160',dark,4)+rect(81,150,18,25,7,dark)+circle(90,167,6,'#67adaf'))
  }else if(n===2){
   bodyArt=body(fur,paw,white,'#8272d8',zip('#5a4ca8')+star(83,151,17)+dot(119,158,.95,'#ffec90'),'#9b8aea')
   hat=p('M46 39Q65 -1 120 5Q164 9 174 33Q155 28 139 43Z','#7762d5')+
    stroke('M51 42Q101 27 149 42','#c7beff',14)+circle(173,35,14,'#ffedb6')+
    star(99,21,19)+dot(129,22,.7,'#fff5bc')
  }else{
   bodyArt=body(fur,paw,'#e7edf3')
   extras=stroke('M56 172L42 113','#367b6e',5)+leaf(44,130,-106,'#53b586')+
    leaf(47,142,-85,'#75d691')+leaf(43,121,-39,'#6ccb9b')+oval(55,154,13,11,paw)
  }
 }
 return scope('tailMotion',tail)+legs+scope('breathing',bodyArt+extras+`<g class="headMotion" style="transform-origin:100px 122px">${head+hat}</g>`)
}

const extendedRoster=[...coastRoster,...woodsRoster,...safariRoster]

function coachEyes(x,y,ink,width=15,height=26){
 const pupil=rect(x-width/2,y-height/2,width,height,width/2,ink)+circle(x-width*.17,y-height*.21,width/5,white)
 return eyes(paired(pupil,100))+eyeReactions(x,y,ink,100)
}

function rosterArt(i,n=0){
 if(i<16)return scope('guestMotion',coastCoach(i,n))
 return i<23?woodsCoach(i,n):safariCoach(i,n)
}

function coachPortrait(i,style=0){
 const id='portrait'+(++clipCount)
 const crop=circle(60,60,60,white)
 // Blue's face sits left of center to make space for the tail.
 const framing=i===12?'translate(5 7) scale(.6)':'translate(-2 11) scale(.62)'
 return svg(`<defs><clipPath id="${id}">${crop}</clipPath></defs><g clip-path="url(#${id})">`+
  circle(60,60,60,'#9fdae5')+g(framing,rosterArt(i,style))+'</g>','0 0 120 120','avatar')
}
