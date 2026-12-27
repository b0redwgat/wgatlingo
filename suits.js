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
 // Pull back just enough to keep the antenna and straw inside the circular crop.
 const frame=f.suit===3?'translate(4 14) scale(.56)':f.suit===5?'translate(1 9) scale(.59)':'translate(-8 -6) scale(.68)'
 const head=g(frame,suitArt(i,f))
 return svg(`<defs><clipPath id="${id}">${circle(60,60,60,white)}</clipPath></defs><g clip-path="url(#${id})">${circle(60,60,60,backdrops[f.bg])+head}</g>`,'0 0 120 120','avatar')
}

// Keep the whole face, including glasses, inside the moving hood.
function suitTurn(angle,x,y,art){
 return g('rotate('+angle+' '+x+' '+y+')',art)
}
function suitWindow(face,lining){
 return rect(39,59,122,100,46,lining)+face
}
function suitPair(art){return paired(art,100)}

function duckFloat(face){
 const yolk='#ffcd14',lemon='#ffe23c',gold='#f6a117',bill='#ff8823',coffee='#522633'
 const feet=suitPair(p('M53 184H86V211Q86 225 69 225H43Q29 225 35 215Q22 205 48 202Z',bill))
 const hood=p('M19 93C19 48 51 16 99 16S181 49 181 94Q181 167 101 167T19 93',gold)+
  p('M19 93C19 46 51 14 99 14S181 48 181 93Q181 161 101 161T19 93',yolk)+
  p('M82 22Q58 -5 83 4Q98 8 98 19Q114 -7 123 4Q127 9 113 23Z',yolk)+
  stroke('M38 57Q45 43 59 37','#fff392',7)+
  oval(68,41,10,13,coffee)+circle(65,37,3.8,white)+stroke('M122 46Q130 32 140 43',coffee,6)+
  suitPair(oval(46,64,12,6,'#ff9350'))
 const beak=p('M76 55Q78 73 100 73T124 55','#d9511d')+
  p('M67 56Q70 48 83 47Q100 34 117 47Q130 48 133 56Q135 63 123 63H77Q65 63 67 56',bill)+
  stroke('M84 51L93 48','#ffc763',5)
 const icing=p('M7 165Q10 141 41 144Q65 163 101 163Q146 163 157 145Q191 139 193 165Q193 198 102 202Q8 201 7 165','#f59237')+
  p('M7 162Q10 138 41 141Q65 160 101 160Q146 160 157 142Q191 136 193 162Q197 181 181 177Q172 176 167 184Q159 193 149 184Q142 177 130 187Q120 198 111 189Q102 181 93 191Q84 201 72 187Q64 177 54 184Q42 194 33 181Q25 172 17 176Q5 178 7 162','#ff5f97')+
  stroke('M37 152Q55 164 70 165','#ffbeda',5)+
  [[41,174,28,white],[66,178,-35,'#fff075'],[94,175,35,'#7afbea'],[119,181,-30,white],[150,172,52,'#73faff']]
   .map(([x,y,a,c])=>suitTurn(a,x,y,rect(x-7,y-3,14,6,3,c))).join('')
 const wings=suitPair(p('M32 124Q15 125 10 149Q8 162 19 160Q23 173 38 164Q54 154 53 142Q47 123 32 124Z',lemon)+
  stroke('M19 160L26 154',gold,4))
 return feet+oval(100,171,62,39,yolk)+hood+suitWindow(face,'#da7717')+beak+icing+wings
}

function rexSuit(face){
 const green='#70db34',jade='#13ad62',dark='#067357',lime='#c0f75c',orange='#ff7045',banana='#ffeb93'
 const tail=scope('suitTail',
  p('M130 189L139 157L153 166L155 139L168 150L166 125L181 137L178 107L194 126L182 181Z',orange)+
  p('M93 175Q181 212 190 108Q196 94 196 128Q200 218 94 211Z',jade)+
  p('M115 202Q177 207 191 157Q183 218 101 211Z',banana))
 const rump=rect(46,133,108,80,33,jade)+oval(100,179,37,31,banana)+
  stroke('M72 180H128M80 194H120','#fabe54',6)
 const feet=suitPair(p('M43 179Q68 166 80 191L87 214Q88 225 75 225H38Q22 225 30 206Q34 199 40 197Z',green)+
  [35,51,67].map(x=>p('M'+x+' 224q5 -21 13 0Z',white)).join(''))
 const spikes=p('M36 42Q21 3 55 13L83 31Q92 -27 117 31L145 13Q179 3 164 42Z',orange)
 const hood=p('M17 92Q15 52 40 42Q44 15 70 15Q89 15 100 30Q112 15 131 15Q162 15 163 46Q185 56 180 99Q179 167 100 167Q16 167 17 92',green)+
  suitPair(oval(68,44,22,23,white)+oval(73,46,12,15,'#133d43')+circle(68,41,4.3,white)+
   oval(31,86,6,9,'#38b344')+circle(31,106,4,'#38b344'))
 const muzzle=suitPair(p('M48 81Q58 68 70 66L64 89Q63 95 59 90Z',white)+
   p('M76 64H94L89 79Q85 86 82 78Z',white))+
  p('M64 61Q64 43 100 43T136 61Q136 69 120 69H80Q64 69 64 61',lime)+
  suitPair(oval(89,56,4,6,dark))
 const paws=suitPair(suitTurn(11,43,155,rect(21,139,44,38,17,dark)+rect(21,133,44,38,17,jade)+
  rect(21,129,44,36,17,green)+[25,38,51].map(x=>p('M'+x+' 160q5 -4 10 0q-5 20 -10 0Z',white)).join('')))
 return tail+rump+feet+spikes+hood+suitWindow(face,dark)+muzzle+paws
}

function lunarBot(face){
 const shell='#d7e8f2',steel='#9db7cc',slate='#65849e',joint='#30475e',lime='#c4fe55'
 const lit=art=>scope('suitLight',art)
 // Keep the little power lights bright and the joints recessed.
 const aerial=stroke('M136 32L162 11',slate,8)+circle(136,30,10,joint)+
  circle(162,12,12,'#8ac939')+lit(circle(162,11,11,lime))+circle(159,8,3,white)
 const ears=suitPair(rect(3,72,35,54,17,slate)+rect(3,71,32,46,16,steel)+
  rect(14,70,21,55,10,joint))
 const hood=p('M19 91Q19 21 100 21Q181 21 181 91V108Q181 167 117 167H83Q19 167 19 108Z',steel)+
  p('M19 91Q19 21 100 21Q181 21 181 91V104Q181 159 117 159H83Q19 159 19 104Z',shell)+
  stroke('M35 67Q40 54 51 48',white,7)
 const lights=suitPair(circle(72,43,13,steel)+circle(72,42,12,joint)+
  circle(72,42,7.5,'#82c83e')+lit(circle(72,42,7.5,lime)))
 const mask=rect(37,57,126,104,47,slate)+suitWindow(face,joint)
 const chest=rect(50,141,100,59,18,slate)+rect(50,139,100,56,16,shell)+
  rect(79,156,42,36,14,steel)+rect(81,156,38,34,12,joint)
 const heart='M100 174C95 166 84 172 91 180L100 187L109 180C116 172 105 166 100 174'
 const hands=suitPair(stroke('M56 151Q22 150 22 187',joint,23)+
  suitTurn(-26,36,148,rect(12,133,48,31,14,slate)+rect(12,128,48,30,15,steel))+
  circle(23,193,20,steel)+circle(23,190,19,shell)+circle(38,185,8.5,shell))
 const boots=suitPair(rect(55,188,29,33,11,joint)+rect(39,210,51,17,8,slate)+
  p('M39 217Q39 206 53 206H78Q90 206 90 217Q90 221 84 221H45Q39 221 39 217',shell))
 return boots+hands+chest+aerial+ears+hood+lights+mask+p(heart,'#85bb40')+lit(p(heart,lime))
}

function boxKitten(face){
 const lilac='#ab85ff',indigo='#6651c6',ink='#3b2766',milk='#fffaf3',rose='#ff849b'
 const tail=scope('suitTail',
  stroke('M140 199Q189 203 185 153Q175 127 186 114',lilac,22)+
  stroke('M181 128Q181 119 186 114',milk,22)+stroke('M182 145L186 158',indigo,22))
 const ear=suitPair(p('M21 78L24 14Q26 -3 41 5L87 34Z',lilac)+
  p('M33 60L34 23Q34 13 43 19L73 40Z',rose))
 const hood=p('M22 86Q22 23 100 23T178 86Q187 164 100 164T22 86',lilac)+
  suitPair(p('M24 83L42 93L23 102ZM23 114L42 120L29 131Z',indigo)+
   stroke('M51 50L37 46M49 58L34 61',milk,4))+
  p('M84 25L90 39L97 23L105 40L114 24Q99 22 84 25',indigo)
 const snout=oval(69,47,8,10,ink)+circle(67,44,3,white)+stroke('M123 49Q132 39 140 49',ink,5)+
  suitPair(oval(92,51,10,7,milk))+p('M93 47Q93 43 100 43T107 47Q100 58 93 47',ink)
 const carton=p('M17 164H181V217Q181 225 173 225H25Q17 225 17 217Z','#bd6633')+
  rect(17,164,164,56,6,'#e99b52')+rect(17,165,164,21,2,'#cd713b')+
  p('M17 158H181L193 172Q197 178 189 178H11Q3 178 7 171Z','#ffcd86')+
  rect(77,181,46,35,6,milk)+g('translate(84 182) scale(.675)',symbols.heart)+
  p('M142 178H163V203L153 197L142 203Z','#ffce90')
 const paws=suitPair(rect(29,138,43,34,16,indigo)+rect(29,137,43,30,14,milk)+
  stroke('M44 161V167M57 161V167','#d0c3e9',4))
 return tail+rect(17,142,162,32,11,'#84452f')+ear+hood+snout+suitWindow(face,indigo)+carton+paws
}

// A sealed cup of caramel milk tea, with dark pearls settled below the window.
function bubbleTea(face){
 const milk='#fff6df',tea='#f5b867',syrup='#cd7734',caramel='#a2512b',cocoa='#5c3029',pearl='#452631'
 const cup='M17 45H183L164 184Q161 201 143 201H57Q39 201 36 184Z'
 const pearls=[[51,166],[67,185],[83,171],[100,187],[117,171],[133,185],[149,166]]
  .map(([x,y],j)=>scope('teaPearl pearl'+(j%3),circle(x,y,10,pearl)+circle(x-3.5,y-3.5,3,'#a15c54'))).join('')
 const drink=p(cup,syrup)+trimmed(cup,
  p('M14 50H186V171Q169 196 140 196H60Q31 196 14 171Z',tea)+
  p('M11 49H189V118Q166 117 166 94Q165 76 152 72H56Q41 113 13 94Z','#ffe0aa')+
  stroke('M30 65L36 108','#fff4d5',7)+pearls)
 const straw=suitTurn(21,130,41,rect(117,0,26,52,5,'#e76549')+oval(130,3,13,4,'#a13f32')+
  p('M117 9L143 18V29L117 20Z',milk))
 const lid=rect(15,43,170,14,7,caramel)+rect(17,33,166,18,9,'#f5cd8c')+
  rect(8,38,184,16,8,'#e6904e')+rect(8,38,184,12,6,milk)
 const boots=suitPair(rect(55,184,29,37,13,cocoa)+
  p('M38 219Q38 207 56 207H74Q87 207 87 220Q87 226 80 226H45Q38 226 38 219Z',caramel)+
  rect(38,220,49,7,3.5,milk))
 const arms=suitPair(stroke('M43 116Q6 111 20 146',caramel,19))
 const mitts=suitPair(suitTurn(22,22,151,rect(4,136,36,35,17,'#d78238')+
  rect(4,133,36,34,17,milk)+circle(35,140,9,milk)))
 return boots+arms+drink+straw+lid+suitWindow(face,caramel)+mitts
}

function pandaCub(face){
 const fur='#fffef6',blue='#c0d8eb',black='#262844',slate='#414673',blush='#ff9498',chili='#ff434c'
 const ears=suitPair(circle(39,37,32,black)+circle(39,37,18,slate))
 const mask=suitPair(suitTurn(33,66,44,oval(66,44,19,23,black))+
  oval(69,44,10.5,12,white)+oval(71,45,7,8,black)+circle(68,42,2.7,white)+oval(41,68,10,6,blush))
 const nose=p('M90 41Q90 36 100 36T110 41Q100 55 90 41',black)+
  stroke('M100 46V49Q100 57 90 52M100 49Q100 57 110 52',black,3)
 const hood=ears+p('M20 92Q20 12 100 12T180 92Q187 164 100 164T20 92',fur)+mask+nose
 const belly=oval(100,169,70,52,black)+oval(100,180,51,39,blue)+oval(100,176,51,36,fur)
 const foot=(x,y,d)=>suitTurn(d,x,y,oval(x,y,25,32,black)+oval(x,y+5,14,12,slate)+
  [-12,0,12].map(offset=>oval(x+offset,y-12,5,6,slate)).join(''))
 const scarf=p('M91 152Q88 185 74 199L71 187L54 182Q72 169 70 146Z','#d51b51')+
  p('M34 140Q100 168 166 140Q149 169 100 178Q51 169 34 140Z',chili)
 const bamboo=scope('suitBamboo',stroke('M126 184L179 119','#399543',15)+stroke('M126 182L177 118','#99db2c',12)+
  stroke('M126 174L135 182M153 146L166 154','#cff95a',6)+
  p('M172 139Q154 103 193 82Q198 115 172 139','#45c75b')+
  p('M169 145Q180 126 198 141Q189 158 169 145','#85d839')+
  p('M171 139Q147 136 154 106Q176 112 171 139','#329745'))
 const arms=suitPair(suitTurn(15,63,162,oval(63,162,26,14,'#3e4263')))
 return belly+scarf+hood+suitWindow(face,'#87a1c0')+
  bamboo+arms+foot(45,196,-18)+foot(155,196,18)
}

function baoBasket(face){
 const flour='#fff4d6',honey='#ffcb89',caramel='#af562d',bamboo='#f5963f',red='#e43842',yellow='#ffdd60'
 const bun=p('M14 105C14 58 40 46 61 37Q40 5 81 19Q96 -11 119 17Q157 4 141 36Q186 60 186 107Q186 166 100 166T14 105',flour)+
  suitPair(p('M62 25Q86 32 86 55Q76 40 62 25',honey)+p('M60 40Q74 42 75 54Q66 48 60 40',honey))+
  p('M94 19Q100 9 106 19L100 49Z',honey)+stroke('M34 77Q38 62 50 56',white,7)
 const vapour=scope('steam',stroke('M28 53C41 37 12 31 26 13M168 48C181 31 159 30 169 16','#fff8e9',8))
 const feet=rect(38,206,46,19,10,red)+rect(116,206,46,19,10,red)
 const basket=p('M15 154H185L175 202Q175 217 100 217T25 202Z',caramel)+
  p('M15 154H185L176 195Q174 209 100 209T24 195Z',bamboo)+
  suitPair(p('M39 157L60 164L64 205L44 201Z','#ffba51'))+
  p('M17 170Q100 198 183 170L180 186Q100 213 20 186Z',red)+
  stroke('M18 151Q100 181 182 151','#ffbd62',18)+stroke('M45 156L68 161','#ffe29c',6)+
  circle(101,189,23,'#c92c36')+circle(101,187,20,yellow)+
  p('M101 171L117 187L101 203L85 187Z',red)+rect(96,182,10,10,2,yellow)
 const sticks=stroke('M144 158L170 94M160 163L190 94','#a2282f',7)+stroke('M150 145L170 94M165 152L190 94',red,7)
 const tiny=scope('suitBun',p('M149 90Q150 73 164 66Q153 54 171 56Q186 47 188 64Q201 73 201 89Q201 105 176 105T149 90',flour)+
  stroke('M166 63L173 69M182 61L179 68',honey,4)+oval(166,83,4,6,caramel)+oval(186,83,4,6,caramel)+
  stroke('M173 91Q177 96 181 91',caramel,3))
 const hands=oval(39,158,22,17,honey)+oval(39,153,22,17,flour)+
  oval(161,158,22,17,honey)+oval(161,153,22,17,flour)
 return vapour+feet+bun+suitWindow(face,'#ecac66')+basket+sticks+tiny+hands
}

function starPilot(face){
 const galaxy='#362575',iris='#6d42d5',sky='#52daff',fog='#c3d9ff',sun='#ffc431',coral='#ff6c32'
 const body=rect(54,130,92,69,21,fog)+rect(54,130,92,63,19,white)+
  rect(71,167,58,22,10,galaxy)+circle(85,178,6,sun)+rect(97,174,23,8,4,sky)
 const boots=suitPair(rect(52,181,37,41,13,fog)+rect(48,196,41,12,5,iris)+
  rect(39,207,51,19,9,iris)+rect(39,204,51,16,8,sky))
 const arms=suitPair(rect(8,129,42,63,20,fog)+rect(5,157,46,14,7,iris)+
  rect(6,169,43,36,17,fog)+rect(6,166,43,34,16,white))
 const helm=rect(12,21,176,148,68,fog)+rect(12,17,176,144,67,white)+
  rect(20,24,160,136,61,iris)+rect(26,31,148,127,60,galaxy)+
  stroke('M41 64Q52 43 78 40','#9480ff',9)+circle(34,80,4,'#d7baff')+
  suitPair(rect(5,80,22,44,10,iris)+rect(3,82,14,35,7,sky))
 const saturn=g('translate(132 34) rotate(-26)',circle(0,0,23,coral)+circle(-3,-4,20,sun)+
  p('M-25 -5C-77 2 -6 24 38 6Q49 -4 24 -5Q41 3 -1 3Q-43 3 -25 -5',sky)+
  stroke('M-14 -11L-8 -15','#fff59f',5))
 const badge=g('translate(14 169) scale(.56)',p(gemstar,sun))
 return boots+arms+body+badge+g('translate(0 -5)',helm+suitWindow(face,'#180f53')+saturn)
}
