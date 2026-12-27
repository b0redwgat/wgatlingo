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
function coachCoat(i,n){
 if(!n)return ''
 if(i<2)return bayCoat(i,n)
 if(i===2)return togifCoat(n)
 return groveCoat(i,n)
}
function coachArt(i,n){
 if(i>=8)return svg(ground+rosterArt(i,n),'-5 -4 210 210','mascot figure-'+i)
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
function togifCoat(n){
 if(n===1){
  const coat=rect(38,112,112,80,0,'#a45836')+stroke('M98 133V181','#633742',6)+
   p('M77 130L97 154L85 158L74 150M121 130L99 154L110 158L125 148','#ffd496')+
   circle(115,165,8,'#ffe2a0')+circle(115,165,4,'#ed932b')
  const scarf=p('M81 133Q64 159 20 151Q27 167 39 171Q25 170 23 176Q69 184 85 141','#d72c49')+
   stroke('M60 131Q96 145 140 127','#fa4d4c',15)
  return trimmed(torsoShapes[2],coat)+scarf
 }
 const suit=rect(38,110,122,80,0,'#ef4145')+p('M48 154Q100 173 151 154V192H48Z','#24385d')+
  stroke('M52 153Q101 169 150 153','#fff6d2',5)+
  stroke('M62 126Q100 150 135 126','#ae2937',8)+
  circle(103,151,16,'#24385d')+g('translate(90 137) scale(.55)',bolt)
 return trimmed(torsoShapes[2],suit)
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

function bayCoat(i,n){
 if(i===0&&n===1){
  const collar=p('M55 103Q96 96 135 99L126 125L93 151L63 132Z','#265ba2')+
   stroke('M62 117L68 128L92 145L121 124L126 113','#9acbff',3.5)+
   p('M68 110L93 132L119 106Z',white)
  const tie=p('M91 129L83 161L74 155L65 156Q72 139 91 129','#de3847')+
   p('M94 130Q106 134 111 158L104 155L101 165Q92 157 90 131','#fc5559')+
   rect(82,124,19,16,7,'#dc3444')+rect(82,123,19,13,6,'#ff7160')
  return collar+tie
 }
 if(i===0&&n===2){
  const end='M88 121Q109 123 102 141Q94 159 72 166Q63 167 64 156Q65 151 74 145Q84 138 88 121Z'
  const tail=p('M101 118Q119 134 110 154Q98 159 92 149Q99 137 88 121Z','#c73550')+
   stroke('M68 160L64 164M75 162L71 167M82 159L79 165','#e54761',5)+
   p(end,'#fc5869')+trimmed(end,stroke('M69 143Q77 154 90 155M76 136Q87 146 97 147','#ffefbf',5))
  const scarf=p('M49 105Q93 103 135 98C153 111 134 132 101 134Q62 135 49 120Q43 114 49 105','#d73956')+
   p('M48 105Q89 110 137 99Q146 110 132 118Q96 138 55 120Q44 115 48 105','#ff6c79')+
   p('M113 108Q124 127 109 135Q95 141 87 124Z','#f14961')+
   stroke('M100 124Q111 120 114 113','#ff7f86',7)
  return tail+scarf
 }
 if(i===1&&n===1){
  const apron=stroke('M68 107L82 136M131 108L118 136','#42d29a',9)+
   rect(64,129,72,48,13,'#0c7664')+rect(66,128,68,45,13,'#1aa87f')+
   stroke('M74 136V148M126 136V148','#6de4b2',4)
  const tea=oval(114,154,7,6,'none','#fff2ce',4)+p('M86 148H114Q114 165 100 165Q86 165 86 148','#fff2ce')+
   oval(100,148,14,3.7,white)+oval(100,149,11,2.5,'#a5da4b')+
   stroke('M86 166H114','#95efc1',3)+
   p('M99 143Q88 145 89 136Q98 135 99 143M100 143Q100 134 110 133Q111 143 100 143','#ddff93')
  return apron+tea
 }
 if(i===1&&n===2){
  const vest=paired(p('M63 165L72 106L96 116V176H71Q62 176 63 165','#408563')+
   rect(69,152,22,17,4,'#67b981')+rect(69,152,22,7,3,'#94d8a0')+circle(80,157,2,'#377a5d'),100)
  const scarf=p('M62 111L82 103L100 123L117 103L137 111Q132 133 100 142Q70 133 62 111','#ffb244')+
   p('M99 132L82 145L92 146L94 157L101 138L108 158L111 149L120 148L103 132Z','#ff873f')+
   rect(92,129,16,12,4,'#713930')+rect(92,130,16,7,3,'#b15c38')
  const pins=circle(78,141,6,'#ffdd6b')+circle(78,141,3,white)+circle(122,141,6,'#76dafa')+circle(122,141,3,white)
  return vest+pins+scarf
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

function groveCoat(i,n){
 if(![3,4].includes(i)||![1,2].includes(n))return ''
 const both=art=>paired(art,100)
 const robe=(base,details,sleeve,trim)=>{
  const shape=torsoShapes[i]
  const arms=both(stroke('M67 125Q53 141 62 157',i===3?'#bc7844':'#2cba91',21)+
   stroke('M67 125Q58 134 58 145',sleeve,24)+stroke('M49 147L66 143',trim,6.5))
  return p(shape,base)+trimmed(shape,details+p('M36 167Q96 189 164 163V190H36Z','#27377919'))+arms
 }
 if(i===3&&n===1){
  const folds=stroke('M67 103L107 147','#66c9cd',19)+stroke('M67 103L107 147',white,12)+
   stroke('M134 102L86 159','#62bfc4',19)+stroke('M134 102L86 159',white,12)
  const sash=rect(49,153,105,17,6,'#248aa4')+rect(49,157,105,5,2,'#4cb5c0')+
   g('rotate(-8 114 161)',rect(103,154,24,15,5,'#2ca2b2')+rect(111,152,9,19,4,'#70d7d1'))
  return robe('#88e0d8',folds+sash,'#62c9c9',white)
 }
 if(i===3){
  const motifs=both(g('translate(82 148) rotate(-24)',p('M-3 14C-19 0 -11 -12 -4 -4C-7 -21 9 -18 5 -5C14 -15 17 2 -3 14','#ffac82')+
    stroke('M-4 13L0 -5','#ff6956',2.6)))
  const collar=both(p('M66 106L100 135L82 128L77 136L62 115Z','#ffeac0'))+
   p('M76 105H124L100 134Z','#ffc874')+stroke('M100 133V185','#d74a49',3)+
   [142,155,168].map(y=>circle(100,y,2.8,'#fffac6')).join('')
  return robe('#ff6956',motifs+collar,'#f95b4d','#ffd787')
 }
 if(n===1){
  const trim=stroke('M57 111Q99 153 145 108','#ab2444',15)+stroke('M57 109Q99 151 145 106','#ffbd44',6)+
   stroke('M100 130V186','#ad263d',4)
  const braid=[144,161].map(y=>stroke('M87 '+y+'H113','#ffda70',4)+circle(100,y,5,'#ffb739')+circle(99,y-1,2.2,'#ffec95')).join('')
  return robe('#f34842',trim+braid,'#cf2a3c','#ffca49')
 }
 const cape=p('M66 112Q58 142 33 172Q69 189 100 163Q137 186 162 163Q142 145 132 111Z','#6555bf')+
  stroke('M39 168Q52 174 66 170M138 165L154 160','#a58ff0',4)
 const night=p('M55 110Q100 165 145 110V101H55Z','#8573df')+
  stroke('M67 119Q100 155 133 119','#bca5ff',5)+circle(100,137,11,'#4e4397')+
  g('translate(90 127) scale(.42)',p(gemstar,'#ffdc62'))+
  g('translate(80 153)',p(sparkle,'#fae4a3'))+g('translate(114 166) scale(.74)',p(sparkle,'#dbc9ff'))+
  circle(121,147,2.8,'#a598ef')+circle(92,169,2.8,'#a598ef')
 return cape+robe('#433f9a',night,'#6655c0','#ffc85f')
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
  return knot+p('M13 33Q20 1 60 0Q97 -1 107 33Q60 24 13 33','#fb5158')+
   p('M13 27Q60 19 106 27L108 33Q60 27 11 33Z','#c63449')+skull
 }
 return ''
}

function guestStyle(i,n){
 if((n!==1&&n!==2)||i<5||i>7)return ''
 const offset=['translate(31 7) scale(1.15)','translate(10 -4) scale(1.5)','translate(10 13) scale(1.5)'][i-5]
 const hat=g(offset,guestBadge(i,n))
 let outfit
 if(i===5){
  if(n===1){
   const end=g('rotate(14 71 122)',rect(60,119,21,46,6,'#cd3347')+rect(60,151,21,5,0,'#ffac91'))
   outfit=end+p('M53 101Q99 123 147 101Q157 100 156 114Q154 132 100 132T44 114Q43 100 53 101Z','#f94d59')+
    rect(57,108,25,24,9,'#ff7674')
  }else{
   const vest=p('M47 108L74 115L100 132L126 115L153 108Q162 183 100 184T47 108','#08a79f')
   const trim=stroke('M69 113L100 134L131 113M58 161Q100 186 142 161','#ffcb44',6)
   const eight=circle(100,146,7,'#fffdf0')+circle(100,157,8.5,'#fffdf0')+circle(100,146,3,'#08a79f')+circle(100,157,3.8,'#08a79f')
   outfit=vest+trim+eight
  }
 }else if(i===6){
  if(n===1){
   const ribbon=paired(p('M100 148L90 171L83 166L75 168L92 144Z','#cc3760')+
    p('M99 143Q73 122 77 147Q77 164 100 146Z','#ee4575'),100)
   outfit=ribbon+circle(100,145,7,'#ffd665')+circle(98,143,2.5,'#fff7dc')
  }else{
   outfit=p('M69 152Q99 139 131 152L146 176Q136 184 121 180Q100 193 79 180Q64 184 54 176Z','#8a63e3')+
    p('M70 151Q100 138 130 151L139 166Q129 175 118 168Q100 179 82 168Q71 175 61 166Z','#37cfc4')+
    stroke('M80 144Q100 155 120 144','#fff7e9',5)+circle(100,150,6,'#ffc640')
  }
 }else if(n===1){
  const cape=p('M40 135Q99 166 160 135Q168 165 176 179Q139 181 100 157Q61 181 24 179Q32 165 40 135Z','#5837ad')
  const collar=paired(p('M38 127Q62 145 100 151Q99 161 63 164Q48 165 38 127Z','#8c5de5'),100)
  outfit=cape+collar+circle(100,155,10,'#ffc53a')+g('translate(100 155) scale(.86)',p(sparkle,white))+
   paired(g('translate(48 166) scale(.77)',p(sparkle,'#d6c0fc')),100)
 }else{
  outfit=p('M34 139Q100 159 166 139L163 153Q100 174 37 153Z','#573c70')+
   rect(85,146,30,22,6,'#ffcd3b')+rect(91,151,18,12,2,'#573c70')+
   rect(99,155,12,4,2,'#ffcd3b')+
   g('rotate(18 149 150)',rect(139,142,20,17,5,'#bf6939')+rect(138,142,22,8,4,'#e59556')+circle(149,149,2.5,'#ffe689'))
 }
 return outfit+hat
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
  el('coach-style').innerHTML=styleControls()
  el('coach-caption').textContent=title(state.coach)
  reveal()
  bounce(e.target.nextElementSibling)
  if(!s)render()
 }
 reveal()
}
