// 느린 응답, 빈 결과, 오류일 때 화면에 안내가 뜨는지 확인하고 docs/state-*.png로 남긴다.
//   python3 scripts/build.py && python3 -m http.server -d dist 8000
//   node scripts/check_states.js http://localhost:8000/     (Playwright 필요)
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),out=[];
const U=process.argv[2]||'http://localhost:8000/';
const WANT=[['slow','AI의 답을 받고 있습니다',4000],['timeout','AI의 답이 오지 않습니다',12000,'slow'],['empty','이번 주 AI의 답이 비어 있습니다',4000],['error','AI의 답을 불러오지 못했습니다',4000]];
(async()=>{
  const b=await chromium.launch();let bad=0;
  await Promise.all(WANT.map(async([name,text,ms,test=name])=>{
    const p=await b.newPage({viewport:{width:390,height:664},deviceScaleFactor:2});await p.goto(`${U}?test=${test}`);
    const ok=await p.getByRole('heading',{name:text}).waitFor({timeout:ms}).then(()=>true,()=>false),again=name==='slow'||await p.locator('#retry').isVisible();
    if(!ok||!again)bad++;console.log(ok&&again?'통과':'실패',name,text);out.push(`| ${text} | ${ok&&again?'통과':'실패'} |`);
    await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,'..','docs',`state-${name}.png`)});await p.close();
  }));
  const p=await b.newPage();await p.goto(U);const ok=await p.waitForSelector('main:not([aria-busy]) [data-a=first]',{timeout:9000}).then(()=>true,()=>false),none=!await p.$('#notice');
  if(!ok||!none)bad++;console.log(ok&&none?'통과':'실패','정상일 때는 안내가 뜨지 않음');
  await b.close();
  if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,`## 느린 응답, 빈 결과, 오류 안내\n\n| 화면의 안내 | 결과 |\n|---|---|\n${out.join('\n')}\n`);
  if(process.env.GITHUB_ACTIONS)console.log(`::${bad?'error':'notice'} title=자료를 못 받을 때의 안내 ${bad?'실패':'통과'}::느린 응답, 10초 초과, 빈 결과, 오류 화면을 열어 확인`);
  process.exitCode=bad?1:0;
})();
