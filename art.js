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
function temple(){
 const roof=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,rect(-35,0,70,32,1,'#ffaf80')+[-29,-5,19].map(x=>rect(x,2,10,30,1,'#df6146')).join('')+p('M-55 2Q-16 -2 0 -32Q16 -2 55 2Q45 15 0 13Q-45 15 -55 2','#217f81')+p('M-55 2Q-16 -2 0 -32Q3 -9 31 5Q-11 13 -55 2','#43b5a8')+stroke('M-56 0Q-46 12 0 10Q46 12 56 0','#165f70',5))
 return svg(circle(91,81,68,'#e8faff')+circle(49,57,19,'#ffce66')+rect(9,69,59,8,5,white)+rect(129,53,54,8,5,'#daf5fc')+p('M2 136L31 108L42 118L70 81L129 125L157 78L194 136Z','#b3e7da')+stroke('M99 11V46','#ffa62b',5)+circle(99,12,6,gold)+roof(99,106,1.05)+roof(99,78,.86)+roof(99,50,.71)+rect(90,122,18,23,8,'#994335')+rect(54,142,90,9,4,'#74b5a7')+[[32,120,20],[58,128,16],[156,112,24],[179,130,12],[130,134,11]].map(([x,y,r],i)=>circle(x,y,r,i%2?'#63c667':'#95db57')).join('')+rect(7,135,69,15,8,'#73cd47')+rect(118,135,80,15,8,'#73cd47')+rect(36,156,50,6,3,'#baeafa')+rect(95,156,69,6,3,'#baeafa')+rect(68,166,58,5,3,'#d1f6ff'),'0 0 203 174','temple')
}
symbols.friends=circle(34,16,9,'#b8a5ff')+rect(21,27,26,14,7,'#967bea')+circle(17,15,12,'#4bc6ff')+rect(1,28,32,16,8,'#1aa8e5')+stroke('M12 18Q17 22 22 18',white,2.5)

// Small scenes along the learning path. Distant shapes share the page palette.
function landmark(u){
 const scene=u%4
 if(!scene)return temple()
 const base=circle(101,79,72,'var(--sky)')+circle(scene===2?52:141,48,19,scene===2?'#ffe49a':'#ffbf58')
 const mist=rect(16,63,50,7,4,'var(--mist)')+rect(126,51,58,7,4,'var(--mist)')
 const water=rect(10,139,181,11,6,'#36bdd5')+rect(54,155,81,6,3,'var(--water)')+rect(114,166,42,5,3,'var(--water)')+rect(141,155,32,6,3,'var(--water)')
 const hill=(x,y,scale,fill)=>g(`translate(${x} ${y}) scale(${scale})`,
  p('M-36 0C-23 -32 -28 -100 0 -100C24 -100 21 -34 37 0Z',fill)+stroke('M-15 -51Q-12 -80 -5 -85','#ffffff38',6))
 let body=''
 if(scene===1){
  const bamboo=stroke('M54 141V116M149 140V123','#285d69',5)+circle(54,112,11,'#a1db4d')+circle(149,117,9,'#7cd146')
  const arch=p('M31 140Q101 67 171 140H140Q101 100 62 140Z','#c74e43')+
    stroke('M27 136Q101 60 175 136','#ff7f51',9)+stroke('M30 122Q101 47 172 122','#f9b14d',5)+
    [[37,116],[58,100],[79,90],[101,86],[123,90],[144,100],[165,116]].map(([x,y])=>rect(x-2.5,y-5,5,22,2.5,'#ffb34d')).join('')
  body=hill(112,140,.98,'var(--distant)')+hill(65,140,1.18,'#358e8c')+hill(142,140,.7,'#49b6a4')+hill(36,140,.64,'#62c58b')+bamboo+arch+
    circle(32,135,13,'#72ce63')+circle(44,136,8,'#a2df51')+circle(171,133,16,'#6acd79')+circle(155,137,9,'#92d747')
 }else if(scene===2){
  const sails=g('translate(100 124)',stroke('M2 0V-98M46 -4V-71','#b16843',5)+
   p('M-51 -12Q-56 -52 8 -93Q-3 -53 10 -16Z','#ff5753')+
   p('M21 -16Q14 -43 50 -68Q44 -38 51 -18Z','#ff9754')+
   stroke('M-42 -40L3 -52M-26 -61L5 -73M-48 -23L6 -31M23 -27L47 -35M28 -43L46 -51','#ae3b47',4)+
   p('M-74 -15Q-42 -2 75 -15L61 17Q0 25 -53 17Z','#ae4939')+
   stroke('M-72 -13Q-34 0 72 -13','#ffc647',7)+stroke('M-48 4H-20','#ee7654',5))
  body=hill(45,140,.5,'var(--distant)')+hill(154,140,.61,'var(--distant)')+
   '<g class="sailboat">'+sails+'</g>'
 }else{
  const tower=(x,y,w,col,glass)=>rect(x,y,w,145-y,6,col)+Array.from({length:Math.floor((136-y)/14)},(_,i)=>rect(x+6,y+8+14*i,w-12,5,2,glass)).join('')
  body=tower(19,92,30,'#467fac','#85cdf7')+tower(94,75,31,'#586dc1','#9ba9ff')+
    p('M125 141Q135 89 125 47L153 32L161 141Z','#62c9f7')+p('M140 141Q159 77 137 41L153 32L161 141Z','#448cdb')+
    tower(151,98,29,'#227ab6','#91e2ff')+
    stroke('M48 141L72 99L96 141M72 139V38','#879ed7',9)+stroke('M72 38V12','#ffa9b8',5)+
    [ [46,12],[100,22] ].map(([y,r])=>circle(72,y,r,'#fa5c86')+rect(72-r-2,y-3,2*r+4,6,3,'#a0407c')+circle(72-r*.32,y-r*.5,r*.21,'#ffacc9')).join('')+
    circle(72,14,4,'#ffdf73')+tower(101,112,30,'#9d89f0','#dfd9ff')
 }
 return svg(base+mist+body+water,'0 0 203 174','landscape')
}
symbols.refresh=stroke('M41 21A17 17 0 1 0 39 34M41 8V21H28','currentColor',5)
symbols.copy=rect(5,4,28,32,6,'currentColor')+rect(12,10,32,36,7,'var(--surface)')+rect(16,14,27,30,6,'currentColor')+rect(20,18,19,22,3,'var(--surface)')
