// 태풍, 지진, 산불 실전의 규칙과 난이도를 확인한다.
//   node scripts/check_hard.js
// 1. 어떤 상태에서도 위험한 선택이 같은 장면의 안전한 선택보다 낫거나 같지 않다. 바로 뒤의 체력, 그리고 그 뒤를 가장 잘 골랐을 때의 결과를 모두 견준다.
// 2. 물건과 배터리가 없어도 고를 수 있는 안전한 행동이 장면마다 있다.
// 3. 가방에 따라 결과가 다르다. 안전한 선택만 하는 모든 길을 계산해 가장 좋은 결과, 가장 나쁜 결과, 버티는 비율을 적는다.
const fs=require('fs'),path=require('path'),t=fs.readFileSync(path.join(__dirname,'..','src','game.js'),'utf8');
const cut=(a,b)=>{const i=t.indexOf(a),j=t.indexOf(b,i);if(i<0||j<0)throw Error(a);return t.slice(i,j)},line=a=>cut(a,'\n');
const G=new Function(`const HR='',PK='',FDA='',KD='',KIRI='',KMA='',EQ='',YS='',TF10='',CDQ='',RQ='',CO='',EPA='',ASH='',CDF='',FSG='',FP='',S={n:1},s=x=>x.split(' ');${line('const EACH=')}
${cut('const DZ={','const EVS=')}${line('const M={')}
${line('function check(')}
${line('function step(')}
${line('const lacks=')}
${line('const plainOf=')}
${cut('function pass(','const score=')}
${line('const won=')}
${line('const init=')}
${line('const T=')}
${line('const r2=')}
return{DZ,T,step,pass,check,lacks,plainOf,init,END}`)();
const KEYS=['water','food','batt','body','car','wet','mat','friend','late','checked','gave','shod','cut','gran','route','lung','asked'];
const wrong=[];
for(const dz of ['h','e','w']){G.E=G.DZ[dz].ev;G.at=G.T[dz];console.log('\n['+G.DZ[dz].n+']');
const value=x=>(x.out??999)*100+x.body;
// 한 장면을 고르고 다음 장면까지 보낸다
function go(m,i,c,has){const x={...m},log=[];G.step(x,has,false,c,G.E[i].ch);G.check(x,G.at[i],log);const now=x.body;let out=now?null:G.at[i];if(out===null)out=G.pass(x,G.at[i],G.at[i+1]??G.END,log);return{x,now,out}}
function solver(bag){const has=k=>bag.has(k)?1:0,memo=new Map();
 const safe=(m,i)=>G.E[i].ch.filter(c=>!c.bad&&!G.lacks(c,m,has));
 // 이 상태부터 안전한 선택만 할 때: 가장 좋은 결과, 가장 나쁜 결과, 버티는 길의 비율
 function rest(m,i){if(i>=G.E.length)return{best:{out:null,body:m.body},worst:{out:null,body:m.body},win:1};
  const key=i+':'+KEYS.map(k=>m[k]||0);if(memo.has(key))return memo.get(key);
  const L=safe(m,i).map(c=>{const g=go(m,i,c,has);if(g.out!==null){const e={out:g.out,body:0};return{best:e,worst:e,win:0}}return rest(g.x,i+1)});
  const o={best:L.map(x=>x.best).sort((a,b)=>value(b)-value(a))[0],worst:L.map(x=>x.worst).sort((a,b)=>value(a)-value(b))[0],win:L.reduce((a,x)=>a+x.win,0)/L.length};memo.set(key,o);return o}
 return{has,rest,safe}}
let n=0;const before=wrong.length;
G.E.forEach((e,i)=>{if(G.plainOf(e.ch)<0)wrong.push('언제나 고를 수 있는 행동이 없음: '+e.t)});
// 물건 7가지의 모든 조합과 물, 식량의 양마다, 실제로 닿을 수 있는 상태만 따라가며 견준다
const items={h:['light','raincoat','blanket','clothes','cash','food','radio'],e:['whistle','helmet','blanket','aid','meds','cash','radio'],w:['mask','hygiene','blanket','clothes','food','radio','smoke']}[dz];
for(let b=0;b<128;b++)for(const [w,f,power] of[[2,1,0],[6,3,1]]){const bag=new Set([...items.filter((_,i)=>b>>i&1),...(power?['power']:[])]),sv=solver(bag);
 let now=[G.init(k=>bag.has(k)?1:0,w,f)];
 for(let i=0;i<G.E.length;i++){const next=new Map();
  for(const m of now){const run=c=>{const g=go(m,i,c,sv.has);return{...g,v:value(g.out!==null?{out:g.out,body:0}:sv.rest(g.x,i+1).best)}};
   const A=sv.safe(m,i).map(c=>[c,run(c)]),B=G.E[i].ch.filter(c=>c.bad&&!G.lacks(c,m,sv.has)).map(c=>[c,run(c)]);
   for(const [c,y] of B)for(const [a,x] of A){n++;if(x.now<=y.now||x.v<y.v)wrong.push([G.E[i].t,a.t,c.t,JSON.stringify({m,x:x.v,y:y.v})].join(' | '))}
   for(const [,g] of [...A,...B])if(g.out===null)next.set(KEYS.map(k=>g.x[k]||0).join(),g.x)}
  now=[...next.values()]}}
console.log(`비교 ${n}번, 어긋남 ${wrong.length-before}번`);for(const x of wrong.slice(before,before+8))console.log(x);
// 가방별 난이도(1명). 물은 L, 식량은 일치
const common=['food','light','radio','power','aid','blanket'];
const gu=['food','light','battery','radio','power','aid','raincoat','blanket','clothes','docs','cash'];
// 위험한 선택도 섞어 아무거나 고르는 사람이 버티는 비율
function any(has,m,i,memo=new Map()){if(i>=G.E.length)return 1;const k=i+':'+KEYS.map(k=>m[k]||0);if(memo.has(k))return memo.get(k);const L=G.E[i].ch.filter(c=>!G.lacks(c,m,has)).map(c=>{const g=go(m,i,c,has);return g.out!==null?0:any(has,g.x,i+1,memo)});const v=L.reduce((a,x)=>a+x,0)/L.length;memo.set(k,v);return v}
const say=x=>x.out===null?`버팀, 체력 ${x.body}`:`${x.out}시간째 멈춤`;
const rows=[['빈 가방',[],0,0],['공통 준비물 6가지',common,6,3],['구청 안내 목록',gu,4,3],['구청 안내 목록에 물 6L',gu,6,3],...(dz==='w'?[['구청 안내 목록에 물 6L와 마스크',[...gu,'mask'],6,3]]:[])].map(([name,has,w,f])=>{const sv=solver(new Set(has)),m=G.init(k=>has.includes(k)?1:0,w,f);return[name,sv.rest(m,0),any(sv.has,m,0)]});
for(const [name,o,a] of rows)console.log(`${name}: 가장 잘하면 ${say(o.best)} / 가장 못하면 ${say(o.worst)} / 아무 안전한 답이나 고르면 ${Math.round(o.win*100)}% 버팀, 위험한 답도 섞이면 ${Math.round(a*100)}% 버팀`);
// 잘 준비한 가방은 마지막 줄이다. 구청 목록에는 마스크가 없어 산불에서는 마스크를 더한 가방으로 견준다
const top=rows.at(-1)[1].best;if(!(value(top)>value(rows[1][1].best)&&top.out===null))wrong.push('잘 준비한 가방이 더 낫지 않음');
}
process.exitCode=wrong.length?1:0;
