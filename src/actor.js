// 관절이 있는 인물. 시각 t(ms)를 넣으면 그때의 자세가 나온다. 그림만 정하고 게임 규칙은 건드리지 않는다.
// 좌표: 발바닥 y=0, 오른쪽을 보는 모습이 기준. 걸을 때는 디딘 발의 위치를 먼저 정하고 무릎과 골반을 거기에 맞춰, 발이 바닥에서 미끄러지지 않는다.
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
export const length=ps=>Math.max(...ps.map(p=>p.end||0));
export function plan(ps){ps.forEach((p,j)=>{const late=[0,130,60,190][j]||0;p.late=late;
  if(p.act==='go'){const wear=p.mask?980:120;p.wear=wear;p.turn=wear+late*.6;p.from=p.turn+190;p.end=(p.mask?3150:2300)+late}
  else if(p.act==='stop'){p.from=late;p.end=1150+late}
  else if(p.act==='call')p.end=700+late;
  if(p.dist){p.D=p.dist/p.z;p.M=Math.max(2,Math.round(p.D/46+.5));p.L=p.D/(p.M-.5)}});return ps}
const walked=(p,t)=>p.dist?p.D*ramp((t-p.from)/(p.end-p.from)):0;
export const travel=(ps,t)=>{const a=Math.min(...ps.map(p=>p.from)),b=Math.max(...ps.map(p=>p.end));return ramp((t-a)/(b-a))};
function state(p,t){
 const s=walked(p,t),was=walked(p,t-70),v=(s-walked(p,t-16))/16,v2=(walked(p,t-110)-walked(p,t-126))/16,moving=p.dist&&s>0;
 const at=s=>{if(!moving||s<=0)return 0;const u=s/p.L;return 5-5.5*Math.cos(Math.PI*u)**2}; // 두 발을 벌렸을 때 가장 낮다
 const first=p.i%2,near=moving?foot(first?2:1,s,p.L,p.M):[-5,-ANKLE,0],far=moving?foot(first?1:2,s,p.L,p.M):[6,-ANKLE,0];
 const drop=at(s),lag=at(was)-drop,push=(v-v2)*60,tau=p.act==='go'?clamp((t-p.turn)/260):0,dip=soft(1-Math.abs(tau*2-1));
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
 return{s,near,far,drop,lag,push,tau,dip,nh,fh,nod,on,held,idle:t>=(p.end||0)}}
const shoe=(f,hip,o,c)=>`<g transform="translate(${pt(f)}) rotate(${r(f[2])})"><path d="M-8-4Q-10 7-7 7H15Q17-1 6-4Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
// k: game.js가 준 그리기 도구와 사람의 생김새
export function figure(p,t,k){const q=state(p,t),{limb}=k,dir=p.act==='go'&&q.tau>=.5?-p.dir:p.dir,slip=-14*q.dip,hy=HIP+q.drop+p.bend*3;
 const leg=(f,x,c)=>{const e=[f[0]+x,f[1]],j=joint([x,hy],e,LEG,1);return shoe([j.end[0],j.end[1],f[2]])+limb(`M${x} ${r(hy)}L${pt(j.mid)}L${pt(j.end)}`,c,12)};
 const arm=(sx,sy,h,c,hand=1)=>{const j=joint([sx,sy],h,ARM,-1);return limb(`M${sx} ${sy}L${pt(j.mid)}L${pt(j.end)}`,c,11)+(hand?`<circle cx="${r(j.end[0])}" cy="${r(j.end[1])}" r="7" fill="#f6c69c" stroke="${INK}" stroke-width="4.5"/>`:'')};
 const L=`stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"`,own=p.dist?(p.act==='go'?-1:1)*p.dir*(q.s*p.z-(p.act==='go'?0:p.dist)):0;
 const mask=p.mask&&q.on?k.cover(p.i,p.mask):'',held=q.held?(p.act==='call'?`<g transform="translate(${pt(q.held[0])}) rotate(-14)" opacity="${q.held[1]?1:0}"><rect x="-6" y="-26" width="17" height="40" rx="4" fill="#8fb4e8" ${L}/></g>`:`<g transform="translate(${pt(q.held[0])}) rotate(${r(-60*(1-q.held[1]))}) scale(${r(mix(.5,1,q.held[1]))}) translate(${-maskAt[0]-8} ${-maskAt[1]+3})">${k.cover(p.i,p.mask)}</g>`):'';
 const head=`<g transform="translate(${r(-q.push*.5)} ${r(q.lag*.5)}) rotate(${r(q.nod-q.push*1.2)} 8 -98)"><circle cx="10" cy="-123" r="26" fill="#f6c69c" ${L}/>${k.hair}<g transform="translate(${r(slip)} 0)">${k.face(q)}${mask}</g>${k.sweat}</g>`;
 return `<g transform="translate(${r(p.x+own+(p.ground||0))} ${p.y})"><ellipse class="no" cx="0" cy="${r(4*p.z)}" rx="${r(44*p.z)}" ry="${r(7*p.z)}" fill="${INK}" opacity=".35"/><g transform="scale(${r(dir*p.z*100)/100} ${r(p.z*100)/100}) translate(${-AX} 0)">${leg(q.far,11,'#1a2848')}<g class="${q.idle?'breath':''}" style="--w:${-p.i*.9}s"><g transform="translate(0 ${r(q.drop+p.bend*3)}) rotate(${r(p.lean+q.push*1.5)} 8 -44)">${arm(21,-85,q.fh,k.b)}${k.back?`<g transform="rotate(${r(-q.push*5+q.lag*3)} -4 -128)">${k.back}</g>`:''}<g transform="translate(${r(24*q.dip)} ${r(q.lag)}) rotate(${r(-q.push*3+q.lag*1.2)} -8 -96)">${k.pack}</g></g></g>${leg(q.near,5,'#23335f')}<g class="${q.idle?'breath':''}" style="--w:${-p.i*.9}s"><g transform="translate(0 ${r(q.drop+p.bend*3)}) rotate(${r(p.lean+q.push*1.5)} 8 -44)"><path d="M-11-99q22-9 38 3l3 58h-43z" fill="${k.a}" ${L}/><path class="no" d="M17-96q8 2 8 9l3 46h-13z" fill="${k.b}" opacity="${r(1-q.dip)}"/>${q.dip>.5?'':k.strap}${head}${p.act==='call'?held:''}${arm(11,-84,q.nh,k.a)}${p.act==='call'?'':held}</g></g></g></g>`}
