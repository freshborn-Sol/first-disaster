// 관절이 있는 인물. 시각 t(ms)를 넣으면 그때의 자세가 나온다. 그림만 정하고 게임 규칙은 건드리지 않는다.
// 좌표: 발바닥 y=0, 오른쪽을 보는 모습이 기준. 걸을 때는 디딘 발의 위치를 먼저 정하고 무릎과 골반을 거기에 맞춰, 발이 바닥에서 미끄러지지 않는다.
window.RIG=(()=>{
const INK='#14110f',LEG=22,ARM=18,ANKLE=7,HIP=-49,AX=8;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,soft=k=>{k=clamp(k);return k*k*(3-2*k)};
const r=v=>Math.round(v*10)/10,pt=p=>r(p[0])+' '+r(p[1]),spin=(x,y,deg)=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c]};
// 두 마디 팔다리의 가운데 관절. way 1은 무릎처럼 앞으로, -1은 팔꿈치처럼 뒤로 굽는다
function joint(a,b,len,way){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const max=len*2-.4;if(d>max){dx*=max/d;dy*=max/d;d=max}
 const h=Math.sqrt(len*len-d*d/4);return{mid:[a[0]+dx/2+way*dy/d*h,a[1]+dy/2-way*dx/d*h],end:[a[0]+dx,a[1]+dy]}}
// 정해진 시각의 값 사이를 부드럽게 잇는다. [ms,x,y]
function track(keys,t){let i=keys.findIndex(k=>k[0]>t);if(i<0)return keys.at(-1).slice(1);if(!i)return keys[0].slice(1);const a=keys[i-1],b=keys[i],k=soft((t-a[0])/(b[0]-a[0]));return[mix(a[1],b[1],k),mix(a[2],b[2],k)]}
// 천천히 출발해 일정하게 걷다가 천천히 멈춘다
const ramp=u=>{u=clamp(u);const q=.2,v=1/(1-q);return u<q?v*u*u/(2*q):u>1-q?1-v*(1-u)**2/(2*q):v*(u-q/2)};
// 땅에서 x만큼 간 곳을 발끝이나 뒤꿈치로 디딘 발목의 위치
const toe=(x,deg)=>{const q=spin(-10,-ANKLE,deg);return[x+10+q[0],q[1]]},heel=(x,deg)=>{const q=spin(5,-ANKLE,deg);return[x-5+q[0],q[1]]};
// 걸음. s: 지금까지 간 거리, L: 한 걸음. 발 하나의 [x,y,각도]를 몸 기준으로 돌려준다
function foot(k,s,L,M){const at=m=>m<=0?0:m*L,hit=m=>m<=0?0:(m-.5)*L;let m=k;while(m+2<=M&&hit(m+1)<=s)m+=2;
 // m번째 걸음: hit(m-1)부터 hit(m)까지 날아와 at(m)을 디딘다
 const from=at(m-2),to=at(m),off=m>2||m===2?28:10;
 if(s<hit(m)){const q=clamp((s-hit(m-1))/(hit(m)-hit(m-1))),e=soft(q),a=toe(from,off),b=heel(to,-14);return[mix(a[0],b[0],e)-s,mix(a[1],b[1],e)-8*Math.sin(Math.PI*q),mix(off,-14,soft(q*1.1))]}
 const gone=(s-hit(m))/L;if(gone<.18){const d=-14*(1-gone/.18);return[...heel(to,d).map((v,i)=>i?v:v-s),d]}
 const d=28*soft((gone-.5)/.5);return[...toe(to,d).map((v,i)=>i?v:v-s),d]}
const REST=[[[20,-60],[31,-70]],[[34,-103],[28,-66]],[[19,-56],[32,-72]],[[24,-70],[31,-68]]];
const maskAt=[26,-107];
// p: {x,z,i,dir,act,mask,dist,wait,...}. act는 wait, go, call, stop
// 손이 하는 일마다 걸리는 시간(ms)
const SPAN={hold:950,pour:1800,tap:1900,eat:1900,tune:1700,turn:1700,reach:1250,sway:1900,wipe:1750,puff:1700,shout:1450,call:1000,don:1250,keep:1100,wrap:1150,stoop:1600,beam:1800,drops:1500,table:1300,aid:1700,cheer:1500,rest:900};
const POCKET=[-6,-62];
const length=ps=>Math.max(...ps.map(p=>p.end||0));
function plan(ps){ps.forEach((p,j)=>{const late=[0,130,60,190][j]||0;p.late=late;
  if(p.act==='go'){const wear=p.mask?980:120;p.wear=wear;p.turn=wear+late*.6;p.from=p.turn+190;p.end=(p.mask?3150:2300)+late}
  else if(p.act==='stop'){p.from=late;p.end=1150+late}
  else if(p.act==='call')p.end=700+late;
  else if(p.act==='do'){const go=p.move?late+(p.kind&&p.kind!=='rest'?380:60):0,ms={walk:1750,run:1150,stop:950}[p.move]||0;
   if(p.move)p.from=go;p.end=late+Math.max(SPAN[p.kind]||SPAN.rest,p.lower?900:0,go-late+ms);p.stopAt=go+ms}
  if(p.dist){p.D=p.dist/p.z;p.M=Math.max(2,Math.round(p.D/46+.5));p.L=p.D/(p.M-.5)}});return ps}
const walked=(p,t)=>p.dist?p.D*ramp((t-p.from)/(p.end-p.from)):0;
const travel=(ps,t)=>{const a=Math.min(...ps.map(p=>p.from)),b=Math.max(...ps.map(p=>p.end));return ramp((t-a)/(b-a))};
// 장면마다 다른 손동작. q: 이 사람이 움직이기 시작한 뒤의 시간. 마지막 모습은 시간이 지나도 그대로다
function deed(p,q){const k=p.kind||'rest',[a,b]=REST[p.i],to=p.to||[45,-79],o={nh:a,fh:b,nod:0,tip:0,sink:0,put:1,turn:0,grip:null};
 const wave=(from,ms,n)=>q>from&&q<from+ms*n?Math.sin((q-from)/ms*Math.PI*2):0,bump=(from,ms)=>q>from&&q<from+ms?Math.sin((q-from)/ms*Math.PI):0;
 const fetch=(x,...rest)=>{o.grip=clamp((q-210)/130);return track([[0,...a],[210,...POCKET],[290,...POCKET],[680,...x],...rest],q)};
 if(['hold','tap','eat','tune','turn','pour'].includes(k)){const m=[27,-103];
  o.nh=k==='eat'?fetch(to,[860,...to],[1080,...m],[1300,...m],[1560,...to]):fetch(to);
  if(k==='tap'){o.fh=track([[0,...b],[560,...b],[860,to[0]+5,to[1]+4]],q);o.fh=[o.fh[0]-2*Math.max(0,wave(900,260,3)),o.fh[1]+4*Math.max(0,wave(900,260,3))];o.nod=6*soft((q-420)/300)}
  if(k==='pour'){o.fh=track([[0,...b],[560,...b],[860,to[0]+27,to[1]+37]],q);o.fh=[o.fh[0]+3*wave(900,300,3),o.fh[1]];o.nod=6*soft((q-420)/300)}
  if(k==='tune'){o.nod=5*soft((q-500)/300)+1.6*wave(800,400,2)}
  if(k==='turn'){o.fh=track([[0,...b],[560,...b],[820,to[0]+6,to[1]-8]],q);o.fh=[o.fh[0]+4*wave(840,280,3),o.fh[1]];o.nod=6*soft((q-420)/300);o.turn=7*wave(840,280,3)}
  if(k==='eat')o.nod=5*soft((q-420)/300)-3*bump(1040,420)}
 if(k==='reach'||k==='sway'){if(p.glove)o.put=q>330?1:0;const w=k==='sway'?wave(560,400,3):0;if(p.item){o.nh=fetch(to,[880,to[0]-7,to[1]+3],[1120,...to])}else o.nh=track([[0,...a],[190,26,-64],[540,...to],[760,to[0]-8,to[1]+4],[1020,...to]],q);
  o.nh=[o.nh[0]+7*w,o.nh[1]+2*Math.abs(w)];o.tip=7*soft((q-180)/380)-3*bump(560,420)+3*w;if(k==='sway')o.fh=[mix(b[0],to[0]-9,soft(q/500))+7*w,mix(b[1],to[1]+13,soft(q/500))]}
 if(k==='wipe'){o.nh=p.item?fetch(to):track([[0,...a],[440,...to]],q);const w=wave(700,330,3);o.nh=[o.nh[0]+5*w,o.nh[1]-2*Math.abs(w)];o.nod=5*soft((q-250)/300)+1.5*w}
 if(k==='puff'){o.nh=fetch(to);o.tip=-3*bump(620,220)+5*bump(840,330)+5*bump(1250,330);o.nod=-3*(bump(840,330)+bump(1250,330))}
 if(k==='shout'){o.nh=track([[0,...a],[380,...to]],q);o.fh=track([[0,...b],[420,43,-101]],q);o.tip=-4*bump(300,230)+6*bump(520,330)+6*bump(960,330);o.nod=-5*soft((q-350)/250)}
 if(k==='call'){o.nh=fetch([13,-108]);o.nod=3*soft((q-500)/300)}
 if(k==='don'||k==='keep'){const at=p.at,mid=[at[0]+5,at[1]+(p.far?-8:4)];
  o.nh=k==='keep'?fetch(at):track([[0,...a],[210,...POCKET],[290,...POCKET],[620,...mid],[760,...at],[860,...at],[1150,...a]],q);o.grip=clamp((q-210)/130);
  if(p.far){const f=p.far;o.fh=track(k==='keep'?[[0,...b],[420,32,-76],[680,...f]]:[[0,...b],[420,34,-80],[760,...f],[860,...f],[1150,...b]],q)}
  o.nod=(k==='don'?6:3)*bump(480,420);o.put=q>=(k==='keep'?680:800)?1:0}
 if(k==='wrap'){o.nh=track([[0,...a],[240,...POCKET],[330,...POCKET],[600,-4,-96],[960,24,-72]],q);o.fh=track([[0,...b],[330,26,-76],[600,36,-98],[960,35,-70]],q);o.put=soft((q-380)/560);o.tip=-4*bump(380,420)+3*bump(760,300)}
 if(k==='stoop'){const d=soft((q-60)/380)*(1-soft((q-1050)/420));o.tip=44*d;o.sink=9*d;const w=wave(480,260,2);o.nh=[mix(a[0],30+3*w,d),mix(a[1],-52,d)];o.fh=[mix(b[0],38-3*w,d),mix(b[1],-54,d)];o.put=q>620?1:0}
 if(k==='beam'){o.nh=fetch(to);o.turn=-11*soft((q-560)/260)*(1-soft((q-840)/380))+9*bump(1120,560);o.nod=o.turn*.35;o.put=q>600?1:0}
 if(k==='drops'){o.nh=fetch(to);o.nod=-15*soft((q-420)/320);o.nh=[o.nh[0],o.nh[1]+2*Math.max(0,wave(800,300,2))]}
 if(k==='table'){const w=q<1250?Math.sin(q/24)*(1-soft((q-800)/450)):0;o.nh=track([[0,...a],[300,...to]],q);o.fh=track([[0,...b],[300,to[0]+7,to[1]-2]],q);o.tip=1.6*w;o.sink=1.3*w;o.nod=5}
 if(k==='aid'){o.nh=p.item?fetch(to):track([[0,...a],[450,...to]],q);o.fh=track([[0,...b],[520,to[0]+7,to[1]+5]],q);const w=wave(740,360,2);o.nh=[o.nh[0]+4*w,o.nh[1]];o.tip=9*soft((q-150)/400);o.nod=7*soft((q-150)/400)}
 if(k==='cheer'){const w=wave(420,420,2);o.fh=track([[0,...b],[200,34,-64],[520,p.i%2?50:47,p.i%2?-118:-143]],q);o.fh=[o.fh[0]+6*w,o.fh[1]+1.5*Math.abs(w)];o.sink=5*bump(0,260)-6*bump(240,280);o.nod=-4*soft((q-200)/300)}
 if(k==='rest')o.nod=3*bump(240,560);
 if(p.flinch){const at=(p.end-p.late)*.62;o.tip-=5*bump(at,300);o.sink+=2*bump(at,300)}
 return o}
const bare=f=>`<path d="M-7-5Q-9 7-6 7H13Q17 2 11-1L5-5Z" fill="${f}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
function state(p,t){
 const s=walked(p,t),was=walked(p,t-70),v=(s-walked(p,t-16))/16,v2=(walked(p,t-110)-walked(p,t-126))/16,moving=p.dist&&s>0;
 const at=s=>{if(!moving||s<=0)return 0;const u=s/p.L;return 5-5.5*Math.cos(Math.PI*u)**2}; // 두 발을 벌렸을 때 가장 낮다
 const first=p.i%2,near=moving?foot(first?2:1,s,p.L,p.M):[-5,-ANKLE,0],far=moving?foot(first?1:2,s,p.L,p.M):[6,-ANKLE,0];
 const drop=at(s)*(p.move==='run'?1.3:1),lag=at(was)-drop,push=(v-v2)*60,tau=p.act==='go'?clamp((t-p.turn)/260):0,dip=soft(1-Math.abs(tau*2-1));
 const rest=REST[p.i],go=soft((t-(p.from??1e9))/320),swing=(f,x)=>{const k=clamp(f[0]/23,-1,1);return[x+5+k*19,-52-Math.max(0,k)*13-Math.max(0,-k)*3]};
 let nh=rest[0],fh=rest[1],nod=0,held=null,on=p.act!=='go'||!p.mask?1:0;
 if(p.act==='go'){
  if(p.mask){const q=t-p.late;
   nh=track([[0,...rest[0]],[230,10,-52],[300,10,-52],[540,35,-103],[640,35,-104],[820,3,-117],[900,3,-117],[1120,20,-58]],q);
   fh=track([[0,...rest[1]],[300,30,-66],[540,42,-102],[660,42,-103],[820,30,-112],[900,30,-112],[1100,30,-62]],q);
   nod=7*soft((q-250)/260)*(1-soft((q-640)/240));on=q>=540;if(q>230&&!on)held=[nh,clamp((q-230)/120)]}
  const keep=p.i===1||p.i===3?[25,-71]:swing(far,12);nh=[mix(nh[0],keep[0],go),mix(nh[1],keep[1],go)];const sw=swing(near,19);fh=[mix(fh[0],sw[0],go),mix(fh[1],sw[1],go)]}
 if(p.act==='call'&&p.caller){const q=t-p.late;nh=track([[0,...rest[0]],[160,12,-54],[520,12,-108]],q);held=[nh,clamp(q/160)]}
 if(p.act==='stop'){const k=soft((t-500-p.late)/380);nh=[mix(rest[0][0],33,k),mix(rest[0][1],-103,k)];const sw=swing(near,19);fh=[mix(sw[0],42,k),mix(sw[1],-76,k)];nod=6*k}
 let tip=0,sink=0,put=1,turn=0,grip=null;
 if(p.act==='do'){const q=t-p.late,o=deed(p,q),busy=p.kind&&p.kind!=='rest';({tip,sink,put,turn,grip,nod}=o);nh=o.nh;fh=o.fh;
  if(p.move){const u=soft((t-p.from)/260),a=swing(far,12),b=swing(near,19);
   if(p.move==='stop'){const k=soft((t-p.stopAt+330)/330),g=x=>mix(x,0,k);nh=[mix(a[0],31,k),mix(a[1],-90,k)];fh=[mix(b[0],43,k),mix(b[1],-79,k)];tip=3*u-6*k;nod=3*k;if(t<p.from){nh=rest[0];fh=rest[1]}}
   else{if(!busy||p.kind==='don'||p.kind==='wrap'||p.kind==='stoop')nh=[mix(nh[0],a[0],busy?soft((q-1000)/300):u),mix(nh[1],a[1],busy?soft((q-1000)/300):u)];if(!p.far||p.kind!=='keep')fh=[mix(fh[0],b[0],u),mix(fh[1],b[1],u)];tip+=(p.move==='run'?11:3)*u}}
  if(p.seat){const c=p.lower?soft((q-60)/640):1,up=Math.sin(Math.PI*c)*4;sink+=29*c;near[0]=mix(near[0],37,c);near[1]-=up;far[0]=mix(far[0],42,c);far[1]-=up*.6;if(p.lower)tip+=9*Math.sin(Math.PI*c)}}
 if(p.slope)for(const f of[near,far])f[1]+=f[0]*p.slope;
 return{s,near,far,drop:drop+sink,lag,push,tau,dip,nh,fh,nod,on,held,tip,sink,put,turn,grip,u:p.end?t/p.end:1,idle:t>=(p.end||0)}}
const shoe=(f,c='#fff',skin)=>`<g transform="translate(${pt(f)}) rotate(${r(f[2])})">${skin?bare(skin):`<path d="M-8-4Q-10 7-7 7H15Q17-1 6-4Z" fill="${c}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`}</g>`;
// k: game.js가 준 그리기 도구와 사람의 생김새
function figure(p,t,k){const q=state(p,t),{limb}=k,dir=p.act==='go'&&q.tau>=.5?-p.dir:p.dir,slip=-14*q.dip,hy=HIP+q.drop+p.bend*3;
 const shift=p.seat?12*clamp(q.sink/29):0,leg=(f,x,c)=>{x+=shift;const near=x-shift===5;const e=[f[0]+x,f[1]],j=joint([x,hy],e,LEG,1);const laced=p.shoes&&(p.kind!=='stoop'||q.put),sole=shoe([j.end[0]+(p.seat?4:0),j.end[1],f[2]],laced?p.shoes:'#fff',laced?'':p.foot),cloth=limb(`M${r(x)} ${r(hy)}L${pt(j.mid)}L${pt(j.end)}`,c,12);return p.seat?cloth+sole+(p.patch&&near?`<rect x="${r(j.end[0]-10)}" y="${r(j.end[1]-6)}" width="12" height="9" rx="2" fill="#fff" stroke="${INK}" stroke-width="3"/>`:''):sole+(p.patch&&near?`<rect x="${r(j.end[0]-10)}" y="${r(j.end[1]-6)}" width="12" height="9" rx="2" fill="#fff" stroke="${INK}" stroke-width="3"/>`:'')+cloth};
 const skin=p.glove&&(q.grip===null||q.put)?p.glove:'#f6c69c',arm=(sx,sy,h,c,hand=1)=>{const j=joint([sx,sy],h,clamp(Math.hypot(h[0]-sx,h[1]-sy)/2+.5,ARM,27),-1);return limb(`M${sx} ${sy}L${pt(j.mid)}L${pt(j.end)}`,c,11)+(hand?`<circle cx="${r(j.end[0])}" cy="${r(j.end[1])}" r="${p.glove?8.5:7}" fill="${skin}" stroke="${INK}" stroke-width="4.5"/>`:'')};
 const L=`stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"`,own=p.act==='do'?(p.dist?p.dir*(q.s*p.z-p.dist):0):p.dist?(p.act==='go'?-1:1)*p.dir*(q.s*p.z-(p.act==='go'?0:p.dist)):0;
 const mask=p.mask&&q.on?k.cover(p.i,p.mask):'',held=q.held?(p.act==='call'?`<g transform="translate(${pt(q.held[0])}) rotate(-14)" opacity="${q.held[1]?1:0}"><rect x="-6" y="-26" width="17" height="40" rx="4" fill="#8fb4e8" ${L}/></g>`:`<g transform="translate(${pt(q.held[0])}) rotate(${r(-60*(1-q.held[1]))}) scale(${r(mix(.5,1,q.held[1]))}) translate(${-maskAt[0]-8} ${-maskAt[1]+3})">${k.cover(p.i,p.mask)}</g>`):'';
 const DO=p.act==='do',near=q.nh,sleeve=p.sleeve&&q.put>.5?p.sleeve:k.a,sleeve2=p.sleeve&&q.put>.5?p.sleeve:k.b;
 // 머리에 쓰는 것은 손에 들려 있다가(put 0) 제자리에 붙는다(put 1)
 const wear=DO&&p.wear?(q.put?p.wear:''):'';
 const bring=DO&&p.wear&&!wear&&q.grip?`<g transform="translate(${r(near[0]-p.at[0])} ${r(near[1]-p.at[1])}) translate(${pt(p.at)}) rotate(${r(-40*(1-q.grip))}) scale(${r(mix(.35,1,q.grip)*100)/100}) translate(${-p.at[0]} ${-p.at[1]})">${p.wear}</g>`:'';
 const item=DO&&p.item&&(q.grip===null||q.grip>0)?`<g transform="translate(${pt(near)}) rotate(${r(q.turn)}) scale(${r(q.grip===null?1:mix(.35,1,q.grip)*100)/(q.grip===null?1:100)})">${p.beam&&q.put?p.beam:''}${p.item}</g>`:'';
 const coat=DO&&p.coat?(q.put>=1?p.coat:q.put>0?`<g transform="translate(0 -98) scale(1 ${r(Math.max(.1,q.put)*100)/100}) translate(0 98)">${p.coat}</g>`:''):'';
 const head=`<g transform="translate(${r(-q.push*.5)} ${r(q.lag*.5)}) rotate(${r(q.nod-q.push*1.2)} 8 -98)"><circle cx="10" cy="-123" r="26" fill="#f6c69c" ${L}/>${k.hair}<g transform="translate(${r(slip)} 0)">${k.face(q)}${mask}</g>${wear}${p.over||''}${k.sweat}</g>`;
 const turn=`translate(0 ${r(q.drop+p.bend*3)}) rotate(${r(p.lean+q.tip+q.push*1.5)} 8 -44)`,cls=q.idle?' class="breath"':'',gx=p.x+own+(p.ground||0);
 const body=`${leg(q.far,11,'#1a2848')}<g${cls} style="--w:${-p.i*.9}s"><g transform="${turn}">${arm(21,-85,q.fh,sleeve2)}${k.back?`<g transform="rotate(${r(-q.push*5+q.lag*3)} -4 -128)">${k.back}</g>`:''}${p.bare?'':`<g transform="translate(${r(24*q.dip)} ${r(q.lag)}) rotate(${r(-q.push*3+q.lag*1.2)} -8 -96)">${k.pack}</g>`}</g></g>${leg(q.near,5,'#23335f')}<g${cls} style="--w:${-p.i*.9}s"><g transform="${turn}"><path d="M-11-99q22-9 38 3l3 58h-43z" fill="${k.a}" ${L}/><path class="no" d="M17-96q8 2 8 9l3 46h-13z" fill="${k.b}" opacity="${r(1-q.dip)}"/>${q.dip>.5||p.bare||coat?'':k.strap}${coat}${head}${p.act==='call'?held:''}${DO?item+bring:''}${arm(11,-84,q.nh,sleeve)}${p.act==='call'?'':held}</g></g>`;
 return `<g transform="translate(${r(gx)} ${r(p.y+(p.slope?own*p.slope:0))})">${p.lie?'':`<ellipse class="no" cx="${p.seat?r(14*p.z):0}" cy="${r(4*p.z)}" rx="${r((p.seat?56:44)*p.z)}" ry="${r(7*p.z)}" fill="${INK}" opacity=".35"/>`}<g transform="scale(${r(dir*p.z*100)/100} ${r(p.z*100)/100}) translate(${-AX} 0)">${body}</g></g>`}
return{length,plan,travel,figure}})();
