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
 // 태풍 실전 11장면
 h:[
 ['tv','carup walk','bath reach - fill','home hold phone charge'],
 ['garage','steps shout','ramp stop','garageoff hold phone','inside walk'],
 ['outage','lit hold light beam','outage hold phone glow','outage hold lamp curtain','outage reach - grope'],
 ['doorway','alley stop','hill walk raincoat','upper hold phone'],
 ['lines','waterline hold water','blanketline hold mat','plugs hold phone charge'],
 ['court sit','court sit blanket','court sit clothes','court sit mat','court sit - cold'],
 ['gate','gatecall hold phone','wethome stop','lunch sit - wait'],
 ['shop','shop hold cash buy','sink reach - cloudy','street hold water','street back'],
 ['fridge sit','fridge sit - ache','lunch hold food','queue'],
 ['gran sit','gran reach blanket give','gran sit blanket','gran reach mat give','gran reach - ask'],
 ['news','news hold radio signal','blocked stop','news hold phone mail','gran2 hold food','office reach']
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
 ['tv','bath reach - fill','home hold phone charge','balcony reach rope tie'],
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
// ---------- 만화 도구 ----------
// 빛과 그늘은 먹선 없이(class="no") 얹는다
const armOf=(d,c)=>path(d,'none',15)+path(d,'none',8,c);
const wash=(d,c,o=.25)=>`<path class="no" d="${d}" fill="${c}" opacity="${o}"/>`;
const say=(x,y,w,size,c=ink,anchor='middle')=>`<text class="sgn" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${c}">${w}</text>`;
// 작은 컷: 손에 든 물건이나 몸의 한 곳을 크게 보여 준다. 그림 위에 뜬 소품 대신 만화 칸으로 끼운다
const inset=(x,y,body,tint=yellow,r=-4,w=132,h=122)=>g(x,y,1,rect(-w/2+6,-h/2+7,w,h,ink)+rect(-w/2,-h/2,w,h,white)+rect(-w/2+8,-h/2+8,w-16,h-16,tint)+
 wash(repeat(8,i=>{const q=i*.785+.2;return `M0 0L${(Math.cos(q)*57).toFixed(0)} ${(Math.sin(q)*52).toFixed(0)}L${(Math.cos(q+.3)*57).toFixed(0)} ${(Math.sin(q+.3)*52).toFixed(0)}Z`}),'#fff',.34)+body,r);
const thing=(P,k,s=1.35,r=0)=>`<g transform="rotate(${r}) translate(${-32*s} ${-32*s}) scale(${s})">${P[k]}</g>`;
const balloon=(x,y,w,text,size=27,tail=-1,c=ink)=>g(x,y,1,path(`M${-w/2+16}-32H${w/2-16}Q${w/2}-32 ${w/2}-16V14Q${w/2} 30 ${w/2-16} 30H${tail*w/4+15}L${tail*w/4+tail*14} 58L${tail*w/4-15} 30H${-w/2+16}Q${-w/2} 30 ${-w/2} 14V-16Q${-w/2}-32 ${-w/2+16}-32Z`,white)+say(0,9,text,size,c));
const post=(x,y,text,dir=1,c='#2f8f63')=>g(x,y,1,rect(-6,0,12,175,'#8c93a3')+path(dir>0?'M-82-58H62L96-26L62 6H-82Z':'M82-58H-62L-96-26L-62 6H82Z',c)+say(dir>0?-10:10,-15,text,32,white));
const wallclock=(x,y,s=.62)=>g(x,y,s,clock);
// 창밖: 도시와 비, 기운 나무
const storm=(a,x,y,w,h,night)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect(-5,-5,w+10,h+10,night?'#172149':'#4668a8')+wash(`M-9-9H${w+9}V${h*.3}Q${w*.7} ${h*.5} ${w*.45} ${h*.28}T-9 ${h*.36}Z`,night?'#0e1634':'#33508b',1)+
 rect(w*.06,h*.52,w*.2,h,night?'#0e1634':'#3b548c')+rect(w*.3,h*.68,w*.16,h,night?'#111b3f':'#425f9b')+path(`M${w*.72} ${h+9}Q${w*.74} ${h*.66} ${w*.6} ${h*.44}`,'none',9,'#2d2a33')+path(`M${w*.66} ${h*.5}Q${w*.3} ${h*.5} ${w*.32} ${h*.34}Q${w*.46} ${h*.14} ${w*.66} ${h*.26}Q${w*.82} ${h*.4} ${w*.66} ${h*.5}Z`,night?'#1f4a46':'#3f8b6b')+
 `<g stroke="#e8f6f1" stroke-width="2.5" opacity=".7">${repeat(26,i=>`<path d="M${i*53%w} ${i*37%h}l-22 30"/>`)}</g>`}</svg>`;
const frameWin=(x,y,w,h)=>`<path d="M${x} ${y}h${w}v${h}h${-w}zM${x+w/2} ${y}v${h}" fill="none" stroke="${ink}" stroke-width="19"/><path d="M${x} ${y}h${w}v${h}h${-w}zM${x+w/2} ${y}v${h}" fill="none" stroke="#fff3d6" stroke-width="10"/>`;
const curtain=(x,y,h,c,blow=0)=>path(`M${x} ${y}h62Q${x+50+blow} ${y+h*.5} ${x+46+blow*1.6} ${y+h}Q${x+20+blow} ${y+h-9} ${x-4+blow} ${y+h-2}Q${x+6} ${y+h*.5} ${x} ${y}Z`,c)+path(`M${x+22} ${y+6}Q${x+26+blow*.6} ${y+h*.5} ${x+19+blow*1.2} ${y+h-12}M${x+42} ${y+6}Q${x+42+blow*.7} ${y+h*.5} ${x+34+blow*1.3} ${y+h-10}`,'none',3);
const plant=(x,y,s=1)=>g(x,y,s,path('M-5-36Q-62-70-56-104Q-22-98-4-52Q-22-118 4-142Q28-112 8-52Q32-98 62-96Q58-60 8-34Z','#4f9a68')+path('M-27-38H31L23 0H-19Z','#c8643c'));
// 우리 집 거실. 벽지 줄, 액자, 소파, 깔개
function home(a,time='day',o={}){
 const [wall,stripe,floor,sofa]=({day:['#fbe3a8','#f3d08a','#c98a50','#6f9fb8'],dusk:['#e8b184','#dba075','#a96b48','#587a9a'],night:['#242a50','#1e2346','#1a1c37','#242f58']})[time];
 return rect(-4,-4,768,300,wall)+`<g opacity=".55">${repeat(13,i=>`<path class="no" d="M${i*62+14}-4h24v292h-24z" fill="${stripe}"/>`)}</g>`+rect(-4,272,768,18,time==='night'?'#151833':'#fff3d6')+rect(-4,288,768,118,floor)+
 path('M-4 322H764M-4 362H764M120 290L60 400M300 290L285 400M470 290L495 400M640 290L706 400','none',2.5,time==='night'?'#0f1129':'#8e5a34')+
 g(44,66,1,rect(0,0,74,58,white)+rect(9,9,56,40,time==='night'?'#39406d':'#9fd3c4')+path('M9 49L29 25L43 39L52 30L65 49','none',4))+g(138,52,1,rect(0,0,46,62,white)+dot(23,27,11,time==='night'?'#4a4f7c':'#f2b48c'))+
 (o.sofa===false?'':g(-38,196,1,rect(0,0,214,84,sofa,18)+rect(-10,38,232,62,sofa,16)+path('M104 42V96','none',4)))+
 (o.win===false?'':storm(a,448,44,262,190,time==='night')+frameWin(448,44,262,190)+curtain(414,26,232,o.curtain||'#e2694a',o.blow||0)+curtain(690,26,232,o.curtain||'#e2694a',o.blow?o.blow*.3:0)+path('M402 26H766','none',9))
}
const tiles=(c='#dff1f0',l='#a9cfd0')=>rect(-4,-4,768,300,c)+path(repeat(7,i=>`M-4 ${i*42+10}H764`)+repeat(14,i=>`M${i*58+6}-4V290`),'none',2.5,l)+rect(-4,286,768,120,'#9db9c4')+path('M-4 330H764M100 288L40 400M330 288L320 400M560 288L612 400','none',2.5,'#6f8d9b');
// 대피소 체육관. 높은 창, 천장 골조, 농구대, 칸막이와 먼저 온 사람들
const folk=(x,y,c,s=1)=>g(x,y,s,path('M-25 0V-28Q-23-50 0-50T25-28V0Z',c,4)+dot(0,-62,16,'#e3b891')+path('M-17-62Q-18-82 2-80T18-60Q4-71-17-62Z',dark,3));
function hall(time,screen=false){
 const [wall,low,floor,glass,line]=({night:['#323960','#282e52','#4b4570','#8fa3dc','#6f68a0'],dawn:['#f6cfa3','#e2a877','#c98455','#fff0c0','#f8dfae'],lit:['#e9cf98','#cfa765','#b9784a','#2a3563','#f0d3a0'],day:['#cfe3dc','#9fc3bd','#d9a066','#eafaff','#fbe6bd']})[time],night=time==='night';
 return rect(-4,-4,768,300,wall)+rect(-4,206,768,86,low)+rect(-4,288,768,118,floor)+
 path('M-4 44H764M-4 14L56 44L116 14L176 44L236 14L296 44L356 14L416 44L476 14L536 44L596 14L656 44L716 14L776 44','none',4,night?'#1d2244':'#7f9a98')+
 repeat(5,i=>rect(22+i*152,62,104,54,glass)+path(`M${74+i*152} 62v54`,'none',4))+
 (time==='lit'?repeat(2,i=>g(150+i*330,0,.8,path('M0 0V20')+path('M-34 20H34L50 40H-50Z',yellow)))+wash('M110 32H190L330 400H-40ZM446 32H526L680 400H300Z','#fff3b0',.22):wash(repeat(3,i=>`M${30+i*210} 120h92l${120} 280h-150z`),glass,night?.1:.28))+
 g(372,88,1,rect(0,0,84,58,white)+rect(27,20,30,24,'none')+path('M24 58H60M27 60L34 90H50L57 60','none',5,red))+
 path('M-4 340Q180 300 380 340T764 332M380 290V400','none',5,line)+
 g(26,222,1,rect(0,0,142,66,night?'#56527b':'#f3ead2')+path('M71 0V66','none',4))+folk(64,222+50,night?'#4b5588':'#7c9bb4',.9)+
 g(196,232,1,rect(0,0,110,56,night?'#504c74':'#e9dcc0'))+folk(252,232+44,night?'#6a4a74':'#c98d8d',.82)+
 (night?g(652,126,1,rect(0,0,92,38,'#2fae78',4)+say(46,28,'비상구',25,white)):'')+
 (screen?g(470,116,1,rect(0,0,266,172,night?'#3d5c69':'#5f9487')+rect(20,20,70,50,white,0)+rect(104,16,62,76,yellow,0)+rect(182,26,62,46,white,0)+path('M30 36H80M30 50H66M115 36H154M115 52H154M115 68H140M192 42H232M192 56H220','none',4)):'')
}
// 태풍 실전에 쓰는 것: 자동차, 지하주차장, 줄 안내판, 갠 담요, 할머니
const auto=path('M0 118V72L36 62L72 18H168L212 62L244 74V118Z','#df6439')+path('M84 30H116V60H58ZM128 30H162L192 60H128Z',light,4)+dot(56,118,25,dark)+dot(190,118,25,dark)+dot(56,118,10,white)+dot(190,118,10,white)+rect(226,80,16,12,yellow,3);
const garage=()=>rect(-4,-4,768,300,'#5b6384')+rect(-4,250,768,160,'#767d99')+rect(-4,34,768,16,'#434a68')+repeat(3,i=>rect(150+i*250,50,46,214,'#8f96b2')+rect(150+i*250,150,46,30,yellow))+repeat(3,i=>g(40+i*260,18,1,rect(0,0,120,14,'#fff3b0',4)))+path('M-4 300H764M250 264L210 400M520 264L540 400','none',4,'#eef1f8');
const sign=(w,c)=>rect(-48,-28,96,56,c,5)+say(0,11,w,32,white)+path('M0 28V52','none',7);
const folded=c=>rect(0,0,128,16,c,6)+rect(4,-16,120,16,c,6)+rect(0,-32,128,16,c,6)+path('M8-24H120M8-8H120M8 8H120','none',3);
const granny=c=>path('M-46 0Q-52-62 0-70Q52-62 46 0Z',c||'#8b7aa8')+(c?path('M0-68V0M-24-60L-30 0M24-60L30 0','none',3,white):'')+dot(0,-88,28,'#efd0a4')+path('M-29-88Q-30-122 0-122T29-88Q14-104 0-104T-29-88Z','#e6e6ee')+dot(0,-124,11,'#e6e6ee')+path('M-14-86q5-4 9 0M6-86q5-4 9 0M-6-74q6 4 12 0','none',3);
const outdoors=(a,night=false)=>a.sky(night?'#121736':'#529dd1',night?'#59639b':'#ffefbc')+
 dot(137,85,46,night?white:yellow)+path('M0 204L115 142L350 226L600 118L760 208V320H0Z',night?'#29305a':'#769f78')+
 rect(-5,279,770,128,night?'#424468':'#a8ae78');
// 몸을 낮춘 사람 앞에 오는 것: 물, 연기. 인물보다 나중에 그린다
function front(a,b){
 if(b==='alley')return path('M-9 322Q40 304 92 320T196 320T300 320T404 320T508 320T612 320T716 320T820 320V410H-9Z','#3384b6',6)+path('M30 352q34-16 68 0M210 366q34-16 68 0M400 350q34-16 68 0M590 364q34-16 68 0','none',6,'#bfe6f7');
 if(b==='tunnel')return path('M-9 268Q40 246 92 266T196 266T300 266T404 266T508 266T612 266T716 266T820 266V410H-9Z','#3384b6',6)+path('M20 300q34-16 68 0M180 318q34-16 68 0M330 296q34-16 68 0M500 322q34-16 68 0M90 356q40-16 80 0M420 362q40-16 80 0','none',6,'#bfe6f7');
 if(b==='flood'||b==='doorway')return path('M-9 362Q60 346 130 362T270 364T410 360Q470 350 520 318L560 318Q640 322 769 312V410H-9Z','#3384b6',6)+path('M40 384q34-14 68 0M250 386q34-14 68 0M560 350q34-14 68 0','none',6,'#bfe6f7');
 return ''
}
function typhoon(a,b,fx){
 const {rain,cloud,flats,P,boom,S}=a;
 const chair=path('M0 0V80H84M4 82L-7 156M77 82L94 156','none',14)+rect(-4,70,93,20,'#f39149',6)+rect(-12,-20,34,86,'#f39149',9);
 const pot=path('M-23 0Q-112-90-18-46Q-3-136 20-41Q109-100 25 0Z','#58a464')+path('M-57 0H57L39 78H-39Z','#d76335');
 const gust=path('M8 96Q190 60 330 104T600 84Q640 64 622 44Q600 32 590 54M40 150Q180 124 300 152T500 150','none',7,'#d9ecf7');
 const street=(night=true)=>a.sky(night?'#121b45':'#3a5ba3',night?'#45609f':'#a8cfe6')+cloud+flats(-6,128,178,night?'#39447c':'#6579ae',1)+flats(138,92,118,night?'#465192':'#7488bb',1)+flats(566,206,222,night?'#39447c':'#6579ae',1)+rect(-5,286,770,120,night?'#3c4065':'#6b7494')+wash('M0 300Q190 286 380 304T760 298V322Q560 308 380 326T0 322Z','#a8cfe6',.3);
 const pole=(x,y)=>g(x,y,1,rect(-5,0,10,190,'#59617c')+path('M0 4Q4-26 46-24','none',9)+rect(32,-30,44,16,yellow,4)+wash('M34-12H74L128 190H-26Z','#ffe68a',.32));
 const washroom=(o='')=>tiles()+rect(486,40,222,140,'#8fc4d8',8)+wash('M500 54H560L510 166H500Z','#fff',.5)+o;
 switch(b){
 case 'tv':return home(a,'day',{blow:26})+g(470,250,1,rect(-28,0,262,46,'#8a5a3a'))+g(486,118,1,rect(0,0,214,128,dark,8)+rect(10,10,194,108,'#3f8fbf')+path('M10 84Q50 66 74 92T130 118H10Z','#7fc06a')+g(132,62,1,path('M0-44Q44-40 40 2Q34 40-6 36Q-40 28-34-6Q-26-32 2-28Q26-22 22 4Q16 22-2 16Q-16 8-8-6','none',11,white)+path('M0-44Q44-40 40 2Q34 40-6 36Q-40 28-34-6Q-26-32 2-28Q26-22 22 4Q16 22-2 16Q-16 8-8-6','none',3)+dot(0,2,6,red))+rect(10,92,194,26,red)+say(107,113,'태풍 북상 중',22,white));
 case 'bath':return tiles()+rect(40,52,96,84,'#4668a8')+path('M88 52V136M40 94H136','none',7,white)+path('M392 30H752','none',8)+curtain(690,30,206,'#f2a34d',-8)+curtain(402,30,206,'#f2a34d',8)+g(548,128,1.05,tap)+rect(458,212,280,26,white,13)+path('M472 236H724Q722 326 676 336H520Q474 326 472 236Z',white)+path('M500 336l-8 22M694 336l8 22','none',11)+
  path('M492 226Q520 210 548 224T606 224T664 224T706 226V244H492Z','#57c8ed')+rect(570,196,15,32,'#9fe2f7');
 case 'home':return home(a,'day',{blow:26})+g(470,262,1,rect(0,0,214,16,'#8a5a3a')+path('M18 16V74M196 16V74','none',11))+g(700,214,1,rect(-17,-20,34,40,white,5)+dot(-5,-4,2.5,ink)+dot(5,-4,2.5,ink))+path('M700 222Q704 292 640 258','none',6)+inset(566,176,g(-27,-47,1.45,phone)+rect(-20,18,39,12,'#5fd38a',2)+rect(-20,4,39,12,'#5fd38a',2)+rect(-20,-10,39,12,'#5fd38a',2)+g(8,-26,.9,bolt),'#8fd0ee',4,138,138);
 case 'balcony':return street(false)+gust+g(588,214,1.15,pot)+path('M430 190H766M448 190V330M520 190V330M666 190V330M738 190V330M430 328H766','none',11,'#eef3f6')+path('M520 214L666 262M520 262L666 214','none',9,'#efbc69')+path('M588 232l-18-16M588 240l20-14','none',9,'#efbc69');
 case 'window':return home(a,'dusk',{blow:fx==='crack'?52:38})+g(540,104,.82,chair,-16)+(fx==='crack'?path('M640 52L588 128L650 160L566 228M588 128L470 108M650 160L704 214M588 128L560 66','none',5,white)+path('M470 236l20-18 8 22zM520 250l26-10-6 26zM590 244l18-20 16 22z','#dff3fb')+boom('쨍!',474,82,.9,-9,'#a8dcff'):boom('덜컹!',640,80,.86,7));
 case 'outside':return street(false)+gust+g(560,128,1.2,chair,22)+path('M440 206Q520 178 574 218T690 190','none',9,'#efbc69')+path('M700 62l20 8-10 16zM470 66l18-4-2 18zM640 40l14 10-16 8z','#4f9a68')+boom('휘이잉',470,70,.82,-7,'#a8dcff')+rain;
 case 'inside':return home(a,'dusk',{win:false})+g(560,54,1,rect(-16,-12,176,248,'#7a4a30')+rect(0,4,144,232,'#a8683f')+rect(18,24,108,82,'#8f5634')+rect(18,124,108,94,'#8f5634')+dot(124,122,8,yellow))+g(404,232,1,rect(0,0,148,56,'#6f9fb8',12)+rect(6,-20,52,34,white,10)+path('M60 4V54','none',4))+plant(728,330,.9);
 case 'lit':case 'outage':return home(a,'night',{win:true,curtain:'#4b2b45'})+wash('M460 236H700L752 400H404Z','#5f7fd0',.28)+g(330,0,.9,path('M0 0V45')+path('M-27 45H27L53 78H-53Z','#59607f')+path('M-16 78Q0 108 16 78','#2c3154'))+
  (fx==='beam'?wash('M360 236L764 84V398H520Z','#ffe98d',.34)+g(566,286,.95,rect(0,0,128,44,'#a8683f')+rect(0,-14,128,18,'#c98a50'))+g(602,212,.94,P.aid):fx==='curtain'?curtain(414,26,232,'#e2694a',-34)+dot(440,150,0,ink):fx==='glow'?'':boom('툭.',486,86,.72,-8));
 case 'flood':return street()+path('M420 330V232Q580 80 740 232V330Z','#171a33')+path('M404 330V226Q580 52 756 226V330','none',15,'#aab2c8')+g(480,116,1,rect(0,0,200,42,yellow)+say(100,32,'지하차도',32))+pole(392,118)+g(96,166,.66,post(0,0,'높은 길',-1))+rain;
 case 'tunnel':return street()+path('M390 400V210Q580 10 770 210V400Z','#12152b')+path('M376 400V204Q580-20 784 204V400','none',17,'#aab2c8')+wash('M560 190Q640 150 720 190V300H560Z','#3e4a86',.6)+g(486,84,1,rect(0,0,200,42,yellow)+say(100,32,'지하차도',32))+boom('쏴아아',612,206,.8,6,'#a8dcff')+rain;
 case 'hill':return street()+path('M-9 366L769 218V410H-9Z','#7f7a8f')+path('M-9 388L769 240','none',6,white)+pole(470,86)+g(636,112,.92,post(0,0,'대피소'))+rain;
 case 'desk':return hall('lit',true)+g(646,268,1,npc('#3f9d7c')+rect(-26,-46,52,22,white,3))+g(502,244,1,table)+(fx==='docs'?inset(478,74,rect(-30,-42,60,80,white)+dot(0,-20,12,'#f2b48c')+path('M-19 4H19M-19 18H8','none',5)+g(18,22,.7,path('M-20 0L-6 14L22-18','none',13,'#2f8f63')),'#8fd0ee'):fx==='photo'?inset(478,74,g(-30,-50,1.55,phone)+dot(0,-16,11,'#f2b48c')+path('M-15 14Q0-6 15 14Z',blue)+rect(-14,22,10,12,red)+rect(-14,22,28,12,'none'),'#ffb59c'):g(516,186,.8,rect(0,0,94,70,white,5)+rect(22,-9,50,20,yellow,6)+repeat(2,i=>path(`M15 ${28+i*20}h62`,'none',4)),-6));
 case 'court':return hall('night')+g(486,280,.92,mat)+(fx?'':path('M470 166q-14 16 0 32t0 32M506 152q-14 16 0 32t0 32M674 160q-14 16 0 32t0 32','none',6,'#9fb6ec'))+folk(690,300,'#5b5f94',.9);
 case 'heel':return hall('dawn')+g(462,262,1.1,seat)+g(500,222,.86,shoe,-3)+path('M566 218q8 12 0 20q-8-8 0-20M600 240q8 12 0 20q-8-8 0-20','#7fcdec',3)+(fx?'':inset(648,140,path('M-44-44V2Q-44 34-12 34H40Q52 34 50 20Q46 6 20 2L-6-10V-44Z','#f6c69c')+dot(-32,16,11,red)+g(-44,4,.5,marks,-70),'#ffd9b8',4));
 case 'shop':return street(false)+rect(428,70,312,232,'#2c3a68')+rect(446,140,166,142,'#d9f0f4')+path('M446 190H612M446 236H612','none',6)+g(458,146,.62,P.water)+g(560,192,.62,P.ramen)+rect(632,140,92,162,'#8fb9cc')+path('M678 140V302','none',5)+rect(414,38,338,58,white)+rect(414,82,338,16,'#49b483')+say(583,74,'편의점',38)+g(530,262,1,rect(-66,-34,132,46,red)+say(0,-1,'현금만',31,white))+(S.dz==='h'?'':rain);

 case 'carup':return street(false)+path('M-9 366L769 218V410H-9Z','#8b8798')+path('M-9 388L769 240','none',6,white)+g(498,132,.78,auto)+g(690,92,.84,post(0,0,'언덕 위'));
 case 'garage':case 'garageoff':return garage()+g(470,182,.98,auto)+path('M330 340Q430 322 520 338T769 330V410H300Z','#3f8fbf',5)+path('M420 364q30-12 60 0M560 372q34-12 68 0','none',5,'#bfe6f7')+(b==='garageoff'?inset(662,92,path('M0-40A40 40 0 1 0 1-40Z',white)+path('M0-40A40 40 0 1 0 1-40ZM-28-28L28 28','none',11,red),'#ffe9a8',4,116,112):'');
 case 'ramp':return rect(-4,-4,768,410,'#4a5072')+path('M250 400V150L420 40H769V400Z','#7d84a4')+wash('M430 50H769V130L330 300V200Z','#cfe6f5',.5)+path('M769 96Q640 120 560 190T330 300V410H769Z','#3f8fbf',6)+path('M700 140Q620 170 570 230M740 190Q650 220 600 290M560 290Q500 320 470 370','none',7,'#dff3fb')+g(432,262,.8,auto,-9)+boom('쏴아아',560,84,.84,-7,'#a8dcff');
 case 'steps':return home(a,'dusk',{win:false,sofa:false})+g(590,40,1,rect(-16,-12,176,264,'#59617c')+rect(0,4,144,248,'#8fa3b8')+dot(18,136,8,yellow)+say(72,54,'601호',28))+g(636,330,1.12,npc('#9a92c7'))+balloon(476,72,196,'내려가지 마세요!',25,-1,red);
 case 'doorway':return street()+pole(400,118)+g(470,96,1,rect(0,0,286,250,'#7a6f8f')+rect(-14,-14,314,26,'#59506e')+rect(28,52,94,198,'#2a2446')+rect(40,64,70,186,'#ffe08a')+rect(158,66,92,74,'#39406d')+say(204,186,'현관',34,white))+g(96,166,.66,post(0,0,'높은 길',-1))+rain;
 case 'alley':return street()+pole(640,120)+g(96,166,.01,'')+g(470,210,1,rect(0,0,70,90,'#8b5a3c')+rect(-6,-10,82,14,'#a56b48'))+boom('첨벙!',560,92,.84,7,'#a8dcff')+rain;
 case 'upper':return home(a,'night',{curtain:'#4b2b45'})+g(520,258,1,rect(0,0,196,24,'#c98a50')+path('M20 24V98M176 24V98','none',11))+g(566,206,.95,path('M-14 50V10Q0-8 14 10V50Z','#ffe98d')+rect(-20,46,40,10,'#59617c'))+wash('M566 200L420 400H712Z','#ffe98d',.22)+balloon(600,86,210,'곧 갑니다, 119',27,-1,blue);
 case 'lines':return hall('lit',true)+g(420,70,1,sign('물',blue))+g(540,70,1,sign('담요','#c8643c'))+g(660,70,1,sign('충전','#2f8f63'))+repeat(3,i=>g(428+i*120,322,.9,npc(['#93adc0','#cab299','#a995aa'][i])));
 case 'waterline':return hall('lit',true)+g(498,244,1,table)+repeat(3,i=>g(512+i*62,166,1.05,P.water))+g(672,70,1,sign('물',blue));
 case 'blanketline':return hall('lit',true)+g(498,244,1,table)+g(540,212,1,folded('#c8643c'))+inset(672,104,say(0,-4,'마지막',29)+say(0,28,'한 장',29,red),'#ffe9a8',4,128,104);
 case 'plugs':return hall('lit')+g(470,210,1,rect(0,0,240,64,white,8)+repeat(4,i=>dot(36+i*56,32,18,'#dfe3ea')+dot(30+i*56,32,3,ink)+dot(42+i*56,32,3,ink)))+path('M506 244Q480 330 420 286M618 244Q640 330 700 340','none',6)+inset(566,120,g(-27,-47,1.45,phone)+rect(-20,18,39,12,'#5fd38a',2)+rect(-20,4,39,12,'#5fd38a',2)+g(8,-26,.9,bolt),'#8fd0ee',4,126,126);
 case 'gate':case 'gatecall':return outdoors(a)+g(470,128,.84,house())+path('M-9 366Q380 300 769 330V410H-9Z','#c9b184')+wash('M300 340q80-14 160 0q-80 16-160 0M520 366q70-12 140 0q-70 14-140 0','#4d8fb8',.8)+(b==='gate'?inset(686,90,path('M-44 30V-8L0-42L44-8V30Z',white)+path('M-44 14q22-12 44 0t44 0','none',7,blue)+say(0,10,'?',34,red),'#ffe9a8',4,120,116):balloon(600,74,232,'점검 신청할게요',28,-1,blue));
 case 'wethome':return home(a,'day',{curtain:'#8a6a52'})+wash('M-4 210H764V290H-4Z','#8a6a3c',.45)+path('M-9 332Q200 318 380 334T769 326V410H-9Z','#8b9a8e',5)+g(590,150,1,rect(-34,-46,68,92,white,5)+rect(-14,-20,28,40,'#dfe3ea',3)+path('M0-12V4','none',7))+g(600,190,1.1,bolt)+g(540,110,1.2,bolt)+boom('찌릿!',610,64,.84,7);
 case 'fridge':return hall('lit')+g(470,262,1,rect(0,0,230,26,'#c98a50')+path('M22 26V96M208 26V96','none',11))+g(488,202,1,path('M0 50Q-6 10 34 6Q78 4 76 50Z','#f09a93')+path('M14 44Q20 24 40 22','none',4,white))+g(584,178,1,path('M0 84V22L14 0H40L54 22V84Z',white)+rect(0,38,54,24,blue)+say(27,57,'우유',18,white))+(fx==='ache'?inset(676,104,path('M-30-34Q24-46 34-6Q40 34-4 38Q-42 34-36 0','#f2b48c')+path('M-22-6q12-14 24 0t24 0M-20 14q12-14 24 0t20 0','none',7,'#a84a3a'),'#ffb59c',4,118,112):g(716,326,.9,npc('#9a92c7')));
 case 'gran':{const warm=fx==='give'||S.picks[S.e]===1&&S.res;return hall('night')+g(476,286,.92,mat)+g(610,300,1.15,granny(warm?(S.res&&S.picks[S.e]===2?'#c8643c':'#cfd8e6'):''))+(S.res?'':path('M540 190q-12 14 0 28t0 28M684 190q12 14 0 28t0 28','none',6,'#9fb6ec'))};
 case 'gran2':return hall('lit')+g(470,300,.95,granny('#cfd8e6'))+g(634,324,1.25,npc('#4f9a68')+armOf('M-34-62L-66-76','#4f9a68'))+balloon(574,70,232,'길이 막혔대요',29,.6,blue);
 case 'blocked':return street(false)+g(470,300,1.2,path('M-96 0L-70-34L-38-22L-22-58L20-66L38-30L70-44L100 0Z','#8a765c'))+g(482,236,1.05,path('M12 5L0 91M216 5L228 91','none',12)+rect(-13,0,253,42,yellow)+repeat(5,i=>path(`M${i*49} 39l28-36`,'none',14)))+g(592,196,1,rect(-92,-30,184,54,white)+say(0,10,'통행 금지',36,red))+rain;
 case 'street':return street(false)+g(20,92,1,rect(0,0,216,196,'#8fa3b8')+path('M-14 0L108-52L230 0Z','#54708c')+rect(28,18,160,46,'#2f8f63')+say(108,53,'대피소',34,white)+rect(78,92,62,104,dark))+(S.dz==='h'?'':rain);
 case 'sink':return washroom(fx==='cloudy'?g(560,172,.95,tap)+path('M470 262H740Q734 322 606 326Q476 322 470 262Z',white)+rect(584,326,44,76,white)+path('M574 238V300','none',16,'#b79a5f')+wash('M492 276Q606 300 718 276Q706 314 606 316Q506 314 492 276Z','#b79a5f',.9)+inset(672,96,path('M-30-34H30L22 40H-22Z','#e9f6f8')+path('M-27-6H27L22 40H-22Z','#d5c08a')+repeat(4,i=>dot(-14+i*9,10+i%2*14,3,'#8a6a34')),'#ffb59c',4,112,112):g(560,172,.95,tap)+path('M470 262H740Q734 322 606 326Q476 322 470 262Z',white)+rect(584,326,44,76,white)+g(573,240,.42,drop)+(fx?'':folk(440,290,'#9a92c7',.01)+path('M632 108q20 12 0 26M652 98q32 20 0 46','none',0)));
 case 'lunch':return hall(S.dz==='h'&&S.e===8?'lit':'day')+g(480,262,1,rect(0,0,212,26,'#c98a50')+path('M22 26V96M190 26V96','none',11))+g(542,198,1.05,P.food)+g(618,208,.84,P.choco)+(S.dz==='h'?'':inset(640,110,path('M-30-34Q24-46 34-6Q40 34-4 38Q-42 34-36 0','#f2b48c')+path('M-22-6q12-14 24 0t24 0M-20 14q12-14 24 0t20 0','none',7,'#a84a3a'),'#ffb59c',4,118,112));
 }
}
const split=path('M0 0L-21 35L3 41L-20 79L-3 80L-43 155M-18 79L-54 58','none',8);
const warning=path('M-22-22L22 22M-22 22L22-22','none',13,red);
const barrier=path('M12 5L0 91M216 5L228 91','none',12)+rect(-13,0,253,42,yellow)+repeat(5,i=>path(`M${i*49} 39l28-36`,'none',14));
const wc=rect(0,0,202,273,'#387a91',8)+rect(23,95,156,178,'#abd5d1')+dot(147,187,8,ink)+
 dot(74,25,11,white)+dot(129,25,11,white)+path('M57 80L74 42L91 80ZM116 42H141V79H116Z',white);
const can=rect(0,0,104,101,'#dd593b',12)+rect(1,28,102,48,yellow)+dot(54,52,16,white)+
 '<ellipse cx="52" cy="8" rx="52" ry="14" fill="#dedccf"/>'+path('M22 8H71');
const park=(a,night=false)=>outdoors(a,night)+g(75,271,.92,tree)+g(684,278,1.28,tree)+g(504,224,1.1,seat);
const dust=repeat(28,i=>dot((i*93)%750,59+(i*61)%190,3+i%6,'#c3aa88'))+
 path('M0 210Q120 172 236 217T467 225T760 151','none',22,'#e9cf9d9c');
const stairs=path('M0 240H102V264H202V288H302V312H402V336H502V360H602V384H765V410H0Z','#9aa0bd');
const rail=path('M0 145L748 325M70 165V237M313 226V309M600 292V359','none',12,'#393249');
const exitSign=(x,y,s=1)=>g(x,y,s,rect(0,0,172,54,'#2fae78',6)+say(62,38,'비상구',32,white)+path('M144 12V42M132 31L144 43L156 31','none',6,white));
const book=(x,y,c,r)=>g(x,y,1,rect(-20,-27,40,54,c,3)+path('M-11-27V27','none',3),r);
const crack=(x,y,s=1,c=ink)=>g(x,y,s,path('M0 0L-22 36L6 46L-20 84L2 92L-34 150M6 46L40 62L34 84M-20 84L-52 96','none',6,c));
const rubble=(x,y,s=1,c='#b57955')=>g(x,y,s,path('M-96 0L-70-34L-38-22L-22-58L20-66L38-30L70-44L100 0Z',c)+path('M-70-34L-58 0M-22-58L-30-20L-8 0M20-66L26-28L54 0M38-30L26-28','none',4));
const brick=(x,y,w,h)=>rect(x,y,w,h,'#b9684d')+path(repeat(Math.ceil(h/34),i=>`M${x} ${y+i*34}h${w}`)+repeat(Math.ceil(h/34),i=>repeat(Math.ceil(w/76),j=>x+j*76+(i%2?38:6)<x+w&&y+i*34+34<=y+h?`M${x+j*76+(i%2?38:6)} ${y+i*34}v34`:'')),'none',3.5,'#6e3426');
// 흔들리는 집. 바닥이 기울고 전등이 휘둘린다
const shaky=(a,o)=>`<g transform="rotate(-1.6 380 300) translate(-8 -6) scale(1.02)">${home(a,'day',{sofa:false,...o})}</g>`+g(300,-6,1,path('M0 0V58')+path('M-34 58H34L54 92H-54Z',yellow),24)+path('M196 92q10 26 30 38M372 30q24 12 30 34','none',5);
function earthquake(a,b,fx){
 const {P,flats,boom}=a;
 const bookcase=g(560,46,1,rect(0,0,177,252,'#ad7757')+repeat(3,i=>g(0,i*78,1,rect(8,72,161,12,'#fcbe78')+(i<2?repeat(4-i,j=>rect(15+j*36,15,24,57,[blue,yellow,red,light][j])):''))),12)+book(466,210,blue,-24)+book(510,150,yellow,32)+book(452,312,red,74);
 const stairBG=rect(-4,-4,768,410,'#c6cfe8')+rect(-4,-4,768,120,'#d9e0f2')+wash('M560-4H764V300L700 260Z','#fff',.35)+stairs+path('M0 240H102M102 264H202M202 288H302M302 312H402M402 336H502M502 360H602M602 384H765','none',9,yellow)+rail;
 const shards=path('M610 372l18-16 10 18zM668 378l12-20 16 18zM556 352l14-10 6 16z','#dff3fb',3.5);
 const city=(tint='#9fb3c8')=>a.sky('#6d9fd0','#f0dfc0')+flats(-6,118,196,'#7688b8')+flats(122,92,130,'#8c9bc4')+rect(-5,286,770,120,'#9a93a0')+path('M-4 322H764','none',5,'#d8d2c8');
 const facade=(door=true)=>g(470,8,1,rect(0,0,270,286,'#c4967a')+repeat(2,i=>repeat(2,j=>rect(26+j*136,26+i*84,84,54,'#8fc4d8')))+(door?rect(94,186,88,100,dark):'')+crack(212,0,1.16)+path('M24 52l24-22 16 20','none',4,white));
 switch(b){
 case 'shake':return shaky(a)+bookcase+boom('우르르',462,62,.92,-8);
 case 'runout':return shaky(a,{win:false})+g(560,54,1,rect(-16,-12,176,248,'#7a4a30')+rect(0,4,144,232,'#8fb7dc')+path('M0 236V4L62 26V258Z','#a8683f')+dot(48,142,7,yellow))+book(470,196,blue,-24)+book(516,118,yellow,40)+path('M430 92l20-16 6 24zM482 48l14-20 12 22zM520 196l18-12 4 20z','#dff3fb',3.5)+boom('와장창',640,338,.8,-5,'#a8dcff');
 case 'under':return shaky(a)+bookcase+boom('우르르',664,60,.72,7)+rect(17,133,25,223,'#9d533c')+rect(477,133,25,223,'#9d533c')+rect(3,108,513,36,'#c27c44',6)+book(210,88,red,-82)+book(330,84,blue,70);
 case 'landing':return rect(-4,-4,768,300,'#d9e0f2')+rect(-4,206,768,86,'#b0bce0')+rect(-4,288,768,118,'#8d93b4')+crack(70,0,.9)+g(430,64,1,rect(0,0,136,226,'#69819b')+rect(14,14,108,212,'#b6bfd1')+path('M68 14V226','none',6)+rect(146,84,22,46,dark,4)+dot(157,98,4,red))+g(606,64,1,rect(0,0,160,226,'#414966')+path('M0 226V190H40V166H80V142H120V118H160V226Z','#9aa0bd'))+exitSign(598,8,.92)+shards+path('M460 352l16-14 8 16z','#dff3fb',3.5);
 case 'stairs':return stairBG+exitSign(548,46,1.1)+shards;
 case 'lift':return rect(-4,-4,768,410,'#646885')+rect(49,6,481,388,'#b6bfd1')+rect(70,31,439,343,'#3a4166')+wash('M70 31H509V120H70Z','#101431',.5)+path('M289 31V120','none',4)+g(590,70,1,rect(0,0,115,220,'#cad4df',9)+repeat(3,i=>dot(57,48+62*i,19,i===1?red:dark)))+boom('덜컹',628,52,.7,6);
 case 'dust':return a.sky('#a99f8e','#ecdcb4')+flats(-6,118,176,'#a59c94')+flats(122,92,120,'#b3a99c')+rect(-5,286,770,120,'#a8a06f')+g(64,276,.9,tree)+brick(474,184,112,104)+rubble(650,292,1.3)+rubble(560,300,.7,'#a06248')+path('M0 262Q70 210 150 246T300 236T450 214T610 196T780 220V330Q600 290 420 318T0 330Z','#e6d3a68c',0)+dust;
 case 'block':return city()+brick(440,96,150,192)+rubble(650,316,1.45)+rubble(520,352,.8,'#a06248')+(fx?'':g(690,206,.72,npc('#ef8a2e')+rect(-34,-150,68,24,'#ef8a2e',8)+path('M-34-40H34','none',8,yellow)));
 case 'detour':return city()+g(566,112,1,rect(0,0,204,180,'#8fa3b8')+rect(20,24,164,40,'#54708c'))+path('M-9 352L560 288H769V410H-9Z','#6b7088')+repeat(5,i=>path(`M${300+i*76} ${352-i*5}l58-7`,'none',9,white))+g(500,112,.92,post(0,0,'큰길'));
 case 'camp':return park(a,true)+repeat(7,i=>dot(202+i*62,34+(i%3)*31,3,white))+(fx?'':path('M470 150q-14 16 0 32t0 32M506 136q-14 16 0 32t0 32','none',6,'#9fb6ec'))+g(490,256,.83,mat);
 case 'cans':return park(a)+g(510,251,1,table)+g(593,120,1.11,can)+(fx==='opened'?g(597,125,1,path('M0 0L64-65L111-49L53 3Z','#ddd9c6')):g(560,92,1,path('M-22-30Q-22-52 2-52T24-30Q24-16 4-8V6M4 24v2','none',11,white)));
 case 'canline':return park(a)+line+inset(560,92,g(-36,-34,.7,can),'#ffd93b')+inset(696,96,g(-41,-41,.76,clock),'#ffb59c',4,112,112);
 case 'give':return park(a)+g(650,330,1.33,npc('#7c9bb4')+armOf('M-34-62L-74-66','#7c9bb4'))+g(516,206,.74,can);
 case 'crack':return city()+facade()+g(560,222,.9,rect(-62,-24,124,48,red)+say(0,13,'위험',36,white));
 case 'stairwell':return stairBG+crack(610,0,1.7)+crack(420,0,.9)+rubble(660,388,.6,'#9aa0bd')+boom('쩌적',508,92,.9,-7);
 case 'barrier':return city()+facade()+g(478,232,1,barrier)+g(604,214,1,rect(-104,-30,208,50,white)+say(0,7,'안전 확인 중',31,ink));
 case 'wc':return hall('day')+g(548,28,.96,wc)+g(646,206,1,rect(-76,-32,152,64,red)+say(0,14,'물 안 나옴',29,white),-5)+repeat(2,i=>folk(470+i*52,300+i*4,['#9a92c7','#7c9bb4'][i],1.15));
 case 'cubicle':return tiles()+g(516,26,1,wc)+inset(446,74,`<g transform="translate(-40 -40) scale(1.25)">${P.toilet}</g>`,'#bfe9dc');
 case 'other':return city()+g(520,24,1,rect(0,0,236,266,'#e6d7b8')+rect(0,0,236,20,'#a9855f'))+g(556,70,.8,wc);
 case 'ration':return hall('day')+inset(640,140,thing(P,'water',1.5)+path('M-50 44L50-44','none',13,red),'#ffb59c',4,164,156);
 case 'offline':case 'online':case 'sent':return hall('day')+inset(634,168,g(-54,-100,2.9,phone)+
  (b==='offline'?g(1,-26,1.15,warning)+(fx==='fail'?'':rect(-82,52,164,46,red)+say(0,86,'연결 안 됨',32,white)):g(-34,-54,.6,envelope)+g(14,20,.8,path('M-20 0L-6 14L22-18','none',13,'#2f8f63'))),fx==='fail'||b==='offline'?'#ffb59c':'#8fd0ee',3,196,236)+
  (b==='online'?g(470,250,1.1,P.power)+path('M510 290Q560 350 616 282','none',7):'');
 }
}
const medic=npc(white,true)+path('M-23-85Q-21-44 0-44Q21-44 20-85M0-44V-18')+dot(0,-17,8,dark);
const cloudAsh=repeat(19,i=>g(16+i*39,48+(i*73)%168,.75,rect(0,0,8,19,'#fff4db',3),i*42));
const message=rect(0,0,170,97,white,17)+path('M34 23V57M34 71V72','none',11,red)+path('M63 33H142M63 62H112','none',8);
const van=rect(0,0,202,111,white,46)+rect(18,18,163,70,'#4aa1db',27)+say(100,66,'급수차',38,white)+
 path('M200 115V25H256L300 81V149H0V108Z',blue)+path('M217 48H246L274 82H217Z',light)+
 dot(46,145,26,dark)+dot(245,145,26,dark)+dot(46,145,11,white)+dot(245,145,11,white);
const eye=(red2=true)=>path('M-46 4Q0-44 46 4Q0 42-46 4Z',white)+dot(2,2,17,'#6b4a33')+dot(2,2,8,ink)+(red2?path('M-38 4L-22 0M-34 12L-20 8M40 4L24 0M36 12L24 8','none',4,red):'')+path('M-46-16Q0-62 46-16','none',6);
function fire(a,b,fx){
 const {P,plume,boom}=a;
 const ridgeFire=path('M-9 207L139 88L242 154L400 61L646 210L769 121V354H-9Z','#853d3a')+wash('M139 88L242 154L400 61L646 210L769 121V160L646 246L400 104L242 192L139 128Z','#ff8a3c',.5)+g(316,47,.6,flame)+g(392,23,.75,flame)+g(442,62,.56,flame)+g(118,60,.5,flame);
 const village=a.sky('#f77c45','#ffe48b')+dot(221,91,49,'#ffe695')+ridgeFire+path('M-9 288L769 262V410H-9Z','#8a765c')+wash('M-9 300L769 272V300L-9 332Z','#ffcf7a',.3);
 const indoor=(o)=>home(a,'dusk',{win:false,...o});
 const redWin=(x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 262 190">${rect(-5,-5,272,200,'#ff9a55')+path('M-9 130L60 76L120 112L190 60L270 120V200H-9Z','#853d3a')+g(84,58,.5,flame)+g(170,20,.62,flame)}</svg>`+frameWin(x,y,w,h);
 const field=a.sky('#f58a4c','#ffe6a6')+dot(137,85,46,'#ffe695')+path('M0 204L115 142L350 226L600 118L760 208V320H0Z','#9a6a4a')+rect(-5,279,770,128,'#a8a05a')+plume(600,-98,.74,'#75626a')+path('M-9 291L460 200L769 227V410H-9Z','#a3a840')+path('M0 340L690 217M152 403L760 250M340 408L760 291','none',9,'#5f8a33');
 const wing=hall('lit',true)+g(638,290,1.16,medic)+rect(520,215,246,85,'#a0cdc3')+g(643,256,.8,cross);
 switch(b){
 case 'porch':return village+g(500,122,1,house())+path('M0 322H470','none',6)+repeat(6,i=>path(`M${i*76+14} 290V336`,'none',9))+path('M0 302H440','none',8);
 case 'closed':return indoor()+redWin(470,48,250,186)+g(595,142,1,rect(-34,-12,68,24,'#59617c',6)+dot(12,0,7,yellow))+curtain(430,28,226,'#e2694a')+curtain(706,28,226,'#e2694a')+path('M418 28H766','none',9);
 case 'bottles':return indoor({sofa:false})+redWin(560,40,150,112)+rect(430,232,336,26,'#e9dcc0')+rect(444,258,310,100,'#6f9fb8')+path('M548 258V358M650 258V358','none',4)+g(470,162,.9,tap)+g(514,206,.5,drop)+repeat(3,i=>g(560+62*i,160,1.08,P.water));
 case 'village':return village+g(24,139,.69,house())+g(520,128,1,house())+cloudAsh+inset(470,92,path('M-44-30H44V26H-4L-24 46V26H-44Z',white)+path('M-26-14V4M-26 15V16','none',10,red)+path('M-8-12H30M-8 8H20','none',7),'#ffb59c',-5,128,120);
 case 'neighbor':return village+g(480,112,1.08,house())+g(606,322,1,npc('#9a92c7'))+balloon(480,76,176,'대피해요!',33,-1,red);
 case 'lane':return village+path('M-9 366L600 268H700L395 410H-9Z','#ded1a0')+g(610,118,.94,post(0,0,'대피소'));
 case 'roof':return village+g(490,130,1.04,house())+path('M392 232Q478 6 590 78','none',13,light)+g(611,84,.8,drop)+g(566,60,.3,drop)+boom('치이익',684,70,.66,7,'#a8dcff');
 case 'fields':return field+path('M-9 388L406 262L520 168L560 178L486 262L769 300L760 350L403 300L115 410Z','#eec890')+g(486,128,.66,post(0,0,'산길'))+g(640,214,.7,post(0,0,'논길'));
 case 'ridge':return village+g(571,14,.46,a.plume(0,0,1,'#554854'))+path('M-9 347L769 163V410H-9Z','#674a40')+g(557,101,1.34,flame)+g(650,110,.9,flame)+boom('화르르',510,66,.8,-7);
 case 'paddy':return field+path('M-9 352L769 262V330L-9 410Z','#efd6a2')+g(612,112,.92,post(0,0,'대피소'));
 case 'ash':return hall('dawn')+(fx?'':cloudAsh)+g(501,262,.9,seat)+g(560,194,1,P.water)+(fx==='wipe'?'':inset(672,118,eye()+(fx==='rub'?path('M-50-34l-10-12M50-34l10-12M0-50V-60','none',7,red):path('M-20-44l6 8M12-50l2 10M34-36l-6 8','none',6,'#8d8378')),'#ffb59c',4,150,128));
 case 'basin':return tiles()+rect(486,30,222,120,'#8fc4d8',8)+path('M470 262H740Q734 322 606 326Q476 322 470 262Z',white)+rect(584,326,44,76,white)+g(577,92,1.34,P.water,53)+g(552,188,1,drop);
 case 'yard':return hall('dawn')+inset(640,140,g(-47,-47,1.48,P.goggle),'#8fd0ee',4,164,150);
 case 'clinic':return wing;
 case 'move':return hall('night')+rect(500,100,160,190,'#101431')+path('M660 100L716 124V318L660 290Z','#59617c')+dot(580,150,20,'#f7efc8')+path('M500 290V236L560 210L610 236L660 216V290Z','#232a52')+g(580,76,1,rect(-76,-26,152,48,'#2fae78',5)+say(0,11,'대피소 이동',28,white));
 case 'ditch':return outdoors(a,true)+repeat(4,i=>g(90+i*170,282,.62,tree))+path('M-9 339L769 255V410H-9Z','#70636a')+path('M506 410L597 272H660L624 410Z','#1e203a')+path('M530 372l26-4M566 320l24-4','none',5,'#4a5aa0')+(fx==='follow'?g(700,290,1.04,npc('#747b94'))+boom('앗!',520,120,.72,-7):'');
 case 'empty':return rect(-4,-4,768,410,'#7c86a6')+path('M0 0L122 68H620L760 0V400H0Z','#aab3ca')+path('M0 400V343L122 245H620L760 343V400Z','#5d6180')+path('M122 68V245M620 68V245M0 345H760M202 400L290 245M520 400L473 245')+g(380,0,.84,lamp)+wash('M330 60H430L600 400H160Z','#fff3b0',.24)+rect(487,93,106,57,'#232c58')+dot(566,114,9,'#f7efc8')+(fx||a.S.res?'':g(414,138,1,rect(-70,-30,140,60,white)+say(0,12,'물품 없음',31,ink)));
 case 'truck':return outdoors(a)+g(461,90,.955,van)+g(441,191,.79,tap)+g(485,233,.53,drop)+(fx?'':repeat(2,i=>folk(36+i*56,312,['#9a92c7','#7c9bb4'][i],1.05)));
 case 'trade':return outdoors(a)+g(640,318,1.2,npc('#c98d6a')+armOf('M-34-62L-70-72','#c98d6a'))+g(500,150,1.3,P.water);
 case 'checkpoint':return village+g(540,118,.9,house())+g(470,236,1.05,barrier)+g(590,216,1,rect(-92,-30,184,54,white)+say(0,10,'출입 통제',36,red));
 }
}
function common(a,b,fx,key){
 const {S,P}=a;
 switch(b){
 case 'news':return hall(S.dz==='f'?'day':'lit',true)+folk(716,330,'#8b7aa8',1.25)+(key==='radio'||key==='search'||fx==='mail'?'':g(612,330,1.06,npc('#c98d6a')+armOf('M28-58Q58-76 48-104','#c98d6a')))+
  (key==='radio'?balloon(590,84,238,'확인된 소식',36,1,blue):fx==='mail'?balloon(590,84,238,'내일 점검합니다',30,1,blue):key==='search'?balloon(600,84,190,'연결 중…',36,1,blue):balloon(576,84,'qh'.includes(S.dz)?276:246,S.dz==='h'?'집에 가도 된대!':S.dz==='t'?'둑이 터졌대!':S.dz==='q'?'더 큰 게 온대!':'불 다 꺼졌대!',38,.5,red));
 case 'queue':return hall('th'.includes(S.dz)?'lit':'day')+line+inset(684,96,g(-41,-41,.76,clock),'#ffb59c',4);
 case 'exit':return a.sky('#2a3a78','#8a86b8')+a.cloud+a.flats(-6,128,178,'#465192',1)+a.flats(138,92,118,'#5964a0',1)+rect(-5,286,770,120,'#5b6078')+g(470,92,1,rect(0,0,300,206,'#8fa3b8')+path('M-16 0L146-58L308 0Z','#54708c')+rect(50,20,196,50,'#2f8f63')+say(148,57,'대피소',36,white)+rect(104,96,90,110,'#ffe08a'))+repeat(3,i=>g(478+i*104,334+i%2*10,.95,npc(['#9a92c7','#7c9bb4','#c98d8d'][i])+armOf('M-30-58L-58-78M30-58L54-84',['#9a92c7','#7c9bb4','#c98d8d'][i])+path('M-14 0L-30 28M14 0L34 22','none',13)))+a.rain;
 case 'office':return hall(S.dz==='f'?'day':'lit',true)+g(604,324,1.35,npc(blue)+rect(-32,-155,64,27,blue,5)+rect(-45,-129,81,7,dark)+rect(-21,-88,42,28,white))+balloon(500,96,112,'확인 중',26,.6,blue);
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
 if(['mask','smoke'].includes(key)&&['fields','paddy','ridge','block','dust','detour'].includes(b))return key;
 if(key==='raincoat'&&['hill','flood','tunnel','outside','alley'].includes(b))return key;
 if(key==='blanket'&&['court','camp','empty','gran'].includes(b))return key;
 return ''
}
function cast(a,b,pose,prop,fx){
 const {S,choice,one,P}=a;
 const ids=S.mem.slice(0,S.n).map((_,i)=>i).filter(i=>i!==S.away);
 const owns=(i,key)=>S.mem[i].has.includes(key)&&!S.lost.includes(key);
 const required=choice?.need||choice?.alt;
 const hero=ids.find(i=>!required||owns(i,required))??ids[0];
 const order=[hero,...ids.filter(i=>i!==hero)],n=order.length;
 const scale=[0,1.62,1.44,1.24,1.1][n],lead=[0,262,322,376,404][n],gap=[0,0,124,108,98][n];
 const row=order.map((i,j)=>{
  const active=required?owns(i,required):i===hero;
  const item=active&&prop!=='-'?prop:'';
  const prior=continued(S,b,owns,i);
  const key=item==='mat'?'':['raincoat','blanket','helmet','light'].includes(item)&&fx!=='give'?item:fx==='give'?'':prior;
  const sit=pose==='sit'||pose==='lie',lying=pose==='lie',walk=upright.includes(pose);
  const mood=S.res?choice.bad?'wince':choice.nob&&!active?'tired':lying?(choice.body<0?'tired':'sleep'):pose==='shout'?'shout':choice.body<0?'tired':'calm':['court','camp','empty','gran'].includes(b)?'cold':S.m.body<=3?'tired':'worry';
  const r={face:mood,walk,run:pose==='run',gear:key,rest:sit,sit:sit&&!lying,lying,call:pose==='call'&&active};
  r.mask=['mask','smoke'].includes(item)?item:prior==='mask'||prior==='smoke'?prior:'';
  if(item==='clothes'&&fx!=='sock')r.coat=path('M-15-96L2-100L11-86L25-97L32-38H-16Z','#4699e1',4)+path('M10-85V-39M-12-54H28','none',3,white);
  if(item==='mat'&&fx!=='give')r.coat=path('M-19-98Q2-106 20-98L39-24Q4-12-37-24Z','#c8643c',4)+path('M-28-50Q2-40 31-50M2-98V-20','none',3,white);
  if(fx==='sock'&&active)r.sock=light;

  if(item==='towel')r.extra=towel;
  if(S.m.wet)r.extra=(r.extra||'')+g(-30,-150,.36,drop)+g(30,-164,.3,drop)+g(40,-60,.34,drop); // 젖은 채로 이어진다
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
   r.arm=c=>path(`M52-87L${fx==='glow'?'150-128V-52':'349-172V-37'}Z`,'#fff99988',0)+hand(c)
  }
  const x=(b==='under'&&n===1?381:lead)-j*gap*scale,y=343;
  const beside=sit&&!lying?`<g opacity="1">${a.pack(a.bagOf(i),i)}</g>`:'';
  const actor=beside+one(i,0,0,1,S.c,0,r)+(item==='shoes'?g(0,0,S.mem[i].lim===5?.7:1,g(-22,-20,.37,shoe)):'')+(fx==='patch'&&active?g(0,0,S.mem[i].lim===5?.7:1,rect(29,-19,12,16,white,2)):'');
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
 if(key==='lamp')return g(486,120,2.5,P.candle);
 if(key==='candle')return g(486,120,2.5,P.candle);
 if(key==='tent')return g(484,100,3.85,P.tent);
 if(key==='tears'||fx==='rub')return '';
 if(fx==='report')return balloon(500,80,210,'머리가 아파요',30,-1);
 if(key==='pain')return balloon(470,72,210,'먹어도 되나요?',28,-1)+inset(690,104,`<g transform="translate(-42 -42) scale(1.3)">${P.pain}</g>`,'#bfe9dc',4,116,112);
 if(fx==='pour')return g(446,249,1.33,P.tumbler);
 if(fx==='cups')return g(441,270,.78,path('M-30 0Q20 73 71 0L48-13L21 3L-21-18Z','#fdc38e')+g(-4,41,.67,drop));
 
 if(key==='paper')return '';
 if(key==='toilet')return '';
 if(fx==='loading')return inset(664,232,g(-27,-47,1.45,phone)+repeat(3,i=>dot(-12+i*12,-10,4,blue)),'#8fd0ee',4,112,112);
 if(fx==='sound')return a.boom('삐익!',520,74,.84,-7,'#a8dcff')+g(668,250,1,npc('#ef8a2e')+rect(-34,-150,68,24,'#ef8a2e',8)+armOf('M-30-60L-62-84L-66-132','#ef8a2e'));
 if(fx==='voice')return balloon(500,70,190,'여기요!!',38,-1,red);
 if(fx==='cough')return balloon(540,84,170,'콜록콜록',33,-1);
 if(fx==='signal')return inset(664,232,thing(P,'radio',1.3),'#8fd0ee',4,112,112);
 if(key==='hygiene')return inset(672,112,thing(P,'hygiene'),'#bfe9dc');
 if(key==='thermo')return inset(672,112,thing(P,'thermo',1.15,-20)+say(0,-26,'36.5도',26,'#2f8f63'),'#bfe9dc');
 if(fx==='patch')return inset(648,140,path('M-44-44V2Q-44 34-12 34H40Q52 34 50 20Q46 6 20 2L-6-10V-44Z','#f6c69c')+g(-32,14,1,rect(-17,-9,34,18,'#e9a86f',8)+rect(-6,-6,12,12,white),-35),'#bfe9dc',4)+g(436,150,.95,P.aid);
 if(fx==='sock')return inset(648,140,path('M-40-46H-2V-8Q44 2 46 22Q44 38 20 38H-14Q-40 36-40 6Z',light)+path('M-40-32H-2M-40-24H-2','none',4),'#ffd93b',4);
 if(fx==='trade')return inset(686,150,g(-16,-6,.9,`<g transform="translate(-32 -32)">${P.power}</g>`)+path('M14-26H40L30-38M44 20H18L28 32','none',8),'#8fd0ee');
 
 
 if(fx==='sore')return inset(648,140,path('M-44-44V2Q-44 34-12 34H40Q52 34 50 20Q46 6 20 2L-6-10V-44Z','#f6c69c')+dot(-30,14,18,red)+path('M-56-6l-8-8M-58 16h-10M-52 34l-8 8','none',6,red),'#ffb59c',4);
 if(fx==='buy')return inset(686,150,thing(P,'cash',1,-10)+g(8,-44,1.25,P.water),'#8fd0ee');
 if(fx==='wash')return g(566,96,1.42,P.water,56)+g(548,196,.75,drop);
 return ''
}
export function paint(a){
 const {S}=a,row=shots[S.dz]?.[S.e];
 if(!row)return hall('day');
 const raw=row[S.res?S.picks[S.e]+1:0];
 const [loc,pose='stand',key='-',fx='']=raw.split(' ');
 const b=loc==='.'?row[0].split(' ')[0]:loc;
 const bg=common(a,b,fx,key)??typhoon(a,b,fx)??earthquake(a,b,fx)??fire(a,b,fx);
 const floor=fx==='paper'?g(45,300,1,rect(0,0,390,67,white)+repeat(3,i=>path('M9 '+(20+i*16)+'h372'))):fx==='box'?path('M20 290H533L578 359H3Z','#c8935f')+path('M197 290L181 359M411 290L457 359'):'';
 return bg+a.dots(.105)+floor+cast(a,b,pose,key,fx)+front(a,b)+props(a,b,pose,key,fx)
}
