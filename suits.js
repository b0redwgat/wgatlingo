// Center each guest's face on the hood's eye line, leaving room for the muzzle.
// Each row gives the eye center, half the pupil distance and vertical scale.
const suitAnchors=[
 [100,76,25,.95],[100,84,34,.79],[100,87,31,.81],
 [100,73,33,.82],[100,86,29,.82],[100,79,30,.77],[100,77,31,.78],
 [89,92,37,.72],[100,79,35,.77],[100,79,31,.8],[100,75,31,.79],
 [100,76,32,.82],[100,79,33,.82],[100,91,31,.87],[100,80,32,.82],
 [100,59,37,.76],[100,73,34,.8],[100,86,32,.79],[100,75,32,.84],
 [100,75,27,.9],[100,76,33,.82],[100,76,28,.85],[100,74,33,.86],
 [100,78,33,.82],[100,73,32,.87]
]
function suitGuest(i,specs){
 const [x,y,gap,h]=suitAnchors[i-5]
 const tones=['#28548b','#ffbacd','#d9ceff','#e6a568','#213559','#4ab9ef','#85d74b','#7c91f2','#af7cf2','#ff624e','#3f3a5b',
  '#f98937','#8593ac','#fff4f9','#e99b57','#6cd75c','#ffdd44','#f2ad70','#fffefa','#ffbd49','#fe913d','#91b4ea','#ff8a3e','#fff4d8','#acbfd0']
 const base=i<8?g(['translate(31 7) scale(1.15)','translate(10 -4) scale(1.5)','translate(10 13) scale(1.5)'][i-5],
  [penguinHead,axolotlHead,ghostHead][i-5]()):rosterArt(i,0,{hood:true})
 const face=g('translate(100 102) scale('+(26/gap)+' '+h+') translate('+(-x)+' '+(-y)+')',base)
 const gear=specs?g('translate(40 53)',glassesArt(specs,0)):''
 const back=rect(42,64,116,90,0,tones[i-5])
 const front=specs&&![2,4].includes(specs)?scope('covered',face):face
 return trimmed('M85 65H115Q155 65 155 105V113Q155 153 115 153H85Q45 153 45 113V105Q45 65 85 65Z',back+front+gear)
}
// Every hood uses the same opening. Keep face details and glasses together.
function windowFace(i,specs){
 if(i>=5)return suitGuest(i,specs)
 const id='window'+(++clipCount)
 const mask=rect(45,65,110,88,40,white)
 const frames=['translate(40 56)','translate(40 52)','translate(32.1 38) scale(.97 1)','translate(37 46) scale(1.05 1.09)','translate(40 48) scale(1 .98)']
 const color=['#e1f2ff','#fa8545','#61c7ff','#d99b63','#2ed7b0'][i]
 // A close-up of Togif shows the front screen only. Hide the bevel of the outer casing.
 const head=[()=>face(),()=>pandaFace(7),()=>trimmed('M25 50H115V110H25Z',togifHead(7)),
  ()=>trimmed('M12 34H108V77H87V91H33V77H12Z',capyFace(true)),()=>dragonFace(7)][i]()
 const details=specs&&![2,4].includes(specs)?scope('covered',head):head
 const chin=i===1?p('M0 61Q4 84 60 90Q116 84 120 61V110H0Z','#fff2d9'):''
 const front=details+chin+(specs?glassesArt(specs,i):'')
 return `<defs><clipPath id="${id}">${mask}</clipPath></defs><g clip-path="url(#${id})">${rect(44,64,112,90,0,color)+g(frames[i],front)}</g>`
}
function suitArt(i,f){
 const suits=[null,duckFloat,rexSuit,lunarBot,boxKitten,bubbleTea,pandaCub,baoBasket,starPilot]
 return suits[f.suit](windowFace(i,f.specs))
}
function costumed(i,f){
 const floor=rect(32,222,136,9,4.5,'#162e492c')
 return svg(floor+scope('suitMotion',suitArt(i,f)),'-4 -6 208 246','mascot costume costume-'+f.suit)
}
function suitedPortrait(i,f){
 const id='suited'+(++clipCount)
 const ears=f.suit===4||f.suit===6
 const head=g(ears?'translate(3 9) scale(.57)':'translate(-6 -2) scale(.66)',suitArt(i,f))
 return svg(`<defs><clipPath id="${id}">${circle(60,60,60,white)}</clipPath></defs><g clip-path="url(#${id})">${circle(60,60,60,backdrops[f.bg])+head}</g>`,'0 0 120 120','avatar')
}

// Tea and a dumpling from the Mandarin food unit.
function bubbleTea(face){
 const tea='#96dfbc',milky='#ccf7d9',pearl='#533548'
 const body='M24 47H176L160 196Q158 212 141 212H59Q42 212 40 196Z'
 const straw=g('rotate(19 135 30)',rect(123,0,24,52,5,'#ff6380')+
  p('M123 5L147 13V22L123 14Z','#ffc3c5')+rect(141,2,6,43,3,'#de32572e'))
 const lid=p('M28 41Q35 23 100 23T172 41Z','#ffeecd')+
  rect(18,40,164,14,7,'#efcb98')+rect(14,35,172,15,7.5,'#fff6df')
 const pearls=[[55,181,9],[75,175,10],[98,178,10],[121,175,10],[144,181,9],
  [65,198,10],[88,199,10],[112,199,10],[135,198,10]]
  .map(([x,y,r],j)=>scope('teaPearl pearl'+(j%3),circle(x,y,r,pearl)+circle(x-3,y-3,2.3,'#aa7181'))).join('')
 const feet=paired(rect(57,197,34,28,13,pearl),100)
 const arms=paired(p('M44 134C28 134 11 148 9 165Q8 183 25 173L45 156Z','#51ba96'),100)
 const glass=trimmed(body,p('M24 47H176V153Q150 165 103 158Q64 152 24 162Z',milky)+
  pearls+stroke('M33 66L41 139','#ffffffa0',6))
 return feet+arms+p(body,tea)+glass+straw+lid+rect(39,59,122,100,46,'#51ba96')+face
}
function baoBasket(face){
 const dough='#ffedce',deep='#edbd88',steam='#fffcf0'
 const bun=p('M23 102C23 61 50 48 69 40Q62 13 84 24Q100 2 116 24Q138 13 131 40C153 50 177 62 177 103Q177 170 100 170T23 102Z',dough)+
 paired(stroke('M74 36Q83 38 89 49',deep,5),100)+stroke('M100 28V44',deep,5)
 const basket=rect(30,151,140,67,18,'#da833c')+rect(30,162,140,44,12,'#f6b955')+
  stroke('M31 185H169','#e0943a',5)+paired(stroke('M58 167V207','#ffe098',9),100)+
  rect(20,149,160,20,10,'#f8c763')+rect(33,152,50,5,3,'#ffe297')
 const hands=paired(g('rotate(20 36 159)',rect(18,142,36,32,16,dough)),100)
 const sticks=stroke('M161 158L186 68M154 158L196 88','#da514d',6)
 const feet=paired(rect(59,202,30,25,13,'#d56339'),100)
 const whiffs=scope('steam',paired(stroke('M43 37C51 25 31 20 41 9',steam,6),100))
 return feet+whiffs+bun+rect(39,59,122,100,46,deep)+face+g('translate(0 9) scale(1 .97)',basket)+sticks+hands
}

function duckFloat(face){
 const yellow='#ffda38',light='#ffe658',shade='#f4ae1b',orange='#ff912e',dark='#ca6a1d'
 const pair=art=>paired(art,100)
 const feet=pair(rect(58,181,35,40,16,shade)+p('M92 216Q94 224 85 224H51C38 224 39 211 51 210Q65 197 82 207Q90 208 92 216',orange)+p('M50 210Q58 202 70 204Q74 208 65 211Z','#ffb13a'))
 const body=rect(47,116,106,97,42,shade)+rect(50,114,100,91,40,yellow)+rect(73,145,54,62,26,'#fff4ba')
 const back=oval(100,177,89,28,'#ee5988')+oval(100,177,70,17,'#be4571')
 const hood=p('M26 97Q26 12 100 12T174 97Q182 169 100 169T26 97',shade)+
  p('M26 96Q26 12 100 12T174 96Q178 162 100 162T26 96',yellow)+
  p('M87 20Q73 1 85 3Q93 3 99 13Q102 0 112 3Q118 5 110 18Z',yellow)+
  stroke('M48 48Q55 35 68 31','#fff083',7)+
  pair(rect(62,31,15,21,7.5,'#3c3241')+circle(67,37,3,white)+oval(54,57,9,4.5,'#ffa45c'))
 const bill=p('M76 57Q100 51 124 57Q124 70 100 71Q76 70 76 57','#ee6f1c')+
  p('M74 56Q77 45 100 45Q123 45 126 56Q127 61 120 61Q100 58 80 61Q73 61 74 56',orange)+
  stroke('M85 53Q89 51 94 51','#ffbc55',3.6)
 const donut=p('M11 176C11 151 47 150 60 162Q100 175 140 162C153 150 189 151 189 176Q189 211 100 211T11 176','#cd7640')+
  p('M11 175Q11 152 43 153Q56 153 64 165Q100 174 136 165Q144 153 157 153Q189 152 189 175Q189 205 100 205T11 175','#ffb16d')+
  p('M11 175Q11 152 43 153Q56 153 64 165Q100 174 136 165Q144 153 157 153Q189 152 189 175Q188 185 178 184Q171 183 167 191Q161 200 148 193Q141 190 132 196Q120 204 111 197Q101 191 93 198Q83 205 70 196Q61 190 53 196Q42 201 34 190Q30 185 23 186Q13 187 11 175','#ff77aa')+
  stroke('M58 167Q73 174 92 174','#ffa5c6',4)+
  [[25,175,35,white],[42,181,-30,'#62f1e9'],[58,183,44,'#fff495'],[76,188,-34,white],[94,182,26,'#734472'],[112,186,57,'#73f0f5'],[127,179,-23,'#fff5aa'],[144,187,40,white],[158,179,-42,'#885580'],[175,173,30,'#fff081']].map(([x,y,a,c])=>g(`translate(${x} ${y}) rotate(${a})`,rect(-5,-2.4,10,4.8,2.4,c))).join('')
 const wings=pair(p('M43 127Q11 129 9 156Q10 171 26 168Q38 176 49 160L58 145Z',shade)+
  p('M43 126Q12 128 9 154Q10 166 23 161Q35 172 48 155L55 142Z',light)+stroke('M22 161Q25 156 30 154',shade,4))
 return feet+back+body+hood+rect(39,59,122,100,46,'#db8b19')+face+bill+donut+wings
}

function rexSuit(face){
 const green='#69d64a',lime='#96ec59',shade='#34b852',deep='#15854b',belly='#ffefad'
 const pair=art=>paired(art,100)
 const tail=`<g class="suitTail">`+
  p('M153 179L158 162Q159 158 170 164L169 146Q169 142 181 146L179 131Q179 126 195 135L188 177Z','#ffbf35')+
  p('M115 182Q171 195 192 123Q199 110 199 132Q199 220 113 213Z',deep)+
  p('M115 180Q171 194 192 123Q199 110 198 131Q194 203 114 205Z',shade)+
  p('M122 194Q169 204 189 162Q174 211 128 210Z',belly)+'</g>'
 const body=rect(47,114,106,102,39,deep)+rect(49,116,102,95,38,shade)+
  rect(66,141,68,72,30,belly)+stroke('M76 177H124M77 193H123','#ffd273',6)
 const legs=pair(p('M62 177Q47 178 41 207Q38 224 54 224H76Q93 224 88 209L84 193Q80 177 62 177',deep)+
  p('M61 177Q47 180 41 205Q38 218 54 218H77Q93 218 85 202L82 193Q78 177 61 177',green)+
  [45,58,71].map(x=>rect(x,211,10,12,5,'#ffffff')).join(''))
 const arms=pair(g('translate(17 6)',p('M51 132Q13 126 17 159Q21 181 40 177Q57 176 55 147Z',shade)+
  p('M51 133Q13 127 17 155Q21 170 40 169Q53 166 55 149Z',lime)+
  [20,31,42].map(x=>p(`M${x} 161q5 -5 9 0l-2 8q-3 6 -6 0Z`,white)).join('')))
 const hood=p('M25 90Q25 16 100 16T175 90Q181 167 100 167T25 90',shade)+
  p('M25 88Q25 15 100 15T175 88Q178 161 100 161T25 88',green)+
  pair(circle(67,39,30,green)+oval(67,38,20,22,white)+oval(70,41,11,14,'#1f3443')+circle(67,36,4,white)+
   oval(37,95,5,8,shade)+circle(39,113,4,shade))
 const snout=rect(72,42,56,25,13,lime)+pair(oval(91,54,3.5,5,deep))
 const fangs=pair(p('M50 77Q58 68 68 67L65 86Q64 90 61 87Z',white)+
  p('M74 65H92L86 79Q83 85 80 79Z',white))
 return tail+body+legs+arms+hood+rect(39,59,122,100,46,deep)+face+fangs+snout
}

function lunarBot(face){
 const steel='#839aba',alloy='#bbcfe6',shell='#e4effa',navy='#334862',mint='#67f9a0'
 const both=part=>paired(part,100)
 const antenna=rect(96,10,8,22,4,steel)+rect(86,21,28,12,6,alloy)+
  circle(100,10,10,'#34c98b')+scope('suitLight',circle(100,8,8,mint))+circle(97,6,2.6,'#eaffd3')
 const boots=both(rect(61,192,32,26,8,navy)+rect(52,205,42,19,7,steel)+
  rect(52,202,42,16,7,alloy)+rect(57,205,18,5,2.5,shell))
 const arms=both(
  stroke('M53 154L32 171L29 189',navy,23)+
  g('rotate(14 31 179)',
   rect(16,156,32,36,10,steel)+rect(13,157,36,25,9,alloy)+
   rect(18,161,26,7,3.5,shell)+
   rect(14,178,34,13,5,navy)+scope('suitLight',rect(19,182,24,5,2.5,mint))+
   p('M22 191H40Q48 194 48 204Q48 214 41 214Q37 214 37 209V202H25V209Q25 214 21 214Q14 214 14 204Q14 194 22 191Z',alloy)))
 const chest=rect(49,143,102,64,20,steel)+rect(49,144,102,57,18,shell)+
  rect(68,169,64,26,9,alloy)+rect(71,169,58,23,8,navy)+
  scope('suitLight',[77,93,109].map(x=>rect(x,174,13,13,3,mint)).join(''))
 const ports=both(rect(8,72,25,55,10,steel)+rect(6,69,22,52,9,alloy)+rect(11,80,8,31,4,navy)+scope('suitLight',rect(13,83,4,25,2,mint)))
 const hood=rect(22,29,156,137,32,steel)+rect(22,26,156,134,31,alloy)+
  rect(22,26,156,121,31,shell)+stroke('M35 51Q40 37 55 36',white,6)
 const screen=rect(65,33,70,23,11,navy)+
  scope('suitLight',both(rect(79,38,8,13,4,mint))+stroke('M95 45Q100 51 105 45',mint,3))
 return antenna+boots+arms+chest+ports+hood+screen+rect(39,59,122,100,46,navy)+face
}

function starPilot(face){
 const fog='#d8ddf2',shade='#a8acd8',violet='#8064cf',lilac='#b09af5',iris='#574994',sun='#ffd558'
 const both=part=>paired(part,100)
 const rockets=rect(18,128,164,37,12,iris)+both(
  scope('suitFlame',p('M8 175Q6 194 18 207Q30 194 28 175Z','#ff9345')+p('M12 181Q11 192 18 199Q25 192 24 181Z',sun))+
  rect(3,118,32,59,14,shade)+rect(3,118,23,54,12,fog)+rect(4,168,28,14,5,iris)+rect(3,153,32,10,2,lilac))
 const boots=both(rect(59,189,36,35,14,shade)+rect(53,204,42,20,9,violet)+rect(53,201,42,17,8,white))
 const arms=both(g('rotate(15 50 174)',rect(37,145,28,60,14,fog)+rect(37,145,24,51,12,white)+
  rect(35,179,32,11,5,violet)+rect(36,189,30,19,9,lilac)+circle(61,194,6,lilac)))
 const body=rect(49,139,102,70,24,shade)+rect(50,138,100,65,23,fog)+
  rect(57,144,86,56,18,white)+circle(100,185,14,violet)+
  g('translate(88 173) scale(.5)',p(gemstar,sun))
 const comms=both(rect(7,69,36,59,16,shade)+rect(6,65,35,57,16,fog)+rect(6,78,17,32,8,lilac))
 const helm=rect(18,12,164,157,72,shade)+rect(18,9,164,155,72,fog)+
  rect(18,9,164,145,72,white)
 const visor=rect(30,27,140,134,62,violet)+rect(30,27,140,123,60,lilac)+
  stroke('M51 53Q63 39 84 37','#e8e1ff',8)+circle(40,67,4,'#e8e1ff')+
  g('translate(129 45) scale(1.15)',p(sparkle,white))+g('translate(143 55) scale(.6)',p(sparkle,white))
 return rockets+boots+arms+body+comms+helm+visor+rect(39,59,122,100,46,iris)+face
}

function boxKitten(face){
 const fur='#58baf6',shade='#2587d6',stripe='#328fd9',cream='#ecfaff',navy='#1e3d66'
 const tail='<g class="suitTail">'+
  stroke('M148 198C182 199 194 175 181 143Q176 130 188 122',fur,20)+
  stroke('M183 148L186 159',stripe,20)+stroke('M181 138Q177 128 188 122',cream,20)+'</g>'
 const ears=paired(p('M28 70L24 15Q24 -1 39 6L80 26Z',fur)+
  p('M36 52L33 20Q33 13 40 17L64 31Z','#ff99ac'),100)
 const hood=rect(27,16,146,153,60,shade)+rect(27,14,146,149,60,fur)
 const marks=paired(rect(73,36,10,14,5,navy)+
  stroke('M57 46L46 41M56 52L44 54',cream,3.6)+
  oval(94,49,7,6,cream),100)+
  p('M95 45Q94 42 100 42T105 45Q100 53 95 45',navy)
 const rim=rect(39,59,122,100,46,'#2174bd')
 const box=rect(32,165,136,59,7,'#d08a49')+
  rect(32,165,136,54,6,'#e9a95f')+
  p('M88 166H112V224H88Z','#ffdb9a')+
  p('M32 166H168V184H32Z','#bb71393b')+
  paired(p('M32 163H100L89 178Q87 181 81 181H15Q9 181 13 176Z','#ffca80'),100)
 const paws=paired(rect(42,148,34,30,14,shade)+rect(42,146,34,28,14,cream)+
  stroke('M54 168V173M63 168V173','#b7dbf4',3),100)
 return tail+rect(30,152,140,29,6,'#ad6535')+ears+hood+marks+rim+face+box+paws
}

function pandaCub(face){
 const fur='#fffef9',shadow='#dae5f0',charcoal='#3d4058',deep='#34374b'
 const ears=paired(circle(43,27,24,charcoal)+circle(43,27,13,'#636780'),100)
 const hood=rect(27,12,146,158,62,shadow)+rect(27,10,146,154,62,fur)
 const eyes=paired(g('rotate(29 72 40)',oval(72,40,12,15,charcoal))+
  circle(74,40,5.5,white)+circle(75,41,3.5,deep)+oval(51,54,7,3.5,'#ffa5ac'),100)
 const nose=p('M93 42Q92 38 100 38T107 42Q100 52 93 42',charcoal)+
  stroke('M100 46V49Q100 54 93 51M100 49Q100 54 107 51',charcoal,2.5)
 const rim=rect(39,59,122,100,46,'#94a9c3')
 const feet=paired(rect(52,194,41,30,14,deep)+rect(59,211,23,8,4,'#505570'),100)
 const body=rect(48,133,104,78,33,deep)+
  rect(61,151,78,62,29,shadow)+rect(61,149,78,58,27,fur)
 const arm=p('M39 147Q16 160 32 188C42 201 57 195 62 181L69 158Z',charcoal)
 const bamboo=stroke('M109 206L177 134','#69b62a',9)+
  stroke('M118 196L121 193M151 161L154 158','#aaeb54',8)+
  p('M168 145Q169 119 195 107Q193 132 168 145','#6ac036')+
  p('M166 145Q180 127 198 142Q183 155 166 145','#92db3b')+
  p('M163 150Q169 129 158 123Q150 136 163 150','#4ea929')
 const paw=p('M157 151C179 166 157 192 139 194C119 197 114 175 131 168Q149 165 157 151Z',charcoal)
 return feet+body+arm+ears+hood+eyes+nose+rim+face+scope('suitBamboo',bamboo)+paw
}
