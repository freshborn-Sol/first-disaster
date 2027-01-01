// 각 행은 선택 전, 이후에는 화면의 선택지 순서. 각 칸은 장소 / 자세 / 도구 / 배경 소품.
// 점(.)은 같은 장소, -는 도구 없음. 계산은 game.js에서만 한다.
export const shots={
 f:[
 ['porch','closed reach','bottles hold water'],
 ['village hold phone','neighbor shout','lane walk','roof reach'],
 null, // 산불 대피로는 forkScene에서 방향과 연기 경계까지 따로 그린다.
 ['fields','ridge walk','paddy walk shoes'],
 ['ash sit','ash wipe tears','yard hold goggle','basin wipe water','ash wipe - rub'],
 ['clinic sit','clinic shout - report','clinic hold pain','clinic lie'],
 ['move','ditch walk light beam','ditch walk phone glow','ditch walk - follow'],
 ['empty','empty sit tent','empty sit blanket','empty sit clothes','empty lie - box'],
 ['truck','truck hold tumbler pour','trade hold choco','truck reach - cups'],
 ['news','news hold radio signal','checkpoint walk','office reach']
 ],
 q:[
 ['shake','runout walk','under sit'],
 ['landing','lift stop','stairs reach gloves','stairs walk helmet'],
 ['dust','dust hold mask','dust hold smoke','dust wipe towel','dust shout - cough'],
 ['block','block wipe whistle sound','detour walk','block shout - voice'],
 ['camp sit','camp sit blanket','camp sit clothes','camp sit tent','camp sit - paper'],
 ['cans','cans hold tool opened','canline hold food','give reach food'],
 ['crack','stairwell reach','barrier'],
 ['wc','cubicle hold toilet','other walk paper','ration hold water','queue'],
 ['offline hold phone','online hold power','sent hold off','offline call - fail'],
 ['news','news hold radio signal','news hold search loading']
 ],
 t:[
 ['bath','bath reach - fill','home hold phone charge','balcony reach rope tie'],
 ['window','outside reach - chair','inside walk','window stand - crack'],
 ['outage','lit hold light beam','outage hold candle curtain','outage hold phone glow'],
 ['flood','tunnel stop','hill walk raincoat'],
 ['desk','desk hold docs','desk hold phone photo','queue'],
 ['court sit','court sit blanket','court sit clothes','court sit tent','court lie - box'],
 ['heel sit','heel sit aid patch','heel sit clothes sock','heel stand shoes','heel sit - sore'],
 ['shop','shop hold cash buy','shop hold power trade','street back'],
 ['sink','sink wipe hygiene','sink wipe thermo','sink reach water wash','lunch hold food'],
 ['news','news hold radio signal','exit run - crowd','office reach']
 ]
};
const ink='#14110f',yellow='#ffda35',red='#f54a2e',blue='#4772b9',white='#fff8dc',light='#aee8f5',dark='#2a3049';
const g=(x,y,s,body,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
const path=(d,c='none',w=5,stroke=ink)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const cross=path('M-12-38H12V-12H38V12H12V38H-12V12H-38V-12H-12Z',red);
const arrow=path('M0 18H57V0L103 36L57 72V54H0Z',yellow);
const waves=path('M0 0Q21 19 0 38M17-12Q52 19 17 50', 'none',7);
const phone=rect(0,0,38,64,dark,7)+rect(5,7,28,44,light,2)+dot(19,57,2,white);
const bolt=path('M26 8L6 35H18L13 55L34 25H22Z',yellow,3);
const tap=path('M0 70V20Q0 0 20 0H80V38H55V24H25V70Z','#94abc4')+path('M13 0V-20M-3-20H29');
const drop=path('M0 0Q-25 32 0 33Q25 32 0 0Z',light,3);
const seat=rect(0,0,185,24,'#d29858',6)+path('M15 24V81M170 24V81','none',11);
const npc=(c='#abb4c7',med=false)=>path('M-39 0V-65Q-33-102 0-99Q33-102 39-65V0Z',c)+dot(0,-116,30,'#efd0a4')+
 (med?rect(-32,-152,64,30,'white',5)+g(0,-137,.3,cross):path('M-31-118Q-35-159 6-149Q34-146 32-120L-11-133Z',dark))+dot(-12,-115,2,ink);
const line=repeat(3,i=>g(552+i*68,300-i*7,.8,npc(['#a995aa','#93adc0','#cab299'][i])));
const table=rect(0,0,221,100,'#a36441')+rect(-8,-16,237,24,'#efb46f',5);
const house=(c=white)=>rect(0,0,214,165,c)+path('M-18 0L105-98L230 0Z',red)+rect(89,65,67,100,dark)+rect(20,38,42,55,light);
const lamp=path('M0 0V45')+path('M-27 45H27L53 78H-53Z',yellow)+path('M-16 78Q0 115 16 78',white);
const mat=path('M0 0H220L275 65H-50Z','#b5c9da')+rect(5,6,76,32,white,12);
const shoe=path('M0 0L26 11L51 6L67 31L107 43Q124 52 116 70H0Z','#df6439')+path('M0 55H118M53 19L41 26M67 32L56 39');
const tree=rect(-10,-110,20,110,'#a05e37')+path('M0-239L-63-143H-40L-84-76H84L40-143H63Z','#4d906b');
const marks=path('M0 0L-12-32M16 0L35-35M31 12L65 0','none',8,red);
function hall(time,screen=false){
 const [wall,floor,glass]=({night:['#383b63','#625883','#111d39'],dawn:['#f5c698','#c17e5c','#ff914a'],day:['#c5e4e5','#d6a270',light]})[time];
 return rect(-4,-4,768,410,wall)+rect(-5,286,770,120,floor)+rect(-4,0,770,38,dark)+
 repeat(3,i=>g(36+i*139,83,1,rect(0,0,106,95,glass)+path('M53 0V95M0 47H106')))+
 path('M0 344H760M145 286L18 400M377 286V400M610 286L745 400','none',3,'#704f47')+
 g(503,0,.85,lamp)+(screen?rect(462,110,276,188,'#6d999e',9)+path('M563 110V298M647 110V298'):'')
}
const outdoors=(a,night=false)=>a.sky(night?'#121736':'#529dd1',night?'#59639b':'#ffefbc')+
 dot(137,85,46,night?white:yellow)+path('M0 204L115 142L350 226L600 118L760 208V320H0Z',night?'#29305a':'#769f78')+
 rect(-5,279,770,128,night?'#424468':'#a8ae78');
function typhoon(a,b,fx){
 const {rain,cloud,flats,P}=a;
 const bathroom=g(508,152,1,tap)+rect(472,219,260,106,white,28)+rect(462,200,280,31,'#d0e2ec',13);
 const chair=path('M0 0V80H84M4 82L-7 156M77 82L94 156','none',14)+rect(-4,70,93,20,'#f39149',6)+rect(-12,-20,34,86,'#f39149',9);
 const glass=rect(430,33,296,235,blue)+path('M578 33V268M430 150H726','none',9)+g(435,48,.37,rain);
 const pot=path('M-23 0Q-112-90-18-46Q-3-136 20-41Q109-100 25 0Z','#58a464')+path('M-57 0H57L39 78H-39Z','#d76335');
 const street=a.sky('#243971',light)+cloud+flats(0,130,160,'#6c71a3')+flats(540,188,238,'#848298')+rect(-5,275,770,135,'#555675')+rain;
 switch(b){
 case 'bath':return hall('day')+bathroom+(fx==='fill'?rect(479,242,246,71,'#57c8ed',18)+path('M574 192V255','none',15,light):g(587,165,.56,drop));
 case 'home':return hall('day')+g(546,77,3,phone+bolt)+path('M604 273V314H702V223','none',9)+rect(677,166,57,60,white,7);
 case 'balcony':return street+g(576,207,1.15,pot)+path('M448 178H760M485 134V304M707 134V304M500 185L680 212M500 212L680 185','none',10,'#efbc69');
 case 'window':return hall('dawn')+glass+g(534,92,.93,chair,-15)+g(452,90,1,marks)+(fx==='crack'?path('M683 62L569 142L632 162L529 239M569 142L495 114M632 162L689 200'): '');
 case 'outside':return street+g(539,140,1.14,chair,12)+path('M466 210Q603 149 619 221T744 184','none',9,white);
 case 'inside':return hall('day')+rect(506,55,185,244,'#946244')+rect(528,74,145,225,dark)+g(540,152,1.2,arrow);
 case 'lit':case 'outage':return rect(-4,-4,770,414,b==='lit'?'#c2a46c':'#222542')+rect(0,301,760,100,'#554560')+glass+g(173,0,1,lamp)+
  (fx==='curtain'?path('M420 23H540Q514 179 386 268L333 221Q441 150 420 23Z',red):'');
 case 'hill':return street+path('M0 353L760 224V400H0Z','#aa9067')+g(527,122,1.4,arrow,-12);
 case 'flood':case 'tunnel':return street+path('M430 308V225Q580 48 754 225V316Z',dark)+
 path('M376 224L732 72L760 116L390 272Z','#cfbd99')+g(540,131,.9,arrow,-21)+
 path('M0 387Q44 350 92 383T200 381T321 380T476 323Q552 256 611 285T760 267V400H0Z','#3797c6')+
 (b==='tunnel'?path('M0 257Q84 230 164 257T328 257T492 257T656 257T820 257V400H0Z','#3384b6')+g(546,164,1.1,marks):'');
 case 'desk':return hall('day',true)+g(627,266,1,npc())+g(523,241,.96,table)+g(522,190,.92,rect(0,0,94,119,white,5)+rect(22,-9,50,20,yellow,6)+repeat(4,i=>path(`M15 ${26+i*21}h62`, 'none',4)),-9);
 case 'court':return hall('night')+g(493,265,.86,mat)+path('M0 353H760','none',6,white);
 case 'heel':return hall('dawn')+g(496,196,1.2,seat)+g(540,262,1.4,shoe,-8)+g(622,178,.95,marks);
 case 'shop':return street+rect(434,58,297,248,'#303e6e')+rect(453,136,255,162,light)+rect(416,47,333,78,white)+rect(417,58,331,23,'#49b483')+dot(566,198,57,yellow)+path('M531 172L548 224L566 177L585 224L602 172M523 194H610','none',9)+g(638,219,1.2,P.water);
 case 'street':return street+g(536,140,.94,house(),0);
 case 'sink':return hall('day')+rect(490,65,211,134,'#87bcda',14)+g(533,194,1,tap)+g(609,239,.59,drop)+path('M457 269H738Q733 333 605 334Q471 336 457 269Z',white)+rect(576,334,48,67,white);
 case 'lunch':return hall('night')+g(514,249,1,table)+g(564,145,1.6,P.food);
 }
}
const split=path('M0 0L-21 35L3 41L-20 79L-3 80L-43 155M-18 79L-54 58','none',8);
const gate=rect(0,0,184,207,'#69819b')+rect(16,13,152,194,'#414966')+path('M92 15V207')+dot(93,-23,23,yellow)+path('M83-26L93-15L103-26','none',6);
const warning=path('M-22-22L22 22M-22 22L22-22','none',13,red);
const barrier=path('M12 5L0 91M216 5L228 91','none',12)+rect(-13,0,253,42,yellow)+repeat(5,i=>path(`M${i*49} 39l28-36`,'none',14));
const wc=rect(0,0,202,273,'#387a91',8)+rect(23,95,156,178,'#abd5d1')+dot(147,187,8,ink)+
 dot(74,25,11,white)+dot(129,25,11,white)+path('M57 80L74 42L91 80ZM116 42H141V79H116Z',white);
const can=rect(0,0,104,101,'#dd593b',12)+rect(1,28,102,48,yellow)+dot(54,52,16,white)+
 '<ellipse cx="52" cy="8" rx="52" ry="14" fill="#dedccf"/>'+path('M22 8H71');
const park=(a,night=false)=>outdoors(a,night)+g(75,271,.92,tree)+g(684,278,1.28,tree)+g(504,224,1.1,seat);
const dust=repeat(28,i=>dot((i*93)%750,59+(i*61)%190,3+i%6,'#c3aa88'))+
 path('M0 210Q120 172 236 217T467 225T760 151','none',22,'#e9cf9d9c');
const stairs=path('M0 240H102V264H202V288H302V312H402V336H502V360H602V384H765V410H0Z','#a7afcf');
const rail=path('M0 145L748 325M70 165V237M313 226V309M600 292V359','none',12,'#393249');
function earthquake(a,b,fx){
 const {P,flats}=a;
 const bookcase=g(512,38,1,rect(0,0,177,259,'#ad7757')+repeat(3,i=>g(0,i*78,1,rect(8,72,161,12,'#fcbe78')+repeat(4,j=>rect(15+j*36,15,24,57,[blue,yellow,red,light][j])))),9);
 const stairBG=rect(0,0,760,400,'#b0bce0')+stairs+rail;
 const gap=outdoors(a)+g(497,17,1,rect(0,0,233,285,'#c4967a')+rect(61,146,113,139,dark)+rect(107,37,85,74,light)+g(64,0,.98,split));
 switch(b){
 case 'shake':return hall('day')+bookcase+g(425,225,1.06,seat)+g(459,94,1,marks)+path('M17 84L42 126L22 170M728 116L707 159L728 190');
 case 'runout':return hall('day')+g(330,39,1,rect(173,12,179,238,blue)+g(200,94,1.23,arrow))+g(-316,64,.88,bookcase,6);
 case 'under':return hall('day')+bookcase+rect(17,123,25,233,'#9d533c')+rect(477,123,25,233,'#9d533c')+rect(3,100,513,36,'#c27c44',6)+g(194,68,1,rect(0,0,112,27,red),-8);
 case 'landing':return stairBG+g(532,72,1,gate);
 case 'stairs':return stairBG+g(579,114,1.13,arrow,21);
 case 'lift':return rect(0,0,760,400,'#646885')+rect(49,6,481,378,'#b6bfd1')+rect(70,31,439,333,dark)+g(584,59,1,rect(0,0,115,245,'#cad4df',9)+repeat(4,i=>dot(55,41+54*i,16,i===1?red:dark))+g(56,96,1.29,warning));
 case 'dust':return park(a)+dust+path('M0 122Q70 93 142 134T282 128T445 119T599 105T780 116','none',24,'#ffecd199');
 case 'block':return outdoors(a)+dust+rect(493,0,267,285,'#ae725a')+repeat(6,i=>path('M493 '+45*i+'h266m-119 0v45'))+g(498,213,1,rect(0,0,104,59,'#b57955'),-17)+g(533,255,.91,barrier);
 case 'detour':return outdoors(a)+path('M0 305L613 185H730L436 400H0Z','#837e80')+g(506,131,1.5,arrow,-21);
 case 'camp':return park(a,true)+repeat(7,i=>dot(202+i*62,34+(i%3)*31,3,white))+g(490,256,.83,mat);
 case 'cans':return park(a)+g(510,251,1,table)+g(593,120,1.11,can)+(fx==='opened'?g(597,125,1,path('M0 0L64-65L111-49L53 3Z','#ddd9c6')):'');
 case 'canline':return park(a)+line+g(515,60,.6,can)+g(598,42,.84,clock);
 case 'give':return park(a)+g(633,326,1.33,npc())+g(503,184,.85,can)+g(469,104,.63,arrow);
 case 'crack':return gap+g(653,191,.94,marks);
 case 'stairwell':return stairBG+g(600,0,1.8,split)+g(493,135,1.4,marks);
 case 'barrier':return gap+g(490,247,1,barrier);
 case 'wc':return hall('day')+g(536,28,.98,wc)+g(635,165,1.8,warning)+g(140,14,.53,line);
 case 'cubicle':return hall('day')+g(516,36,1,wc)+g(513,159,1,rect(0,0,179,122,'#429295')+path('M18 0V119M90 0V119M160 0V119'));
 case 'other':return outdoors(a)+g(573,79,.85,wc)+g(464,131,.8,arrow);
 case 'ration':return hall('day')+badge(g(57,10,1.93,P.water)+g(97,71,1.68,warning));
 case 'offline':case 'online':case 'sent':return hall('dawn')+g(534,54,4.1,phone)+
  (b==='offline'?g(608,166,1.57,warning)+g(544,113,.72,waves):g(551,112,1,envelope))+
  (b==='online'?g(444,220,1.42,P.power)+path('M495 296Q503 359 618 318'):fx==='fail'?g(535,98,.8,marks)+g(502,155,.86,waves):'');
 }
}
const medic=npc(white,true)+path('M-23-85Q-21-44 0-44Q21-44 20-85M0-44V-18')+dot(0,-17,8,dark);
const cloudAsh=repeat(19,i=>g(16+i*39,48+(i*73)%168,.75,rect(0,0,8,19,'#fff4db',3),i*42));
const message=rect(0,0,170,97,white,17)+path('M34 23V57M34 71V72','none',11,red)+path('M63 33H142M63 62H112','none',8);
const van=rect(0,0,202,111,white,46)+rect(18,18,163,70,'#4aa1db',27)+g(103,27,1.4,drop)+
 path('M200 115V25H256L300 81V149H0V108Z',blue)+path('M217 48H246L274 82H217Z',light)+
 dot(46,145,26,dark)+dot(245,145,26,dark)+dot(46,145,11,white)+dot(245,145,11,white);
function fire(a,b,fx){
 const {P,plume}=a;
 const village=a.sky('#f77c45','#ffe48b')+dot(221,91,49,'#ffe695')+
  path('M0 207L139 88L242 154L400 61L646 210L760 121V354H0Z','#853d3a')+
  g(316,47,.6,flame)+g(392,23,.75,flame)+g(442,62,.56,flame)+
  path('M0 288L760 229V400H0Z','#8a765c');
 const field=outdoors(a)+plume(552,-78,.84,'#75626a')+path('M0 291L460 182L760 227V400H0Z','#93b83f')+
  path('M0 340L690 217M152 403L760 250M340 408L760 291','none',13,'#435b38');
 const wing=hall('day',true)+g(602,307,1.22,medic)+rect(486,215,260,85,'#a0cdc3')+g(607,254,.82,cross);
 switch(b){
 case 'porch':return village+g(492,114,1.02,house())+path('M0 315H760','none',8);
 case 'closed':return hall('dawn')+rect(453,52,280,187,'#fe975f')+path('M595 53V237M454 147H734','none',10)+g(544,128,.75,rect(0,0,136,39,'#474758',6)+dot(64,20,12,yellow));
 case 'bottles':return hall('dawn')+g(543,90,1,tap)+g(595,142,.67,drop)+repeat(3,i=>g(463+90*i,179,1.74,P.water));
 case 'village':return village+g(24,129,.69,house())+g(498,139,.93,house())+cloudAsh+g(481,51,1.2,message);
 case 'neighbor':return village+g(480,112,1.08,house())+g(582,313,.92,npc('#9a92c7'))+g(471,126,1.04,waves);
 case 'lane':return village+path('M0 362L639 161H744L395 400H0Z','#ded1a0')+g(532,119,1.43,arrow,-20);
 case 'roof':return village+g(480,145,1,house())+path('M382 212Q478 0 583 73','none',12,light)+g(611,88,.94,drop);
 case 'fields':return field+path('M0 379L406 235L540 132L570 152L475 239L760 293L753 350L403 279L115 400H0Z','#eec890')+g(544,135,1,arrow,-41)+g(591,233,1,arrow,18);
 case 'ridge':return village+g(571,14,.46,a.plume(0,0,1,'#554854'))+path('M0 347L760 163V400H0Z','#674a40')+g(557,101,1.34,flame)+g(483,93,.89,marks);
 case 'paddy':return field+path('M0 300L721 237L760 265L0 390Z','#efd6a2')+g(533,130,1.5,arrow);
 case 'ash':return hall('day')+g(501,245,.82,seat)+g(556,142,1.51,P.water)+cloudAsh;
 case 'basin':return hall('day')+path('M453 214H740Q718 317 603 320Q469 320 453 214Z',light)+g(577,53,1.54,P.water,53)+g(529,165,1,drop);
 case 'yard':return village+cloudAsh+g(543,89,.8,tree);
 case 'clinic':return wing+g(495,113,.59,cross);
 case 'move':return hall('night')+rect(480,42,235,247,dark)+g(520,137,1.45,arrow)+g(44,63,.72,message);
 case 'ditch':return outdoors(a,true)+path('M0 339L760 255V400H0Z','#70636a')+path('M506 400L597 272H650L600 400Z','#1e203a')+(fx==='follow'?g(606,290,1.04,npc('#747b94')):'');
 case 'empty':return rect(0,0,760,400,'#8992ab')+path('M0 0L122 68H620L760 0V400H0Z','#bcc3ce')+path('M0 400V343L122 245H620L760 343V400Z','#676b85')+
  path('M122 68V245M620 68V245M0 345H760M202 400L290 245M520 400L473 245')+g(380,0,.84,lamp)+rect(487,93,106,57,'#354474');
 case 'truck':return outdoors(a)+g(461,90,.955,van)+g(441,191,.79,tap)+g(485,233,.53,drop)+(fx?'':g(216,171,.53,line));
 case 'trade':return outdoors(a)+g(623,308,1.1,npc())+g(495,140,1.42,P.water)+g(515,235,1.1,P.choco);
 case 'checkpoint':return village+g(512,129,.8,house())+g(491,244,1,barrier);
 }
}
function common(a,b,fx){
 const {S,P}=a;
 switch(b){
 case 'news':return hall(S.dz==='f'?'dawn':'day',true)+g(630,317,1,npc('#a3a0ac'))+
  g(510,76,1,path('M-25 0H186V78H73L101 113L23 78H-25Z',white)+
  (S.dz==='t'?path('M-9 28Q10 8 30 28T70 28T110 28T150 28M-9 52Q10 32 30 52T70 52T110 52T150 52','none',9,blue):
  S.dz==='q'?path('M-8 42H45L62 12L85 66L98 35H156','none',9,red):g(56,5,.82,flame)));
 case 'queue':return hall('day')+line+g(508,87,1.15,clock);
 case 'exit':return outdoors(a)+line+g(523,60,1.64,arrow);
 case 'office':return hall('day',true)+g(604,324,1.35,npc(blue)+rect(-32,-155,64,27,blue,5)+rect(-45,-129,81,7,dark)+rect(-21,-88,42,28,white))+g(493,108,.8,waves);
 }
}
const clock=dot(54,54,50,white)+path('M54 19V54L82 67','none',9);
const flame=path('M29 0Q82 35 50 74Q19 102 0 63Q-11 42 17 22V48Q34 38 29 0Z','#fa652b');
const badge=(body)=>g(525,116,1,rect(0,0,190,150,white,26)+body);
const envelope=rect(0,0,116,80,white,6)+path('M1 2L58 46L114 2');
const towel=path('M7-113L37-116L45-84L11-93Z','#78c6de',3);
const phoneKeys=['phone','text','off','search'];
function armFor(a,key,pose,fx){
 const {limb,P}=a;
 const [x,y]=pose==='wipe'?[32,-103]:pose==='shout'?[33,-108]:pose==='reach'?[57,-91]:[45,-79];
 return c=>{
  const icon=phoneKeys.includes(key)?phone+(fx==='charge'?bolt:''):P[key];
  const hand=dot(x,y,7,key==='gloves'?'#df6039':'#ffce98');
  const reach=limb(`M6-84Q19 ${pose==='reach'?-74:-54} ${x} ${y}`,c,11);
  const tool=key==='radio'?g(29,-112,.72,P.radio):key==='light'?g(43,-91,.49,P.light):key==='whistle'?g(30,-116,.43,P.whistle):
   key==='thermo'?g(35,-113,.51,P.thermo):key==='tears'?g(41,-137,.4,P.tears,20):
   key==='hygiene'?rect(24,-113,20,21,white,3):
   key==='gloves'?g(46,-107,.44,P.gloves):
   ['goggle','candle','pain','tumbler','paper','toilet','power'].includes(key)?'':
   icon?g(x-(phoneKeys.includes(key)?9:17),y-29,.61,icon):'';
  return reach+tool+(key==='gloves'?'':hand)
 }
}
const upright=['walk','back','run'];
// 새로고침과 재시도 모두 원래 선택 기록으로 재구성한다. 장소가 달라지면 벗는다.
function continued(S,b,owns,i){
 const index=S.e-1,prev=S.picks[index];
 if(index<0||prev==null)return '';
 const source=shots[S.dz][index];
 let key=source?.[prev+1]?.split(' ')[2];
 if(S.dz==='f'&&index===2){
  key=prev===4?['mask','smoke'].find(k=>owns(i,k)):['smoke','mask'][prev]
 }
 if(!key||!owns(i,key))return '';
 if(['mask','smoke'].includes(key)&&['fields','paddy','ridge','block','dust'].includes(b))return key;
 if(key==='raincoat'&&['hill','flood','tunnel','outside'].includes(b))return key;
 if(key==='blanket'&&['court','camp','empty'].includes(b))return key;
 return ''
}
function cast(a,b,pose,prop,fx){
 const {S,choice,one,P}=a;
 const ids=S.mem.slice(0,S.n).map((_,i)=>i).filter(i=>i!==S.away);
 const owns=(i,key)=>S.mem[i].has.includes(key)&&!S.lost.includes(key);
 const required=choice?.need||choice?.alt;
 const hero=ids.find(i=>!required||owns(i,required))??ids[0];
 const order=[hero,...ids.filter(i=>i!==hero)],n=order.length;
 const scale=[0,1.62,1.39,1.08,.86][n],lead=[0,292,337,382,409][n];
 const row=order.map((i,j)=>{
  const active=required?owns(i,required):i===hero;
  const item=active&&prop!=='-'?prop:'';
  const prior=continued(S,b,owns,i);
  const key=['raincoat','blanket','helmet','light'].includes(item)?item:prior;
  const sit=pose==='sit'||pose==='lie',lying=pose==='lie',walk=upright.includes(pose);
  const r={walk,run:pose==='run',gear:key,rest:sit,sit:sit&&!lying,lying,call:pose==='call'&&active};
  r.mask=['mask','smoke'].includes(item)?item:prior==='mask'||prior==='smoke'?prior:'';
  if(item==='clothes'&&fx!=='sock')r.coat=path('M-15-96L2-100L11-86L25-97L32-38H-16Z','#4699e1',4)+path('M10-85V-39M-12-54H28','none',3,white);
  if(fx==='sock'&&active)r.sock=light;

  if(item==='towel')r.extra=towel;
  if(!S.res&&['ash','clinic'].includes(b)||fx==='rub'){
   r.extra=g(43,-142,.45,marks);
   const y=b==='clinic'?-133:-110;
   r.arm=c=>a.limb(`M0-80Q46-55 28 ${y}`,c,10)+dot(28,y,8,'#fac798')
  }
  if(item==='goggle')r.extra=path('M-13-122L12-120','none',6)+rect(7,-128,36,19,'#53ceefba',7)+path('M16-124L21-116','none',3,white);
  if(item==='aid')r.arm=c=>a.limb('M7-82Q15-58 32-42',c,11)+dot(32,-42,7,'#fac798');
  if(item==='light'&&j)r.arm=armFor(a,item,'hold',fx);
  if(item==='gloves')r.arm=c=>a.limb('M9-80L34-63L48-81',c,12)+g(29,-104,.68,P.gloves);
  if(b==='under')r.arm=c=>a.limb('M3-85L25-62L58-79',c,12)+dot(58,-79,8,'#ffd29d');
  if((['reach','hold','shout','wipe','call'].includes(pose)||walk&&item)&&active&&!r.call&&!['light','raincoat','helmet','shoes','mask','smoke','gloves'].includes(item))
   r.arm=armFor(a,item,pose,fx);
  if((item==='light'||item==='phone'&&fx==='glow')&&!j){
   const hand=armFor(a,item,'hold',fx);
   r.arm=c=>path('M52-87L349-172V-37Z','#fff99988',0)+hand(c)
  }
  const x=(b==='under'&&n===1?381:lead)-j*132*scale,y=343;
  const actor=one(i,0,0,1,S.c,0,r)+(item==='shoes'?g(0,0,S.mem[i].lim===5?.7:1,g(-22,-20,.37,shoe)):'')+(fx==='patch'&&active?g(0,0,S.mem[i].lim===5?.7:1,rect(29,-19,12,16,white,2)):'');
  const stamp=body=>`<g data-actor="${i}" data-item="${item}">${body}</g>`;
  if(lying){
   const size=[0,1.46,1.22,1.06,.94][n];
   const x=57+j%2*262,y=309-Math.floor(j/2)*102;
   return stamp(g(x-21,y-26,size,rect(0,0,207,71,fx==='box'?'#c8935f':'#b2d0d4',9))+g(x,y,size,actor,90))
  }
  const py=b==='ridge'?347-x*.24:b==='paddy'?341-x*.103:b==='hill'?345-(x-65)*.17:['landing','stairs','stairwell'].includes(b)?238+Math.floor(x/100)*24:y;
  return stamp(g(x,py,scale,actor))
 }).reverse().join('');
 return pose==='back'?`<g transform="translate(550 0) scale(-1 1)">${row}</g>`:row
}
function props(a,b,pose,key,fx){
 const {P,S,choice}=a;
 const ok=!choice?.need&&!choice?.alt||S.mem.slice(0,S.n).some((m,i)=>i!==S.away&&m.has.includes(choice.need||choice.alt)&&!S.lost.includes(choice.need||choice.alt));
 if(!ok)return '';
 if(key==='candle')return g(486,120,2.5,P.candle);
 if(key==='tent')return g(484,100,3.85,P.tent);
 if(key==='tears')return g(456,145,.6,drop);
 if(fx==='rub')return g(500,131,1.2,marks);
 if(fx==='report')return g(447,119,1.13,waves);
 if(key==='pain')return g(447,114,1.37,P.pain);
 if(fx==='pour')return g(439,249,1.33,P.tumbler);
 if(fx==='cups')return g(441,270,.78,path('M-30 0Q20 73 71 0L48-13L21 3L-21-18Z','#fdc38e')+g(-4,41,.67,drop));
 if(key==='gloves')return g(568,110,.89,marks);
 if(key==='paper')return g(486,165,1.19,P.paper);
 if(key==='toilet')return g(546,160,1.8,P.toilet);
 if(fx==='loading')return g(398,84,.84,clock);
 if(fx==='sound')return g(509,129,1,waves)+g(611,260,1,npc(blue)+path('M-30-76L-60-96L-68-150','none',12,blue));
 if(fx==='voice')return g(471,123,1.72,waves)+g(435,90,.75,marks);
 if(fx==='cough')return g(422,173,.76,marks);
 if(fx==='signal')return g(418,112,1.13,waves);
 if(key==='hygiene')return g(486,152,1.28,P.hygiene);
 if(key==='thermo')return g(483,135,1.74,P.thermo);
 if(fx==='patch')return g(486,121,1.66,P.aid);
 if(fx==='sock')return g(534,84,1.25,path('M0 0H60V70L107 100Q126 145 73 139L0 107Z',light)+path('M0 19H60'));
 if(fx==='trade')return g(429,155,1.38,P.power)+path('M483 224Q501 281 539 259','none',6);
 if(fx==='photo')return g(405,75,1.12,rect(0,0,87,70,white)+dot(44,23,12,ink)+path('M19 61Q44 18 70 61Z',blue));

 if(fx==='fill')return path('M495 225q17-23 34 0t34 0t34 0t34 0t34 0t34 0','none',10,blue);
 if(fx==='chair')return g(465,182,.8,marks);
 if(fx==='sore')return g(480,100,.9,clock);
 if(fx==='buy')return g(450,216,1.56,P.water);
 if(fx==='wash')return g(480,146,1.42,P.water,56)+g(465,248,.75,drop);
 return ''
}
export function paint(a){
 const {S}=a,row=shots[S.dz]?.[S.e];
 if(!row)return hall('day');
 const raw=row[S.res?S.picks[S.e]+1:0];
 const [loc,pose='stand',key='-',fx='']=raw.split(' ');
 const b=loc==='.'?row[0].split(' ')[0]:loc;
 const bg=common(a,b,fx)??typhoon(a,b,fx)??earthquake(a,b,fx)??fire(a,b,fx);
 const floor=fx==='paper'?g(45,300,1,rect(0,0,390,67,white)+repeat(3,i=>path('M9 '+(20+i*16)+'h372'))):fx==='box'?path('M20 290H533L578 359H3Z','#c8935f')+path('M197 290L181 359M411 290L457 359'):'';
 return bg+a.dots(.105)+floor+props(a,b,pose,key,fx)+cast(a,b,pose,key,fx)
}
