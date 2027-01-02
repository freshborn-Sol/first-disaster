// 휴대폰 폭마다 실제 화면을 열어 가로 넘침, 가장 작은 버튼, 첫 선택 버튼 위치를 재고 docs/phone-check.md에 적는다.
//   python3 scripts/build.py && python3 -m http.server -d dist 8000
//   node scripts/measure_phone.js http://localhost:8000/     (Playwright 필요)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const W=[[320,568],[360,640],[375,629],[375,667],[390,664],[412,732],[430,740]], U=process.argv[2]||'http://localhost:8000/';
(async()=>{
  const b=await chromium.launch();
  const rows=await Promise.all(W.map(async([w,h])=>{
    const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true}),R=[];let go=0;
    const m=async name=>{await p.waitForTimeout(120);R.push(await p.evaluate(name=>{
      const box=[...document.querySelectorAll('main button,main select,main summary,main input:not([type=checkbox])')].map(e=>[e.getBoundingClientRect(),e.textContent.trim().slice(0,14)]).filter(([r])=>r.width&&r.height);
      const s=box.map(([r,t])=>[Math.min(r.width,r.height),t]).sort((a,b)=>a[0]-b[0])[0]||[99,''];
      return {name,over:document.documentElement.scrollWidth-innerWidth,min:Math.round(s[0]*10)/10,what:s[1],font:Math.min(...[...document.querySelectorAll('main p,main small,main span,main button')].filter(e=>e.getClientRects().length&&e.textContent.trim()&&!e.closest('svg')).map(e=>parseFloat(getComputedStyle(e).fontSize)))}},name))};
    const c=s=>p.locator(s).first().evaluate(e=>e.click());
    await p.goto(U);await p.waitForSelector('main:not([aria-busy]) [data-a=first]');await p.waitForTimeout(800);await m('첫 화면');
    go=await p.evaluate(()=>Math.round(document.querySelector('[data-a=first]').getBoundingClientRect().bottom));
    for(const k of ['phone','candle','light']){await c(`[data-a=first][data-k=${k}]`);await m('정전 선택 '+k);if(k!=='light'){await p.reload();await p.waitForSelector('main:not([aria-busy]) [data-a=first]')}}
    await c('[data-a=common]');await m('공통 가방');await c('.common summary');await m('물의 양');await c('[data-a=intro]');
    await c('[data-a=drill]');await m('정전 준비');
    // 측정 중에는 실제 카메라를 열지 않는다.
    await p.evaluate(()=>Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>Promise.reject(new Error('거절'))}}));
    await c('[data-a=dim]');await m('밝기 확인');await c('[data-a=manual]');await m('정전');
    await c('[data-a=stop]');await c('[data-a=drill]');
    await p.evaluate(()=>navigator.mediaDevices.getUserMedia=()=>new Promise(()=>{}));
    await c('[data-a=dim]');await c('[data-a=manual]');await c('[data-a=shine]');await m('손전등 비추기');
    await c('[data-a=stop]');await c('[data-a=drill]');await c('[data-a=manual]');await c('[data-a=lost]');await m('손전등 없음');
    await c('[data-a=intro]');await c('[data-a=drill]');await c('[data-a=manual]');
    await c('[data-a=got]');await m('불 켜짐');await p.waitForSelector('[data-a=carry]');await m('찾은 뒤');await c('[data-a=carry]');await m('가족 고르기');
    for(let i=0;i<3;i++)await c('[data-a="sn+"]');await c('[data-a=pack]');await c('[data-a=official]');await m('가방 싸기');await c('[data-a=pick]');await m('재난 고르기');await c('[data-a=start][data-k=q]');await p.waitForSelector('.panel svg.pic');await m('가구 확인');await c('[data-a=inspect][data-k=no]');await m('장면');
    for(let i=0;i<70&&!await p.$('[data-a=better]');i++)await c(await p.$('[data-a=nohome]')?'[data-a=nohome]':await p.$('[data-a=next]')?'[data-a=next]':'[data-a=act]:not([disabled])');
    await m('끝 화면');await p.close();return {w,h,go,R};
  }));
  const line=a=>`| ${a.join(' | ')} |`;
  const t=[line(['화면 크기','가로 넘침','가장 작은 버튼','가장 작은 글씨','첫 선택 버튼 아래 끝']),'|---|---|---|---|---|',...rows.map(r=>{const s=[...r.R].sort((a,b)=>a.min-b.min)[0];return line([`${r.w}x${r.h}`,`${Math.max(0,...r.R.map(x=>x.over))}px`,`${s.min}px`,`${Math.min(...r.R.map(x=>x.font))}px`,`${r.go}px${r.go<=r.h?' (바로 보임)':' (조금 내려야 보임)'}`])})].join('\n');
  fs.writeFileSync(path.join(__dirname,'..','docs','phone-check.md'),`# 휴대폰 폭별로 잰 결과\n\n\`scripts/measure_phone.js\`가 Chromium의 휴대폰 보기로 첫 화면, 정전 선택 세 가지, 공통 가방, 물의 양, 정전 준비, 밝기 확인, 정전, 손전등 비추기, 손전등 없음, 불 켜짐, 찾은 뒤, 가족 고르기, 가방 싸기, 재난 고르기, 가구 확인, 장면, 끝 화면을 차례로 열어 잰 값입니다. 버튼은 가로와 세로 가운데 짧은 쪽이고, 글 속 링크는 넣지 않았습니다. 실제 휴대폰에서 잰 값은 아닙니다.\n\n${t}\n`);
  console.log(t);for(const r of rows)console.log(r.w,r.R.filter(x=>x.over>0||x.min<44||x.font<13).map(x=>`${x.name} ${x.over} ${x.min} ${x.what} ${x.font}`).join(' / '));
  await b.close();
  // 가로 넘침이 있거나, 버튼이 44px보다 작거나, 글씨가 13px보다 작으면 실패로 끝낸다 (GitHub Actions가 자동으로 확인)
  const bad=rows.flatMap(r=>r.R.filter(x=>x.over>0||x.min<44||x.font<13));
  if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,`## 휴대폰 폭별로 잰 결과: ${bad.length?`기준에 못 미친 화면 ${bad.length}개`:'모두 통과'}\n\n기준: 가로 넘침 0px, 버튼 44px 이상, 글씨 13px 이상\n\n${t}\n`);
  // 실행 화면의 알림(Annotations)은 로그인하지 않아도 보인다
  if(process.env.GITHUB_ACTIONS)for(const r of rows){const ok=!r.R.some(x=>bad.includes(x));console.log(`::${ok?'notice':'error'} title=휴대폰 ${r.w}x${r.h} ${ok?'통과':'실패'}::화면 ${r.R.length}개, 가로 넘침 ${Math.max(...r.R.map(x=>x.over))}px, 가장 작은 버튼 ${Math.min(...r.R.map(x=>x.min))}px, 가장 작은 글씨 ${Math.min(...r.R.map(x=>x.font))}px, 첫 선택 버튼 아래 끝 ${r.go}px`)}
  process.exitCode=bad.length?1:0;
})();
