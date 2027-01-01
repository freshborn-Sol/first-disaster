// 빌드한 게임의 선택 버튼을 누른다. 주입한 상태는 검사 브라우저 안에서만 쓰인다.
// node scripts/check_art.js http://127.0.0.1:8391/ /tmp/review tqf
const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
 const [, ,url,out,types='tqf']=process.argv;
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:375,height:629},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
 await p.route('**/game.js*',async r=>{const response=await r.fetch();
  await r.fulfill({response,body:(await response.text()).replace('boot();addEventListener','window.test={get s(){return S},get ready(){return !!painter},draw,start,mem,T,EVS};boot();addEventListener')})
 });
 await p.goto(url);await p.waitForFunction(()=>window.test);
 await p.evaluate(()=>test.start('t'));await p.waitForFunction(()=>test.ready,null,{timeout:12000});
 const gallery=await b.newPage({deviceScaleFactor:2});
 async function sheet(name,cards,cols,width,labels){
  const html=cards.map((v,i)=>`<div>${v.svg.replaceAll('"sk"','"sk'+i+'"').replaceAll('#sk)','#sk'+i+')')}${labels?'<p>'+v.title+'</p>':''}</div>`).join('');
  await gallery.setViewportSize({width:cols*width,height:100});
  await gallery.setContent(`<meta charset="UTF-8"><style>body{background:#15110e;display:grid;grid-template-columns:repeat(${cols},1fr);margin:0;font:bold 15px sans-serif}div{border:3px solid #15110e;background:#ffdc42}svg.pic{width:100%;display:block;aspect-ratio:1.9}p{margin:6px}.pic :is(path,rect,circle,ellipse):not([stroke],[opacity],.no,g[stroke] *){stroke:#14110f;stroke-width:4;stroke-linejoin:round}</style>${html}`);
  await gallery.screenshot({path:out+'/'+name+'.png',fullPage:true});
 }
 for(const dz of types){
 const before=[],cards=[],table=[];
 for(const n of [1,4]){
 await p.emulateMedia({reducedMotion:n===4?'reduce':'no-preference'});
 for(let e=0,len=10;e<len;e++){
  const count=await p.evaluate(({dz,e,n})=>{
   const {s,mem,start,EVS,T}=test;s.n=n;s.boost=null;start(dz);
   const row=EVS()[e];
   Object.assign(s,{e,h:T[s.dz][e],q:null,lit:true,picks:Array(e).fill(0),m:{water:4,batt:3,food:5,body:7}});
   mem().forEach((m,i)=>Object.assign(m,{lim:i%2?5:10,w:i%2?1:3,f:1,has:['food',...row.ch.map(c=>c.need||c.alt).filter(Boolean)]}));
   window.base=JSON.stringify(s);return [row.ch.length,EVS().length]
  },{dz,e,n}).then(([c,l])=>(len=l,c));
  const seen=new Set();
  for(let i=0;i<count;i++){
   const state=await p.evaluate(i=>{
    const {s,draw,EVS}=test;Object.assign(s,JSON.parse(base));const only=EVS()[s.e].ch[i].only;if(only)s.m[only]=1;draw(); // 실전은 앞선 선택이 있어야 보이는 선택지가 있다
scrollTo(0,0);
    return {svg:document.querySelector('.panel svg').outerHTML,title:EVS()[s.e].t,bottom:document.querySelector('.ch button:last-child').getBoundingClientRect().bottom}
   },i);
   if(!i&&n===1)before.push(state);
   if(!i&&state.bottom>629)console.log('choices below',dz,n,e+1,state.bottom);
   if(!i&&n===1&&dz==='f'&&e===2)await p.screenshot({path:out+'/fork-before.png'});
   // 움직임이 있는 산불 3장면은 마지막 모습을 찍는다
   const moves=dz==='f'&&e===2&&n===1;if(moves)await p.emulateMedia({reducedMotion:'reduce'});
   await p.locator('[data-a=act][data-i="'+i+'"]').click({timeout:2500});
   if(moves)await p.emulateMedia({reducedMotion:'no-preference'});
   const v=await p.evaluate(()=>{
    const {s,EVS}=test,c=EVS()[s.e].ch[s.picks[s.e]];
    const svg=document.querySelector('.panel svg'),r=document.querySelector('#res');
    if(!s.res||!r.innerText.includes(c.r))throw Error(c.t);
    return {svg:svg.outerHTML,title:(s.e+1)+' · '+c.t,body:s.res.r,over:document.documentElement.scrollWidth-innerWidth,bottom:r.getBoundingClientRect().bottom}
   });
   assert(!seen.has(v.svg)&&state.svg!==v.svg,v.title);seen.add(v.svg);
   assert(v.over<=0);if(v.bottom>629)console.log('text below',dz,n,e+1,i+1,v.bottom);
   if(n===1)table.push(v);
   cards.push(v);
   if(n===1&&dz==='f'&&e===2&&i===3)await p.screenshot({path:out+'/fork-after.png'});
  }
 }
 }
 assert(!errors.length);
 console.log(dz,cards.length,'clicks');
 fs.writeFileSync(out+'/'+dz+'.json',JSON.stringify(table.map(({title,body})=>[title,body])));
 await sheet(dz+'-before',before,5,330,false);
 const half=cards.length/2;
 await sheet(dz+'-all',table.flatMap((v,i)=>[v,cards[half+i]]),4,355,true);
 await sheet(dz+'-small',table.flatMap((v,i)=>[v,cards[half+i]]),8,151,false)
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
