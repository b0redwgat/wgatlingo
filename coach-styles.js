// The teacher's choice is private. An avatar may independently equip either style.
const collections=[
 ['Sea Captain','Snow Day'],['Teahouse','Trail Scout'],['Aviator','Racer'],['Hot Springs','Island Breeze'],
 ['Lantern Festival','Moonlight'],['Ski Day','Varsity'],['Cherry Blossom','Sea Princess'],['Moon Mage','Pirate'],
 ...extendedRoster.map(row=>row.slice(2))
]
function coachChoice(i){
 const style=state.coachStyles?.[i]
 return style===1||style===2?style:0
}
function coachBadge(i,n){
 if(!n)return ''
 if(i<2)return bayBadge(i,n)
 if(i===2)return togifBadge(n)
 if(i<5)return groveBadge(i,n)
 return guestBadge(i,n)
}
function coachArt(i,n){
 if(i>=8)return svg(ground+rosterArt(i,n),avatarFrame(0),'mascot figure-'+i)
 return i<5?figure(i,{},n):guestCoach(i,n)
}
function styleControls(){
 const i=state.coach,selected=coachChoice(i)
 const labels=['Classic',...collections[i]]
 return `<div class="line style-caption"><strong>Coach style</strong><small id="style-name" role="status">${labels[selected]}</small></div>
  <div class="coach-looks" role="group" aria-label="Coach style">${labels.map((style,n)=>btn(coachArt(i,n)+'<span>'+style+'</span>'+icon('check','style-picked'),'coachStyle:'+n,'','aria-pressed="'+(selected===n)+'"')).join('')}</div>`
}
function selectCoachStyle(n){
 if(!el('coach-style')||![0,1,2].includes(n))return
 const i=state.coach
 state.coachStyles=Array.from(coaches,(_,j)=>j===i?n:coachChoice(j))
 save()
 const titles=['Classic',...collections[i]]
 el('style-name').textContent=titles[n]
 if(el('coach-stage'))el('coach-stage').innerHTML=coachArt(i,n)
 modal.querySelectorAll('.coach-looks button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)))
 const pic=modal.querySelector('.wg-coach-choices input:checked+.avatar,.coach-summary .avatar')
 if(pic)pic.outerHTML=portrait(i,{},n)
 bounce(modal.querySelector('.coach-looks button[aria-pressed=true] .mascot'))
 if(!s)render()
}

function togifBadge(n){
 if(n===1){
  const leather='#844530',band='#5d3842',trim='#ffd496'
  const ear=rect(-3,43,13,34,6,leather)+rect(-4,43,9,31,4,trim)
  const lens=rect(22,15,39,31,13,trim)+rect(26,19,31,23,9,'#293d67')+
    p('M26 31Q26 19 35 19H46L26 38Z','#51cfff')+p('M36 42L56 23V28L42 42Z','#608bba')
  return p('M1 46Q3 -2 59 -2T119 46Q55 38 1 46',leather)+paired(ear)+
   rect(2,24,116,14,7,band)+paired(lens,66)+rect(59,26,14,9,4,trim)+propeller()
 }
 const dome='M-1 50Q-1 1 59 1Q116 1 119 42V57Q119 62 113 62Q112 47 96 46H41Q15 46 15 69Q15 79 7 79T-1 71Z'
 return p(dome,'#ff5541')+trimmed(dome,p('M47 -2Q33 17 35 46H55Q51 19 64 -2Z','#fff8d9')+
  p('M71 -1Q62 12 62 45H68Q68 13 77 -1Z','#ffce29')+
  stroke('M4 47L-3 53M6 57L-2 63','#e03330',6))+
  p('M12 55Q24 35 82 35Q113 35 119 42Q122 46 114 48Q64 40 12 55','#b3283c')+
  circle(8,64,12,'#173456')+circle(8,64,6,'#ffe071')
}
// Bao • Sea Captain / Snow Day. Maple • Teahouse / Trail Scout.
function bayBadge(i,n){
 if(i===0&&n===1){
  const cap=p('M19 15C-2 -4 30 -11 60 -11C90 -11 122 -4 101 15L96 22Q60 18 24 22Z','#c9e0ef')+
   p('M19 12C1 -5 34 -11 60 -11S119 -5 102 12Q60 4 19 12Z',white)
  const brim=p('M21 10Q60 5 99 10L97 23Q60 20 23 23Z','#285384')+
   p('M24 20Q60 17 96 20Q91 30 60 30Q29 30 24 20','#16345c')+
   stroke('M25 17Q60 13 95 17','#ffca38',3)
  const crest=circle(60,9,12,'#25538a')+oval(60,4,2.5,2.5,'none','#ffda55',2.5)+
   stroke('M60 7V16M56 8H64M53 12Q60 21 67 12','#ffda55',2.7)
  return cap+brim+crest
 }
 if(i===0&&n===2){
  const band=stroke('M6 45C14 -9 106 -9 114 45','#7c45cf',11)+
   stroke('M6 41C14 -11 106 -11 114 41','#ad78f8',8)
  const flake=stroke('M6 40V52M1 43L11 49M1 49L11 43',white,2.7)
  const muff=g('rotate(12 7 47)',oval(8,47,13,18,'#804acc')+
   oval(5,46,11.5,16,'#b07af9')+oval(5,44,10,12.5,'#ca98ff')+flake)
  return band+paired(muff)
 }
 if(i===1&&n===1){
  const wrap=p('M9 34Q12 25 20 21Q58 10 102 20L111 33Q63 24 9 34','#157f69')+
   p('M10 31Q15 21 24 19Q62 10 101 18L108 28Q63 20 10 31','#4dd6a2')
  const leaves=p('M100 25C105 8 116 8 122 8Q123 27 100 25M99 30C112 25 124 32 123 43Q105 47 99 30','#148b76')+
   p('M104 24Q116 16 127 23Q124 36 104 28','#66dd91')
  const sakura=[0,72,144,216,288].map(a=>g('rotate('+a+' 97 23)',oval(97,14,8,10,'#ff93af'))).join('')+
   circle(97,23,8,'#ff6489')+circle(97,23,5,'#ffe577')
  return wrap+leaves+sakura
 }
 if(i===1&&n===2){
  const hat=p('M19 22L28 -2Q30 -10 41 -9L60 -5L79 -9Q90 -10 92 -2L101 22Z','#d89e4f')+
   p('M30 13L36 -4Q38 -9 48 -7L60 -4L79 -9Q90 -10 92 -2L98 14Z','#f8c975')+
   p('M24 10Q59 5 96 10L100 19H20Z','#36725a')
  const brim=p('M16 16Q61 10 104 16L118 11Q123 10 122 16Q117 34 100 32Q60 24 20 32Q3 34 -2 16Q-3 10 2 11Z','#b8783f')+
   p('M16 16Q61 10 104 16L118 11Q123 10 122 16Q117 29 100 27Q60 19 20 27Q3 29 -2 16Q-3 10 2 11Z','#ffda8e')
  const badge=rect(49,4,22,19,6,'#2e755c')+p('M51 19L57 10L60 14L64 8L70 19Z','#fff1bf')
  return hat+brim+badge
 }
 return ''
}

// Bean and Jade have headpieces fitted to their ears and horns.
function groveBadge(i,n){
 if(i===3&&n===1){
  const towel=rect(33,10,54,16,7,'#9adadd')+rect(33,7,54,15,7,'#f7ffff')+
   rect(37,1,46,12,6,'#c4eff1')+rect(37,-2,46,12,6,white)+
   rect(69,-2,4,12,1,'#66ced5')+rect(72,12,4,10,1,'#66ced5')
  const steam=stroke('M18 6C13 1 23 -1 18 -7M97 7C92 2 102 0 97 -6','#b8ebf4',4)
  return steam+towel
 }
 if(i===3&&n===2){
  const brim=oval(60,23,65,12,'#d79735')+oval(60,20,65,11,'#ffda74')
  const crown=p('M20 21Q27 -7 46 -7H74Q96 -7 100 21Z','#ffc14b')+
   p('M24 9Q60 4 97 9L100 21Q60 15 20 21Z','#fb6355')+
   stroke('M36 3L41 0M47 2L51 -1','#ffe690',3.5)
  const hibiscus=g('translate(96 15)',p('M2 1Q3 -17 20 -15Q20 -1 2 1M3 3Q17 -4 23 7Q12 14 3 3','#2fa882')+
   [0,72,144,216,288].map(a=>g('rotate('+a+')',oval(0,-7,6,8,'#fff8dc'))).join('')+circle(0,0,5.5,'#ff962d'))
  return g('rotate(-5 60 20)',brim+crown+hibiscus)
 }
 if(i===4&&n===1){
  const cap=p('M35 23Q38 -1 60 -1Q82 -1 85 23Z','#e53542')+
   p('M48 20Q52 -1 60 -1Q69 1 72 20Z','#ff6951')+circle(60,-3,6,'#ffca4d')+
   rect(30,15,60,13,6,'#ad243e')+rect(30,15,60,4,2,'#ffd766')+
   circle(60,22,9.5,'#ffcd48')+circle(60,22,5.5,'#00a289')+circle(58,20,1.7,'#aef8cc')
  return cap
 }
 if(i===4&&n===2){
  const crescent=p('M4 -14C-8 -8 -6 8 9 9C-3 21 -22 5 -12 -9Q-6 -16 4 -14Z','#ffde78')
  const crown=p('M28 22Q43 27 60 12Q77 27 92 22Q84 37 60 38Q35 37 28 22','#6556c2')+
   stroke('M31 24Q47 29 60 18Q73 29 89 24','#d6c3ff',3.5)+
   g('translate(60 13) rotate(-18)',crescent)+g('translate(65 11) scale(.79)',p(sparkle,'#fff5b3'))+
   p('M60 28L66 34L60 41L54 34Z','#ffd46b')
  const drops=paired(circle(31,25,4,'#ffe7ac')+stroke('M19 35L14 45','#f6c955',2.5)+g('translate(13 47) scale(.85)',p(sparkle,'#ffe07b')))
  return crown+drops
 }
 return ''
}

// Face accessories use each guest's local head coordinates, shared by portraits and full figures.
function guestBadge(i,n){
 if(n!==1&&n!==2)return ''
 if(i===5){
  if(n===1){
   const frame=p('M25 9Q60 2 95 9Q103 11 102 20L100 30Q98 39 89 39H73Q67 39 64 34Q60 28 56 34Q53 39 47 39H31Q22 39 20 30L18 20Q17 11 25 9','#fffdf2')
   const lens=p('M28 14Q60 8 92 14Q98 15 96 23L95 28Q94 33 88 33H75Q70 33 67 29Q60 21 53 29Q50 33 45 33H32Q26 33 25 28L24 23Q22 15 28 14','#1eb6ed')
   return rect(9,20,102,12,6,'#ee3948')+frame+lens+
    p('M25 27Q26 33 32 33H45Q50 33 53 29Q60 21 67 29Q70 33 75 33H88Q94 33 95 28L96 22Q60 18 25 24Z','#3672db')+
    p('M32 32L43 13L52 12L40 33H33ZM45 33L57 12H61L51 30Q49 33 45 33','#bbf4ff')
  }
  return circle(62,2,4,'#ef9226')+
   p('M12 36Q19 0 62 0Q99 0 108 36Z','#ffbc29')+
   p('M52 2Q22 15 26 37L12 36Q19 6 52 2','#f29123')+
   p('M13 29Q73 19 112 32Q124 39 113 42Q75 33 13 37Z','#f79724')+
   p('M78 27Q109 29 116 36Q121 42 113 42Q88 36 64 36Z','#ffd966')+
   g('translate(54 5) scale(.36)',p(gemstar,'#fffef1'))
 }
 if(i===6){
  if(n===1){
   const flower=(x,y,s,color)=>g('translate('+x+' '+y+') scale('+s+')',
    Array.from({length:5},(_,k)=>g('rotate('+k*72+')',oval(0,-8,6,8,color))).join('')+circle(0,0,5,'#ffc332'))
   return p('M22 31Q24 6 52 14Q41 28 22 31M40 30Q52 9 63 16Q54 33 40 30M23 31Q28 54 12 59Q10 39 23 31','#45b770')+
    flower(44,21,.72,'#fc4983')+flower(26,31,.98,'#fff9ed')
  }
  const gems=paired(circle(29,30,4,white)+circle(37,33,3.5,white)+circle(45,35,3.5,white))
  return gems+p('M45 32L39 13Q39 9 43 11L53 18L58 6Q60 2 62 6L67 18L77 11Q81 9 81 13L75 32Z','#ffc13a')+
   rect(43,28,34,9,4,'#ffe282')+circle(60,28,7,'#b567f4')+circle(58,26,2,'#f6deff')
 }
 if(i===7){
  if(n===1){
   const crown=p('M11 29C20 9 46 -8 75 -8Q87 -8 103 4Q109 10 100 10L90 9Q103 17 109 30Z','#6746c7')
   const band=p('M19 17Q58 8 98 16L108 27H12Z','#493396')
   const brim=p('M8 25Q60 14 112 25C120 27 119 35 111 34Q60 28 9 34C1 35 0 27 8 25Z','#9862ee')
   const moon=p('M64 2A11 11 0 1 0 71 20A12 12 0 0 1 64 2','#ffe46e')
   return crown+band+brim+moon
  }
  const knot=p('M95 23Q100 3 115 6Q119 16 103 25Q120 24 120 37Q106 42 95 23','#f14f57')+circle(100,24,8,'#c43850')
  const skull=oval(60,15,10,8,'#fff8ec')+rect(55,18,10,8,2,'#fff8ec')+paired(circle(56,16,2.3,'#ca3a50'))
  return stroke('M70 48L106 28','#392955',4)+rect(68,34,29,34,14,'#392955')+stroke('M76 45L81 42','#695486',3)+knot+p('M13 33Q20 1 60 0Q97 -1 107 33Q60 24 13 33','#fb5158')+
   p('M13 27Q60 19 106 27L108 33Q60 27 11 33Z','#c63449')+skull
 }
 return ''
}

// A signature pose is a single illustration, shared between the wardrobe and the coach.
// Keep props and the limbs holding them on one moving layer.
function signaturePose(i,n){
 const head=(t)=>g(t,scope('headMotion',characterFace(i,{},n)))
 return [baoScene,mapleScene,togifScene,beanScene,jadeScene,pipScene,mochiScene,booScene][i](n,head)
}
function signatureFigure(i,n){
 return svg(ground+signaturePose(i,n),avatarFrame(0),'mascot figure-'+i+' signature style-'+n)
}

function baoScene(n,head){
 const body=bodyArt(0,{})
 if(n===1){
  const blazer=p('M44 155Q44 106 75 99H123Q145 116 141 149L137 172Q112 191 60 181Q43 172 44 155','#23538a')+
   p('M58 110L100 151L134 106Z',snow)+paired(p('M56 113L98 151L68 145L72 134L54 128Z','#397cca'),96)+
   stroke('M56 169H124','#ffbc3a',5)
  const wheel=Array.from({length:6},(_,k)=>g('rotate('+k*60+' 91 151)',
   stroke('M91 151V111','#ae5a32',7)+rect(86,107,10,14,5,'#f5a341'))).join('')+
   oval(91,151,31,31,'none','#a84c2f',11)+oval(91,149,31,31,'none','#f88b35',8)+
   circle(91,151,12,'#934734')+circle(91,150,10,'#ffcc48')+circle(91,150,5,'#ff9432')
  const flipper=p('M45 127Q26 124 29 146Q31 163 54 161L65 135Z','#346cc1')+
   stroke('M41 134L37 154','#ffd148',5)+oval(55,146,14,13,'#bedcf2')+oval(55,143,14,12,white)
  return scope('tailMotion',playerTail(0))+scope('breathing',body+blazer+head('translate(25 15) rotate(6 60 60) scale(1.11)')+
   g('translate(11 22) scale(.88)',scope('shipWheel',wheel+paired(flipper,91))))
 }
 const scarf=p('M86 116Q100 95 147 95Q175 92 193 70Q198 84 191 99Q176 124 118 113','#da3253')+
  trimmed('M86 116Q100 95 147 95Q175 92 193 70Q198 84 191 99Q176 124 118 113',stroke('M180 79Q183 103 193 104M168 86Q173 109 182 112','#ffe9ca',6))+
  p('M46 104Q85 111 139 98C160 105 148 132 110 134Q59 139 46 120Z','#d82c50')+
  stroke('M55 112Q85 132 138 111','#ff526a',14)+stroke('M108 119L111 129M120 116L124 126','#ffefc0',6)
 const snowball=circle(34,114,29,'#b9d6ee')+circle(32,110,27,white)+circle(19,113,3.6,'#dbf0ff')+circle(25,120,2.4,'#dbf0ff')
 const hug=p('M84 126Q95 127 92 140Q85 164 48 151C33 144 38 132 49 133Q66 138 76 130Z','#a9cde9')+
  p('M82 123C104 124 81 158 47 145Q29 136 47 131Q67 135 82 123','#f3fbff')
 const back=scope('tailMotion',g('translate(-3 0)',playerTail(0)))
 return back+scope('breathing',body+scarf+head('translate(37 14) rotate(-8 60 50) scale(1.09)')+
  g('rotate(-18 132 148)',p('M129 124C159 111 168 141 183 141Q189 160 162 159Q136 156 129 124','#c3e2f7'))+
  scope('snowToss',snowball+hug))
}

function mapleScene(n,head){
 const legs=paired(g('rotate(13 72 173)',rect(55,161,36,33,14,'#532e35')),100)
 const ears=scope('tailMotion',playerTail(1))
 const paws=paired(g('rotate(23 65 142)',oval(62,145,14,15,'#573035')+oval(59,143,11,13,'#734139')),100)
 if(n===1){
  const apron=rect(54,101,92,80,25,'#117961')+rect(63,103,74,73,20,'#12b68f')+
   paired(stroke('M57 117L72 135','#ffdf77',7),100)
  const mug=oval(124,149,16,13,'none','#f8dec2',7)+
   p('M65 134H134Q137 175 101 175Q65 175 65 134','#ffce99')+
   p('M65 134H134Q131 166 100 166T65 134','#fffbda')+
   oval(99.5,134,34.5,11,'#fff')+oval(99.5,135,29,8,'#91c63b')+
   p('M99 141Q82 135 89 132Q93 130 99 134Q107 128 111 132Q116 136 99 141','#f5ffcf')+
   p('M97 160Q86 163 85 152Q93 151 97 160M98 160Q99 149 111 150Q109 160 98 160','#25bd87')
  return ears+legs+scope('breathing',apron+head('translate(32 12) rotate(-5 60 60) scale(1.12)')+scope('teaHug',mug+paws))
 }
 const vest=rect(49,98,99,84,30,'#34825e')+p('M58 108L94 147L137 105','#ffbc35')+
  rect(84,121,22,16,7,'#ff863e')+g('rotate(-19 38 116)',rect(21,104,37,57,12,'#326c5d')+rect(17,96,46,22,11,'#66d7a6'))
 const map=p('M51 129L81 121L117 131L149 121V172L117 183L81 174L51 182Z','#fff0b4')+
  p('M81 121L117 131V183L81 174Z','#fbd687')+
  p('M54 143L72 134L83 141L94 159L80 153L54 164M121 137L145 127V161L130 159Z','#8fd67e')+
  stroke('M68 160Q73 167 80 165M89 159L94 153M103 153Q109 162 117 158','#ad7141',3.8)+
  stroke('M120 149L135 137M122 136L134 149','#f35443',5)
 return ears+legs+scope('breathing',vest+head('translate(36 15) rotate(7 60 60) scale(1.09)')+
  g('rotate(-5 100 155)',map+paired(oval(50,151,12,15,'#613534'),100)))
}

function togifScene(n,head){
 if(n===1){
  const boots=paired(g('rotate(18 73 175)',rect(53,167,37,23,11,'#2077c8')),100)
  const wing=p('M80 125L16 84Q1 76 2 94L11 122L67 151Z','#1c6299')+
   p('M80 119L13 82Q1 76 2 92L13 115L67 145Z','#ffba32')+
   p('M14 91L43 108L50 126L22 111Z','#fff1c2')
  const jacket=rect(52,107,96,71,26,'#a85633')+stroke('M100 132V176','#723a30',6)+
   paired(p('M59 118L98 141L83 156L58 132','#ffcb87'),100)+
   circle(120,157,8,'#ffce43')+circle(120,157,4,'#db6d31')
  const arms=paired(stroke('M61 135L24 128','#82412e',23)+stroke('M34 121L32 136','#ffe1a5',7)+
   rect(4,113,26,26,11,'#48b7ff')+rect(15,108,12,14,6,'#61ccff'),100)
  const scarf=p('M114 117C148 117 156 75 185 74L177 88L192 88Q163 116 120 132','#e53243')+
   stroke('M60 126Q99 145 142 121','#fb443f',14)
  return scope('jetFlight',g('rotate(-6 100 120)',paired(wing,100)+boots+arms+jacket+scarf+head('translate(36 25) rotate(5 60 66) scale(1.03 .91)')))
 }
 const wheels=paired(rect(16,141,36,49,11,'#172c48')+rect(17,137,34,46,10,'#34496a')+
  stroke('M25 143V167','#506281',6),100)
 const kart=rect(36,136,128,49,21,'#a71c37')+rect(32,131,136,45,20,'#ff393b')+
  p('M51 136L89 167L44 158Q36 152 37 145Z','#ff7751')+p('M150 136L115 166L157 157Q162 153 162 145Z','#ff7751')+
  oval(103,158,25,19,'#fff4cf')+g('translate(86 140) scale(.72)',bolt)+
  paired(rect(41,145,20,9,4.5,white),100)
 const wheel=stroke('M67 140Q100 104 133 140','#243956',10)+paired(rect(49,123,30,24,10,'#298ee0')+rect(49,121,30,21,9,'#62ccff'),100)
 return scope('roadRide',g('rotate(4 100 149)',wheels+rect(49,99,102,54,22,'#aa233a')+
  head('translate(27 0) rotate(-8 66 89) scale(1.15 1.04)')+kart+wheel))
}

function beanScene(n,head){
 if(n===1){
  const robe=rect(40,94,120,86,28,'#6bd5c8')+stroke('M66 111L98 144M132 111L91 155',white,13)+
   paired(p('M53 116Q25 119 26 152H68V121','#2ab3bd')+oval(50,154,19,13,'#bf7640'),100)
  const pool=oval(100,164,99,26,'#1ca4c2')+oval(100,159,98,23,'#64deee')+
   stroke('M70 158H101M82 170H132M28 163H51','#d0ffff',5)
  const duck=p('M133 150Q121 175 156 173Q178 173 177 150Q173 154 160 154Z','#ffbe1d')+
   circle(144,145,14,'#ffdf37')+rect(123,145,13,7,3.5,'#ff801d')+circle(139,142,3,'#643113')+
   oval(156,162,10,6,'#ffdf37')
  return scope('breathing',robe+head('translate(31 14) scale(1.15)'))+pool+scope('duckBobs',duck)
 }
 const shirt=rect(51,102,98,82,28,'#fd5a50')+p('M60 112L76 143L97 132L121 146L139 112Z','#fff0ac')+
  stroke('M97 132V181','#cb3e42',4)+circle(98,154,3,white)+circle(98,169,3,white)+
  paired(g('translate(126 153) rotate(22)',p('M0 20Q-21 1 -8 1Q-5 -17 4 0Q25 -1 0 20','#ffab66')+stroke('M0 20V5','#fa5b50',3)),100)
 const coco=stroke('M64 135L80 97L91 96','#ffd648',6)+circle(52,146,30,'#9d5436')+
  oval(52,131,26,9,'#fff3d2')+oval(52,132,20,5,'#fde09a')+stroke('M59 132L66 116','#ff9b32',6)+
  stroke('M44 132L34 105','#9c5d43',3)+p('M12 116Q19 101 28 96Q42 91 57 101Z','#ff4768')+
  p('M21 113L28 96L43 105Z','#ffeb99')+stroke('M44 163L38 158','#c57e49',5)+oval(31,148,13,12,'#b36c40')
 return toePair('#864327')+scope('breathing',shirt+p('M130 123Q141 116 149 132C159 149 143 166 128 148Q110 129 130 123','#b46b39')+
  head('translate(40 14) rotate(6 60 60) scale(1.10)')+coco)
}

function jadeScene(n,head){
 const tail=scope('tailMotion',playerTail(4))
 if(n===1){
  const robe=p('M67 105Q59 132 53 170Q103 196 154 169Q145 146 141 102','#df2047')+
   p('M74 104Q64 129 60 163Q106 185 146 164L136 103Z','#ff5144')+
   stroke('M72 111Q108 141 140 109M103 128V174','#ffcc4a',5)+
   [143,157].map(y=>stroke('M91 '+y+'h24','#ffe58b',5)).join('')+
   stroke('M135 132L147 147','#cc153f',26)+stroke('M135 149L150 138','#ffb02b',7)+circle(151,153,11,'#2acd99')
  const rod=stroke('M22 91L79 146','#762846',6)+circle(26,94,6,'#ffdd65')+
   stroke('M63 136L82 134','#d22232',23)+circle(60,127,13,'#13bd8e')
  const lantern=stroke('M26 98V119M26 153V180','#ffbc2d',5)+rect(12,112,28,8,4,'#ffd74a')+rect(13,152,26,9,4,'#ffa824')+
   rect(2,118,48,36,15,'#e7243d')+oval(26,136,14,18,'#ff753c')+g('translate(26 136) scale(1.25)',p(sparkle,'#fff48b'))+
   rect(20,164,12,16,5,'#ff4d46')
  return tail+toePair('#109779')+scope('breathing',robe+head('translate(38 9) rotate(6 60 60) scale(1.1)')+rod+scope('swingLight',lantern))
 }
 const cape=p('M60 112Q50 143 5 153Q37 190 87 169L158 153L139 113Z','#6a46c9')+
  rect(51,101,98,72,30,'#4845ab')+stroke('M59 115Q97 154 141 112','#b2a7ff',9)+
  g('translate(78 119) scale(.82)',p(gemstar,'#ffcc42'))+circle(98,139,5,'#fff3a1')
 const moon=p('M25 122C44 165 135 187 176 121Q185 110 184 129C162 217 36 221 16 128Q14 113 25 122','#ffb934')+
  p('M25 122C46 164 135 180 176 121Q185 110 184 129C157 205 43 210 16 128Q14 113 25 122','#ffe369')+
  stroke('M36 153Q53 173 83 176','#fff4ac',7)
 const wand=stroke('M129 152L170 88','#ffab36',7)+g('translate(142 62) rotate(13 24 24) scale(1.13)',p(gemstar,'#ffce36'))+
  g('translate(169 88) scale(1.36)',p(sparkle,'#fffbae'))+oval(144,131,12,12,'#2acc9e')
 return scope('moonFloat',cape+moon+oval(62,151,11,15,'#1fc7a0')+head('translate(25 10) rotate(-6 60 60) scale(1.09)')+wand)
}

function pipScene(n,head){
 const coat='#254987'
 const body=rect(46,61,108,115,48,coat)+rect(58,83,84,84,38,white)
 const top=head('translate(31 1) scale(1.15)')
 if(n===1){
  const skis=paired(p('M42 150Q46 139 74 141L87 186Q84 198 48 195Q29 194 33 180Z','#ff4343')+
   p('M43 149Q52 140 73 143L82 178Q85 189 47 188Q37 187 39 176Z','#3f96fc')+
   stroke('M45 176H76','#acfbff',6)+oval(60,157,21,11,'#ffb833'),100)
  const wings=paired(stroke('M36 105L6 173','#a4d9fa',6)+stroke('M3 158L19 163','#4e79b5',6)+
   p('M57 88Q44 94 17 112C3 127 19 145 61 123Z',coat),100)
  const jacket=p('M48 91Q96 111 152 94L150 134Q130 174 67 154Q45 139 48 91','#2b90df')+
   stroke('M58 129Q94 157 144 124','#94f5ff',7)
  const scarf=p('M120 104Q161 116 191 86Q194 96 181 105L199 109Q161 137 116 119','#d32e46')+
   stroke('M55 102Q100 136 145 105','#ff474d',19)
  return scope('skiTurn',g('rotate(-6 100 100)',wings+body+jacket+scarf+top+skis))
 }
 const jersey=p('M48 102Q100 133 151 103L149 144Q125 185 63 162L48 133Z','#02a79d')+
  stroke('M61 110L98 134L135 111M63 155Q102 178 141 151','#ffd039',6)+
  oval(99,142,6,6,'none',white,4)+oval(99,153,7,6,'none',white,4)
 const ball=circle(173,160,28,'#ef6d25')+circle(170,156,24,'#ff9236')+
  stroke('M148 148Q173 158 197 173M156 181Q164 151 188 137M151 173Q155 153 146 155M201 155Q182 152 178 185','#863738',3.6)
 const arms=p('M66 125Q25 127 8 90Q4 79 17 84Q36 99 64 84ZM140 111Q167 92 194 117Q199 128 173 126Q150 126 143 139Z',coat)
 return g('rotate(-5 100 130)',oval(68,178,24,12,'#ffb419')+oval(130,172,23,11,'#ffb419')+scope('breathing',body+arms+top+jersey))+
  g('translate(31 22) scale(.83)',scope('dribble',ball))
}

function mochiScene(n,head){
 const tail=scope('tailMotion',p('M120 140Q161 169 186 120C201 158 164 188 119 181Z','#fa5477')+
  p('M120 154Q171 179 187 124Q198 188 119 187','#ffa6c3'))
 const top=head(n===1?'translate(10 -3) rotate(-7 90 90) scale(1.46)':'translate(11 2) rotate(4 90 90) scale(1.45)')
 if(n===1){
  const dress=p('M69 100Q78 142 37 159Q55 188 123 176L154 161Q133 147 131 101','#db306c')+
   p('M72 120Q59 147 31 154Q51 179 79 165Q96 187 125 165Q151 176 163 151Q137 144 126 117','#fb5888')+
   paired(p('M99 135Q65 111 72 143Q82 153 99 136','#ffd74a'),100)+circle(100,136,8,'#ffe99b')
  const toes=oval(92,182,14,11,'#ff98ac')+oval(133,173,14,11,'#ff98ac')
  const flower=[0,72,144,216,288].map(a=>g('rotate('+a+' 151 139)',oval(151,126,10,13,'#fff2e5'))).join('')+circle(151,139,11,'#ffb519')
  return toes+scope('breathing',stroke('M68 119Q32 143 22 116','#ff9bb5',22)+dress+top+
   g('rotate(20 149 150)',stroke('M150 142V174','#338979',6)+flower+oval(136,153,13,9,'#ff9bb5')))
 }
 const dress=p('M62 118Q54 151 41 169Q95 193 151 169Q133 132 130 113Z','#8057df')+
  p('M66 115Q53 140 40 155Q74 190 102 158Q133 181 153 154L129 113Z','#29bfa8')
 const shell=paired(p('M97 175L59 144C48 133 65 115 79 128Q88 110 100 122L105 170','#7955ca')+
  p('M99 174L59 141C49 131 66 118 79 131Q87 113 100 125V174','#ae81ff')+
  stroke('M78 130L94 160','#d5b3ff',5),100)+circle(100,149,21,'#fcf5ff')+circle(104,143,13,'#d7efff')+
  g('translate(109 138)',p(sparkle,white))+paired(oval(62,150,12,15,'#ff8daf'),100)
 return tail+scope('breathing',dress+top+g('translate(7 22) scale(.93)',shell))
}

function booScene(n,head){
 const top=head('translate(14 11) scale(1.43)')
 if(n===1){
  const cloak=p('M40 112C51 168 16 152 8 180Q41 191 103 166Q144 188 191 176Q150 142 163 102','#5637a7')+
   paired(g('translate(34 170) scale(.7)',p(sparkle,'#dda3ff')),100)
  const spellbook=p('M37 143Q62 131 100 152Q133 131 163 143L157 177L100 191L43 177Z','#542987')+
   paired(p('M100 156Q71 138 35 144L44 172Q74 167 100 185Z','#ec9a39')+
   p('M100 150Q74 130 39 137L47 165Q76 165 100 179Z','#fff0ba')+
   p('M100 151Q76 124 50 129L54 157Q82 158 100 178Z','#fff9df')+
   stroke('M64 142L81 146M65 150L75 152','#ffc26c',4)+oval(40,157,14,12,'#b39aff'),100)
  return scope('guestMotion',cloak+top+scope('spellBook',spellbook)+scope('spellStar',g('translate(149 116)',p(sparkle,'#ffcd3b'))))
 }
 const sash=p('M27 123Q102 161 171 119L167 147Q119 183 32 149Z','#763d6e')+
  rect(84,140,31,26,6,'#ffbe36')+rect(90,146,19,14,3,'#58316b')+rect(98,151,14,5,2,'#ffdd6f')
 const hook=stroke('M45 143Q14 155 17 112','#aa8af0',25)+
  p('M11 97C-7 82 4 60 23 66Q-1 75 17 88Q24 92 24 104H12Z','#cff3ff')+rect(3,100,32,14,7,'#ffc231')
 const hand=p('M138 137Q145 126 175 118Q199 106 197 126Q193 150 155 156Z','#b79aff')
 return scope('guestMotion',top+sash+hand+g('translate(2 0)',scope('booHook',hook)))
}

function coachSummary(){
 const i=state.coach,label=coaches[i]===coachName()?coachName():coachName()+' · '+coaches[i]
 return '<div class="line wg-label"><span>Your coach</span>'+link('View all '+coaches.length,'coachGallery')+'</div>'+
  btn(coachAvatar()+'<strong>'+safe(label)+'</strong>'+icon('arrow'),'coachGallery','coach-summary')+
  '<section id="coach-style">'+styleControls()+'</section>'
}
function coachGallery(){
 const i=state.coach
 const title=j=>coachNames[j]===coaches[j]?coaches[j]:coachNames[j]+' · '+coaches[j]
 const lens=svg(oval(20,20,13,13,'none','currentColor',5)+stroke('M30 30L41 41','currentColor',5))
 pop(`<div class="coach-gallery">
  <h2>Choose your coach</h2>
  <div class="coach-search">${lens}<input id="coach-filter" class="wg-field" placeholder="Animal, name or style" aria-label="Search coaches by animal, name or style" type="search" autocomplete="off" enterkeyhint="search" aria-controls="coach-results"></div>
  <div id="coach-results" class="coach-list wg-coach-choices" role="radiogroup" aria-label="All coaches">
  ${coaches.map((name,j)=>`<label title="${safe(title(j))}">
   <input type="radio" name="wg-coach" aria-label="${safe(name)}" value="${j}" ${i===j?'checked':''}>
   ${portrait(j,{},coachChoice(j))}<strong>${safe(name)}</strong>${icon('check','style-picked')}
  </label>`).join('')}
  </div>
  <div id="coach-empty" hidden><strong role="status">No coaches found</strong>${link('Clear search','coachClear')}</div>
  <div id="coach-stage" aria-hidden="true">${coachArt(i,coachChoice(i))}</div>
  <section id="coach-style">${styleControls()}</section>
  <div class="gallery-actions"><span id="coach-caption" role="status">${safe(title(i))}</span>${button('Done','close','green')}</div>
 </div>`,true)
 const list=el('coach-results'),filter=el('coach-filter'),empty=el('coach-empty')
 const reveal=trackPickerSize(list,'label:has(:checked)')
 const rows=Array.from(list.querySelectorAll('label'))
 const keys=coaches.map((name,j)=>fold([name,coachNames[j],'Classic',...collections[j]].join(' ')))
 filter.oninput=()=>{
  const query=filter.value.trim().split(/\s+/).map(fold)
  rows.forEach((row,j)=>{row.hidden=!query.every(term=>keys[j].includes(term))})
  list.hidden=!rows.some(row=>!row.hidden)
  empty.hidden=!list.hidden
  list.scrollTop=0
  if(!filter.value.trim())reveal()
 }
 filter.onkeydown=e=>{
  if(e.isComposing)return
  if(e.key==='Escape'&&filter.value){
   e.preventDefault()
   filter.value=''
   filter.oninput()
  }else if(e.key==='Enter'){
   const matches=rows.filter(row=>!row.hidden)
   if(matches.length===1)matches[0].querySelector('input').click()
   if(matches.length)filter.blur()
  }
 }
 empty.querySelector('button').onclick=e=>{
  e.stopPropagation()
  filter.value=''
  filter.oninput()
  filter.focus()
 }
 list.onchange=e=>{
  if(!e.target.checked)return
  state.coach=Number(e.target.value)
  save()
  el('coach-stage').innerHTML=coachArt(state.coach,coachChoice(state.coach))
  el('coach-style').innerHTML=styleControls()
  el('coach-caption').textContent=title(state.coach)
  reveal()
  bounce(e.target.nextElementSibling)
  if(!s)render()
 }
 reveal()
}
