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
 const list=el('coach-results')
 if(list){
  if(list.classList.contains('all-looks')){
   const active=list.querySelector('input[value="'+i+'"][data-look="'+n+'"]')
   const prev=list.querySelector('input:checked')
   if(prev)prev.checked=false
   if(active){
    active.checked=true
    active.closest('label').scrollIntoView({block:'nearest'})
   }
  }else{
   const pic=list.querySelector('input:checked+.mascot')
   if(pic)pic.outerHTML=coachArt(i,n)
  }
 }else{
  const pic=modal.querySelector('.coach-summary .avatar')
  if(pic)pic.outerHTML=portrait(i,{},n)
 }
 bounce(modal.querySelector('.coach-looks button[aria-pressed=true] .mascot'))
 if(!s)render()
}

function togifBadge(n){
 if(n===1){
  const dome=p('M0 53V42C0 6 23 -1 60 -1C96 -1 119 8 119 43V55Q108 46 93 46H40Q10 46 0 53','#854335')+
   p('M24 38Q25 -1 61 -1C105 -1 116 14 118 38Z','#ae6037')
  const flap=rect(-2,33,19,52,8,'#693338')+oval(4,67,11,15,'#4c3036')+oval(2,66,8,12,'#f5aa4d')
  const lens=rect(29,11,38,34,13,'#633335')+rect(29,8,38,34,13,'#ffd273')+
   rect(33,12,30,26,9,'#224867')+
   p('M33 23Q33 12 43 12H54L33 32ZM39 38L61 16Q63 18 63 22L46 38Z','#55bfdc')
  return dome+rect(-1,20,120,12,5,'#4d2b36')+flap+rect(62,24,18,8,4,'#ffc350')+paired(lens,70)+propeller()
 }
 const dome='M-3 57V47Q-3 -2 58 -2Q122 -2 122 51L121 99Q121 117 101 119H25Q-3 116 -3 92Z'
 const helmet=p(dome,'#fc4039')+trimmed(dome,p('M44 -5Q25 12 27 53H44Q44 9 57 -4ZM63 -3Q52 12 52 46H57Q58 11 69 -3Z','#fff6dd')+
  p('M-8 78Q11 88 30 83V91H-8Z','#b51e39'))+
  rect(17,38,104,76,17,'#912539')
 // Paint the rim around the face, leaving the eyes and poker face untouched.
 const visor=trimmed('M-9 -23H135V124H-9ZM26 61V93Q26 109 41 109H100Q115 109 115 93V61Q115 44 100 44H41Q26 44 26 61Z',helmet)
 const hinge=circle(8,72,14,'#26374c')+circle(7,72,8,'#c8e3f2')+stroke('M4 75L10 69','#64849f',3)
 return visor+hinge+propeller()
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
  const leaves=p('M100 25C105 8 116 8 122 8Q123 27 100 25M99 30C112 25 124 32 123 43Q105 47 99 30','#148b76')+
   p('M104 24Q116 16 127 23Q124 36 104 28','#66dd91')
  const sakura=[0,72,144,216,288].map(a=>g('rotate('+a+' 97 23)',oval(97,14,8,10,'#ff93af'))).join('')+
   circle(97,23,8,'#ff6489')+circle(97,23,5,'#ffe577')
  return g('translate(19 0) scale(.85)',leaves+sakura)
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
   const blossom=(x,y,k,c)=>g('translate('+x+' '+y+') scale('+k+')',
    [0,72,144,216,288].map(a=>g('rotate('+a+')',p('M0 0C-12 -5 -7 -17 -3 -14L0 -12L3 -14C7 -17 12 -5 0 0',c))).join('')+
    circle(0,0,4.8,'#ffc237'))
   const ribbon=p('M39 24Q37 5 48 5Q66 4 61 14L44 28Q19 32 18 13Q18 6 39 24Z','#c8265c')+
    p('M42 27Q58 15 76 20Q65 32 42 27M31 24Q14 20 15 48Q32 42 31 24','#f34777')
   return ribbon+blossom(49,21,.87,'#ff6682')+blossom(30,27,1.1,'#fff5ed')
  }
  const pearls=paired(circle(32,29,4,white)+circle(40,32,4,'#faf0ff')+circle(48,34,4,white))
  return pearls+p('M42 30L38 11Q38 8 42 10L52 17L58 5Q60 1 62 5L68 17L78 10Q82 8 82 11L78 30Z','#ffb631')+
   rect(41,25,38,8,4,'#ffe469')+p('M60 11C58 16 44 30 60 34C76 30 62 16 60 11','#2584a5')+
   p('M60 11C59 16 49 30 59 30Q66 30 65 23Z','#4ce4d4')+circle(58,24,2,white)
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
 const body=sealBody()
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
  const boat=p('M6 132L100 150L194 132Q179 193 100 193Q21 193 6 132','#e54445')+
   p('M6 132L100 150L194 132Q186 152 170 165Q104 184 30 165Q16 156 6 132','#fef6dc')+
   p('M4 126Q100 147 196 126Q198 132 191 137Q96 157 9 137Q4 133 4 126','#faaf2b')+
   paired(circle(37,153,10,'#5275ae')+circle(37,153,6,'#223d68'),100)
  const waves=p('M8 170Q27 190 50 177Q76 189 100 176Q123 190 150 177Q178 188 193 168Q191 197 148 191Q126 202 100 192Q76 200 50 191Q15 199 8 170','#23abe9')
  return scope('boatRoll',blazer+head('translate(31 15) rotate(5 60 60) scale(1.13)')+boat+
   g('translate(42 50) scale(.64)',scope('shipWheel',wheel+paired(flipper,91))))+scope('seaFoam',waves)
 }
 const scarf=p('M86 116Q100 95 147 95Q175 92 193 70Q198 84 191 99Q176 124 118 113','#da3253')+
  trimmed('M86 116Q100 95 147 95Q175 92 193 70Q198 84 191 99Q176 124 118 113',stroke('M180 79Q183 103 193 104M168 86Q173 109 182 112','#ffe9ca',6))+
  p('M46 104Q85 111 139 98C160 105 148 132 110 134Q59 139 46 120Z','#d82c50')+
  stroke('M55 112Q85 132 138 111','#ff526a',14)+stroke('M108 119L111 129M120 116L124 126','#ffefc0',6)
 const snowball=circle(34,114,29,'#b9d6ee')+circle(32,110,27,white)+circle(19,113,3.6,'#dbf0ff')+circle(25,120,2.4,'#dbf0ff')
 const hug=p('M84 126Q95 127 92 140Q85 164 48 151C33 144 38 132 49 133Q66 138 76 130Z','#a9cde9')+
  p('M82 123C104 124 81 158 47 145Q29 136 47 131Q67 135 82 123','#f3fbff')
 const sled=stroke('M5 162Q4 187 42 187H179','#ff5c55',10)+stroke('M56 162V182M144 162V182','#cd254d',9)+
  rect(28,155,151,16,8,'#9c4534')+rect(28,153,151,10,5,'#ffaf49')
 return scope('toboggan',g('rotate(-5 100 145)',g('translate(0 -6)',playerTail(0))+g('translate(0 26) scale(1 .71)',body)+sled+scarf+
  head('translate(39 12) rotate(8 60 50) scale(1.09)')+p('M129 126C149 123 172 138 180 152Q167 165 139 148Q130 141 129 126','#c3e2f7')+
  scope('snowToss',snowball+hug)))
}

function mapleScene(n,head,fit={}){
 const ink='#4c2634',warm='#713632'
 const torso='M34 143Q34 90 85 90T136 143Q136 181 96 181H74Q34 181 34 143Z'
 const tail=scope('tailMotion',playerTail(1))
 const feet=paired(rect(44,161,34,33,15,ink),85)
 if(n===1){
  const silk=p(torso,'#098871')+trimmed(torso,p('M47 94H115L77 139H36Z','#43cca1')+
   stroke('M42 102L94 143M130 104L54 160','#d8ffdb',8)+
   rect(27,143,113,18,1,'#ffb641')+rect(27,150,113,5,0,'#ffdc7b'))
  const sleeve=p('M52 113Q28 108 24 132L20 154Q17 171 30 173Q48 176 57 159L65 142Z','#1ebb96')+
   p('M40 146Q39 161 51 168L60 157L58 141Z','#70e1ae')
  const bowl=p('M59 135H111Q111 161 85 161Q59 161 59 135Z','#ffdea3')+
   p('M59 135H111Q111 154 85 154Q59 154 59 135Z','#fffbdf')+oval(85,135,26,7,'#fff')+
   oval(85,136,21,4.5,'#a2cf42')+stroke('M80 146Q85 151 90 146','#40ac7c',3)
  const paws=paired(g('rotate(-23 58 147)',oval(58,147,12,13,ink)),85)
  const steam=scope('teaSteam',stroke('M78 128q5 -3 0 -8M92 127q-5 -4 0 -8','#fff',3))
  const tea=scope('teaHug',paired(sleeve,85)+bowl+paws+steam)
  return tail+feet+scope('breathing',silk+head('translate(17 8) rotate(5 67 68) scale(1.13)')+tea)
 }
 if(n===2){
  const shirt=p(torso,'#edaf54')+trimmed(torso,p('M35 151Q85 167 135 151V190H35Z','#2b6256')+
   paired(rect(50,130,27,21,6,'#ffdd8c')+p('M50 130H77L64 140Z','#bf7834')+circle(64,137,2,'#fff3c4'),85))
  const pack=rect(25,99,120,62,18,'#24584c')+rect(12,98,37,56,13,'#317860')+rect(13,97,36,19,8,'#62b077')
  const straps=paired(stroke('M47 110L44 148','#235f50',9),85)
  const sleeves=paired(g('rotate(23 34 132)',rect(22,125,25,38,12,ink)+rect(18,110,33,31,11,'#ffd277')),85)
  const tie=p('M44 106L85 136L126 106Z','#c23936')+
   p('M44 106Q85 121 126 106L85 130Z','#ff5745')+
   p('M84 130L78 140L86 149L94 139L88 129Z','#ea3b35')+rect(77,125,16,10,4,'#ffd352')
  return tail+feet+scope('breathing',pack+sleeves+shirt+straps+tie+head('translate(17 9) rotate(-4 68 70) scale(1.14)'))
 }
 const body=p(torso,warm)+trimmed(torso,oval(86,126,36,44,'#ff8234')+oval(86,129,27,27,'#fff0d1'))+
  tailored(fit,torso,'translate(85 117) scale(1.05 .83)')
 const paw=oval(51,172,21,23,ink)+oval(51,177,10,8,'#bc6454')+
  circle(42,165,3.5,'#f49a7e')+circle(51,162,3.5,'#f49a7e')+circle(60,165,3.5,'#f49a7e')
 const sleeve=sleeveColor(fit.outfit)||warm
 const arm=stroke('M38 119Q34 136 53 136',sleeve,23)+oval(56,135,13,12,ink)
 const seat=g('rotate(-20 51 172)',paw)+g('translate(71 1) rotate(24 51 172)',paw)
 const pose=fit.look?'translate(13 7) scale(1.19)':'translate(5 2) rotate(-5 72 68) scale(1.27)'
 return tail+scope('breathing',body+paired(arm,85)+head(pose))+seat
}
// Give all three versions the same boxy build, offset face and rounded mitts.
function togifScene(n,head,fit={}){
 const flying=n===1,racing=n===2
 const blue='#61c7ff',ink='#24354e'
 const coat=flying?'#985536':racing?'#f33c3b':blue
 const hem=flying?'#5b3032':racing?'#b91f37':'#249eea'
 const sleeve=sleeveColor(fit.outfit)||(racing?hem:coat)
 const shoe=n?ink:'#278fdc'
 const foot=(x)=>rect(x-15,156,30,32,8,hem)+rect(x-19,173,40,21,9,shoe)+
  (n?rect(x-19,186,40,8,4,flying?'#5e3840':'#d1e7f5'):rect(x-10,173,31,20,9,'#43b2fa'))
 const shell='M49 130Q49 107 67 107H132Q151 107 151 130V157Q151 174 134 174H66Q49 174 49 157Z'
 const jacket=p(shell,hem)+rect(63,110,88,60,15,coat)
 const hand=(x,y,color)=>rect(x-13,y-13,26,28,11,color)+rect(x+5,y-12,12,17,6,color)
 const sleeveArt=stroke('M64 125Q46 126 40 154',sleeve,27)+
  (n?stroke('M29 145L52 150',racing?white:hem,racing?6:8):'')+hand(39,163,n?ink:blue)
 const rolled=stroke('M140 127Q176 135 165 155',sleeve,27)+stroke('M156 141L178 151',white,6)+
  g('rotate(-55 156 157)',hand(156,157,ink))
 const left=n?g('rotate(10 64 125)',sleeveArt):sleeveArt
 const arms=left+(racing?rolled:g('translate(200 0) scale(-1 1)',sleeveArt))
 let detail=tailored(fit,shell,'translate(102 118) scale(1 .75)')
 let scarf=''
 if(flying){
  scarf=scope('pilotScarf',p('M130 130C153 101 175 124 202 91Q202 119 181 128Q166 136 130 130','#ec2e42')+
   p('M132 129Q158 107 193 133Q168 149 132 129','#c31e43'))
  const collar=paired(p('M56 122Q50 112 69 110H102V128L83 144Q78 147 72 141Z','#ffebbe'),102)
  const pin=stroke('M118 143H137M122 149H133','#ffcf6d',4)+circle(127,144,5,'#ffcf6d')
  detail=rect(99,129,5,41,2,'#623637')+rect(98,142,7,11,3,'#ffbe59')+
   rect(56,164,89,10,5,hem)+collar+rect(64,111,77,17,8,'#ee3446')+pin
 }else if(racing){
  const sash=p('M44 147L154 113V134L44 168Z',white)+p('M44 156L154 122V134L44 168Z',ink)
  const buckle=rect(52,162,96,12,6,ink)+rect(92,162,20,12,3,'#9fc5dd')
  detail=trimmed(shell,sash)+buckle+g('translate(110 132) scale(.44)',bolt)
 }
 const pose=flying?'translate(27 19) rotate(-5 70 75) scale(1.12 .87)':racing?'translate(32 20) rotate(4 64 88) scale(1.14 .86)':'translate(26 21) scale(1.19 .9)'
 const neck=(!n&&!fit.outfit)?rect(59,115,81,17,8,'#39acee'):''
 const body=scarf+arms+jacket+neck+detail+head(pose)
 return foot(racing?70:74)+foot(racing?130:126)+scope('breathing',racing?scope('roadRide',body):body)
}
function beanScene(n,head){
 if(n===1){
  const pool=oval(100,164,99,26,'#1ca4c2')+oval(100,159,98,23,'#64deee')+
   stroke('M70 158H101M82 170H132M28 163H51','#d0ffff',5)
  const duck=p('M133 150Q121 175 156 173Q178 173 177 150Q173 154 160 154Z','#ffbe1d')+
   circle(144,145,14,'#ffdf37')+rect(123,145,13,7,3.5,'#ff801d')+circle(139,142,3,'#643113')+
   oval(156,162,10,6,'#ffdf37')
  const tub=p('M12 144H188Q183 186 165 191H35Q15 188 12 144','#c47a45')+
   [41,67,99,131,157].map(x=>stroke('M'+x+' 165v20','#a25a34',4)).join('')+
   stroke('M19 171Q100 193 181 171','#804129',6)
  const fruit=circle(52,138,12,'#ff9c11')+p('M53 128Q41 135 36 118Q46 116 53 128','#62bd55')
  return tub+g('translate(8 37) scale(.92 .7)',pool)+scope('breathing',head('translate(21 16) rotate(-4 60 60) scale(1.27)'))+
   g('translate(0 -15)',scope('duckBobs',duck))+fruit+stroke('M74 151H117M36 156H61','#caffff',5)
 }
 const shirt=rect(51,102,98,82,28,'#fd5a50')+p('M60 112L76 143L97 132L121 146L139 112Z','#fff0ac')+
  stroke('M97 132V181','#cb3e42',4)+circle(98,154,3,white)+circle(98,169,3,white)+
  paired(g('translate(126 153) rotate(22)',p('M0 20Q-21 1 -8 1Q-5 -17 4 0Q25 -1 0 20','#ffab66')+stroke('M0 20V5','#fa5b50',3)),100)
 const coco=stroke('M64 135L80 97L91 96','#ffd648',6)+circle(52,146,30,'#9d5436')+
  oval(52,131,26,9,'#fff3d2')+oval(52,132,20,5,'#fde09a')+stroke('M59 132L66 116','#ff9b32',6)+
  stroke('M44 132L34 105','#9c5d43',3)+p('M12 116Q19 101 28 96Q42 91 57 101Z','#ff4768')+
  p('M21 113L28 96L43 105Z','#ffeb99')+stroke('M44 163L38 158','#c57e49',5)+oval(31,148,13,12,'#b36c40')
 const raft=oval(104,151,89,37,'#eb444a')+oval(104,145,89,32,'#fff5dc')+
  paired(p('M16 153Q30 172 60 173L70 147L32 132Z','#fb534e'),104)
 return scope('boatRoll',raft+g('translate(6 9) rotate(9 100 101)',shirt+
  head('translate(40 14) rotate(6 60 60) scale(1.10)')+coco)+
  g('rotate(18 144 164)',oval(155,171,16,22,'#a45931')+oval(123,171,16,22,'#b86a3a')))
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
  const ribbons=p('M83 115Q40 125 19 106Q26 148 62 150L100 127L134 150Q185 143 186 115Q146 134 115 110','#b91648')
  const shoes=g('rotate(23 95 170)',rect(56,162,38,22,10,'#058774'))+g('rotate(-28 128 179)',rect(116,163,38,22,10,'#059776'))
  return tail+shoes+scope('breathing',ribbons+g('rotate(-12 108 125)',robe)+head('translate(38 11) rotate(13 60 60) scale(1.13)')+rod+scope('swingLight',lantern))
 }
 const cape=p('M60 112Q50 143 5 153Q37 190 87 169L158 153L139 113Z','#6a46c9')+
  rect(51,101,98,72,30,'#4845ab')+stroke('M59 115Q97 154 141 112','#b2a7ff',9)+
  g('translate(78 119) scale(.82)',p(gemstar,'#ffcc42'))+circle(98,139,5,'#fff3a1')
 const moon=p('M25 122C44 165 135 187 176 121Q185 110 184 129C162 217 36 221 16 128Q14 113 25 122','#ffb934')+
  p('M25 122C46 164 135 180 176 121Q185 110 184 129C157 205 43 210 16 128Q14 113 25 122','#ffe369')+
  stroke('M36 153Q53 173 83 176','#fff4ac',7)
 const wand=stroke('M129 152L170 88','#ffab36',7)+g('translate(142 62) rotate(13 24 24) scale(1.13)',p(gemstar,'#ffce36'))+
  g('translate(169 88) scale(1.36)',p(sparkle,'#fffbae'))+oval(144,131,12,12,'#2acc9e')
 return scope('moonFloat',g('rotate(9 98 109)',cape+moon+oval(62,151,11,15,'#1fc7a0')+head('translate(21 12) rotate(-14 60 60) scale(1.13)')+wand))
}

function pipScene(n,head){
 const coat='#254987'
 const body=rect(46,61,108,115,48,coat)+rect(58,83,84,84,38,white)
 const top=head(n===1?'translate(31 5) rotate(4 60 60) scale(1.14)':'translate(34 6) rotate(6 60 60) scale(1.08)')
 if(n===1){
  const skis=paired(g('rotate(17 57 170)',rect(11,158,87,23,11,'#ee3447')+rect(9,154,87,21,10,'#ffba3c')+
   stroke('M22 164H40','#fff3b8',7)+rect(52,146,32,28,11,'#4871c2')+rect(50,147,34,9,5,'#a2f0ff')),100)
  const wings=paired(stroke('M36 105L6 173','#a4d9fa',6)+stroke('M3 158L19 163','#4e79b5',6)+
   p('M57 88Q44 94 17 112C3 127 19 145 61 123Z',coat),100)
  const jacket=p('M48 91Q96 111 152 94L150 134Q130 174 67 154Q45 139 48 91','#2b90df')+
   stroke('M58 129Q94 157 144 124','#94f5ff',7)
  const scarf=p('M120 104Q161 116 191 86Q194 96 181 105L199 109Q161 137 116 119','#d32e46')+
   stroke('M55 102Q100 136 145 105','#ff474d',19)
  return scope('skiTurn',g('translate(4 6) scale(.935) rotate(-10 100 100)',wings+body+jacket+scarf+top+skis))
 }
 const jersey=p('M48 102Q100 133 151 103L149 144Q125 185 63 162L48 133Z','#02a79d')+
  stroke('M61 110L98 134L135 111M63 155Q102 178 141 151','#ffd039',6)+
  oval(99,142,6,6,'none',white,4)+oval(99,153,7,6,'none',white,4)
 const ball=circle(173,160,28,'#ef6d25')+circle(170,156,24,'#ff9236')+
  stroke('M148 148Q173 158 197 173M156 181Q164 151 188 137M151 173Q155 153 146 155M201 155Q182 152 178 185','#863738',3.6)
 const arms=p('M68 124Q20 153 9 121Q7 116 21 115Q49 109 61 96Z',coat)
 const jump=p('M133 117Q169 96 165 71Q182 63 186 91Q189 120 148 137','#28548b')
 return scope('hoopLeap',g('rotate(-7 100 130)',g('rotate(37 75 160)',oval(58,166,24,12,'#ffb419'))+
  g('rotate(-31 118 171)',oval(129,175,24,12,'#ffb419'))+body+arms+top+jersey+jump)+
  g('translate(36 -83) scale(.82)',scope('spinBall',ball)))
}

function mochiScene(n,head){
 if(n===1){
  const ribbon=p('M61 49C12 48 37 82 8 107Q18 100 27 102Q41 87 40 70Q42 56 61 65Z','#ec326c')
  const tutu=p('M68 102H129Q124 141 178 134C168 163 133 172 95 170Q56 168 39 144Q69 138 68 102Z','#d73363')+
   p('M67 112Q52 125 18 131Q21 151 53 151Q56 169 95 163Q124 173 144 153Q170 160 184 131Q141 137 129 111Z','#fb5980')+
   p('M72 116Q50 132 34 133Q49 148 73 143Q83 155 106 149Q135 155 153 135Q124 133 119 107Z','#ff9db2')+
   p('M65 95H123L122 130Q101 142 71 131Z','#ec326c')+stroke('M71 129Q93 137 122 129','#fff2e7',7)+
   g('translate(122 130)',[0,72,144,216,288].map(a=>g('rotate('+a+')',oval(0,-7,5,8,'#fff5ed'))).join('')+circle(0,0,5,'#ffaf30'))
  const slippers=stroke('M87 142L101 183M116 150Q133 177 158 160','#ffadbf',17)+
   p('M91 177Q100 183 109 176C124 201 91 202 91 177M149 154Q159 167 150 171C177 170 172 143 149 154','#d9366c')+
   stroke('M90 163L106 169M103 163L93 172','#ff5c87',4)
  const arms=mochiArm(56,111,63,1.04,'#ff9eb6')+
   p('M119 86Q175 103 176 73Q176 59 184 64Q188 52 192 63Q202 57 196 73Q191 116 128 104Z','#ff9eb6')
  const petals=p('M16 165Q13 151 32 161Q24 178 16 165M167 31Q165 20 180 16Q178 29 167 31M141 179Q128 177 132 190Q147 190 141 179','#ff7e9d')
  return scope('breathing',petals+ribbon+slippers+g('translate(1 -5) rotate(-11 99 133)',tutu)+arms+
   head('translate(10 -4) rotate(-9 74 77) scale(1.24)'))
 }
 // The scalloped overskirt is cut to follow the fluke and the body in one curve.
 const fluke=p('M88 144Q146 172 166 128Q139 118 161 95Q177 103 175 126Q184 105 199 105Q199 140 178 140Q157 174 88 150Z','#0eb2b4')+
  p('M166 127Q156 116 161 103Q172 114 166 127M174 134Q184 114 196 111Q190 129 174 134','#81f1dc')
 const dress=p('M44 99Q79 88 122 106L146 157Q168 171 170 185Q135 182 110 188Q38 198 39 149Z','#8152d1')+
  p('M48 107L115 106Q126 139 155 152Q151 169 124 169Q91 192 70 177Q38 183 30 157Q44 147 48 107Z','#bf97ff')+
  p('M49 111Q77 78 117 104Q120 149 141 157Q115 164 89 154Q52 174 36 157Z','#28c9bc')+
  p('M47 109Q57 146 87 145Q119 147 122 111Z','#6a48bb')+
  stroke('M55 121Q85 150 118 121','#ffcf58',7)+circle(87,137,11,'#ffcd59')+circle(87,137,7,'#f5fcff')
 const glints=g('translate(20 138)',p(sparkle,'#bff8ff'))+g('translate(164 34) scale(1.12)',p(sparkle,'#f4e1ff'))+circle(182,49,4,'#ffdc75')
 return scope('wiggleSwim',glints+g('translate(0 8)',fluke)+dress+mochiArm(49,123,-28,.9)+mochiArm(120,117,-56,.88)+
  head('translate(9 5) rotate(-9 76 74) scale(1.28)'))
}

function booScene(n,head){
 const top=head(n===1?'translate(15 20) rotate(7 60 60) scale(1.35)':'translate(18 8) rotate(-9 60 60) scale(1.34)')
 if(n===1){
  const cloak=p('M5 96Q34 88 89 127Q156 86 193 98C166 122 165 154 196 174Q125 201 103 166Q46 191 4 175Q35 146 5 96','#6742ba')+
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
 const coat=p('M38 114L26 173Q106 193 171 173L157 111Z','#1d417a')+
  p('M69 114L65 175L123 176L129 116Z','#fff3cf')+stroke('M69 163H121M69 174H121','#fc5057',6)
 return scope('guestMotion',coat+top+g('translate(0 -6)',sash)+g('translate(-7 8)',hand)+g('translate(2 0)',scope('booHook',hook)))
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
  <div class="closet-heading">
   <h2>Choose your coach</h2>
   <div class="browse-kind" role="group" aria-label="Browse by">
    <button type="button" aria-pressed="true" aria-controls="coach-results">Coaches</button>
    <button type="button" aria-pressed="false" aria-controls="coach-results">Outfits</button>
   </div>
  </div>
  <div class="coach-search">${lens}<input id="coach-filter" class="wg-field" placeholder="Animal, name or style" aria-label="Search coaches by animal, name or style" type="search" autocomplete="off" enterkeyhint="search" aria-controls="coach-results"></div>
  <div id="coach-results" class="coach-list wg-coach-choices" role="radiogroup" aria-label="All coaches">
  </div>
  <div id="coach-empty" hidden><strong role="status">No coaches found</strong>${link('Clear search','coachClear')}</div>
  <div id="coach-stage" aria-hidden="true">${coachArt(i,coachChoice(i))}</div>
  <section id="coach-style">${styleControls()}</section>
  <div class="gallery-actions"><span id="coach-caption" role="status">${safe(title(i))}</span>${button('Done','close','green')}</div>
 </div>`,true)
 const list=el('coach-results'),filter=el('coach-filter'),empty=el('coach-empty')
 const reveal=trackPickerSize(list,'label:has(:checked)')
 const browse=[...modal.querySelectorAll('.browse-kind button')]
 let rows,keys
 function fill(outfits){
  list.classList.toggle('all-looks',outfits)
  list.setAttribute('aria-label',outfits?'All coach outfits':'All coaches')
  empty.querySelector('strong').textContent=outfits?'No outfits found':'No coaches found'
  keys=[]
  list.innerHTML=coaches.map((name,j)=>(outfits?[1,2]:[coachChoice(j)]).map(n=>{
   const label=outfits?collections[j][n-1]:name
   const description=outfits?title(j)+' · '+label:title(j)
   keys.push(fold([name,coachNames[j],...(outfits?[label]:['Classic',...collections[j]])].join(' ')))
   const selected=state.coach===j&&coachChoice(j)===n
   return `<label title="${safe(description)}"><input type="radio" name="wg-coach" aria-label="${safe(outfits?description:name)}" value="${j}" data-look="${n}" ${selected?'checked':''}>
    ${coachArt(j,n)}<strong>${safe(label)}</strong>${icon('check','style-picked')}</label>`
  }).join('')).join('')
  rows=Array.from(list.querySelectorAll('label'))
  filter.oninput()
 }
 browse.forEach((button,idx)=>button.onclick=()=>{
  if(button.getAttribute('aria-pressed')==='true')return
  browse.forEach((b,j)=>b.setAttribute('aria-pressed',String(idx===j)))
  fill(idx===1)
  chime('switch')
 })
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
  if(list.classList.contains('all-looks')){
   const n=Number(e.target.dataset.look)
   state.coachStyles=coaches.map((_,j)=>j===state.coach?n:coachChoice(j))
  }
  save()
  el('coach-stage').innerHTML=coachArt(state.coach,coachChoice(state.coach))
  el('coach-style').innerHTML=styleControls()
  el('coach-caption').textContent=title(state.coach)
  reveal()
  bounce(e.target.nextElementSibling)
  if(!s)render()
 }
 fill(false)
}
