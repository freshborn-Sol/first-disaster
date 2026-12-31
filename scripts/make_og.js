// 쪽마다 다른 공유 그림을 src/og에 만든다. 물건이나 재난을 더했을 때만 다시 돌린다.
//   python3 scripts/build.py && python3 -m http.server -d dist 8000
//   node scripts/make_og.js http://localhost:8000/     (Playwright 필요)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const src=path.join(__dirname,'..','src'),js=fs.readFileSync(path.join(src,'game.js'),'utf8');
const cut=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a)));
(async()=>{
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}}),U=process.argv[2];
  const P=new Function(cut('const P={','const spr=')+';return P')(), bag=new Function(cut('const INK=','\n')+'\n'+cut('const bag=','\n')+'\n;return bag')();
  const color={claude:'#c65d86',gemini:'#e0a93b',chatgpt:'#ff5b35','google-ai-overview':'#5487b8','naver-ai-tab':'#3f9d7c','naver-ai-briefing':'#7d8f3c'}, dis={typhoon:['water','raincoat','toilet'],earthquake:['helmet','whistle','gloves'],wildfire:['smoke','shoes','mask']};
  const pages=[...fs.readFileSync(path.join(src,'..','dist','sitemap.xml'),'utf8').matchAll(/\/(item|disaster|ai|question)\/([a-z0-9-]+)\//g)];
  const qs=Object.fromEntries(JSON.parse(fs.readFileSync(path.join(src,'..','data','genrank.json'),'utf8')).qs.map(q=>[q.slug,q.item?[q.item]:q.slug==='disaster-survival-bags'?['light','helmet','radio']:['ext']]));
  await p.goto(U);
  for(const [,kind,k] of pages){
    const title=await p.evaluate(async u=>new DOMParser().parseFromString(await (await fetch(u)).text(),'text/html').querySelector('h1').textContent,`${kind}/${k}/`);
    const art=kind==='ai'?[`<svg viewBox="-3 -6 90 102">${bag(color[k])}</svg>`]:(kind==='item'?[k]:kind==='question'?qs[k]:dis[k]).map(x=>`<svg class="spr" viewBox="-3 -3 70 70">${P[x]}</svg>`);
    await p.evaluate(([t,a])=>{document.body.innerHTML=`<style>body{margin:0;overflow:hidden}.o{position:fixed;inset:0;z-index:99;background:#ffd93b radial-gradient(#e0a312 22%,transparent 24%) 0 0/16px 16px;border:14px solid #14110f;display:grid;grid-template-columns:1fr auto;align-items:center;padding:40px 54px 120px;gap:40px}.o h1{font:400 84px/1.14 'Black Han Sans';color:#fff;-webkit-text-stroke:.16em #14110f;paint-order:stroke fill;margin:0;word-break:keep-all}.o div{display:flex;gap:18px}.o svg{background:#fff8e3;border:8px solid #14110f;padding:14px;width:${a.length>1?150:290}px;height:${a.length>1?150:290}px}.o p{position:absolute;left:0;right:0;bottom:0;margin:0;background:#ff5b35;border-top:10px solid #14110f;color:#14110f;font:400 38px 'Black Han Sans';padding:18px 54px}</style><section class="o" ${a.length>1?'style="grid-template-columns:1fr"':''}><h1></h1><div>${a.join('')}</div><p>이번 생에 재난은 처음이라</p></section>`;document.querySelector('.o h1').textContent=t},[title,art]);
    await p.evaluate(()=>document.fonts.ready);
    await p.screenshot({path:path.join(src,'og',`${kind}-${k}.png`)});
  }
  console.log(pages.length,'장');await b.close();
})();
