// Small, original vector illustrations for wgatlingo.
const svg=(body,box='0 0 48 48',cls='')=>`<svg viewBox="${box}" fill="none" class="${cls}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const stroke=(d,c='currentColor',w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const p=(d,c)=>`<path fill="${c}" d="${d}"/>`
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const g=(t,b)=>`<g transform="${t}">${b}</g>`
const white='#fff', gold='#ffc800', ink='#472936', blue='#18b4ff'
const sparkle='M0 -9 Q1 -1 8 0 Q1 1 0 9 Q-1 1 -8 0 Q-1 -1 0 -9'
const gemstar='M20 7Q24 0 28 7L32 15L41 16Q48 17 43 23L36 30L38 39Q39 46 32 43L24 39L16 43Q9 46 10 39L12 30L5 23Q0 17 7 16L16 15Z'
const bolt=p('M26 2C30 -1 34 1 32 7L28 19H39Q45 19 41 25L20 46Q14 50 16 42L20 29H9Q3 29 7 23Z','#ffab00')+p('M25 3Q29 0 28 6L23 22H36L17 42L21 26H8Z','#ffda00')+stroke('M22 11L15 20','#fff58f',3)
function chest(kind=0){
 const [a,b,c,d]=[['#ed6905','#ffa817','#ffde3d','#ae481a'],['#ad542f','#e48142','#ffb27a','#873f2d'],['#5897b7','#97cbe4','#d6f2ff','#437492'],['#efa000','#ffc800','#fff16c','#cb7200']][kind]
 return rect(3,11,42,33,7,a)+rect(4,6,40,35,6,b)+rect(8,9,32,29,4,a)+rect(9,11,30,8,2,b)+rect(2,21,44,6,2,d)+rect(2,19,44,5,2,c)+rect(4,7,6,33,3,c)+rect(38,7,6,33,3,c)+rect(16,17,16,16,4,d)+rect(16,15,16,15,4,c)+circle(24,21,3,d)+rect(22,21,4,6,1,d)+stroke('M7 15V11H13',white,2.5)
}
const book=p('M23 13Q14 5 3 9V38Q14 34 23 41Q34 34 45 38V9Q34 5 23 13Z','#f9feff')+stroke('M24 13V40M9 17Q13 16 18 19M30 19Q35 16 39 17M9 24Q13 23 18 26M30 26Q35 23 39 24','#79d331',3)
const symbols={
 home:rect(8,18,32,26,5,'#02a3eb')+rect(10,16,28,25,4,'#47cbff')+rect(30,6,7,13,2,'#ef5451')+stroke('M5 22L24 6L43 22','#ea493e',8)+stroke('M5 20L24 4L43 20','#ff7664',6)+rect(18,26,12,18,3,'#1669b0')+circle(26,35,1.5,'#91e7ff')+circle(24,18,3,white),
 hanzi:g('rotate(-10 20 24)',rect(4,5,32,37,5,'#d23e75'))+rect(10,6,34,38,6,'#ef4571')+rect(10,4,34,36,5,'#ff728f')+stroke('M27 10V14M16 19V15H38V19M21 20H32L27 25V33H24M17 26H37',white,3),
 practice:g('rotate(-43 24 24)',rect(5,20,38,9,4,'#8464dd')+rect(5,19,38,5,2,'#c4a4ff')+rect(0,15,6,18,3,'#9875f6')+rect(42,15,6,18,3,'#9875f6')+rect(6,9,9,31,4,'#8356dc')+rect(33,9,9,31,4,'#8356dc')+rect(6,7,9,29,4,'#af85ff')+rect(33,7,9,29,4,'#af85ff')+stroke('M10 12V19M37 12V19','#d9c5ff',3)),
 league:p('M4 10L24 2L44 10V24Q44 38 24 47Q4 38 4 24Z','#ff9900')+p('M4 8L24 1L44 8V22Q44 36 24 44Q4 36 4 22Z',gold)+p('M24 2V44Q4 36 4 22V8Z','#ffe448')+g('translate(9 7) scale(.62)',p(gemstar,'#ffa200'))+stroke('M10 18V12L17 9','#fff49c'),
 quests:chest(),
 shop:rect(6,17,36,27,4,'#1289b5')+rect(8,24,32,17,2,'#80e4ff')+rect(13,28,10,16,2,'#1776a8')+rect(27,28,9,9,2,white)+p('M2 18L9 5H39L46 18Z','#ff5454')+p('M11 19L15 5H21L20 19H28L27 5H33L37 19Z',white)+[0,1,2,3,4].map(i=>rect(2+i*8.8,16,9,9,4,i%2? '#f8fcff':'#ed4343')).join(''),
 more:circle(24,24,21,'#18a6ed')+circle(24,22,20,'#42c5ff')+[13,24,35].map(x=>circle(x,22,3.6,white)).join(''),
 flag:rect(2,7,44,34,6,'#ed4046')+g('translate(5 9) scale(.34)',p(gemstar,'#ffe34f'))+[[22,10],[26,14],[26,20],[22,24]].map(([x,y])=>g(`translate(${x} ${y}) scale(.086)`,p(gemstar,'#ffed54'))).join(''),
 flame:p('M21 2Q22 -1 26 2Q35 9 34 19L39 14C55 39 29 52 14 44Q-2 35 11 16Q12 24 16 21Q13 10 21 2','#ff8800')+p('M24 16Q25 14 27 17Q26 24 33 28Q38 40 24 44Q10 42 14 30Q16 28 19 29Q19 20 24 16',gold),
 gems:p('M13 4H35L47 20L37 39L24 46L11 39L1 20Z','#007fe2')+p('M13 3H35L47 19L37 36L24 43L11 36L1 19Z','#1cbcff')+p('M13 3H35L31 12H17L9 21L1 19Z','#8be9ff')+p('M9 21L17 12H31L39 21L33 32L24 36L15 32Z','#009bf6')+stroke('M13 19L18 13H24','#d4ffff',3),
 heart:p('M24 10C11 -5 -8 11 5 28L20 43Q24 46 28 43L43 28C56 11 37 -5 24 10','#eb384a')+p('M24 10C12 -5 -7 11 6 25L21 40Q24 43 27 40L42 25C55 11 36 -5 24 10','#ff515d')+stroke('M9 16Q10 11 15 11','#ffa9ae',4),
 bolt,book,
 target:circle(21,27,20,'#ff5261')+circle(21,27,14.5,white)+circle(21,27,9,'#ff5261')+circle(21,27,4,white)+stroke('M21 27L38 10','#3461b6',4)+p('M31 17V9L40 0L41 8L48 9L39 17Z',blue),
 mic:rect(15,2,18,29,9,'currentColor')+stroke('M8 22A16 16 0 0 0 40 22M24 38V45M17 45H31','currentColor',4),
 speaker:p('M4 16H12L22 7Q25 5 25 9V39Q25 43 22 41L12 32H4Q1 32 1 29V19Q1 16 4 16Z','currentColor')+stroke('M32 17Q38 24 32 31M39 10Q51 24 39 38'),
 star:p(gemstar,'currentColor'),
 lock:stroke('M14 22V15A10 10 0 0 1 34 15V22','currentColor',6)+rect(6,19,36,26,6,'currentColor')+circle(24,30,4,'#dce0e4')+rect(22,31,4,7,2,'#dce0e4'),
 trophy:stroke('M14 12H4Q4 28 18 28M34 12H44Q44 28 30 28M24 30V40','currentColor',5)+p('M10 5H38V16Q38 33 24 33Q10 33 10 16Z','currentColor')+rect(11,39,26,6,2,'currentColor'),
 check:stroke('M7 25L19 37L41 12','currentColor',7),
 x:stroke('M10 10L38 38M38 10L10 38','currentColor',5),
 arrow:stroke('M22 9L7 24L22 39M7 24H41','currentColor',5),
 down:stroke('M11 18L24 31L37 18','currentColor',5),
 plus:stroke('M7 24H41M24 7V41','currentColor',6),
 clock:circle(24,26,20,'#159ded')+circle(24,26,15,'#85e6ff')+stroke('M19 3H29M24 3V7M24 16V26L31 30','#256198',4),
 ice:p('M5 12L24 2L43 12V35L24 46L5 35Z','#6bdbff')+p('M24 23L43 12V35L24 46Z','#31a6fd')+stroke('M24 12V36M13 18L35 30M13 30L35 18',white,3),
 medal:p('M4 2H18L32 26H18Z','#4abaff')+p('M44 2H30L16 26H30Z','#108ef1')+circle(24,30,17,'#f99a0e')+circle(24,28,16,gold)+g('translate(13 17) scale(.46)',p(gemstar,'#fff799')),
 chat:rect(2,6,44,32,12,'#37bdf8')+p('M10 33V45L24 35','#37bdf8')+[14,24,34].map(x=>circle(x,22,3,white)).join(''),
}
function icon(name,cls='ico'){return svg(symbols[name]||symbols.star,undefined,cls)}
const sealInk='#203449'
function face(dark=false,smile=false){
 const fur=dark?'#8faac2':'#f6fcff', shade=dark?'#6a88a8':'#c6dfef'
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const base=p('M2 63C2 31 21 9 51 7C47 3 46 -1 52 0L65 5C65 0 69 -1 73 3L78 9C106 15 118 37 118 63C118 88 94 98 60 98C26 98 2 88 2 63Z',shade)
 const top=p('M2 60C4 28 21 9 51 7C47 3 46 -1 52 0L65 5C65 0 69 -1 73 3L78 9C106 15 117 36 118 60C118 82 94 92 60 92C26 92 2 82 2 60Z',fur)
 const spot=g('rotate(-16 35 26)',rect(28,24,13,5,2.5,shade))+circle(44,22,2.5,shade)
 const eye=smile?stroke('M24 54Q30 44 37 54',sealInk,5):rect(25,40,12,19,6,sealInk)+circle(29,45,2.2,white)
 const cheek=rect(15,60,15,7,3.5,'#ffaca8')
 const whiskers=stroke('M24 69L5 71M25 75L10 81',dark?'#47637e':'#7e9fb8',2.5)
 const mouth=`<g class="mouth">${p('M49 68Q60 63 71 68Q71 82 60 82Q49 82 49 68',sealInk)+p('M53 79Q60 72 67 79Q60 85 53 79','#ff8990')}</g>`
 const muzzle=pair(circle(51,62,11.5,dark?'#dfebf4':'#e0edf6')+circle(47,62,1.3,'#96b2c6')+circle(51,66,1.3,'#96b2c6'))
 const nose=p('M52 56C51 49 69 49 68 56Q67 59 62 62Q60 63 58 62Q53 59 52 56Z',sealInk)
 return base+top+spot+pair(cheek+whiskers)+mouth+muzzle+nose+`<g class="eyes">${pair(eye)}</g>`
}
function seal(fit={}){
 const tail=p('M139 162Q162 163 173 145C170 128 179 112 194 110C203 109 201 124 191 139C208 133 219 139 211 149Q196 164 178 157Q158 182 132 181Z','#b0d5eb')+p('M174 147Q169 124 190 111Q206 104 198 124Q194 135 174 147M178 148Q192 135 205 137Q222 139 207 148Q190 156 178 148','#eaf7ff')
 const body=p('M61 98Q44 109 41 145C36 186 79 192 125 184Q154 180 172 162Q152 164 148 137Q145 115 129 98Z','#bddbec')+
 p('M55 107Q41 125 41 148C41 183 84 184 108 180Q141 176 152 154Q145 103 116 97Z','#e8f5fd')+
 p('M61 127C32 177 71 183 107 172Q133 159 111 122Z','#fff')
 const wave=`<g class="paw">${p('M64 124Q39 119 22 96C9 77 -1 87 3 108C9 137 34 153 51 145Z','#b5d6ed')+p('M60 124Q38 117 22 96C10 78 0 86 4 104Q12 134 50 136Z','#eff9ff')}</g>`
 const flipper=p('M143 122C165 145 151 166 121 177Q108 180 114 165C123 144 119 111 143 122Z','#a6cce4')+p('M141 121C159 142 141 164 120 172Q109 177 114 164C127 143 121 111 141 121Z','#d8eefa')
 const scarf=p('M104 109Q120 129 98 155Q93 161 82 155L74 150Q69 147 75 139L88 114Z','#d34849')+p('M74 141L79 133L104 144L99 152Z','#ffa498')+stroke('M57 104Q95 123 137 104','#da4546',20)+stroke('M57 101Q93 119 137 101','#ff6861',18)
 const glints=g('translate(181 45) scale(1.23)',p(sparkle,'#ffd560'))+g('translate(193 27) scale(.7)',p(sparkle,'#ffdf85'))+stroke('M14 73L9 65M25 69L26 60','#7bcbf9',4)
 return svg(`<ellipse cx="106" cy="187" rx="94" ry="9" fill="#d4eaf7"/>`+tail+wave+body+(fit.outfit?wardrobeLayer(0,fit):scarf)+flipper+g('rotate(-6 96 58) translate(31 3) scale(1.1)',faceWear(0,fit))+glints,'-6 -5 227 211','mascot')
}
function temple(){
 const roof=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,rect(-35,0,70,32,1,'#ffaf80')+[-29,-5,19].map(x=>rect(x,2,10,30,1,'#df6146')).join('')+p('M-55 2Q-16 -2 0 -32Q16 -2 55 2Q45 15 0 13Q-45 15 -55 2','#217f81')+p('M-55 2Q-16 -2 0 -32Q3 -9 31 5Q-11 13 -55 2','#43b5a8')+stroke('M-56 0Q-46 12 0 10Q46 12 56 0','#165f70',5))
 return svg(circle(91,81,68,'#e8faff')+circle(49,57,19,'#ffce66')+rect(9,69,59,8,5,white)+rect(129,53,54,8,5,'#daf5fc')+p('M2 136L31 108L42 118L70 81L129 125L157 78L194 136Z','#b3e7da')+stroke('M99 11V46','#ffa62b',5)+circle(99,12,6,gold)+roof(99,106,1.05)+roof(99,78,.86)+roof(99,50,.71)+rect(90,122,18,23,8,'#994335')+rect(54,142,90,9,4,'#74b5a7')+[[32,120,20],[58,128,16],[156,112,24],[179,130,12],[130,134,11]].map(([x,y,r],i)=>circle(x,y,r,i%2?'#63c667':'#95db57')).join('')+rect(7,135,69,15,8,'#73cd47')+rect(118,135,80,15,8,'#73cd47')+rect(36,156,50,6,3,'#baeafa')+rect(95,156,69,6,3,'#baeafa')+rect(68,166,58,5,3,'#d1f6ff'),'0 0 203 174','temple')
}
function pals(){
 return svg(circle(90,84,82,'#effaff')+g('translate(28 25) rotate(-9 42 38) scale(.69)',face())+g('translate(92 20) rotate(8 45 38) scale(.7)',face(true,true))+g('translate(5 56)',p(sparkle,gold))+g('translate(175 34)',p(sparkle,gold))+g('translate(79 0) scale(.5)',symbols.heart)+rect(10,82,166,5,3,'#daf4ff')+[39,85,114,149].map(x=>rect(x,75,16,14,7,x<90?'#bad9ec':'#7595af')).join(''),'0 0 188 91','pals')
}


function pandaFace(dark=false,smile=false){
 const fur=dark?'#fffaf2':'#f8894c', shade=dark?'#3c4355':'#db6136',cream='#fff2d9'
 const side=p('M10 41C4 26 3 1 11 1Q23 0 42 19Z',dark?shade:cream)+p('M15 35Q9 8 15 8Q24 9 35 21Z',dark?ink:'#8b4938')
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const patch=p('M4 59Q13 64 25 55Q35 47 48 58Q60 66 72 58Q85 47 95 55Q107 64 116 59C118 80 98 93 60 93C22 93 2 80 4 59',cream)
 const eyes=smile?stroke('M26 64Q32 53 39 64',dark?white:ink,5):rect(28,51,10,17,5,dark?white:ink)+circle(31,55,1.9,dark?shade:white)
 const base=p('M2 55C5 27 23 15 50 14Q44 6 51 8L60 11Q61 3 65 5L75 15C100 18 115 31 118 55Q126 96 60 96Q-6 96 2 55',fur)
 const brows=g('rotate(-16 33 39)',rect(25,34,16,8,4,cream))
 const markings=p('M3 49Q14 53 24 48L12 68L2 61Q1 54 3 49',shade)
 const muzzle=p('M44 72Q48 59 60 59Q72 59 76 72Q76 89 60 91Q44 89 44 72',dark?'#fffaf2':cream)
 return pair(side)+base+(dark?pair(g('rotate(18 34 58)',rect(18,39,30,40,15,shade))):pair(markings+brows)+patch)+muzzle+
 pair(rect(16,69,14,6,3,'#ffa589'))+`<g class="eyes">${pair(eyes)}</g>`+
 p('M49 73Q60 76 71 73Q70 86 60 86Q50 86 49 73',ink)+p('M53 83Q60 78 67 83Q60 89 53 83','#f37c78')+p('M54 65C51 60 69 60 66 65Q60 72 54 65',ink)
}
const grass=p('M0 15Q-9 -6 6 8Q11 -10 13 8Q32 -6 18 15Z','#7aba61')
let tailCounter=0
function panda(fit={}){
 const id='stripe'+(++tailCounter)
 const shape='M112 156C139 154 153 147 159 118C163 94 195 90 202 115C210 145 187 183 121 181Z'
 const tail=`<defs><clipPath id="${id}">${p(shape,white)}</clipPath></defs><g clip-path="url(#${id})">${rect(107,89,102,100,0,'#f68b50')+
 p('M144 140Q161 155 158 187L143 188Q146 155 131 149ZM157 120Q170 143 203 145L196 159Q167 159 149 133Z','#d2653e')+
 p('M152 108Q172 131 211 125L207 85H157Z','#ffe8c5')}</g>`
 const legs=rect(63,151,30,40,13,ink)+rect(105,151,30,40,13,ink)
 const body=p('M65 104C48 129 44 175 88 175H110C149 175 151 134 133 104Z','#643b3c')+rect(68,107,63,60,28,'#ed8249')+rect(76,116,45,45,22,'#ffe8c5')
 const arm=stroke('M134 124Q148 137 131 151',ink,21)
 const wave=`<g class="paw">${stroke('M62 130Q34 143 19 112',ink,22)+circle(17,109,16,ink)+circle(17,112,6,'#ca8176')+circle(9,106,2.6,'#ca8176')+circle(16,101,2.6,'#ca8176')+circle(24,104,2.6,'#ca8176')}</g>`
 const scarf=p('M72 114L117 115L94 142Q88 148 84 140Z','#23948d')+g('rotate(24 76 125)',rect(63,111,15,27,6,'#29877e'))+rect(58,99,83,22,11,'#47b5a4')
 const accents=stroke('M5 83L0 75M17 80V69','#ffcf59',4)+g('translate(181 53) scale(1.15)',p(sparkle,'#ffcf59'))+g('translate(194 36) scale(.65)',p(sparkle,'#ffcf59'))
 return svg(`<ellipse cx="101" cy="192" rx="95" ry="8" fill="#e1f5d6"/>`+g('translate(17 174) scale(.82)',grass)+g('translate(177 178) scale(.62)',grass)+tail+legs+body+(fit.outfit?wardrobeLayer(1,fit):scarf)+arm+wave+
 g('rotate(-5 98 61) translate(32 4) scale(1.1)',faceWear(1,fit))+accents,'-6 -3 219 210','mascot')
}
function capyFace(hide){
 const sand='#d99b63', coffee='#684539', mocha='#995938'
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const ear=circle(22,26,12,mocha)+circle(22,26,6.5,coffee)
 const rind=p('M59 11Q54 0 39 2Q43 17 59 11','#6cae46')+circle(63,14,13,'#ff9a16')+rect(49,5,29,19,9,'#ffaf17')+stroke('M56 11L59 10','#ffe579',3)
 const head=rect(8,22,104,74,30,mocha)+rect(8,20,104,72,30,sand)
 const mouth=rect(35,50,50,40,18,'#a76440')+rect(39,51,42,30,15,'#b37549')+
 pair(g('rotate(-20 53 60)',rect(50,54,5,10,3,coffee)))+
 stroke('M49 74Q56 78 60 73Q64 78 71 74',coffee,3.5)
 return pair(ear)+head+(hide?'':rind)+`<g class="eyes">${pair(stroke('M20 51Q27 54 33 51',coffee,5))}</g>`+pair(rect(16,60,14,6,3,'#f7aa79'))+mouth
}
function capy(fit={}){
 const body=rect(59,105,99,76,34,'#af6d43')+rect(60,105,96,66,33,'#d99b63')+rect(81,122,56,51,26,'#edbe84')
 const tea=rect(134,142,32,26,12,'#72bfc1')+rect(138,148,21,13,6,'#8a543b')+rect(80,135,65,43,17,'#6bc0ba')+rect(78,134,69,12,6,'#acf1df')+rect(84,136,57,6,3,'#854932')+stroke('M116 125Q112 119 119 114M130 126Q126 122 130 118','#fff6d2',4)
 const paws=stroke('M70 132Q61 151 88 157','#a66442',22)+stroke('M154 130Q164 145 145 153','#a66442',22)
 const toes=rect(47,161,40,32,15,'#88553c')+rect(133,161,40,32,15,'#88553c')
 return svg(`<ellipse cx="109" cy="191" rx="93" ry="9" fill="#e9eed2"/>`+body+wardrobeLayer(3,fit)+tea+paws+toes+
 g('rotate(-3 106 60) translate(36 -3) scale(1.2)',faceWear(3,fit))+g('translate(22 80) scale(1.1)',p(sparkle,'#fcd367'))+g('translate(192 47) scale(1.3)',p(sparkle,'#fcd367'))+g('translate(180 29) scale(.68)',p(sparkle,gold)),'0 -8 220 219','mascot')
}
const buddies=['Seal','Red panda','Robot','Capybara','Dragon']
function dragonFace(){
 const pair=a=>a+g('translate(120 0) scale(-1 1)',a)
 const deep='#008e89', jade='#2ed7b0', mint='#78edc8', eyeInk='#123b4c'
 const horn=stroke('M40 34Q27 23 27 6M29 19L18 14','#ffac27',9)+stroke('M40 31Q27 22 27 5M30 17L18 12','#ffda53',8)
 const ear=p('M31 44C5 48 1 24 5 24Q22 24 31 36Z',deep)+p('M25 40Q15 40 10 30Q20 31 25 40',mint)
 const mane=p('M24 53Q14 61 6 56C3 67 13 74 17 74L10 79Q20 91 34 88Q47 99 60 97V49Z',deep)
 const head=p('M16 60Q16 22 60 22Q104 22 104 60C117 81 89 93 60 93C31 93 3 81 16 60Z',jade)
 const tuft=p('M39 29Q48 23 42 15Q49 13 54 19Q56 8 69 7Q63 14 66 20Q70 14 80 16Q72 21 78 30Q66 37 60 44Q50 32 39 29Z',deep)
 const eye=rect(29,46,11,17,6,eyeInk)+circle(32.5,50,2.2,white)
 const cheek=rect(21,65,13,6,3,'#ff9794')+circle(21,60,1.8,mint)+circle(25,56,1.6,mint)
 const muzzle=p('M35 76C35 62 45 58 60 58C75 58 85 62 85 76Q85 98 60 98Q35 98 35 76Z','#fff1bb')
 const mouth=`<g class="mouth">${p('M47 77Q60 80 73 77C72 96 48 96 47 77',eyeInk)+p('M52 88Q60 81 68 88Q60 94 52 88','#ff7972')+pair(p('M48 77L54 78Q51 87 48 77',white))}</g>`
 const whisk=stroke('M41 75C27 82 18 64 7 74','#fff1bb',3)
 return pair(horn+ear+mane)+head+tuft+pair(cheek)+muzzle+pair(whisk+g('rotate(-20 52 69)',rect(50,66,4,6,2,deep)))+mouth+`<g class="eyes">${pair(eye)}</g>`
}
function dragon(fit={}){
 const deep='#008e89',jade='#2ed7b0',shadow='#07b49e',mint='#78edc8',sun='#ffd756'
 const tail=p('M109 144Q173 189 184 114C188 97 201 105 201 123Q203 197 104 181Z',shadow)+p('M120 140Q180 183 185 111Q196 107 195 125Q183 180 127 167Z',jade)
 const crest=p('M185 122Q156 107 167 84L178 92Q174 76 188 61Q190 82 199 86L210 78Q222 102 197 121Z','#ffa22a')+p('M189 116Q174 108 174 99L183 104L187 85Q197 95 195 105L207 96Q206 108 189 116Z',sun)
 const spikes=p('M122 124L153 106Q164 100 158 113L153 128L169 129Q178 130 170 139L147 158Z',sun)
 const feet=p('M59 147Q32 145 36 164Q42 186 77 175L91 158Z',deep)+p('M102 167L98 184Q96 192 108 192H132Q148 190 137 177L125 162Z',deep)
 const body=p('M65 95Q38 128 63 163C85 190 140 182 155 162Q137 146 140 114L127 98Z',shadow)+p('M65 98Q39 132 66 159Q99 184 136 160Q128 133 133 101Z',jade)
 const belly=p('M71 111C42 139 70 174 105 171Q129 170 113 143L96 112Z','#fff1bb')+stroke('M69 133Q86 137 103 129M75 150Q95 155 112 146','#ffcf76',4)
 const wave=`<g class="paw">${stroke('M72 119Q44 139 26 119',shadow,23)+stroke('M70 116Q43 134 25 115',jade,21)+circle(18,111,15,jade)+circle(18,113,7,mint)}</g>`
 const arm=stroke('M128 115Q138 138 120 147',deep,22)+stroke('M125 112Q135 132 117 144',jade,22)+stroke('M126 118Q128 125 124 130',mint,5)
 const glints=g('translate(167 38) scale(1.35)',p(sparkle,sun))+g('translate(185 26) scale(.7)',p(sparkle,sun))+stroke('M11 78L6 70M22 74L21 64',mint,4)
 return svg(`<ellipse cx="113" cy="191" rx="78" ry="8" fill="#c5efe6"/>`+tail+crest+spikes+feet+wave+body+belly+wardrobeLayer(4,fit)+arm+g('rotate(-7 90 65) translate(21 1) scale(1.16)',faceWear(4,fit))+glints,'0 -5 220 211','mascot')
}

function robotFace(hide){
 const line='#101e2d',sky='#63c4fa'
 const rim=(d,fill,w=1.65)=>`<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round"/>`
 // Each appearance has its own paint server, even in the mascot picker.
 const id='wg-rotor-'+(robotFace.count=(robotFace.count||0)+1)
 const wheel=`<defs><linearGradient id="${id}"><stop stop-color="#ff3326"/><stop offset=".22" stop-color="#ff9b0b"/><stop offset=".39" stop-color="#ffe541"/><stop offset=".58" stop-color="#0deec2"/><stop offset=".74" stop-color="#149dff"/><stop offset=".87" stop-color="#7c47ec"/><stop offset="1" stop-color="#ff1ccc"/></linearGradient></defs>`+
 rim('M56 7H62V18H56Z','#23506f')+`<g class="botRotor">${rim('M59 6C42 -1 29 0 29 6Q30 15 59 8Q89 15 90 6C90 0 78 -1 59 6Z','url(#'+id+')',1.45)+stroke('M33 5Q36 3 41 4M79 4Q84 3 86 5','#ffffff74',1.55)}</g>`+
 rim('M55 5Q55 3 59 3T63 5V9Q63 11 59 11T55 9Z','#2e5876')
 // The crown tucks behind both panels. The bill shares their top edge.
 const dome='M17 50Q17 15 57 15Q94 15 96 39'
 const crown=p(dome+'L35 41Z','#ff3633')+
 p('M17 50Q18 28 36 22Q24 28 23 46Z','#d7222c')+
 p('M38 40Q40 15 57 15Q94 15 96 39Z','#6ce500')+
 p('M65.7 15.38Q94.25 18 96 39L76 36Q75 23 65.7 15.38','#ffea1c')+
 stroke('M38 40Q40 15 57 15',line,1.4)+stroke(dome,line,1.65)
 const shell=rim('M17 50L33.5 45V91L36 98Q19 98 18 92Q16 72 17 50Z','#3494e8')+
 rim('M33.5 45Q58 43 96 46Q97 70 95 92Q95 97 90 97Q63 99 36 98Q33.4 97 33.5 91Z',sky,1.5)+
 p('M34.3 45Q58 43 95.2 46V52Q58 49 34.3 51Z','#40a8ee')+stroke('M36 94Q36 96 41 96L75 96','#92ddff',1.4)
 const visor='M17 50Q32 34 62 34Q106 34 107 44Q107 48 96 50L96 46Q58 43 33.5 45Z'
 const bill=p(visor,'#0a79e2')+
 p('M24 48Q49 36 94 42Q105 44 104 47L96 50L96 46Q58 43 33.5 45Z','#0059af')+
 stroke(visor,line,1.65)
 const eye=(x,w)=>g(`translate(${x} 53)`,`<rect x="0" y="0" width="${w}" height="19" rx="2.8" fill="#fff" stroke="${line}" stroke-width="1.7"/>`+rect(w/2-3,5,6.3,9.5,3.15,'#0e1420'))
 return (hide?rect(17,33,79,32,7,'#328ddd')+rect(33,33,63,31,6,sky)+shell:crown+shell+bill+wheel)+`<g class="eyes">${eye(41.5,17.5)+eye(75.5,15.2)}</g><g class="mouth robotMouth">${stroke('M54 82Q66 81.7 79 82',line,1.8)}</g>`
}
function robot(fit={}){
 const edge='#101e2d',sky='#63c4fa',shade='#3295e5'
 const shape=(d,c)=>`<path d="${d}" fill="${c}" stroke="${edge}" stroke-width="2.4" stroke-linejoin="round"/>`
 const limb=(d,w)=>stroke(d,edge,w+4.6)+stroke(d,shade,w)+stroke(d,sky,w-6)
 const legs=limb('M84 155L77 181M126 156L139 172',23)+
 shape('M61 183Q61 173 76 173Q92 173 97 184Q99 193 92 193H68Q60 192 61 183Z',shade)+
 p('M66 184Q66 176 78 176Q92 176 95 186Q76 189 66 184Z',sky)+
 g('rotate(-22 144 175)',shape('M127 178Q126 165 141 164Q158 164 163 176Q165 184 159 185H135Q128 184 127 178Z',shade)+p('M132 176Q133 167 144 167Q157 167 161 178Q146 181 132 176Z',sky))
 const wave=`<g class="paw">${limb('M73 134Q47 145 28 112',20)+shape('M18 115C5 105 10 84 23 88Q31 90 31 100Q38 93 41 100Q44 109 36 115Q27 122 18 115Z',sky)+stroke('M16 101Q15 96 20 94','#b4ecff',3)}</g>`
 const arm=limb('M139 131Q163 150 181 134',20)+shape('M177 145C166 141 165 126 171 124Q175 122 178 129C182 113 201 115 201 129Q201 145 184 146Z',sky)
 const torso=shape('M73 114Q55 116 62 154Q63 166 79 167L132 165Q148 162 145 133Q145 111 129 113Z',shade)+
 p('M89 115Q77 118 79 153Q80 166 90 165L130 163Q145 161 143 133L139 119Z',sky)+
 p('M68 124L140 119L141 137Q91 142 68 131Z','#359fe7')+
 stroke('M88 160H108','#92ddff',2.8)
 const glints=stroke('M13 75L7 68M25 73L24 62','#75cbff',4)+g('translate(188 64) scale(1.3)',p(sparkle,'#ffd452'))+g('translate(202 42) scale(.8)',p(sparkle,'#ffdf72'))
 const head=g('rotate(-4 105 78) translate(31 0) scale(1.32)',faceWear(2,fit))
 return svg(`<ellipse cx="109" cy="193" rx="84" ry="8" fill="#d4eaf7"/>`+legs+arm+wave+torso+wardrobeLayer(2,fit)+head+glints,'-2 -6 222 215','mascot')
}

symbols.friends=circle(34,16,9,'#b8a5ff')+rect(21,27,26,14,7,'#967bea')+circle(17,15,12,'#4bc6ff')+rect(1,28,32,16,8,'#1aa8e5')+stroke('M12 18Q17 22 22 18',white,2.5)
