// 위험한 선택이 안전한 선택보다 낫거나 같은 일이 없는지 모든 장면에서 확인한다.
//   node scripts/check_rules.js
// 태풍 실전은 앞선 선택이 이어지므로 scripts/check_hard.js가 따로 확인한다.
// 체력 1~9칸, 물과 식량, 가방 무게, 물건이 모두 있을 때, 한 사람 몫만 있을 때, 없을 때를 모두 계산한다.
const fs=require('fs'),path=require('path'),t=fs.readFileSync(path.join(__dirname,'..','src','game.js'),'utf8');
const cut=(a,b)=>{const i=t.indexOf(a),j=t.indexOf(b,i);if(i<0||j<0)throw Error(a);return t.slice(i,j)};
const line=a=>cut(a,'\n');
const G=new Function(`const HR='',TF10='',CDQ='',RQ='',CO='',EPA='',ASH='',CDF='',FSG='',FP='',PK='',FDA='',KD='',KIRI='',KMA='',EQ='',YS='',S={n:4},s=x=>x.split(' ');${line('const EACH=')}
${cut('const DZ={','const EVS=')}${line('const M={')}
${line('function check(')}
${line('function step(')}
${cut('function pass(','const score=')}
${line('const T=')}
${line('const r2=')}
return{DZ,S,step,pass,check,T,END}`)();
let n=0,bad=[];
for(const [key,d] of Object.entries(G.DZ).filter(([,d])=>!d.base))d.ev.forEach((e,i)=>{
  const no=e.ch.filter(c=>c.bad),ok=e.ch.filter(c=>!c.bad);if(!no.length)return;
  for(let body=1;body<=9;body++)for(const water of[0,.5,.75,1.5,3,7])for(const food of[0,1,6])for(const heavy of[false,true])for(const has of[0,1,4]){
    const run=c=>{const m={water,food,batt:3,body},log=[];G.step(m,()=>has,heavy,c,e.ch);const at=G.T[key];G.check(m,at[i],log);const now=m.body;let out=now?null:at[i];
      for(let j=i;j<at.length&&out===null;j++)out=G.pass(m,at[j],at[j+1]??G.END,log);
      return{now,out:out??99,end:m.body}};
    for(const a of ok){if(a.need&&!has)continue;const x=run(a);for(const b of no){if(b.need&&!has)continue;const y=run(b);n++;
      // 바로 뒤의 체력은 항상 더 많고, 그 뒤에 버티는 시간과 남는 체력도 짧거나 적지 않다
      if(x.now<=y.now||x.out<y.out||(x.out===y.out&&x.end<y.end))bad.push([d.n,e.t,a.t,b.t,JSON.stringify({body,water,food,heavy,has,x,y})])}}}});
console.log(`비교 ${n}번, 어긋남 ${bad.length}번`);for(const x of bad.slice(0,12))console.log(x.join(' | '));process.exitCode=bad.length?1:0;
