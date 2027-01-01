// 이번 생에 재난은 처음이라: 72시간 비상 가방 게임
// data/genrank.json은 scripts/fetch_genrank.py가 GenRank.com API 응답으로 매주 새로 만든다.
// 자료를 받고 오류를 알리는 일은 src/load.js가 하고, 다 받으면 play를 부른다.

function play(GR){
const Q='https://www.genrank.com/ko-kr/q/disaster-survival-bags';
const GQ='https://www.genrank.com/ko-kr/q/';
const GD='https://gangdong.go.kr/web/newportal/contents/gdp_005_006_004_001_002', IC='https://www.incheon.go.kr/safe/SAFE020501', KMA='https://www.weather.go.kr/w/hazard/typhoon/safety-guide.do', EQ='https://www.incheon.go.kr/safe/SAFE020106', RDY='https://www.ready.gov/sites/default/files/2021-11/emergency-supply-list_korean.pdf', JP='https://www.kantei.go.jp/jp/headline/bousai/sonae.html', KB='https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/download/pdf/1-4-1.pdf', UCL='https://mobile.newsis.com/view/NISX20230209_0002187565';
const HR='https://www.weather.go.kr/w/hazard/safety-guide/heavy-rain.do', PK='https://www.dobong.go.kr/Contents.asp?code=10010082', FDA='https://www.fda.gov/food/buy-store-serve-safe-food/food-and-water-safety-during-power-outages-and-floods', KD='https://health.kdca.go.kr/healthinfo/biz/health/gnrlzHealthInfo/gnrlzHealthInfo/gnrlzHealthInfoView.do?cntnts_sn=2052';
const YS='https://www.yeonsu.go.kr/safety/cyber/act/fire_forest.asp', AAP='https://www.healthychildren.org/English/safety-prevention/at-play/pages/Backpack-Safety.aspx', SHOP='https://search.shopping.naver.com/search/all?query=';
// 공식 목록(강동구, 인천시)에 있는 물건. [이름, 무게kg(게임이 정한 어림값), 태풍 우선, 지진 우선, 산불 우선]. 우선 표시는 우리가 정한 초안
const I={food:['비상식량',1.5,1,1,1],light:['손전등',.2,1,1,1],battery:['여분 건전지',.2,1,1,1],radio:['라디오',.3,1,1,1],power:['보조배터리',.4,1,1,1],aid:['구급상자',.5,1,1,1],meds:['먹는 약',.1,1,1,1],raincoat:['우비',.3,1,0,0],blanket:['은박 담요',.1,1,1,1],clothes:['여벌 옷과 양말',.8,1,0,1],docs:['신분증 복사본',.1,1,1,1],cash:['현금',.1,1,1,1],whistle:['호루라기',.1,0,1,0],mask:['마스크',.1,0,1,1],gloves:['장갑',.1,0,1,0],helmet:['헬멧',.4,0,1,0],hygiene:['물티슈와 위생용품',.5,0,0,0],toilet:['휴대용 화장실 봉투',.5,1,1,0],tool:['멀티툴(접이식 만능 칼)',.3,0,0,0],rope:['밧줄이나 방수 천',.8,0,0,0]};
// 공식 목록에는 없지만 재난 때 쓸 만한 물건. 모두 GenRank.com에 제품을 묻는 질문이 있는 것으로 골랐다
const N={smoke:['화재 대피용 마스크',.3],shoes:['발 편한 등산화',1],tent:['텐트',2.5],goggle:['수경',.1],tumbler:['텀블러',.4],choco:['초콜릿',.2],tears:['인공눈물',.1],pain:['진통제',.1],thermo:['체온계',.1],paper:['두루마리 휴지',.2]};
// 내 상황에 따라 더해지는 물건. meds는 위 목록에 있으므로 상황이 켜지면 꼭 필요한 물건이 된다
const X={glasses:['여분 안경',.1],baby:['분유와 기저귀',1.5],pet:['사료와 배변패드',1],pad:['생리용품',.2]};
const WHO=[['meds','매일 먹는 약이 있어요','약을 꼭 챙겨야 함'],['glasses','안경이나 렌즈를 써요','여분 안경'],['pad','생리용품이 필요해요','생리용품'],['baby','아기와 살아요','분유와 기저귀'],['pet','반려동물과 살아요','사료와 배변패드']];
const HURT={meds:'매일 먹던 약을 이틀째 못 먹었습니다.',glasses:'렌즈를 더 낄 수 없는데 안경이 없습니다.',pad:'생리용품이 없어 대피소를 돌며 구했습니다.',baby:'분유가 없어 아기가 밤새 울었습니다.',pet:'사료가 없어 내 식량을 나눠 줬습니다.'};
// 가방에 넣으면 짐이 되는 물건. [이름, 무게, 빼도 되는 이유]
const J={candle:['양초',.2,'지자체 목록에는 있지만 기상청은 정전 때 쓰지 말라고 안내합니다. 손전등이면 충분합니다.'],album:['가족 앨범',1,'무겁습니다. 사진은 휴대폰에 옮겨 두세요.'],game:['게임기',.5,'배터리를 나눠 써야 합니다.'],laptop:['노트북',1.5,'물 1.5L와 무게가 같습니다.'],
 ramen:['봉지 라면',.4,`끓일 물과 불이 있어야 합니다.${GR.noramen?.length?` ${GR.noramen.join(', ')}도 비상식량으로 알맞지 않다고 답했습니다.`:''}`],drink:['에너지 드링크',.3,'물을 대신하지 못합니다. 그 무게만큼 물을 넣으세요.'],stove:['캠핑용 난로',5,'실내에서 쓰면 위험하고 연료도 따로 들어야 합니다.'],speaker:['블루투스 스피커',.6,'재난 방송은 휴대폰이 끊겨도 들리는 라디오로 들으세요.'],ext:['소화기',5,'꼭 필요하지만 가방이 아니라 집에 둘 물건입니다.'],kit:['공구 세트',3,'멀티툴 하나면 됩니다.']};
const W={...I,...X,...N,...J}, NAME=k=>k==='water'?'물':W[k][0], OFF=k=>k==='water'||k in I||k in X||k==='candle';
const ROOM=[['부엌','#d9e4cf','water food choco tumbler hygiene tool ramen drink candle'],['거실','#f0dcc0','light radio battery aid meds pain tears thermo paper album game speaker'],['방','#cddfe6','power clothes blanket docs cash laptop'],['현관','#e3d5dc','raincoat gloves mask whistle helmet shoes'],['창고','#d8d6c6','smoke goggle rope toilet tent stove kit ext']];
const s=x=>x.split(' ');
// 사람마다 하나씩 있어야 하는 물건. 나머지는 한두 개를 함께 쓰므로 누가 들지 정한다
const EACH=new Set(s('water food raincoat clothes blanket mask gloves helmet smoke shoes goggle tumbler choco ramen drink'));
// 물건별 GenRank 질문, 2026-12-27 주 순위의 위쪽 이름. 맞는 질문이 없는 물건은 넣지 않음
const G=GR.items;
const WEEK=(([y,m,d])=>`${+y}년 ${+m}월 ${+d}일`)(GR.week.split('-'));
// GenRank 질문 「재난 대비 생존 가방 추천해 줘」, 2026-12-27 답. w가 0이 아닌 값은 게임에서 쓰는 물의 양
const B=GR.bags;
const allItems=[...new Set(B.flatMap(b=>b.has))].filter(k=>k!=='water');
const shared=allItems.filter(k=>B.every(b=>b.has.includes(k)));
const sharedList=()=>shared.map(k=>k==='light'?'손전등·랜턴':NAME(k)).join(', ');
function waterLine(){
 const unspecified=B.filter(b=>!b.said).length;
 const quantities=B.filter(b=>b.said).map(b=>b.ai+' '+b.said.replace('하루 ','')).join(', ');
 const minimum=GR.week==='2026-12-27'?' (Gemini는 무게를 고려한 최소량)':'';
 return `<details><summary>AI가 말한 하루 물의 양</summary><p>${quantities}${minimum} · ${unspecified}곳은 양을 밝히지 않았습니다.</p></details>`
}
const sharedCard=()=>`<section class="common"><h3>AI ${B.length}곳이 말한 ${allItems.length}가지 중<br>모두가 말한 건 ${shared.length}가지</h3>
<p class="wk">물 제외 · ${WEEK} 주 · <a href="${Q}">GenRank.com 생존 가방 원문</a></p>
<button class="alt" data-a="common">공통 준비물로 72시간 버텨 보기</button></section>`;
// 멜 수 있는 무게: 어른은 일본 지자체 안내(10kg, 15kg), 어린이는 미국소아과학회 안내(몸무게의 15%)로 33kg 어린이가 약 5kg. 5kg까지 더 넣을 수 있지만 걸을 때 지친다
const KOBE='https://www.city.kobe.lg.jp/documents/18487/bichiku.pdf';
const cnt=k=>k==='water'?6:B.filter(b=>b.has.includes(k)).length;
const kg=(has,w,f=3)=>Math.round((w+has.reduce((a,k)=>a+(k==='food'?f*.5:W[k][1]),0))*10)/10;

const KIRI='http://www.kiri.or.kr/pdf/%EC%97%B0%EA%B5%AC%EC%9E%90%EB%A3%8C/%EC%97%B0%EA%B5%AC%EB%B3%B4%EA%B3%A0%EC%84%9C/nre2024-16_3.pdf';
// away: 가족과 갈 때, 함께 쓰는 물건을 가장 많이 든 사람이 자리를 비우는 장면
const DZ={
t:{n:'태풍·호우',h:'태풍',why:'2013~2022년 자연재난 재산피해의 약 93%가 태풍과 호우였습니다. 보고서 표의 10년 평균으로 계산했습니다.',wu:KIRI,d:'미리 알고 준비할 수 있지만, 비와 정전이 길게 이어집니다.',pic:'road',rumor:'둑이 터졌대!',url:KMA,away:7,ev:[
 {pic:'home',t:'태풍이 곧 온다고 합니다',d:'아직 바람은 약하지만 수도가 끊길 수 있습니다. 지금 딱 한 가지만 할 수 있습니다.',ch:[
  {t:'욕조에 물을 받아 둔다',r:'씻을 물과 변기에 부을 물이 생겼습니다. 덕분에 마실 물 1L를 아꼈습니다.',water:1,src:'기상청 태풍 행동요령도 물이 끊길 때를 대비해 욕조에 물을 받아 두라고 안내합니다.'},
  {t:'휴대폰을 끝까지 충전한다',r:'배터리가 가득 찼습니다. 잠시 뒤 수도꼭지에서는 바람 소리만 납니다.',batt:1},
  {t:'밧줄로 베란다 화분을 묶어 둔다',need:'rope',r:'바람이 세지기 전에 끝냈습니다. 날아갈 걱정이 하나 줄었습니다.',body:1}]},
 {pic:'home',t:'베란다 창문이 덜컹거립니다',d:'바람이 세졌습니다. 밖에 둔 의자가 흔들리고, 유리에서 삐걱 소리가 납니다.',ch:[
  {t:'밖으로 나가 의자를 묶는다',bad:1,r:'돌풍에 밀려 넘어졌습니다. 무릎을 다쳐 겨우 들어왔습니다.',body:-2,src:'기상청은 태풍 특보가 내려지면 바깥일을 멈추고 실내로 들어가, 창문에서 떨어져 있으라고 안내합니다.'},
  {t:'창문에서 떨어져 안쪽 방으로 간다',r:'무언가 유리에 부딪혔지만 안쪽 방은 무사했습니다.'},
  {t:'창가에서 밖을 지켜본다',bad:1,r:'의자가 유리를 깨고 들어왔습니다. 팔을 베였습니다.',body:-2}]},
 {pic:'dark',t:'불이 모두 꺼졌습니다',d:'아파트 전체가 정전입니다. 무엇으로 집 안을 밝힐까요?',ch:[
  {t:'손전등을 켠다',need:'light',r:'복도까지 환해져 가방을 바로 찾았습니다.'},
  {t:'양초를 켠다',need:'candle',bad:1,r:'커튼이 촛불 쪽으로 날렸습니다. 놀라서 끄다가 손을 데었습니다.',body:-2,src:'지자체 비상용품 목록에는 양초가 있지만, 기상청은 정전 때 양초 대신 손전등이나 휴대폰을 쓰라고 안내합니다.'},
  {t:'휴대폰 불빛으로 버틴다',r:'집 안은 밝아졌지만 배터리가 빠르게 줄었습니다.',batt:-1}]},
 {pic:'road',t:'대피소로 가라는 문자가 왔습니다',d:'골목에 물이 차오릅니다. 대피소까지 길이 두 개입니다.',ch:[
  {t:'지하차도로 가로지른다',sub:'5분',bad:1,r:'입구부터 물이 차 있어 되돌아 나왔습니다. 온몸이 젖고 물병 하나를 놓쳤습니다.',body:-2,water:-.5,src:'기상청은 침수된 도로와 지하차도로 다니지 말라고 안내합니다.'},
  {t:'높은 길로 돌아간다',sub:'25분',walk:1,alt:'raincoat',r:'우비를 꺼내 입고 걸었습니다. 옷이 거의 젖지 않았습니다.',no:'우비가 없어 25분 동안 비를 그대로 맞았습니다.',nob:-1}]},
 {pic:'gym',t:'대피소 입구에서 이름을 적습니다',d:'휴대폰이 꺼져 신분을 확인하지 못한 사람들 때문에 줄이 길어집니다.',ch:[
  {t:'신분증 복사본을 보여 준다',need:'docs',r:'바로 자리를 받았습니다. 벽 쪽이라 등을 기댈 수 있습니다.',body:1},
  {t:'휴대폰에 저장한 사진을 찾는다',r:'한참 뒤져서 찾았습니다. 그사이 배터리가 줄었습니다.',batt:-1},
  {t:'줄을 다시 선다',r:'젖은 채로 한 시간을 더 서 있었습니다.',body:-1}]},
 {pic:'gym',t:'체육관 바닥이 차갑습니다',d:'대피소의 밤입니다. 나눠 주던 담요는 이미 다 떨어졌습니다.',ch:[
  {t:'은박 담요를 덮는다',need:'blanket',r:'바스락거리지만 따뜻합니다. 몇 시간은 잤습니다.'},
  {t:'마른 옷으로 갈아입는다',need:'clothes',r:'젖은 양말을 벗으니 살 것 같습니다.'},
  {t:'텐트를 편다',need:'tent',r:'바닥의 찬 기운이 올라오지 않습니다. 옷도 편히 갈아입었습니다.',body:1},
  {t:'종이 상자를 깔고 눕는다',r:'등은 덜 시렸지만 거의 자지 못했습니다.',body:-1}]},
 {pic:'gym',t:'젖은 신발에 발뒤꿈치가 까졌습니다',d:'대피소에서 맞은 첫 아침입니다. 걸을 때마다 쓰라립니다.',ch:[
  {t:'구급상자에서 밴드를 꺼낸다',need:'aid',r:'닦고 붙이니 걸을 만합니다.'},
  {t:'마른 양말로 갈아 신는다',need:'clothes',r:'발이 마르니 통증이 줄었습니다.'},
  {t:'편한 신발로 갈아 신는다',need:'shoes',r:'젖은 신발을 벗으니 걷기가 훨씬 편합니다.'},
  {t:'그냥 둔다',r:'낮이 되자 더 부어올랐습니다.',body:-1}]},
 {pic:'shop',t:'편의점이 현금만 받습니다',d:'정전으로 카드 단말기가 멈췄습니다. 남은 물은 몇 병뿐입니다.',ch:[
  {t:'현금으로 물을 산다',need:'cash',r:'물 1L를 샀습니다. 뒤에 선 사람은 카드만 들고 있었습니다.',water:1},
  {t:'휴대폰을 충전해 주고 물을 얻는다',need:'power',r:'보조배터리를 나눠 쓰고 작은 물 한 병을 받았습니다.',water:.5,batt:-1},
  {t:'그냥 돌아온다',r:'빈손으로 돌아왔습니다. 다리가 무겁습니다.',body:-1}]},
 {pic:'gym',t:'사흘째 씻지 못했습니다',d:'화장실 물도 약하게 나옵니다. 옆 사람이 기침을 합니다.',ch:[
  {t:'물티슈로 손과 얼굴을 닦는다',need:'hygiene',r:'개운해졌습니다. 옆 사람에게도 몇 장 건넸습니다.',body:1},
  {t:'체온계로 열을 잰다',need:'thermo',r:'모두 열이 없습니다. 마음이 놓여 푹 쉬었습니다.'},
  {t:'마실 물로 손을 씻는다',r:'깨끗해졌지만 물 0.5L를 썼습니다.',water:-.5},
  {t:'그대로 밥을 먹는다',r:'배가 아파 한참을 누워 있었습니다.',body:-1}]},
 {pic:'rumor',t:'"둑이 터졌대!" 누군가 외칩니다',d:'사람들이 짐을 챙겨 뛰기 시작합니다. 휴대폰은 잘 터지지 않습니다.',ch:[
  {t:'라디오를 켜 확인한다',need:'radio',r:'둑은 멀쩡하고 비가 약해진다고 합니다. 옆 사람들에게도 알려 줬습니다.'},
  {t:'사람들을 따라 뛴다',bad:1,r:'한 시간 뒤 헛소문이었다는 걸 알았습니다. 물을 많이 마셨습니다.',body:-2,water:-.5},
  {t:'관리자를 찾아가 물어본다',r:'한참 줄을 선 끝에 헛소문이라는 말을 들었습니다.',body:-1}]}]},
// 태풍 실전. 한 판을 마친 뒤에 열린다. 위험한 답은 실제로 많이 하는 실수이고, 안전한 답끼리도 쓰는 것이 다르며, 결과가 다음 장면으로 이어진다.
// set, clr: 이어지는 상태를 만들거나 없앤다(FLAG). only, not: 그 상태일 때만, 아닐 때만 보인다. pay: 배터리가 있어야 고른다. cold: 젖은 채로 고르면 체력이 2칸 더 준다
h:{n:'태풍 실전',h:'태풍 실전',base:'t',pic:'road',url:HR,d:'무엇이 안전한지 바로 보이지 않습니다. 앞에서 한 선택이 그날 밤까지 이어집니다.',away:7,ev:[
 {pic:'home',t:'태풍이 오늘 밤 지나갑니다',tip:'비가 오기 전에 할 일 정하기',d:'비가 오기 전에 한 가지는 끝낼 수 있습니다. 차는 지하주차장에 있습니다.',ch:[
  {t:'차를 언덕 위 주차장에 옮겨 둔다',set:'car',r:'비가 오기 전에 옮겼습니다. 오늘 밤 차 걱정은 덜었습니다.'},
  {t:'욕조에 물을 받아 둔다',water:1,r:'씻을 물이 생겨 마실 물 1L를 아꼈습니다.'},
  {t:'휴대폰과 보조배터리를 충전한다',batt:2,r:'모두 가득 찼습니다. 차는 그대로 지하에 있습니다.'}]},
 {pic:'road',t:'지하주차장에 빗물이 들어옵니다',tip:'비가 오기 전에 차를 높은 곳으로 옮기기',d:'아직 발목도 안 되는 물입니다. 3분이면 차를 빼 올 수 있을 것 같습니다.',alt:{car:'차는 이미 언덕 위에 있습니다. 이웃들이 차를 빼러 내려가려고 합니다.'},ch:[
  {t:'계단을 돌며 이웃에게 내려가지 말라고 알린다',body:-1,set:'friend',r:'여러 층을 오르내려 숨이 찹니다. 옆집이 고맙다며 연락처를 적어 줬습니다.'},
  {t:'물이 더 차기 전에 얼른 차를 빼 온다',bad:1,not:'car',body:-3,set:'wet',url:PK,r:'경사로로 물이 쏟아져 차를 두고 겨우 올라왔습니다. 온몸이 젖었습니다.',src:'행동요령은 지하주차장에 빗물이 들어오면 차를 옮기지 말고 바로 나오라고 안내합니다. 차를 확인하러 들어가는 것도 안 됩니다.'},
  {t:'관리사무소에 전화해 주차장을 막아 달라고 한다',pay:1,batt:-1,r:'안내 방송이 나가자 사람들이 발길을 돌렸습니다.'},
  {t:'창문을 잠그고 짐을 마저 싼다',only:'car',r:'차가 안전하니 서두를 일이 없습니다. 가방을 현관에 내놓았습니다.'}]},
 {pic:'dark',t:'불이 모두 꺼졌습니다',tip:'정전 때 쓸 손전등 자리 정하기',d:'냉장고 소리도 멈췄습니다. 남은 배터리로 사흘을 버텨야 합니다.',ch:[
  {t:'손전등을 켠다',need:'light',pay:1,batt:-1,r:'필요한 곳만 비추고 바로 껐습니다.'},
  {t:'휴대폰 불빛을 켠다',pay:1,batt:-2,r:'밝지만 배터리가 빠르게 줄었습니다.'},
  {t:'이웃이 준 양초를 창가에 켠다',bad:1,body:-3,url:KMA,r:'바람에 커튼이 촛불 쪽으로 날렸습니다. 급히 끄다가 손을 데었습니다.',src:'기상청은 정전 때 양초 대신 손전등이나 휴대폰을 쓰라고 안내합니다.'},
  {t:'벽을 짚으며 가방을 찾는다',body:-1,r:'가방은 찾았지만 의자에 정강이를 세게 부딪혔습니다.'}]},
 {pic:'road',t:'1층 현관까지 물이 찼습니다',tip:'물이 차지 않는 높은 길 미리 걸어 보기',d:'대피소로 가라는 문자가 왔습니다. 골목의 물은 아직 무릎 아래입니다.',ch:[
  {t:'더 깊어지기 전에 골목으로 서둘러 간다',sub:'10분',bad:1,body:-3,water:-.5,set:'wet',r:'흙탕물에 가려진 턱에 걸려 넘어졌습니다. 물병 하나가 떠내려갔습니다.',src:'기상청은 물에 잠긴 도로로 다니지 말고, 고립되면 무리하게 물을 건너지 말고 119에 알리라고 안내합니다.'},
  {t:'뒷문으로 나가 높은 길로 돌아간다',sub:'40분',walk:1,alt:'raincoat',nob:0,noset:'wet',r:'우비를 입고 걸었습니다. 안에 입은 옷은 젖지 않았습니다.',no:'우비가 없어 40분 동안 비를 맞았습니다. 속옷까지 젖었습니다.'},
  {t:'위층 이웃집에서 119의 안내를 기다린다',pay:1,batt:-1,clr:'wet',set:'late',r:'젖은 곳을 닦고 한 시간 넘게 기다렸다가 구조대와 함께 갔습니다. 대피소 담요는 이미 다 나갔습니다.'}]},
 {pic:'gym',t:'대피소에 줄이 여러 개입니다',tip:'담요, 물, 배터리를 미리 챙기기',d:'물품이 곧 떨어집니다. 지금은 한 줄에만 설 수 있습니다.',ch:[
  {t:'물 받는 줄에 선다',water:1,r:'한 사람에 물 1L씩 받았습니다.'},
  {t:'담요 받는 줄에 선다',not:'late',set:'mat',r:'마지막 남은 두꺼운 담요를 받았습니다.'},
  {t:'휴대폰 충전하는 줄에 선다',batt:2,r:'돌아가며 쓰는 콘센트에서 배터리를 채웠습니다.'}]},
 {pic:'gym',t:'바닥이 얼음장 같습니다',tip:'마른 옷을 비닐에 싸서 가방에 넣기',d:'대피소의 첫 밤입니다. 찬 기운이 등으로 올라옵니다.',alt:{wet:'대피소의 첫 밤입니다. 젖은 옷이 몸에 달라붙어 온몸이 떨립니다.'},ch:[
  {t:'은박 담요를 두른다',need:'blanket',cold:1,r:'바스락거리지만 몸의 열이 덜 빠져나갑니다.'},
  {t:'마른 옷으로 갈아입는다',need:'clothes',clr:'wet',cold:1,url:KD,r:'보송한 옷을 입으니 떨림이 멎었습니다.',src:'질병관리청은 체온이 떨어진 사람의 젖은 옷을 벗기고, 마른 옷과 담요로 감싸라고 안내합니다.'},
  {t:'받은 담요로 온몸을 감싼다',only:'mat',clr:'wet',cold:1,r:'두꺼운 담요라 금세 따뜻해졌습니다. 벗어 둔 옷도 마르고 있습니다.'},
  {t:'몸을 웅크리고 밤을 보낸다',body:-2,cold:1,r:'추워서 거의 자지 못했습니다.'}]},
 {pic:'road',t:'비가 그치고 물이 빠졌습니다',tip:'물에 잠긴 집은 점검을 받은 뒤 쓰기',d:'집까지 걸어서 20분입니다. 두고 온 짐이 걱정됩니다.',ch:[
  {t:'전기와 가스 점검을 전화로 신청한다',pay:1,batt:-1,set:'checked',r:'한국전기안전공사(1588-7500)에 접수했습니다. 점검이 끝나면 문자를 준다고 합니다.'},
  {t:'잠깐 들러 전기가 들어오는지만 본다',bad:1,body:-3,set:'wet',r:'물이 남은 바닥에서 스위치를 만지다 손이 찌릿했습니다. 놀라 넘어져 옷이 젖었습니다.',src:'기상청은 물에 잠긴 집은 전기와 가스 점검을 받은 뒤 쓰고, 젖은 손으로 전기 시설을 만지지 말라고 안내합니다.'},
  {t:'대피소에서 다음 안내를 기다린다',r:'궁금하지만 참았습니다. 언제 집에 갈 수 있는지는 아직 모릅니다.'}]},
 {pic:'shop',t:'편의점에 물이 몇 병 남았습니다',tip:'비상용 현금 챙기기',d:'정전이라 현금만 받습니다. 화장실 수도꼭지에서는 흐린 물이 나옵니다.',ch:[
  {t:'현금으로 물을 산다',need:'cash',water:1,r:'물 1L를 샀습니다. 뒤에 선 사람은 카드만 들고 있었습니다.'},
  {t:'수돗물이 맑아질 때까지 틀었다가 마신다',bad:1,body:-3,r:'겉보기에는 맑았지만 저녁 내내 배가 아팠습니다.',src:'기상청은 큰비가 지나간 뒤 수돗물이 오염되지 않았는지 확인한 다음 쓰라고 안내합니다.'},
  {t:'옆집에 전화해 물을 나눠 달라고 한다',only:'friend',pay:1,batt:-1,water:1,r:'어젯밤 주차장 일이 고마웠다며 물 1L를 가져다줬습니다.'},
  {t:'그냥 돌아온다',body:-1,r:'빈손으로 돌아왔습니다. 목이 탑니다.'}]},
 {pic:'gym',t:'옆 사람이 냉장고 음식을 나눠 줍니다',tip:'조리하지 않고 먹는 음식을 사흘 치 챙기기',d:'집에서 가져온 햄과 우유입니다. 정전된 지 하루가 지났지만 냄새는 괜찮습니다.',ch:[
  {t:'냄새를 맡아 보고 괜찮은 것만 먹는다',bad:1,body:-3,url:FDA,r:'두 시간 뒤부터 배가 뒤틀렸습니다. 밤새 화장실을 오갔습니다.',src:'미국 식품의약국은 정전된 냉장고에 4시간 넘게 둔 고기와 우유는 버리고, 냄새나 겉모습으로 판단하지 말라고 안내합니다.'},
  {t:'내 비상식량을 꺼내 함께 먹는다',need:'food',food:-1,r:'한 끼를 더 썼지만 속은 편합니다.'},
  {t:'고맙다고 하고 늦은 배식을 기다린다',body:-1,r:'배식은 밤늦게야 왔습니다. 기운이 없습니다.'}]},
 {pic:'gym',t:'옆자리 할머니가 떨고 있습니다',tip:'담요를 가족 수보다 하나 더 챙기기',d:'대피소의 둘째 밤입니다. 나눠 줄 담요는 더 없습니다.',alt:{wet:'대피소의 둘째 밤입니다. 나도 아직 옷이 덜 말랐습니다.'},ch:[
  {t:'내 은박 담요를 건넨다',need:'blanket',body:-1,cold:1,set:'gave',r:'할머니는 잠들었고 나는 추워서 여러 번 깼습니다. 할머니가 내일 아들이 온다고 했습니다.'},
  {t:'은박 담요 하나를 함께 두른다',need:'blanket',cold:1,r:'좁지만 둘 다 덜 추웠습니다.'},
  {t:'받은 두꺼운 담요를 건넨다',only:'mat',body:-1,cold:1,clr:'mat',set:'gave',r:'할머니의 떨림이 멎었습니다. 나는 조금 추웠습니다. 내일 아들이 온다고 합니다.'},
  {t:'직원을 찾아 담요를 구해 온다',body:-1,cold:1,r:'한참을 돌아다녀 겨우 한 장을 구해 드렸습니다.'}]},
 {pic:'rumor',t:'"집에 가도 된대!" 누군가 말합니다',tip:'집에 가기 전에 공식 안내 확인하기',d:'사람들이 짐을 쌉니다. 누가 한 말인지는 아무도 모릅니다.',ch:[
  {t:'라디오를 켜 확인한다',need:'radio',pay:1,batt:-1,r:'아직 돌아가지 말라는 방송이 나옵니다. 둘레 사람들에게도 알려 줬습니다.'},
  {t:'더 어두워지기 전에 사람들과 함께 나선다',bad:1,body:-3,set:'wet',r:'길이 막혀 되돌아왔습니다. 다시 내린 비에 젖고 온몸에 힘이 빠졌습니다.',src:'기상청은 집에 돌아가기 전에 안전한지 먼저 확인하고, 피해가 난 곳에는 다가가지 말라고 안내합니다.'},
  {t:'점검을 신청한 곳의 문자를 본다',only:'checked',r:'우리 동네는 내일 점검한다고 합니다. 오늘은 여기 있는 것이 맞습니다.'},
  {t:'할머니를 데리러 온 아들에게 묻는다',only:'gave',food:1,r:'아직 길이 막혔다고 합니다. 고맙다며 따뜻한 도시락을 건넸습니다.'},
  {t:'줄을 서서 관리자에게 묻는다',body:-1,r:'한 시간을 기다려 아직 안 된다는 답을 들었습니다.'}]}]},
q:{n:'지진',h:'지진',why:'2017년 규모 5.4 포항 지진으로 1,797명이 집을 떠났습니다.',wu:'https://www.koreajoongangdaily.com/korea/pohang-quake-leaves-1797-people-displaced/10213065',d:'예고 없이 옵니다. 흔들림이 멈춘 뒤 유리와 먼지를 뚫고 나갑니다.',pic:'quake',rumor:'더 큰 게 온대!',url:EQ,away:5,ev:[
 {pic:'quake',t:'집 전체가 흔들립니다',d:'책이 쏟아지고 전등이 크게 흔들립니다.',ch:[
  {t:'바로 밖으로 뛰어나간다',bad:1,r:'넘어지는 책장에 어깨를 부딪혔습니다.',body:-2,src:'행동요령은 흔들리는 동안 탁자 아래로 들어가 몸을 보호하라고 안내합니다.'},
  {t:'탁자 아래로 들어가 다리를 잡는다',r:'책이 탁자 위로 떨어졌습니다. 1분쯤 지나자 흔들림이 멈췄습니다.',src:'흔들림이 멈추면 전기와 가스를 끄고 문을 열어 출구를 확보하라고 안내합니다.'}]},
 {pic:'stairs',t:'이제 건물 밖으로 나가야 합니다',d:'땅이 또 흔들릴 수 있습니다. 복도에 유리 조각이 떨어져 있습니다.',ch:[
  {t:'엘리베이터를 탄다',bad:1,r:'두 층 내려가다 멈췄습니다. 한참 뒤에야 문이 열렸습니다.',body:-2,batt:-1,src:'행동요령은 엘리베이터 대신 계단으로 대피하라고 안내합니다.'},
  {t:'장갑 낀 손으로 난간을 잡고 계단으로 내려간다',need:'gloves',walk:1,r:'난간에 붙은 유리 조각에 손을 베이지 않았습니다. 가방으로 머리도 가렸습니다.'},
  {t:'계단으로 내려간다',walk:1,alt:'helmet',r:'헬멧 위로 부스러기가 떨어졌지만 다치지 않았습니다.',no:'가방으로 머리를 가리고 내려왔습니다. 팔이 저립니다.',nob:-1,src:'머리는 가방이나 손으로라도 보호하고, 계단으로 내려가라고 안내합니다.'}]},
 {pic:'park',t:'공원에 도착했지만 먼지가 자욱합니다',d:'무너진 담에서 날린 먼지로 눈과 목이 따갑습니다.',ch:[
  {t:'마스크를 쓴다',need:'mask',r:'숨쉬기가 한결 편해졌습니다.'},
  {t:'화재 대피용 마스크를 쓴다',need:'smoke',r:'먼지를 막아 줍니다. 조금 과해 보여도 든든합니다.'},
  {t:'수건에 물을 적셔 입을 가린다',r:'조금 낫지만 마실 물을 썼습니다.',water:-.5},
  {t:'그냥 참는다',r:'한참 동안 기침이 멈추지 않았습니다.',body:-1}]},
 {pic:'alley',t:'골목이 막혀 길을 돌아가야 합니다',d:'담이 무너져 있고, 저쪽에 구조대원이 보입니다.',ch:[
  {t:'호루라기를 분다',need:'whistle',r:'세 번 불자 구조대원이 손을 들어 안전한 길을 알려 줬습니다.'},
  {t:'무너진 담에서 떨어져 큰길로 돌아간다',r:'멀리 돌아 목이 말랐지만 다치지 않고 빠져나왔습니다.',water:-.5},
  {t:'목이 쉬도록 외친다',r:'한참 뒤에야 알아봤습니다. 목이 타서 물을 많이 마셨습니다.',body:-1,water:-.5}]},
 {pic:'park',t:'공원에서 밤을 보내야 합니다',d:'건물 안은 아직 위험합니다. 땅에서 찬 기운이 올라옵니다.',ch:[
  {t:'은박 담요를 두른다',need:'blanket',r:'몸이 떨리지 않습니다. 번갈아 눈을 붙였습니다.'},
  {t:'여벌 옷을 겹쳐 입는다',need:'clothes',r:'목과 발이 따뜻해지니 견딜 만합니다.'},
  {t:'텐트를 편다',need:'tent',r:'바람이 막히자 모두 금방 잠들었습니다.',body:1},
  {t:'신문지를 깔고 앉아 있는다',r:'새벽까지 떨었습니다.',body:-1}]},
 {pic:'park',t:'통조림을 받았는데 따개가 없습니다',d:'이웃이 한 캔을 나눠 줬습니다. 그런데 손으로는 열리지 않습니다.',ch:[
  {t:'멀티툴로 연다',need:'tool',r:'금방 열렸습니다. 한 끼를 아꼈습니다.',food:1},
  {t:'줄을 서서 따개를 빌린다',r:'추운 데서 한참 기다렸지만, 안전하게 열어 한 끼를 아꼈습니다.',food:1,body:-1},
  {t:'다른 가족에게 준다',r:'따개가 있는 가족이 고맙다며 물을 조금 나눠 줬습니다.',water:.5}]},
 {pic:'stairs',t:'집에 두고 온 것이 생각났습니다',d:'흔들림이 멈춘 지 하루가 넘게 지났습니다. 집까지는 5분입니다.',ch:[
  {t:'얼른 들어갔다 나온다',bad:1,r:'계단에서 다시 흔들렸습니다. 난간을 붙잡고 한참 버텼습니다.',body:-2},
  {t:'안전하다는 안내를 기다린다',r:'얼마 뒤 땅이 또 흔들렸습니다. 들어가지 않길 잘했습니다.'}]},
 {pic:'gym',t:'대피소 화장실에 물이 나오지 않습니다',d:'한 칸에 수십 명이 줄을 서 있습니다.',ch:[
  {t:'휴대용 화장실 봉투를 쓴다',need:'toilet',r:'줄을 서지 않고 해결했습니다. 옆 가족에게도 하나 나눠 줬습니다.'},
  {t:'휴지를 들고 옆 건물을 찾는다',need:'paper',r:'그곳에는 휴지가 없었지만 챙겨 온 휴지로 해결했습니다.'},
  {t:'물을 덜 마시며 참는다',bad:1,r:'머리가 어지럽고 기운이 빠졌습니다.',body:-2},
  {t:'한 시간 줄을 선다',r:'추운 복도에서 오래 서 있었습니다.',body:-1}]},
 {pic:'gym',t:'가족과 연락이 닿지 않습니다',d:'모두가 한꺼번에 전화를 걸어 연결이 되지 않습니다.',ch:[
  {t:'보조배터리를 꽂고 문자를 남긴다',need:'power',r:'한 시간 뒤 답이 왔습니다. 모두 무사합니다.',body:1},
  {t:'문자 한 통만 남기고 끈다',r:'짧은 문자는 통화보다 잘 갔습니다. 배터리는 조금 줄었습니다.',batt:-1},
  {t:'연결될 때까지 전화를 건다',bad:1,r:'끝내 연결되지 않았고 휴대폰이 뜨거워졌습니다.',batt:-2,body:-1}]},
 {pic:'rumor',t:'"더 큰 게 온대!" 누군가 외칩니다',d:'메신저로 받은 글이라고 합니다. 사람들이 술렁입니다.',ch:[
  {t:'라디오를 켜 확인한다',need:'radio',r:'그런 발표는 없었습니다. 자리로 돌아와 쉬었습니다.',src:'행동요령은 라디오나 공공기관의 안내에 따라 움직이라고 합니다.'},
  {t:'휴대폰으로 찾아본다',r:'느린 화면을 한 시간 붙잡고서야 헛소문인 걸 알았습니다.',batt:-2}]}]},
f:{n:'산불',h:'산불',why:'2025년 3월 산불로 75명이 죽거나 다쳤고, 3월 30일까지 5,581명이 집에 돌아가지 못했습니다.',wu:'https://www.newsis.com/view/NISX20250330_0003119114',d:'바람을 타고 빠르게 번집니다. 연기와 재를 피해 산에서 멀어져야 합니다.',pic:'fire',rumor:'불 다 꺼졌대!',url:YS,away:6,ev:[
 {pic:'fire',t:'산 너머가 붉게 보입니다',d:'강한 바람이 이쪽으로 붑니다. 나가기 전에 딱 한 가지만 할 수 있습니다.',ch:[
  {t:'문과 창문을 모두 닫는다',r:'집 안으로 들어오는 연기가 줄어 숨을 고를 수 있었습니다.',body:1,src:'산불이 주택가로 번지면 문과 창문을 닫으라고 안내합니다.'},
  {t:'물병에 물을 더 받는다',r:'물 1L를 더 챙겼습니다. 창틈으로 탄내가 들어옵니다.',water:1}]},
 {pic:'fire',t:'대피하라는 문자가 왔습니다',d:'재가 눈처럼 날립니다. 옆집은 아직 불이 켜져 있습니다.',ch:[
  {t:'나가는 길에 옆집에도 알린다',r:'문자를 못 본 어르신과 함께 바로 빠져나왔습니다.',src:'대피하지 않은 사람이 있을 수 있으니 옆집을 확인하고 위험을 알리라고 안내합니다.'},
  {t:'가방만 메고 바로 나선다',r:'늦지 않게 골목을 빠져나왔습니다.'},
  {t:'남아서 지붕에 물을 뿌린다',bad:1,r:'불티가 순식간에 담을 넘었습니다. 겨우 빠져나왔습니다.',body:-2,water:-1,src:'대피령이 내려지면 공무원의 지시에 따라 대피하라고 안내합니다.'}]},
 {pic:'fire',t:'연기가 대피로를 덮었습니다',d:'앞이 잘 보이지 않고 목이 따갑습니다. 어떻게 할까요?',ch:[
  {t:'화재 대피용 마스크를 쓰고 다른 길로 돌아간다',need:'smoke',r:'연기를 덜 마시며 안내받은 길로 돌아갔습니다. 이 마스크가 있어도 짙은 연기 속으로는 들어가지 않습니다.',src:'대피령이 내려지면 공무원의 지시에 따라 대피하라고 안내합니다.'},
  {t:'일반 마스크를 쓰고 다른 길로 돌아간다',need:'mask',r:'날리는 재를 막으며 안내받은 길로 돌아갔습니다. 일반 마스크는 연기까지 막지는 못합니다.'},
  {t:'안내를 듣고 다른 길로 돌아간다',r:'연기는 피했지만 목이 따가워 물을 마셨습니다.',water:-.5},
  {t:'연기 없는 곳에서 119에 위치를 알린다',r:'전화로 위치를 알리고, 안내받은 길로 빠져나왔습니다.',batt:-1},
  {t:'마스크를 믿고 연기 속으로 들어간다',bad:1,r:'앞이 보이지 않아 되돌아 나왔습니다. 그사이 연기를 많이 마셨습니다.',body:-2}]},
 {pic:'fire',t:'대피소까지 걸어가야 합니다',d:'차가 막혀 움직이지 않습니다. 길은 두 개입니다.',ch:[
  {t:'산등성이 지름길로 간다',sub:'10분',bad:1,r:'불이 아래에서 치고 올라왔습니다. 되돌아 뛰었습니다.',body:-2,src:'산불보다 높은 곳은 피하고, 산에서 멀리 떨어진 논밭이나 학교로 가라고 안내합니다.'},
  {t:'논길로 돌아간다',sub:'40분',walk:1,alt:'shoes',r:'발이 편한 신발 덕분에 쉬지 않고 걸었습니다.',no:'급히 신고 나온 신발에 뒤꿈치가 까졌습니다.',nob:-1}]},
 {pic:'gym',t:'눈이 따가워 뜰 수 없습니다',d:'재가 들어갔습니다. 비비고 싶지만 참아야 합니다.',ch:[
  {t:'인공눈물을 넣는다',need:'tears',r:'재가 씻겨 나왔습니다. 쓰던 안약은 다른 사람과 나눠 쓰지 않습니다.'},
  {t:'다음부터 쓰려고 수경을 꺼낸다',need:'goggle',r:'다들 웃었지만, 재가 날리는 마당에서 혼자 눈을 뜰 수 있었습니다.'},
  {t:'마실 물로 씻는다',r:'시원해졌지만 물 0.5L를 썼습니다.',water:-.5},
  {t:'눈을 비빈다',bad:1,r:'더 따갑고 빨개졌습니다.',body:-2}]},
 {pic:'gym',t:'머리가 지끈거립니다',d:'연기를 마신 데다 제대로 쉬지도 못했습니다.',ch:[
  {t:'의료진에게 연기를 마셨고 머리가 아프다고 알린다',r:'의료진이 숨 쉬는 것과 몸 상태를 살펴 주었습니다. 공기가 맑은 자리로 옮겨 쉬었습니다.',src:'연기를 마신 뒤의 두통은 일산화탄소 때문일 수도 있으니, 참지 말고 알려야 합니다.'},
  {t:'의료진에게 알리고, 챙겨 온 진통제를 먹어도 되는지 묻는다',need:'pain',r:'상태를 살핀 의료진이 괜찮다고 했습니다. 약을 먹고 눈을 붙였습니다.',body:1},
  {t:'말하지 않고 그냥 눕는다',bad:1,r:'두통이 심해지고 속이 울렁거렸습니다. 옆 사람이 의료진을 불러 주었습니다.',body:-2}]},
 {pic:'dark',t:'밤중에 대피소를 옮기라고 합니다',d:'바람이 바뀌어 불이 이쪽으로 온답니다. 전기도 끊겼습니다.',ch:[
  {t:'손전등을 켜고 나선다',need:'light',r:'발밑이 보이니 서두르지 않아도 됩니다.'},
  {t:'휴대폰 불빛으로 나선다',r:'길은 보였지만 배터리가 빠르게 줄었습니다.',batt:-1},
  {t:'앞사람만 보고 걷는다',r:'도랑에 발을 헛디뎠습니다.',body:-1}]},
 {pic:'gym',t:'새 대피소는 바닥뿐입니다',d:'칸막이도 이불도 아직 오지 않았습니다.',ch:[
  {t:'텐트를 편다',need:'tent',r:'옷도 갈아입고 푹 잤습니다. 무겁게 들고 온 보람이 있습니다.',body:1},
  {t:'은박 담요를 두른다',need:'blanket',r:'바스락거리지만 따뜻합니다.'},
  {t:'여벌 옷을 겹쳐 입는다',need:'clothes',r:'탄내 나는 옷을 벗으니 살 것 같습니다.'},
  {t:'종이 상자를 깔고 눕는다',r:'등이 배겨 거의 자지 못했습니다.',body:-1}]},
 {pic:'gym',t:'물차가 왔는데 담을 그릇이 없습니다',d:'한 사람에 한 통씩만 받을 수 있습니다.',ch:[
  {t:'텀블러에 받는다',need:'tumbler',r:'물 1L를 받아 왔습니다.',water:1},
  {t:'초콜릿과 빈 병을 바꾼다',need:'choco',r:'옆 가족이 빈 병을 내주었습니다. 물 0.5L를 받았습니다.',water:.5},
  {t:'손으로 받아 마신다',r:'반은 흘렸습니다. 다시 줄을 섰습니다.',body:-1}]},
 {pic:'rumor',t:'"불 다 꺼졌대!" 누군가 외칩니다',d:'몇 사람이 벌써 짐을 쌉니다. 휴대폰은 잘 터지지 않습니다.',ch:[
  {t:'라디오를 켜 확인한다',need:'radio',r:'잔불이 남아 돌아가지 말라고 합니다. 자리로 돌아와 쉬었습니다.'},
  {t:'집으로 따라나선다',bad:1,r:'마을 입구에서 막혀 되돌아왔습니다. 물을 많이 마셨습니다.',body:-2,water:-.5},
  {t:'공무원을 찾아가 물어본다',r:'한참 기다린 끝에 아직 돌아갈 수 없다는 말을 들었습니다.',body:-1}]}]}};
const EVS=()=>DZ[S.dz].ev, base=()=>DZ[S.dz].base||S.dz;
// 장면이 시작하는 시각(재난이 시작된 뒤 지난 시간). 대피하는 동안은 몇 분에서 몇 시간, 대피소에서는 하룻밤씩 건너뛴다. 끝은 모두 72시간이다
const T={t:[0,5,7,8,9,12,19,27,50,54],q:[0,5/60,.5,2,8,20,27,44,48,57],f:[0,20/60,40/60,1,2,5,10,12,22,48],h:[0,5,7,8,9.5,12,19,27,32,36,54]}, AT={t:13,h:13,q:14,f:16}, END=72;
const TT=()=>T[S.dz];
// 화면에 쓰는 시각. AT은 재난이 시작된 시각(24시간제)
const PART=h=>h<6?'새벽':h<11?'아침':h<17?'낮':h<21?'저녁':'밤', DAY=['첫날','둘째 날','셋째 날','넷째 날'];
const date=h=>{const m=Math.round((AT[S.dz]+h)*60),H=Math.floor(m/60)%24;return{d:DAY[Math.floor(m/1440)],p:PART(H),h:H%12||12,m:m%60}};
const when=h=>{const x=date(h);return `${x.d} ${x.p} ${x.h}시${x.m?` ${x.m}분`:''}`};
const long=h=>{const t=Math.round(h*60),H=Math.floor(t/60),m=t%60;return [H&&`${H}시간`,m&&`${m}분`].filter(Boolean).join(' ')||'0분'}, since=h=>h?`${long(h)}째`:'시작하자마자';
// 다음 장면으로 가는 버튼: 같은 날이면 지나는 시간, 날이 바뀌면 도착하는 때를 쓴다
const leap=(h,to)=>{if(to>=END)return '72시간째까지 버티기';const a=date(h),b=date(to);return a.d===b.d?`${long(to-h)} 뒤로`:`${b.d} ${b.p}으로`};
const M={water:['물','L',6],food:['식량','끼',6],batt:['배터리','칸',7],body:['체력','칸',8]};
const LOST={water:'물이',food:'식량이',batt:'배터리가',body:'체력이'};

// ---------- 그림 ----------
// 코믹북: 먹선(INK), 망점(ht), 효과음(boom). 선이 없는 도형에는 style.css가 먹선을 두른다
const INK='#14110f', HT='<defs><pattern id="ht" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle class="no" cx="5" cy="5" r="2.5" fill="#14110f"/></pattern></defs>';
const dots=(o=.13)=>`<rect class="no" width="760" height="400" fill="url(#ht)" opacity="${o}"/>`;
// 효과음은 바람, 흔들림, 정전에만 쓴다. 다치는 장면에는 쓰지 않는다
const boom=(w,x,y,k=1,rot=-6,c='#ffd93b')=>{const n=22,a=30+w.length*23,b=56,p=Array.from({length:n},(_,i)=>{const q=i%2?.72:1+(i%3)*.09,h=i/n*6.283;return `${(Math.cos(h)*a*q).toFixed(1)} ${(Math.sin(h)*b*q).toFixed(1)}`}).join('L');return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><g class="boom"><path d="M${p}z" transform="translate(6 7)" fill="${INK}"/><path d="M${p}z" fill="${c}"/><text class="sfx" text-anchor="middle" y="16" font-size="46">${w}</text></g></g>`};
const bag=(c,x=0,y=0,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M28 14c0-16 28-16 28 0" fill="none" stroke="${INK}" stroke-width="7"/><rect x="6" y="12" width="72" height="80" rx="17" fill="${c}" stroke="${INK}" stroke-width="5"/><path class="no" d="M60 15q15 3 15 18v38q0 16-15 18z" fill="${INK}" opacity=".28"/><path d="M15 26q4-7 12-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M7 42q35 13 70 0" stroke="${INK}" stroke-width="4.5" fill="none"/><rect x="18" y="57" width="46" height="26" rx="6" fill="#fff8e3" stroke="${INK}" stroke-width="4"/><path d="M18 66h46" stroke="${INK}" stroke-width="3"/><rect x="36" y="41" width="12" height="14" rx="2" fill="#ffd93b" stroke="${INK}" stroke-width="3"/></g>`;
// 먹선이 있는 팔다리: 굵은 먹선 위에 색을 얹는다
const limb=(d,c,w=12)=>`<path d="${d}" stroke="${INK}" stroke-width="${w+7}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// 표정. 눈썹, 눈, 입을 함께 바꾼다
const FACE={worry:['M12-131l9-3M28-134l9 4','','M19-106q5-4 10 0'],calm:['','','M18-109q6 5 12 0'],joy:['','M14-119q4-7 8 0M26-119q4-7 8 0','M16-111q8 12 16 0z'],tired:['M12-130l10 4M36-130l-8 4','','M18-105q6-7 12 0'],
 wince:['M12-131l10 5M37-131l-9 5','M14-123l8 4-8 4M35-123l-8 4 8 4','M17-106l4-3 4 3 4-3 4 3'],cold:['M12-131l9-3M28-134l9 4','','M16-107l4-3 4 3 4-3 4 3'],shout:['M12-132l9-2M28-134l9 2','','M19-111q5-4 10 0 2 11-5 11t-5-11z'],sleep:['','M13-118q5 5 9 0M26-118q5 5 9 0','M21-107q3 2 6 0'],firm:['M12-130l10 2M37-130l-9 2','','M19-107h10']};
const face=f=>{const [brow,eye,mouth]=FACE[f]||FACE.worry,l=(d,w=3.5,c='none')=>d?`<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="${c}" stroke-linecap="round" stroke-linejoin="round"/>`:'';return l(brow,3)+(eye?l(eye):`<ellipse class="no" cx="18" cy="-119" rx="3.4" ry="4.6" fill="${INK}"/><ellipse class="no" cx="30" cy="-119" rx="3.4" ry="4.6" fill="${INK}"/>`)+l(mouth,3.5,f==='joy'?'#fff':f==='shout'?'#8f2408':'none')};
const HAIR=['#2b2320','#7a3b1d','','#a8642a'];
// 사람 한 명. o: 옷 색, 가방 크기, 머리 모양, 무거우면 땀. 다리와 몸은 걷는 동작으로 움직인다
// 장면의 주인공과 해당 물건을 실제로 가진 가족을 일치시킨다.
function gear(i){
 if(S.v==='shine'&&S.fs?.on&&i===0)return 'light';
 if(S.v!=='ev'||S.away===i)return '';
 return ''
}
const hardHat=i=>`<g data-gear="helmet" data-owner="${i}" stroke="#14110f" stroke-width="4" stroke-linejoin="round">
 <path d="M-20-130Q-19-161 10-161T40-132L51-128V-123H-22Z" fill="#ffbf18"/>
 <path d="M4-137V-162H15V-137M-20-132H40" fill="#ffea72"/>
 <path d="M-11-144L-6-150" stroke="#fff" stroke-linecap="round"/></g>`;
const wrap=(key,i)=>key==='raincoat'?`<g data-gear="raincoat" data-owner="${i}" stroke="#14110f" stroke-width="4" stroke-linejoin="round">
 <path fill="#ffcf22" d="M-23-99Q-4-116 27-98L44-33H-32Z"/>
 <path fill="#eb8e16" d="M-23-99L-7-82L13-99L26-81L28-99Z"/>
 <path d="M16-86L22-34M-22-50H35" fill="none"/><path d="M-25-44H38" stroke="#fff5bf"/></g>`:
 key==='blanket'?`<g data-gear="blanket" data-owner="${i}" stroke="#14110f" stroke-width="4" stroke-linejoin="round">
 <path d="M-25-98L-8-110L34-99L48-33L7-23L-37-30Z" fill="#b7d6eb"/>
 <path d="M-25-98L29-67L7-23L-4-60Z" fill="#effbff"/>
 <path d="M34-99L-14-73L-24-47L19-61Z" fill="#fff"/>
 <path d="M-7-32L-21-66L-11-57M25-40L35-75L40-46" fill="#6e91bf" stroke="none"/></g>`:'';
const torch=i=>`<g data-gear="light" data-owner="${i}" transform="translate(54 -87) rotate(-8)">
 <path class="no" d="M21-6L355-99V87L21 6Z" fill="#fff1a1" opacity=".68"/>
 <path d="M-9-6H10L14-11H26V11H14L10 6H-9Z" fill="#ff6137" stroke="#14110f" stroke-width="4"/>
 <path d="M22-8V8" stroke="#fff9c0" stroke-width="6"/></g>`;
// 산불 3장면에서 먼저 시험하는 옆면. 등판을 x=-10에 고정하고 바깥쪽으로 늘린다.
const sidePack=(c,s)=>`<g data-pack="side" transform="translate(-9 -72) scale(${.55+.52*s} ${.72+.3*s})" stroke="#14110f" stroke-width="4" stroke-linejoin="round">
 <path d="M-21-29Q-24-47-9-34L-6-28" fill="none"/>
 <path d="M2-29Q-43-43-43-12L-42 22Q-42 33-27 33H1Z" fill="${c}"/>
 <path d="M-8-30V30H2V-28Z" fill="#393136"/>
 <path d="M-42-8Q-55-7-54 5L-52 22Q-51 28-41 28H-30V-8Z" fill="${c}"/>
 <path d="M-52 1H-30M-40-14H-11" fill="none"/>
 <path d="M-36-20Q-32-29-19-27" stroke="#fff3d4" stroke-linecap="round" fill="none"/>
 <rect x="-26" y="-18" width="9" height="9" fill="#ffe152"/></g>`;
const shoulder=()=>limb('M-12-95Q10-107 15-89Q21-63-12-59','#454457',6);
function faceCover(i,key){
 if(!key||S.away===i||S.lost.includes(key)||!S.mem[i].has.includes(key))return '';
 const fire=key==='smoke';
 return `<g data-owner="${i}" data-gear="${key}" stroke="#14110f" stroke-width="3.5" stroke-linejoin="round">${fire?`
  <path d="M-19-93Q-12-99-20-122Q-24-160 9-160Q39-161 42-132L42-105L47-92L15-96Z" fill="#ff672d"/>
  <path d="M3-132Q17-138 40-132L43-114L9-112Z" fill="#bbebec"/>
  <path d="M12-129L17-117M19-130L24-118" stroke="white"/>
  <circle cx="28" cy="-123" r="2.5" fill="#14110f"/>
  <path d="M14-111L39-115L43-101L27-96Z" fill="#44404b"/>
  <rect x="36" y="-113" width="13" height="15" rx="3" fill="#ffce37"/>`:`
  <path d="M13-112L-5-119Q-11-107 14-103" fill="none" stroke-width="2.5"/>
  <path d="M10-113L35-116L41-109L31-97Q17-96 10-103Z" fill="#f8ffff"/>
  <path d="M16-109L34-111M18-104L31-105" stroke="#6994b8" stroke-width="2"/>`}</g>`
}
const callHand=a=>`<g data-gear="call"><rect x="0" y="-131" width="16" height="33" rx="4" transform="rotate(-13 8 -115)" fill="#33384d"/>
 <circle cx="5" cy="-125" r="2" fill="white" stroke="none"/>${limb('M5-83Q32-57 12-106',a,12)}
 <circle cx="12" cy="-106" r="8" fill="#f6c69c"/></g>`;
const kid=(x,y,c,k=1,lean=0,o={})=>{const {a='#ffd93b',b='#e0a312',s=.92,hair=0,hot=0}=o,joy=S.v==='end'&&S.out===null||S.v==='shine'&&S.fs?.on,calm=S.v==='ev'&&S.m.body>5&&S.res&&!EVS()[S.e].ch[S.picks[S.e]].bad&&!S.losses.some(x=>x.e===S.e)||S.v==='who'||S.v==='pack'||S.v==='end'&&S.out===null,L=`stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"`;
 // 발끝은 같은 좌표에 두고 골반과 무릎만 내린다.
 const pose=o.route||{},bend=Math.max(0,Math.min(1,lean/17)),hip=pose.sit?29:9*bend;
 const leg=n=>`<g class="leg${n}" transform="rotate(${pose.run?(n?-32:31):pose.walk?(n?-14:13):0} 0 -44)"><g transform="translate(${n?6:-2} -44)">${limb(n?`M0 ${hip}L${8+9*bend} 24L5 40`:`M0 ${hip}L${-4+12*bend} 23L-13 40`,'#23335f',12)}<path d="${n?'M-2 38h15q8 0 8 9H-3z':'M-20 38h15q8 0 8 9h-24z'}" fill="#fff" ${L}/></g></g>`;
 return `<g transform="translate(${x} ${y}) scale(${k})">${pose.lying?'':`<ellipse class="no" cx="4" cy="4" rx="50" ry="7" fill="${INK}" opacity=".35"/>`}${pose.sit?limb('M-11-18L24-17L44-5','#23335f',16)+limb('M37-6H52',pose.sock||'#f6c69c',8):leg(0)+leg(1)}<g transform="translate(0 ${hip}) rotate(${lean} 0 -44)"><g class="bob">${hair===1?`<path d="M-14-132q-20 26-12 66q18 6 30-2l-2-56z" fill="${HAIR[1]}" ${L}/>`:''}${o.route?.rest?'':sidePack(c,s)}<path d="M-11-99q22-9 38 3l3 58h-43z" fill="${a}" ${L}/><path class="no" d="M17-96q8 2 8 9l3 46h-13z" fill="${b}"/>${o.route?.rest?'':shoulder()}${wrap(o.gear,o.owner)}${pose.coat||''}${pose.call||pose.arm?'':`<g class="arm">${o.gear==='light'?torch(o.owner):''}${limb('M11-84Q26-68 44-80',o.gear==='raincoat'?'#ffcf22':o.gear==='blanket'?'#e7f7ff':a,11)}<circle cx="48" cy="-82" r="7" fill="#f6c69c" ${L}/></g>`}<circle cx="10" cy="-123" r="26" fill="#f6c69c" ${L}/>${hair===2?`<path d="M-18-124q0-30 29-30 26 0 26 27l14 4H-17z" fill="#2f7fd1" ${L}/>`:`<path d="M-18-118q-6-40 30-38 28 2 27 29-14-13-30-11-8 14-20 17z" fill="${HAIR[hair]}" ${L}/>`}${o.gear==='helmet'?hardHat(o.owner):''}${face(pose.face||(joy?'joy':hot?'tired':calm?'calm':'worry'))}${o.route?faceCover(o.owner,o.route.mask):''}${pose.call?callHand(a):pose.arm?.(a)||''}${pose.extra||''}${hot&&S.v!=='end'?`<path d="M46-146q9 13 0 17-9-4 0-17zM58-128q7 9 0 13-7-4 0-13z" fill="#5cc8ee" stroke="${INK}" stroke-width="3"/>`:''}</g></g></g>`};
// 고른 인원수만큼 그린다. 가방은 실제 담은 무게만큼 커지고, 멜 수 있는 무게에 가까울수록 몸이 숙여진다. 5kg을 고른 사람은 어린이
const LOOK=[['#ffd93b','#e0a312',0,''],['#ff8fab','#d95579',1,'#2f9b4a'],['#7fe0b0','#3faa78',2,'#2f7fd1'],['#b9a5ff','#8468dd',3,'#f5a524']];
const one=(i,x,y,k,c,lean,route)=>{const m=S.mem[i],w=wt(m),q=w/m.lim,L=LOOK[i],child=m.lim===5,fresh=S.v==='intro'||S.v==='who';return kid(x,y,i?L[3]:c,k*(child?.7:1),fresh?lean:S.v==='end'?0:Math.min(17,Math.max(S.v==='ev'&&S.m.body<=3?13:0,(q-.3)*17)),{route,a:L[0],b:L[1],hair:L[2],gear:route?.gear||gear(i),owner:i,s:fresh?.92:Math.min(1.25,.5+w/(child?9:15)*.65),hot:!fresh&&S.v!=='end'&&(q>1||S.v==='ev'&&S.m.body<=3)})};
// 탁자 아래에 웅크린 사람들. 고른 인원수만큼 그린다.
const duck=()=>{const g=[...Array(S.n).keys()].filter(i=>!(S.v==='ev'&&i===S.away)),n=g.length,z=n>1?.78:1,gap=n>1?Math.min(74,216/n):0;return g.map((i,a)=>{const L=LOOK[i],k=z*(S.mem[i].lim===5?.76:1),x=n>1?255+((n-1)/2-a)*gap:250;return (n>1?bag(i?L[3]:S.c,x-38*k,326-66*k,.62*k):bag(S.c,170,244,.8))+`<g transform="translate(${x} 326) scale(${k})"><path d="M-40 0q-4-52 34-54 38 4 40 54z" fill="${L[0]}"/><circle cx="6" cy="-60" r="21" fill="#f3c7a2"/>${L[2]===2?'<path d="M-17-62q0-24 24-24 20 0 20 20l11 4h-55z" fill="#3b86a5"/>':`<path d="M-16-60q-2-28 24-26 20 2 20 22-24-10-44 4z" fill="${HAIR[L[2]]}"/>`}${gear(i)==='helmet'?`<g transform="translate(-2 42) scale(.8)">${hardHat(i)}</g>`:''}${limb('M-26-30q-10-30 10-44M34-30q12-30-8-46',L[1],11)}</g>`}).reverse().join('')};
const fam=(x,y,c,k=1,lean=0,floor)=>{const g=[...Array(S.n).keys()].filter(i=>!(S.v==='ev'&&i===S.away)),n=g.length;if(n<2&&!floor)return g.map(i=>one(i,x,y,k,c,lean)).join('');const z=n>2?k*.86:k*.95,d=Math.min(128*z,600/Math.max(1,n-1)),lead=Math.min(690,Math.max(x+(n-1)*d/2,90+(n-1)*d));return g.map((i,a)=>[i,lead-a*d]).reverse().map(([i,px])=>one(i,px,floor?floor(px):y,z,c,lean)).join('')};
const rain=`<g class="rain" stroke="#e8f6f1" stroke-width="2" opacity=".55" stroke-linecap="round">${Array.from({length:62},(_,i)=>{const x=(i*97)%780,y=(i*61)%430-20;return `<path d="M${x} ${y}l-9 30"/>`}).join('')}</g>`;
const flats=(x,w,h,c,lit)=>`<g transform="translate(${x} ${320-h})"><rect width="${w}" height="${h}" fill="${c}"/><rect x="${w*.76}" width="${w*.24}" height="${h}" fill="#14110f" opacity=".22"/><g class="thin">${Array.from({length:Math.floor(h/30)*3},(_,i)=>`<rect x="${10+(i%3)*(w-20)/3}" y="${12+Math.floor(i/3)*30}" width="${(w-20)/3-7}" height="15" fill="${lit&&(i*7)%5<2?'#ffd93b':'#3a56a5'}"/>`).join('')}</g></g>`;
const sky=(a,b)=>`<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="760" height="400" fill="url(#sk)"/>`;
const cloud=`<path d="M-20 0h800v62q-50 34-100 6-40 44-104 10-50 38-110 2-52 42-118 4-60 36-112-4-60 40-116 0-60 30-120-6-60 26-120-10z" fill="#33468f"/><path d="M-20 0h800v30q-80 30-160 4-90 34-180 2-90 34-190 0-80 26-270-4z" fill="#243473"/>`;
const atFork=()=>S.v==='ev'&&S.dz==='f'&&S.e===2;
// 산불 3. 선택 전 / 대피용 마스크 / 일반 마스크 / 우회 / 신고 / 연기 진입
const forkShots=[
 ['연기가 대피로를 덮었습니다','wait'],
 ['화재 대피용 마스크를 쓰고 돌아갔습니다','walk','smoke'],
 ['일반 마스크를 쓰고 돌아갔습니다','walk','mask'],
 ['안내를 따라 옆길로 돌아갔습니다','walk'],
 ['연기 밖에서 119에 위치를 알렸습니다','call'],
 ['연기 속에서 걸음을 멈췄습니다','stop']
];
const forkShot=()=>forkShots[S.res?S.picks[S.e]+1:0];
function plume(x,y,k,color){
 return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 300Q-32 238 36 210Q-23 126 61 94Q39 9 135 30Q179-45 246 17Q312-19 365 39V460H0Z" fill="${color}"/>
 <path d="M56 204Q79 154 122 177Q113 98 191 107M210 52Q248 32 265 78" stroke="#fff" stroke-width="7" opacity=".19" fill="none"/></g>`
}
function forkScene(){
 const [,pose,mask]=forkShot(),walk=pose==='walk',call=pose==='call',stop=pose==='stop';
 const ids=mem().map((_,i)=>i).filter(i=>i!==S.away),n=ids.length;
 const z=[0,1.65,1.45,1.26,1.06][n],mid=stop?404:walk?415:call?286:298;
 const lead=mid+(n-1)*65*z;
 const edge=call?651:stop?280:Math.max(485,(walk?760-mid:mid)+(n-1)*65*z+68*z);
 const worn=i=>stop?['mask','smoke'].find(key=>S.mem[i].has.includes(key)&&!S.lost.includes(key)):mask;
 const people=ids.map((i,j)=>one(i,lead-j*130*z,358,z,S.c,0,{walk,mask:worn(i),call:call&&!j})).reverse().join('');
 return sky('#f66c39','#ffe286')+`
 <circle cx="190" cy="106" r="61" fill="#fff1ac" stroke="none"/>
 <path d="M0 163L130 94L271 181L408 66L590 170L760 59V300H0Z" fill="#b4432a"/>
 <path d="M0 175L200 211L320 162L620 233L760 172V400H0Z" fill="#543335"/>
 ${Array.from({length:14},(_,i)=>`<path transform="translate(${i*60} ${200+i*19%50})" d="M0 0V-24H-27L-10-51H-20L0-96L21-51H11L27-24H4V0Z" fill="#302331"/>`).join('')}
 <path d="M0 235L333 260L760 199V248L498 301L760 400H0L221 300L0 272Z" fill="#a08375"/>
 <path d="M0 252L341 284L760 223M340 295L383 400" fill="none" stroke="#ffe8b4" stroke-width="8" stroke-dasharray="42 27"/>
 ${dots(.22)}
 ${plume(edge,-28,1.27,'#39343e')}
 ${plume(edge+49,65,1,'#62525a')}
 ${!stop&&!call?`<g transform="translate(30 68)" stroke="#14110f" stroke-width="6" stroke-linejoin="round">
 <path d="M77 22V193H93V22Z" fill="#e6c19e"/><path d="M0 46L48 0H166V92H48Z" fill="#ffda28"/>
 <path d="M32 46L76 14V34H136V58H76V78Z" fill="#14110f"/></g>`:''}
 <g transform="translate(0 ${S.res?0:-30})">${walk?`<g transform="translate(760 0) scale(-1 1)">${people}</g>`:people}</g>
 ${call?`<g transform="translate(${Math.min(555,lead+58)} 22)">
 <path d="M25 0H145Q170 0 170 25V68Q170 92 145 92H45L-14 122L7 86Q0 80 0 68V25Q0 0 25 0Z" fill="#fff7d9" stroke="#14110f" stroke-width="7"/>
 <text x="85" y="70" text-anchor="middle" font-family="sans-serif" font-weight="1000" font-size="66" fill="#c62d1d">119</text></g>`:''}
 ${stop?`<rect width="760" height="400" fill="#28222c" opacity=".26"/>${plume(Math.min(lead+45,650),106,1.3,'#433d47')}
 <path d="M-8 384Q34 278 135 325Q180 247 279 311Q290 267 367 285Q445 216 495 275Q601 203 656 276Q738 230 777 252V410H-8Z" fill="#68606b"/>
 <path d="M-10 362Q124 281 291 347T770 324V400H-10" fill="#413942"/><path d="M205 170Q390 130 595 188" stroke="#99858a" stroke-width="24" opacity=".53" fill="none"/>`:''}`
}
const pic={fork:forkScene,
 quake:()=>`<rect width="760" height="400" fill="#ffe08a"/><g class="quake"><g transform="rotate(-3 380 200)"><path d="M-20 320h800v110H-20z" fill="#b5783f"/><path d="M380-20v70" stroke="#14110f" stroke-width="4"/><g transform="rotate(24 380 50)"><path d="M346 50h68l22 44H324z" fill="#e0a93b"/><circle cx="380" cy="100" r="11" fill="#fff6dc"/></g><g transform="rotate(13 640 320)"><path d="M560 90h140v230H560z" fill="#7a5f45"/><path d="M572 104h116v58H572zM572 174h116v58H572zM572 244h116v62H572z" fill="#4d3a29"/><path d="M578 118h14v44h-14zM622 124h14v38h-14z" fill="#d8482a"/><path d="M596 122h12v40h-12zM600 190h14v42h-14z" fill="#5487b8"/></g><g><path d="M520 210l34-12 10 26-34 12z" fill="#3f9d7c"/><path d="M492 268l36 8-6 26-36-8z" fill="#d8482a"/><path d="M548 296l30-16 12 22-30 16z" fill="#e0a93b"/></g><path d="M120 216h270v20H120z" fill="#6e4423"/><path d="M136 236h18v90h-18zM356 236h18v90h-18z" fill="#6e4423"/><g stroke="#14110f" stroke-width="4" fill="none" opacity=".55"><path d="M60 70q-14 14 0 28t0 28M90 60q-14 14 0 28t0 28M716 50q14 14 0 28t0 28"/></g>${duck()}</g></g>`+boom('쿠르릉!',200,84,1.1,-5),
 fire:()=>sky('#7a2f22','#f0a25a')+`<circle cx="610" cy="96" r="34" fill="#ffd9a0" opacity=".75"/><path d="M0 0h760v44q-70 40-150 8-60 44-140 8-80 44-160 6-70 40-150 2-80 34-160-8z" fill="#4d2a28" opacity=".75"/><path d="M0 250L120 150l90 70 110-110 120 120 90-80 230 130v150H0z" fill="#4a2320"/><g class="sway">${[[70,196,.9],[150,170,1.1],[250,190,.8],[318,118,1.2],[392,190,.9],[470,206,1],[540,160,1.1],[630,216,.9],[710,252,1]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-52q26 26 20 48 12-6 12-20 18 34-6 50h-52q-26-22-4-52 4 14 12 16-4-26 18-42z" fill="#ff5b35"/><path d="M0-22q14 16 10 30 8 14-4 18h-12q-14-8-4-24 6-8 10-24z" fill="#ffe3a0"/></g>`).join('')}</g><path d="M0 306q190-26 380-4t380-10v108H0z" fill="#2e3f36"/><path d="M0 350q190-14 380 0t380-6v56H0z" fill="#25332d"/><g fill="#f6e3cf" opacity=".85">${Array.from({length:34},(_,i)=>`<rect x="${(i*113)%760}" y="${(i*71)%330}" width="7" height="4" transform="rotate(${i*37%90} ${(i*113)%760} ${(i*71)%330})"/>`).join('')}</g>`+fam(420,376,S.c,1.35,5)+boom('휘이잉',640,150,.8,6,'#a8dcff'),
 hero:()=>`<rect class="no" x="-300" y="-400" width="1360" height="1040" fill="#243a9c"/><rect class="no" x="-300" y="-400" width="1360" height="1040" fill="url(#ht)" opacity=".22"/><g transform="translate(0 226)"><rect x="40" y="-22" width="236" height="206" fill="#18204a"/><svg x="40" y="-22" width="236" height="206" viewBox="0 130 330 288"><rect class="no flash" y="100" width="330" height="330" fill="#fff6c9"/>${flats(10,96,150,'#3a56a5')+flats(118,86,96,'#4b68bd')+flats(216,104,176,'#3a56a5')+rain}</svg><path class="no" d="M158-22v206M40 70h236" stroke="${INK}" stroke-width="10"/><path d="M28 182h260v16H28z" fill="#6f8fe0"/><path d="M-300 354h1360v70H-300z" fill="#18204a"/><rect x="506" y="138" width="216" height="222" rx="4" fill="#8a5428"/><path d="M520 152h188v54H520zM520 296h188v54H520z" fill="#b5783f"/><circle cx="614" cy="180" r="8" fill="#ffd93b"/><circle cx="614" cy="324" r="8" fill="#ffd93b"/><path d="M500 238h198l24 50H474z" fill="${INK}"/><path d="M536 266l14-18 40 4-8 20z" fill="#a8dcff"/><g class="beam"><path class="no" d="M392 250L790 60v330H540z" fill="#ffe873" opacity=".5"/></g><g transform="translate(612 230) rotate(-16)"><rect width="52" height="21" rx="4" fill="#ff5b35"/><path d="M50-5h20v31H50z" fill="#fff8e3"/></g><path d="M474 270h248v32H474z" fill="#d99a4e"/><circle cx="598" cy="286" r="8" fill="#ffd93b"/>`+fam(290,376,'#ff5b35',1.7,5)+`<rect x="368" y="216" width="25" height="42" rx="5" fill="#fff"/><circle cx="393" cy="234" r="8" fill="#ffd93b"/>${boom('팟!',636,58,1.1,8)}</g>`,
 lamp:()=>`<rect width="760" height="400" fill="#ffe7a3"/><rect x="60" y="70" width="190" height="150" fill="#3a56a5" stroke="#14110f" stroke-width="8"/><path d="M155 70v150M60 145h190" stroke="#14110f" stroke-width="7"/><rect x="560" y="190" width="150" height="170" fill="#b5783f"/><path d="M572 204h126v62H572zM572 280h126v62H572z" fill="#d99a4e"/><circle cx="635" cy="235" r="7" fill="#ffd93b"/><circle cx="635" cy="311" r="7" fill="#ffd93b"/><path d="M380 0v46" stroke="#14110f" stroke-width="6"/><path d="M330 88q50-84 100 0z" fill="#ff5b35"/><circle cx="380" cy="92" r="13" fill="#fff8e3"/><path d="M0 356h760v44H0z" fill="#d99a4e"/>`+fam(330,372,S.c,1.35)+(S.fs?.on?boom('팟!',520,110,1.1,8):''),
 road:()=>sky('#3f66c4','#a8dcff')+cloud+flats(0,110,170,'#6f8fe0')+flats(640,120,190,'#6f8fe0')+`<path d="M420 320q90-110 340-130v50q-190 10-250 90z" fill="#ffe9a8"/><path d="M60 190h300v150H60z" fill="#8f9ec4"/><path d="M96 340v-70q114-90 228 0v70z" fill="#18204a"/><path d="M130 180h160v30H130z" fill="#f4d35e"/><text x="210" y="202" text-anchor="middle" font-size="20" font-weight="700" fill="#14110f">지하차도</text><path d="M0 318q95-16 190 0t190 0 190 0 190-4v86H0z" fill="#2f7fd1"/><path d="M0 346q95-12 190 0t190 0 190 0 190-4" stroke="#d5f0ff" stroke-width="4" fill="none"/>`+fam(480,356,S.c,1.1,6)+rain+boom('쏴아아',640,118,.9,7,'#a8dcff'),
 rest:()=>sky('#495676','#c3c9d4')+flats(30,105,180,'#747c96')+flats(620,100,155,'#747c96')+`<path fill="#404961" d="M0 315h760v85H0z"/>`+fam(380,363,S.c,1.25,0),
 dawn:()=>sky('#ed8562','#ffdf95')+`<g class="sunup" fill="#fff4bf"><circle cx="560" cy="202" r="66"/><path d="M560 115V79M464 202H423M652 202H698M495 138L468 111M625 138L653 110" fill="none" stroke="#fff4bf" stroke-width="10" stroke-linecap="round"/></g>`+flats(20,96,170,'#b9806b')+flats(130,74,120,'#c9937c')+flats(640,110,190,'#b9806b')+`<path d="M0 290q190-24 380 0t380-6v120H0z" fill="#7cc25a"/><path d="M0 338q190-16 380 2t380-6v70H0z" fill="#2f9b4a"/>`+fam(380,372,S.c,1.35,3),
 team:()=>`<rect width="760" height="400" fill="#ffd93b"/><path d="M0 330h760v70H0z" fill="#f5b324"/>`+fam(380,366,S.c,1.6,0)};
const P={
helmet:'<path d="M6 40q0-30 26-30t26 30z" fill="#f4d35e"/><path d="M44 14q14 8 14 26H46z" fill="#c99b2b"/><path d="M26 11h12v29H26z" fill="#fff6dc"/><path d="M2 40h60v8H2z" fill="#e0a93b"/><path d="M14 48q4 11 18 11t18-11" fill="none" stroke="#24454f" stroke-width="3"/>',
glasses:'<path d="M4 26l8-12M60 26l-8-12" stroke="#24454f" stroke-width="4"/><circle cx="18" cy="34" r="13" fill="#cfe9ee" stroke="#24454f" stroke-width="5"/><circle cx="46" cy="34" r="13" fill="#cfe9ee" stroke="#24454f" stroke-width="5"/><path d="M12 32l7-7M40 32l7-7" stroke="#fff" stroke-width="3"/>',
baby:'<path d="M25 4h12l3 10H22z" fill="#e2ad86"/><path d="M17 14h28v8H17z" fill="#5487b8"/><path d="M15 22h32v31q0 7-7 7H22q-7 0-7-7z" fill="#fff"/><path d="M15 36h32v17q0 7-7 7H22q-7 0-7-7z" fill="#fff0cf"/><path d="M36 28h8M38 36h6M36 44h8" stroke="#8a9c98" stroke-width="3"/>',
pet:'<path d="M10 14h44v42q0 4-4 4H14q-4 0-4-4z" fill="#c78f55"/><path d="M10 8h44v9H10z" fill="#8a5a2c"/><path d="M46 17h8v39q0 4-4 4h-4z" fill="#8a5a2c" opacity=".35"/><g fill="#fff"><ellipse cx="32" cy="44" rx="9" ry="7"/><circle cx="21" cy="35" r="4"/><circle cx="28" cy="29" r="4"/><circle cx="36" cy="29" r="4"/><circle cx="43" cy="35" r="4"/></g>',
pad:'<rect x="8" y="14" width="48" height="40" rx="6" fill="#c65d86"/><path d="M8 20q0-6 6-6h36q6 0 6 6v6H8z" fill="#97406a"/><rect x="24" y="28" width="16" height="22" rx="8" fill="#fff"/><path d="M20 36h24v6H20z" fill="#fff"/>',
water:'<path d="M26 4h12v8H26z" fill="#2f7fb0"/><path d="M24 12h16q8 6 8 14v28q0 6-6 6H22q-6 0-6-6V26q0-8 8-14z" fill="#8fd3da"/><path d="M16 30h32v14H16z" fill="#fff"/><path d="M40 12q8 6 8 14v28q0 6-6 6h-4V12z" fill="#2f7fb0" opacity=".3"/>',
food:'<ellipse cx="32" cy="12" rx="21" ry="6" fill="#dfe7e4"/><path d="M11 12v40q0 7 21 7t21-7V12q-4 6-21 6t-21-6z" fill="#b9c7c3"/><path d="M11 24q21 9 42 0v22q-21 9-42 0z" fill="#d8482a"/><circle cx="32" cy="39" r="8" fill="#ffe3a0"/>',
meds:'<path d="M22 6h20v10H22z" fill="#f2efe2"/><path d="M17 16h30v40q0 4-4 4H21q-4 0-4-4z" fill="#e58a2f"/><path d="M17 28h30v18H17z" fill="#fff"/><path d="M29 31h6v4h4v5h-4v4h-6v-4h-4v-5h4z" fill="#c23b22"/>',
hygiene:'<path d="M6 22h52v32q0 5-5 5H11q-5 0-5-5z" fill="#5aa7c4"/><path d="M6 22h52v9H6z" fill="#3b86a5"/><path d="M22 24q2-18 12-16 12-4 10 16z" fill="#fff"/><path d="M16 40h32v10H16z" fill="#fff" opacity=".8"/>',
tool:'<path d="M12 34h40q6 0 6 8t-6 8H12q-6 0-6-8t6-8z" fill="#c23b22"/><path d="M14 34L8 10l8-3 10 27zM44 34l6-26 7 4-5 22z" fill="#9fb0ad"/><path d="M30 34V8h7v26z" fill="#c8d3d0"/><circle cx="14" cy="42" r="3" fill="#f2efe2"/><circle cx="50" cy="42" r="3" fill="#f2efe2"/>',
candle:'<path d="M32 4q9 11 0 17-9-6 0-17z" fill="#ff9d3c"/><path d="M32 20v8" stroke="#12302f" stroke-width="3"/><path d="M23 27h18v28H23z" fill="#fff6dc"/><path d="M36 27h5v28h-5z" fill="#dccfa6"/><path d="M12 53h40l-5 7H17z" fill="#8a9c98"/>',
light:'<path d="M4 25h34v14H4z" fill="#d8482a"/><path d="M38 25l12-8v30l-12-8z" fill="#8f2408"/><path d="M50 17h6v30h-6z" fill="#ffe9ae"/><path d="M16 22h10v4H16z" fill="#12302f"/><path d="M4 34h34v5H4z" fill="#12302f" opacity=".2"/>',
radio:'<path d="M14 18L46 3" stroke="#6d7f7b" stroke-width="3"/><rect x="5" y="17" width="54" height="40" rx="6" fill="#7a5f45"/><circle cx="22" cy="38" r="12" fill="#f2efe2"/><circle cx="22" cy="38" r="5" fill="#7a5f45"/><path d="M39 25h15v8H39z" fill="#ffe3a0"/><circle cx="42" cy="46" r="4" fill="#f2efe2"/><circle cx="53" cy="46" r="4" fill="#f2efe2"/>',
battery:'<g><path d="M16 9h8v5h-8z" fill="#8a9c98"/><path d="M11 13h18v44H11z" fill="#24454f"/><path d="M11 13h18v13H11z" fill="#e0a93b"/></g><path d="M40 9h8v5h-8z" fill="#8a9c98"/><path d="M35 13h18v44H35z" fill="#24454f"/><path d="M35 13h18v13H35z" fill="#e0a93b"/>',
aid:'<path d="M23 15V8h18v7" fill="none" stroke="#6d7f7b" stroke-width="5"/><rect x="4" y="15" width="56" height="42" rx="6" fill="#fff"/><path d="M4 45h56v6q0 6-6 6H10q-6 0-6-6z" fill="#c9d6d2"/><path d="M27 22h10v9h9v10h-9v9H27v-9h-9V31h9z" fill="#d8482a"/>',
album:'<path d="M10 6h42q4 0 4 4v46H14q-6 0-6-6V8z" fill="#7b4b6b"/><path d="M8 50q0-6 6-6h42v12H14q-6 0-6-6z" fill="#f2efe2"/><path d="M19 13h26v23H19z" fill="#f2efe2"/><circle cx="27" cy="22" r="4" fill="#d8482a"/><circle cx="37" cy="22" r="4" fill="#3f9d7c"/><path d="M21 34q6-9 12 0 6-9 10 0z" fill="#24454f"/>',
game:'<rect x="2" y="17" width="60" height="31" rx="12" fill="#24454f"/><path d="M17 21h30v23H17z" fill="#8fd3da"/><path d="M19 40l7-9 6 6 6-10 7 13z" fill="#3f9d7c"/><path d="M8 27v10M4 32h9" stroke="#f2efe2" stroke-width="3"/><circle cx="54" cy="29" r="3" fill="#d8482a"/><circle cx="54" cy="37" r="3" fill="#e0a93b"/>',
power:'<rect x="15" y="8" width="34" height="50" rx="7" fill="#f2efe2"/><path d="M40 8h2q7 0 7 7v36q0 7-7 7h-2z" fill="#c9d6d2"/><path d="M34 19L23 36h8l-3 13 12-18h-8z" fill="#e58a2f"/>',
clothes:'<path d="M22 8q10 9 20 0l17 11-7 13-7-4v31H19V28l-7 4-7-13z" fill="#4f8f7a"/><path d="M45 28v31h-8V12l5-4z" fill="#12302f" opacity=".18"/>',
blanket:'<rect x="6" y="16" width="52" height="38" rx="6" fill="#c8d3d0"/><path d="M10 28l14-9 9 11 13-10 10 9M9 42l12-8 12 9 12-8 11 8" stroke="#fff" stroke-width="3" fill="none"/><path d="M28 16h9v38h-9z" fill="#d8482a"/>',
docs:'<rect x="4" y="14" width="56" height="38" rx="5" fill="#fff"/><path d="M4 19q0-5 5-5h46q5 0 5 5v4H4z" fill="#2f7fb0"/><circle cx="18" cy="34" r="6" fill="#f3c7a2"/><path d="M8 48q10-13 20 0z" fill="#24454f"/><path d="M34 31h20M34 39h20M34 46h12" stroke="#8a9c98" stroke-width="3"/>',
cash:'<path d="M9 13h50v28H9z" fill="#3f7f5f"/><path d="M4 21h50v28H4z" fill="#6fb58f"/><circle cx="29" cy="35" r="9" fill="#dff0e4"/><path d="M8 25h7M43 45h7" stroke="#dff0e4" stroke-width="3"/>',
laptop:'<path d="M11 11h42v32H11z" fill="#24454f"/><path d="M15 15h34v24H15z" fill="#8fd3da"/><path d="M3 45h58l-4 9H7z" fill="#9fb0ad"/>',
raincoat:'<path d="M22 14Q32-2 42 14l14 14-7 9-5-4v27H20V33l-5 4-7-9z" fill="#f4d35e"/><path d="M25 16q7-10 14 0-7 9-14 0z" fill="#a8801c"/><path d="M32 22v38" stroke="#a8801c" stroke-width="3"/>',
gloves:'<path d="M12 58V34L5 23q3-6 9 2V11q4-5 7 0V9q4-5 7 0v3q4-4 6 1v45z" fill="#d8482a"/><path d="M12 48h22v10H12z" fill="#f2efe2"/><path d="M38 58V22q4-6 8-1 5-4 7 2 5-2 6 4v31z" fill="#b13a20"/><path d="M38 48h21v10H38z" fill="#dcd6c2"/>',
mask:'<path d="M4 25q8-4 10 2M60 25q-8-4-10 2M4 40q6 6 12 2M60 40q-6 6-12 2" fill="none" stroke="#8a9c98" stroke-width="3"/><path d="M12 22q20-13 40 0v18q-20 20-40 0z" fill="#fff"/><path d="M16 30q16-6 32 0M16 38q16 6 32 0" stroke="#a9c6be" stroke-width="3" fill="none"/>',
whistle:'<path d="M26 20h34v13H44a16 16 0 1 1-18-13z" fill="#e58a2f"/><circle cx="28" cy="37" r="8" fill="#8a4a10"/><path d="M14 25Q4 14 14 6" fill="none" stroke="#24454f" stroke-width="4"/>',
rope:'<ellipse cx="32" cy="34" rx="25" ry="22" fill="none" stroke="#c79f5f" stroke-width="9"/><ellipse cx="32" cy="34" rx="13" ry="11" fill="none" stroke="#a07b45" stroke-width="7"/><path d="M50 48l9 10" stroke="#c79f5f" stroke-width="8" stroke-linecap="round"/>',
toilet:'<rect x="9" y="12" width="46" height="46" rx="5" fill="#5487b8"/><path d="M9 12h46v11H9z" fill="#2c6468"/><path d="M21 30h22v6H21zM23 36h18q0 13-9 13t-9-13z" fill="#fff"/>'};
Object.assign(P,{smoke:'<path d="M12 22q0-14 20-14t20 14v10q0 18-20 18T12 32z" fill="#5d6e80"/><path d="M17 20q0-7 15-7t15 7v6H17z" fill="#cfe9ee"/><circle cx="32" cy="42" r="10" fill="#24454f"/><circle cx="32" cy="42" r="5" fill="#e0a93b"/><path d="M12 24H4M52 24h8" stroke="#24454f" stroke-width="4"/>',
shoes:'<path d="M6 46V20h16l4 12 22 6q10 3 10 14H6z" fill="#8a5a35"/><path d="M4 50h55v8H4z" fill="#24454f"/><path d="M22 22l-6 4M25 29l-7 4M31 34l-5 6" stroke="#ffe3a0" stroke-width="3" stroke-linecap="round"/><path d="M6 20h16v7H6z" fill="#d8482a"/>',
tent:'<path d="M32 10L4 54h56z" fill="#3f9d7c"/><path d="M32 10l28 44H42z" fill="#2c6f58"/><path d="M32 22L20 54h24z" fill="#12302f"/><path d="M32 22L20 54h10z" fill="#ffe3a0"/><path d="M32 4v8" stroke="#24454f" stroke-width="3"/>',
goggle:'<path d="M2 30h60" stroke="#24454f" stroke-width="5"/><path d="M8 22h20q4 0 4 6v6q0 10-12 10T6 34v-6q0-6 2-6zM36 22h20q2 0 2 6v6q0 10-14 10T32 34v-6q0-6 4-6z" fill="#2f7fb0"/><path d="M12 27h13v5q0 6-6 6t-7-6zM39 27h13v5q0 6-7 6t-6-6z" fill="#8fd3da"/>',
tumbler:'<path d="M18 14h28l-4 44H22z" fill="#c65d86"/><path d="M16 8h32v8H16z" fill="#24454f"/><path d="M20 30h24l-1 10H21z" fill="#fff" opacity=".6"/><path d="M38 14h8l-4 44h-7z" fill="#12302f" opacity=".2"/>',
choco:'<path d="M12 12h40v46H12z" fill="#6b3f2a"/><path d="M12 34h40v24H12z" fill="#d8482a"/><path d="M12 32l6 5 7-5 7 5 7-5 7 5 6-5v6H12z" fill="#dfe7e4"/><path d="M25 12v18M39 12v18M12 22h40" stroke="#4a2a1b" stroke-width="3"/>',
tears:'<path d="M22 26h20v28q0 4-4 4H26q-4 0-4-4z" fill="#dff3f5"/><path d="M26 26l3-14h6l3 14z" fill="#3b86a5"/><path d="M22 38h20v11H22z" fill="#3b86a5"/><path d="M50 14q7 9 0 13-7-4 0-13z" fill="#5fb7d4"/>',
pain:'<rect x="8" y="16" width="48" height="36" rx="4" fill="#fff"/><path d="M8 16h48v11H8z" fill="#d8482a"/><circle cx="21" cy="39" r="6" fill="#ffd9cc" stroke="#d8482a" stroke-width="2"/><circle cx="43" cy="39" r="6" fill="#ffd9cc" stroke="#d8482a" stroke-width="2"/><path d="M17 39h8M39 39h8" stroke="#d8482a" stroke-width="2"/>',
thermo:'<path d="M10 46L38 18l10 10-28 28q-6 4-10 0t0-10z" fill="#f2efe2"/><path d="M38 18l12-10 6 6-8 14z" fill="#3f9d7c"/><path d="M20 40l12-12 6 6-12 12z" fill="#24454f"/><path d="M24 40l8-8" stroke="#9fe0cf" stroke-width="3"/>',
paper:'<path d="M14 16h34v36H14z" fill="#fff"/><ellipse cx="48" cy="34" rx="9" ry="18" fill="#e6ebe8"/><ellipse cx="48" cy="34" rx="3" ry="7" fill="#a07b45"/><path d="M14 16q-8 2-8 18v22l6-3 6 3V34z" fill="#eef3f0"/>',
ramen:'<path d="M12 10h40v48H12z" fill="#d8482a"/><path d="M12 10h40v6H12zM12 52h40v6H12z" fill="#f4d35e"/><circle cx="32" cy="35" r="12" fill="#fff6dc"/><path d="M23 33q4-5 9 0t9 0M23 38q4-5 9 0t9 0" stroke="#e58a2f" stroke-width="3" fill="none"/>',
drink:'<path d="M20 12h24l3 6v34l-3 6H20l-3-6V18z" fill="#3b86a5"/><path d="M20 12h24v5H20z" fill="#c9d6d2"/><path d="M36 22L25 37h7l-3 12 12-16h-8z" fill="#f4d35e"/>',
stove:'<path d="M14 54h36v5H14z" fill="#24454f"/><rect x="16" y="14" width="32" height="40" rx="5" fill="#8a9c98"/><rect x="21" y="24" width="22" height="22" fill="#4a2320"/><path d="M32 27q9 9 5 17H26q-4-8 6-17z" fill="#ff5b35"/><path d="M22 14q0-10 10-10t10 10" stroke="#24454f" stroke-width="4" fill="none"/>',
speaker:'<rect x="4" y="20" width="56" height="28" rx="14" fill="#24454f"/><circle cx="20" cy="34" r="9" fill="#5487b8"/><circle cx="44" cy="34" r="9" fill="#5487b8"/><circle cx="20" cy="34" r="3" fill="#12302f"/><circle cx="44" cy="34" r="3" fill="#12302f"/>',
ext:'<path d="M20 24q0-8 12-8t12 8v30q0 4-4 4H24q-4 0-4-4z" fill="#d8482a"/><path d="M20 36h24v10H20z" fill="#fff"/><path d="M27 8h10v9H27z" fill="#24454f"/><path d="M36 10h16M28 12q-14 2-14 20" stroke="#24454f" stroke-width="4" fill="none"/>',
kit:'<rect x="4" y="24" width="56" height="32" rx="4" fill="#e0a93b"/><path d="M4 38h56" stroke="#8a4a10" stroke-width="3"/><path d="M22 24v-9h20v9" stroke="#24454f" stroke-width="5" fill="none"/><path d="M26 34h12v9H26z" fill="#24454f"/>'});
const spr=k=>`<svg class="spr" viewBox="-2 -2 68 68" aria-hidden="true"><ellipse class="no" cx="32" cy="61" rx="24" ry="3" fill="#14110f" opacity=".25"/>${P[k]}</svg>`;
// 배경 위에 망점을 얹는다. 표지(hero)는 제목 자리만큼 더 높다
let painter,artLoad,artRetry=0;
function loadArt(){
 if(artLoad)return;
 artLoad=import('./stage.js?v=__ART__'+(artRetry?'&retry='+artRetry:'')).then(({paint})=>{
  painter=paint;
  if(S.v==='ev')draw()
 }).catch(err=>{console.error(err);artLoad=null;artRetry++;
  if(S.v==='ev')document.querySelector('.panel')?.insertAdjacentHTML('beforeend','<button class="alt" data-a="retryArt">그림을 불러오지 못했습니다. 다시 받기</button>')})
}
function frame(){
 if(atFork())return svg('fork');
 if(!painter)return '<div class="miss" role="status">그림을 준비하고 있습니다.</div>';
 const body=painter({S,P,one,limb,boom,bagOf:i=>i?LOOK[i][3]:S.c,pack:(c,i)=>{const k=S.mem[i].lim===5?.44:.6;return bag(c,-96*(k/.6),-86*k,k)},sky,dots,flats,rain,cloud,plume,choice:S.res?EVS()[S.e].ch[S.picks[S.e]]:null});
 return `<svg class="pic" viewBox="0 0 760 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${HT}${body}</svg>`
}
const scene=k=>HT+pic[k]().replace(/<rect width="760" height="400"[^>]*\/>/,m=>m+dots());
const svg=k=>`<svg class="pic" viewBox="0 0 760 ${k==='hero'?640:400}" preserveAspectRatio="${k==='fork'?'xMidYMid slice':'xMidYMax meet'}" aria-hidden="true">${scene(k)}</svg>`;

// 앞말의 받침에 맞춰 조사를 고른다
const jo=(w,a,b)=>{if(w==='나'&&b==='가')return '내가';
 const c=w.replace(/\([^)]*\)$/,'').at(-1)||w.at(-1),n=c.charCodeAt(0)-0xAC00;return w+((n>=0&&n<11172?n%28:'013678'.includes(c))?a:b)};
// ---------- 상태 ----------
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let S={ver:11,lost:[],finds:[],v:'intro',c:'#ff5b35',who:[],n:1,cur:0,away:-1,mem:[0,1,2,3].map(()=>({lim:10,has:[],w:0,f:0})),dz:'t',room:0,hint:true,said:'',runs:[],picks:[],out:null}, H=Object.assign({n:2,have:[],w:0,dz:'t',wd:'',fd:''},get('jaenan-home',{}));H.rec??={};H.did??=[];H.nx??='';H.ms??={1:'light',2:'aid',3:'mask'};H.city??='';H.n=Math.min(4,H.n);if(!DZ[H.dz])H.dz='t';H.f??=H.have.includes('food')?3:0;
const $=q=>document.querySelector(q), app=$('#app');
const show=v=>{S.v=v;draw();scrollTo(0,0);app.focus({preventScroll:true})};
// ---------- 가족과 가방 ----------
const possess=i=>i?nm(i)+'의':'내';
const mem=()=>S.mem.slice(0,S.n), nm=i=>i?`가족 ${i}`:'나', wt=m=>kg(m.has,m.w,m.f), top=m=>m.lim+5, room=m=>top(m)-wt(m), free=m=>m.lim-wt(m);
const any=k=>mem().some(m=>m.has.includes(k)), num=k=>mem().filter(m=>m.has.includes(k)).length;
const here=k=>S.lost?.includes(k)?0:mem().filter((m,i)=>i!==S.away&&m.has.includes(k)).length; // 자리를 비운 사람의 가방은 뺀다
const sum=k=>mem().reduce((a,m)=>a+m[k],0), per=k=>sum(k)/S.n, allHas=()=>[...new Set(mem().flatMap(m=>m.has))];
const won=x=>Math.round(x*10)/10;
const roomiest=(f=()=>true)=>mem().filter(f).sort((a,b)=>free(b)-free(a))[0];
// 물건 하나를 넣는다. 사람마다 필요한 것은 없는 사람 모두에게, 함께 쓰는 것은 가장 가벼운 사람에게
function put1(k){if(EACH.has(k))mem().forEach(m=>{if(!m.has.includes(k)&&room(m)>=W[k][1])m.has.push(k)});else roomiest(m=>!m.has.includes(k))?.has.push(k)}
// 물을 1L씩 가장 여유 있는 사람에게 나눈다. hard가 참이면 멜 수 있는 무게를 5kg까지 넘긴다
function pour(total,hard){mem().forEach(m=>m.w=0);while(sum('w')<total){const m=roomiest(m=>m.w<12&&(hard?room(m):free(m))>=1);if(!m)break;m.w++}}
function packAll(keys,f,water,hard){mem().forEach(m=>{m.has=f?['food']:[];m.f=f;m.w=0});const ks=[...new Set(keys)].filter(k=>k!=='food').sort((a,b)=>W[b][1]-W[a][1]);for(const k of ks.filter(k=>EACH.has(k)))put1(k);for(const k of ks.filter(k=>!EACH.has(k))){put1(k);if(k==='light'&&S.n>2)put1(k)}pour(water,hard);S.cur=0}
const over=()=>mem().map((m,i)=>[m,i]).filter(([m])=>wt(m)>m.lim);
// 규칙: 내 가방과 AI 가방에 똑같이 적용. 물과 식량은 한 사람당 양
const init=(has,w,f)=>({water:won(w),food:has('food')?Math.round(f*2):0,batt:(has('light')?2:0)+(has('power')?2:0)+(has('battery')?3:0),body:8});
function check(m,h,log){for(const k in M){m[k]=Math.min(M[k][2]+1,Math.max(0,m[k]));if(!m[k]&&h<72&&!log.some(l=>l[0]===k))log.push([k,h])}}
// have(k): 지금 쓸 수 있는 개수. 사람마다 필요한 물건이 모자라면 체력이 한 칸 준다
// 위험한 선택이 있는 장면에서 안전한 선택은, 물건이 없고 가방이 무거워도 체력을 한 칸까지만 잃고 그 때문에 게임이 끝나지 않는다.
// 그래서 같은 상태라면 위험한 선택(-2칸)이 더 낫거나 같은 일이 없다. scripts/check_rules.js가 모든 장면을 확인한다
function step(m,have,heavy,c,ch){const b0=m.body,u=c.need||c.alt,ok=!c.alt||have(c.alt)>0,h=c.walk&&heavy,few=u&&EACH.has(u)&&have(u)>0&&have(u)<S.n;for(const k of['water','batt','body'])m[k]+=c[k]||0;if(c.food)m.food+=c.food;if(!ok)m.body+=c.nob;if(c.clr)m[c.clr]=0;if(c.set)m[c.set]=1;if(!ok&&c.noset)m[c.noset]=1;const chill=!!(c.cold&&m.wet);if(chill)m.body-=2;if(h)m.body-=1;if(few)m.body-=1;if(!c.bad&&ch.some(x=>x.bad))m.body=Math.max(m.body,b0-1,Math.min(b0,1));return{ok,heavy:h,few,chill}}
// 실전에서 고를 수 없는 까닭. 앞선 선택에 따라 나타나거나 사라지는 선택지는 'hide'
const lacks=(c,m,have)=>c.only&&!m[c.only]||c.not&&m[c.not]?'hide':c.need&&!have(c.need)?'need':c.pay&&m.batt<-c.batt?'batt':c.food<0&&m.food<-c.food?'food':'';
// 물건, 배터리, 앞선 선택과 관계없이 언제나 고를 수 있는 안전한 행동
const plainOf=ch=>ch.findIndex(c=>!c.need&&!c.bad&&!c.only&&!c.not&&!c.pay);
// 시간이 흐를 때: 물은 하루 2L를 지난 시간만큼 마신다. 식량, 배터리는 12시간마다 한 칸씩이고, 그때까지 물이나 식량이 없었으면 체력이 준다
const r2=x=>Math.round(x*100)/100, drank=(h,to)=>r2(r2(to/12)-r2(h/12)), turns=(h,to)=>Math.floor(to/12)-Math.floor(h/12);
function pass(m,h,to,log,cut){while(h<to){const q=Math.min(to,(Math.floor(h/12)+1)*12),dry=['water','food'].filter(k=>!m[k]),w=m.water,use=drank(h,q);m.water=Math.max(0,r2(w-use));if(w&&!m.water){const z=Math.round(h+w*12);if(z<END&&!log.some(l=>l[0]==='water'))log.push(['water',z])}
 if(q%12===0){m.food-=1;m.batt-=1;if(cut)for(const k of['water','food'])if(!m[k]&&dry.includes(k)&&m.body)cut[k]+=1;m.body-=dry.length}h=q;check(m,h,log);if(!m.body)return h}return null}
const score=x=>(x.out??999)*10+x.body;
const top1=log=>log.length?[...log].sort((a,b)=>a[1]-b[1])[0]:null;
// AI 가방 하나를 내 선택대로 움직인다. 내가 고른 행동에 필요한 물건이 그 가방에 없으면, 물건 없이 할 수 있는 행동으로 바꾼다.
// picks: 지금까지 내가 고른 번호. ended가 참이면 마지막 장면 뒤부터 72시간까지 계산. 내 상황 물건은 적용하지 않음
function sim(b,picks,ended){const have=k=>b.has.includes(k)?S.n:0,m=init(have,b.w,b.f/2),log=[],miss=[],w=kg(b.has,b.w,b.f/2),E=EVS(),hv=w>S.mem[0].lim;let out=null;check(m,0,log);
 for(let i=0;i<picks.length;i++){const can=c=>!lacks(c,m,have);let c=E[i].ch[picks[i]];
  if(!can(c)){if(lacks(c,m,have)==='need')miss.push(c.need);c=E[i].ch[plainOf(E[i].ch)]||E[i].ch.find(can)}
  if(!step(m,have,hv,c,E[i].ch).ok)miss.push(c.alt);check(m,TT()[i],log);if(!m.body){out=TT()[i];break}
  if(i<picks.length-1||ended){out=pass(m,TT()[i],TT()[i+1]??END,log);if(out!==null)break}}
 return{m,log,miss:[...new Set(miss)],kg:w,out}}
// 내가 중간에 멈추면 남은 장면은 물건 없이 할 수 있는 나쁘지 않은 행동으로 채운다
const rest=p=>[...p,...EVS().slice(p.length).map(e=>plainOf(e.ch))];
const runAI=()=>B.map(b=>sim(b,S.v==='end'?rest(S.picks):S.picks,S.v==='end'||!S.res));
const mine=()=>S.who;
function personal(){S.me=null;if(S.e!==4||!mine().length)return;const no=mine().filter(k=>!any(k)),yes=mine().filter(any);for(const k of yes)if(!S.used.includes(k))S.used.push(k);S.m.body-=no.length;check(S.m,S.h,S.log);if(!S.m.body)S.ending='개인 준비물';S.me={no,yes}}
// 가족이 둘 이상이면 한 장면에서, 함께 쓰는 물건을 가장 많이 든 사람이 자리를 비운다
const gone=()=>S.away<0?[]:S.mem[S.away].has.filter(k=>!S.lost.includes(k)&&!EACH.has(k)&&!(k in J)&&!here(k));
function leave(){S.away=-1;if(S.n<2||S.e!==DZ[S.dz].away)return;const c=mem().map(m=>m.has.filter(k=>!EACH.has(k)).length);S.away=c.indexOf(Math.max(...c))}
// ---------- 오늘 우리 동네 예보 ----------
const CITY={서울:[37.57,126.98],인천:[37.46,126.71],경기:[37.26,127.03],강원:[37.88,127.73],'강원 동해안':[37.75,128.9],충북:[36.64,127.49],충남:[36.6,126.66],대전:[36.35,127.38],세종:[36.48,127.29],전북:[35.82,127.11],전남:[34.81,126.39],광주:[35.16,126.85],경북:[36.57,128.73],대구:[35.87,128.6],경남:[35.23,128.68],울산:[35.54,129.31],부산:[35.18,129.08],제주:[33.5,126.53]};
let wx=null;
async function forecast(){const c=CITY[H.city];if(!c)return;const city=H.city;wx={city,st:'load'};const stop=new AbortController(),tm=setTimeout(()=>stop.abort(),7000);
 try{const q=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c[0]}&longitude=${c[1]}&daily=precipitation_sum,wind_gusts_10m_max,relative_humidity_2m_min&wind_speed_unit=ms&timezone=Asia%2FSeoul&forecast_days=2`,{signal:stop.signal});if(!q.ok)throw 0;const d=(await q.json()).daily,rain=Math.max(...d.precipitation_sum),wind=Math.max(...d.wind_gusts_10m_max),hum=Math.min(...d.relative_humidity_2m_min);if(![rain,wind,hum].every(Number.isFinite))throw 0;
  // 연습할 재난을 권하는 간단한 기준. 기상청 특보 기준이 아니다
  const [k,say]=rain>=30?['t','비가 많이 옵니다. 태풍·호우부터 연습해 보세요.']:wind>=20?['t','바람이 셉니다. 태풍·호우부터 연습해 보세요.']:hum<=40&&rain<1?['f',`비 소식이 없고 습도가 ${Math.round(hum)}%까지 내려갑니다. 산불부터 연습해 보세요.`]:['q','큰비나 강풍 예보는 없습니다. 예고 없이 오는 지진을 연습해 보세요.'];
  if(H.city===city)wx={city,st:'ok',k,say,n:`비 ${Math.round(rain)}mm, 순간 바람 초속 ${Math.round(wind)}m, 가장 낮은 습도 ${Math.round(hum)}%`}}
 catch{if(H.city===city)wx={city,st:'no'}}finally{clearTimeout(tm)}
 if(S.v==='pick')keep()}
const wxbox=()=>`<div class="wx"><label for="city">우리 동네</label><select id="city"><option value="">고르기</option>${Object.keys(CITY).map(c=>`<option ${c===H.city?'selected':''}>${c}</option>`).join('')}</select><p role="status">${!H.city?'예보를 보고 먼저 연습할 재난을 알려 드립니다.':!wx||wx.st==='load'?'예보를 받고 있습니다.':wx.st==='no'?'지금은 예보를 받지 못했습니다. 재난을 직접 골라 주세요.':`<b>${wx.say}</b><br>오늘과 내일 ${wx.city}: ${wx.n}`}</p>${wx?.st==='ok'?'<p class="note">예보: <a href="https://open-meteo.com/">Open-Meteo</a>. 특보가 아닙니다. 위험할 때는 <a href="https://www.weather.go.kr/w/index.do">기상청</a>을 확인하세요.</p>':''}</div>`;
// ---------- 집에서 진짜로 찾아오기 ----------
// 재난마다 두 장면에서 가방에 든 물건을 집에서 실제로 찾아오게 한다. 찾으면 시간과 관계없이 체력 +1, 못 찾으면 이번 판에서 쓸 수 없다 (게임 규칙)
const DRILL={t:{2:['light','정전입니다. 손전등이 어디 있는지 아나요?'],6:['aid','가족이 다쳤습니다. 약이 든 상자는 어디 있나요?']},q:{0:['furniture','자는 곳으로 넘어질 가구가 있나요?'],8:['power','휴대폰이 꺼지려 합니다. 보조배터리는 어디 있나요?']},f:{2:['mask','연기가 들어옵니다. 마스크는 어디에 두었나요?'],6:['light','한밤중에 나가야 합니다. 손전등은 어디 있나요?']}};
const took=s=>s<60?`${s}초`:`${Math.floor(s/60)}분${s%60?` ${s%60}초`:''}`, spent=()=>Math.max(1,Math.round(((S.fs.t1||Date.now())-S.fs.t0)/1000)), clock=()=>{const s=spent();return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')}, md=s=>`${+s.slice(5,7)}월 ${+s.slice(8)}일`, today=()=>day(0);
const rec=k=>H.rec[k]||[], last=k=>rec(k).at(-1);
function ask(){const q=DRILL[S.dz]?.[S.e];S.q=q&&!S.out0&&q[0]!==S.had&&(q[0]==='furniture'||here(q[0]))?q[0]:null;S.fr='';S.lit=false;spot=[innerWidth*.35,170]}
// 진짜 손전등을 앞 카메라에 비추면 만화 속 방에 불이 켜진다. 영상은 이 휴대폰 안에서 밝기만 재고, 저장하거나 보내지 않는다
let cam=null;
const camOff=()=>{if(cam){clearInterval(cam.t);clearTimeout(cam.timeout);cam.s?.getTracks().forEach(x=>x.stop());cam=null}};
// 하얗게 넘친 점의 비율. 손전등이 렌즈를 비추면 갑자기 커진다
const glare=d=>{let n=0;for(let i=0;i<d.length;i+=4)if(d[i]*.3+d[i+1]*.59+d[i+2]*.11>232)n++;return n/(d.length/4)};
function blackout(){
 camOff();S.fs.t0=Date.now();show('find')
}
async function camOn(){
 camOff();
 if($('#retryCam'))$('#retryCam').hidden=true;
 const dim=S.v==='dim',me=cam={view:S.v,n:0,base:[],hit:0};
 const say=text=>{const m=$('#cm');if(m)m.textContent=text};
 const fail=()=>{if(cam===me){camOff();if(dim)S.fs.denied=true;say(dim?'카메라 없이 아래 버튼으로 시작하세요.':'카메라를 쓸 수 없습니다. 아래 버튼으로 불을 켜세요.')}};
 me.timeout=setTimeout(()=>{
  if(cam!==me)return;
  if(dim)return fail();
  camOff();say('30초가 지나 카메라를 껐습니다.');
  $('#retryCam').hidden=false;
 },30000);
 try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:320},height:{ideal:240}},audio:false});if(cam!==me){s.getTracks().forEach(x=>x.stop());return}me.s=s;
  s.getVideoTracks()[0]?.addEventListener('ended',fail,{once:true});
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=s;await v.play();if(cam!==me)return;
  const c=document.createElement('canvas');c.width=48;c.height=36;const g=c.getContext('2d',{willReadFrequently:true});say(dim?'불을 켠 채로 잠시 기다려 주세요.':'잠시 후 손전등을 비춰 주세요.');
  me.t=setInterval(()=>{if(cam!==me)return;
   if(S.v!==me.view||document.hidden)return camOff();
   if(v.readyState<2)return;
   g.drawImage(v,0,0,48,36);
   const pixels=g.getImageData(0,0,48,36).data;
   let b=0;
   if(dim){
    for(let i=0;i<pixels.length;i+=4)b+=pixels[i]*.3+pixels[i+1]*.59+pixels[i+2]*.11;
    b/=pixels.length/4;
   }else b=glare(pixels);
   if(++me.n<=4)return;
   if(me.base.length<6){
    me.base.push(b);
    if(me.base.length===6){
     me.ref=[...me.base].sort((a,b)=>a-b)[2];
     if(dim&&me.ref<25){camOff();say('이미 어둡습니다. 아래 버튼으로 시작하세요.');return}
     say(dim?'이제 방의 불을 꺼 보세요.':'손전등을 앞 카메라에 비춰 주세요.');
    }
    return;
   }
   if(dim){
    me.hit=b<me.ref*.55?me.hit+1:0;
    if(me.hit>=5)blackout();
    else if(me.n===85)say('방이 계속 밝으면 버튼으로 시작하세요.');
    return;
   }
   const up=b-me.ref,x=Math.max(0,Math.min(1,up/.05));$('#shine').style.setProperty('--r',`${Math.round(x*46)}%`);
   me.hit=x>=1?me.hit+1:0;if(me.n===110)$('#cm').textContent='아직 어둡습니다. 손전등을 카메라 바로 앞까지 가져와 보세요.';if(me.hit>=3)shone()},100)}catch{fail()}}
function shone(){camOff();if(S.fs.on)return;const f=S.fs;f.on=1;keep();navigator.vibrate?.(80);setTimeout(()=>{if(S.v==='shine'&&S.fs===f)found(true)},2300)}
addEventListener('pagehide',camOff);document.addEventListener('visibilitychange',()=>{if(document.hidden&&cam){camOff();if($('#retryCam'))$('#retryCam').hidden=false;const m=$('#cm');if(m)m.textContent='카메라를 껐습니다. 아래 버튼을 눌러 이어 가세요.'}});
function find(k,back,who=0){S.fs={k,back,who,t0:Date.now()};show('find')}
// 가족에게 보내는 임무 링크. 주소에는 물건과 순서만 들어가고 이름이나 기록은 보내지 않는다
const SITE=document.querySelector('link[rel=canonical]')?.href||'https://freshborn-sol.github.io/first-disaster/', TASK=['light','aid','mask','power','radio','whistle','meds','cash','docs','blanket'];
async function send(text,url=''){if(navigator.share)try{await navigator.share(url?{text,url}:{text});return '보냈습니다.'}catch(e){if(e.name==='AbortError')return ''}
 const all=url?text+'\n'+url:text;try{await navigator.clipboard.writeText(all);return '복사했습니다. 가족 대화방에 붙여 넣으세요.'}catch{return `이 글을 복사해 보내 주세요: ${all}`}}
const task=(k,i)=>send(`[재난 훈련] ${nm(i)}, 진짜 ${jo(NAME(k),'을','를')} 찾아오세요. 뛰지 말고 천천히 찾아보세요.`,`${SITE}#find=${k}&who=${i}`);
const holder=k=>{const i=mem().findIndex(m=>m.has.includes(k));return i>0?i:1};
function found(ok){if(S.fs.training)put(trainingSlot,null);const {k,back}=S.fs,s=ok?spent():null,was=rec(k).filter(x=>x.s).at(-1);H.rec[k]=[...rec(k),{s,d:new Date().toLocaleDateString('sv')}].slice(-5);H.nx=day(30);if(ok&&k in I&&!H.have.includes(k))H.have.push(k);put('jaenan-home',H);
 const cmp=ok&&was?s<was.s?` 지난번보다 ${took(was.s-s)} 빨라졌습니다.`:s>was.s?` 지난번에는 ${took(was.s)} 걸렸습니다.`:'':'';
 if(back==='ev'){let e='';if(!ok){S.lost.push(k);e=' 이번 판에서는 쓸 수 없습니다.'}else{S.m.body+=1;e=' 체력 +1칸.'}check(S.m,S.h,S.log);S.finds.push([k,s]);S.q=null;S.fr=(ok?`우리 집 ${jo(NAME(k),'을','를')} ${took(s)} 만에 찾았습니다.${cmp}`:`${jo(NAME(k),'을','를')} 찾지 못했습니다.`)+e}
 else if(back==='mission')S.ms.s=s,S.ms.done=1;
 else if(back==='intro')S.dn={k,s,cmp};
 else{if(back==='end')S.finds.push([k,s]);S.fh=ok?`${jo(NAME(k),'을','를')} ${took(s)} 만에 찾았습니다.${cmp}`:`${jo(NAME(k),'을','를')} 찾지 못했습니다. 찾으면 가방 가까이에 두세요.`}
 S.fs=null;if(back==='ev'&&!S.m.body){S.out=S.h;S.runs.push({n:bagName(),dz:S.dz,out:S.h,body:0});show('end')}else show(back==='intro'?'done':back)}
setInterval(()=>{const x=$('#tm');if(x&&S.fs)x.textContent=clock()},500);
function start(k){if(S.want){S.want=null;history.replaceState(null,'',location.pathname+location.search)}S.undo=null;S.dz=k;S.secureFirst=false;S.furniture=null;S.losses=[];S.dry={water:0,food:0};S.handled=[];S.picks=[];S.out=null;S.away=-1;S.lost=[];S.finds=[];S.out0=false;S.q=null;S.fr='';S.lit=false;S.m=init(any,per('w'),per('f'));S.h=0;S.e=0;S.log=[];S.used=[];S.lack=[];S.split=[];S.few=[];S.res=null;S.me=null;if(S.boost){const [k,s]=S.boost;S.m.body+=1;S.finds.push([k,s]);S.fr=`우리 집 ${jo(NAME(k),'을','를')} ${took(s)} 만에 찾아 체력 1칸을 더 갖고 시작합니다.`;S.had=k;S.boost=null}else S.had='';check(S.m,0,S.log);if(k==='q')ask();show('ev')}
// 챙긴 물건이 막아 준 손해. 고르기 전 상태의 복사본에서, 물건 없이 하는 안전한 선택(대신 쓸 물건이면 그 물건이 없을 때의 같은 선택)을 같은 규칙으로 계산해 실제 선택과 비교한다
function kept(c,ch,b,ok){const u=c.need||(ok&&c.alt);if(!u||c.bad||['thermo','goggle'].includes(u))return ''; // 체온계와 수경은 규칙으로는 이득이지만 이유를 설명할 수 없어 적지 않는다

 const plain=c.need?ch[plainOf(ch)]:c;if(!plain)return '';
 const run=(x,have)=>{const m={...b};step(m,have,false,x,ch);return m},mine=run(c,here),none=run(plain,k=>k===u?0:here(k));
 const cut=(m,k)=>Math.max(0,b[k]-Math.max(0,m[k])),saved=['water','food','batt','body'].map(k=>[k,cut(none,k)-cut(mine,k)]).filter(([,v])=>v>0);if(!saved.length)return '';
 const [k,v]=saved[0],w=`${M[k][0]} ${won(v)}${M[k][1]}`;return `${NAME(u)} 덕분에 ${w}${k==='water'?'를':jo(M[k][1],'을','를').slice(M[k][1].length)} ${k==='body'?'지켰습니다':'아꼈습니다'}.`}
function act(i){const e=EVS()[S.e],c=e.ch[i],b={...S.m},ov=over().filter(([,i])=>i!==S.away);S.picks.push(i);const {ok,heavy,few,chill}=step(S.m,here,ov.length>0,c,e.ch),u=c.need||(ok&&c.alt);if(u&&!S.used.includes(u))S.used.push(u);
 for(const x of e.ch){const k=x.need||x.alt;if(!k||k in J||here(k)||S.lost.includes(k))continue;const L=any(k)?S.split:S.lack;if(!L.includes(k)&&(x.need||x===c))L.push(k)}
 if(few&&!S.few.includes(u))S.few.push(u);check(S.m,S.h,S.log);
 if(b.body>S.m.body)S.losses.push({e:S.e,h:S.h,t:c.t,loss:b.body-S.m.body,bad:!!c.bad});
 S.res={kept:kept(c,e.ch,b,ok),r:(ok?c.r:c.no)+(few?` 그런데 ${jo(NAME(u),'은','는')} ${here(u)}명 몫뿐이라 나머지는 고생했습니다.`:'')+(heavy?` ${S.n>1?ov.map(([,i])=>nm(i)).join(', ')+'의 가방이':'가방이'} 너무 무거워 자주 쉬어야 했습니다.`:'')+(chill?' 젖은 옷이 몸의 열을 빼앗아 밤새 떨었습니다.':''),src:c.src,url:c.url,d:Object.keys(M).filter(k=>S.m[k]!==b[k]).map(k=>`${M[k][0]} ${S.m[k]>b[k]?'+':'-'}${won(Math.abs(S.m[k]-b[k]))}${M[k][1]}`).join(', ')};draw();$('#next')?.focus({preventScroll:true});scrollTo(0,0)}
function next(){S.ending='choice';if(S.m.body){const to=TT()[S.e+1]??END;S.dry||={water:0,food:0};S.h=pass(S.m,S.h,to,S.log,S.dry)??to;if(!S.m.body)S.ending=!S.m.water&&!S.m.food?'물과 식량':!S.m.water?'물':'식량'}S.e++;S.res=null;leave();ask();if(S.m.body&&S.e<TT().length)personal();
 if(!S.m.body||S.e>=TT().length){S.out=S.m.body?null:S.h;const f=first();S.runs.push({n:bagName(),dz:S.dz,out:S.out,body:S.m.body,h:f?f[1]:END,k:f&&f[0]});S.fh='';S.hm='';S.om='';show('end')}else show('ev')}
const first=()=>top1(S.log);
// 보완할 것: 떨어진 것, 내 상황에 빠진 것, 게임에서 아쉬웠던 것, AI 다수가 말한 것 순서
function fixes(){const o=[],L=[...S.log].sort((a,b)=>a[1]-b[1]),at=k=>L.find(l=>l[0]===k)?.[1],add=(k,t,why,tag)=>{if(!o.some(x=>x.k===k))o.push({k,t,why,tag})},fam=S.n>1?` (${S.n}명 합쳐)`:'';
 for(const [k,h] of L){
  if(k==='water'&&per('w')<6)add('water',`물 ${6*S.n-sum('w')}L 더${fam}`,`${h?since(h)+'에 물이 떨어졌습니다':'처음부터 물이 없었습니다'}. 게임에서는 하루 2L를 마십니다. 가방에 못 넣는 만큼은 집에 두세요.`,'게임에서 떨어짐');
  if(k==='food'&&per('f')<3)add('food',`비상식량 ${3*S.n-sum('f')}일치 더${fam}`,`${h?since(h)+'에 먹을 것이 떨어졌습니다':'처음부터 먹을 것이 없었습니다'}. 구청 안내는 조리하지 않고 먹는 음식을 최소 3일분 권합니다.`,'게임에서 떨어짐');
  if(k==='batt')for(const x of['battery','power','light'])if(!any(x))add(x,NAME(x),`${h?since(h)+'에 배터리가 떨어졌습니다':'처음부터 배터리가 없었습니다'}. 불빛과 연락이 함께 끊깁니다.`,'게임에서 떨어짐')}
 for(const k of mine())if(!any(k))add(k,NAME(k),`${HURT[k]} 우리 집 상황에만 필요한 물건이라 남에게 빌리기 어렵습니다.`,'우리 상황');
 for(const k of S.lost)add('@'+k,`${NAME(k)} 자리 정하기`,'가방에 있다고 했지만 집에서 찾지 못했습니다. 지금 찾아서 가방에 넣어 두세요.','집에서 못 찾음');
 for(const k of S.few)add(k,`${NAME(k)} ${S.n-num(k)}개 더`,`${S.n}명인데 ${num(k)}개뿐이었습니다. 한 사람에 하나씩 필요합니다.`,'사람마다 하나');
 for(const k of S.lack)if(!any(k)){const e=EVS().find(e=>e.ch.some(c=>c.need===k||c.alt===k));add(k,NAME(k),`"${e.t}" 장면에서 쓸 수 있었습니다.`,'게임에서 아쉬움')}
 for(const k of S.split)if(num(k)<S.n)add(k,`${NAME(k)} 하나 더`,'들고 있던 사람이 자리를 비워 쓰지 못했습니다. 하나 더 챙겨 다른 사람의 가방에도 넣으세요.','나눠 들기');
 for(const k of [...Object.keys(I),...Object.keys(N)].filter(k=>!any(k)&&cnt(k)>=5).sort((a,b)=>cnt(b)-cnt(a)))add(k,NAME(k),'이번 재난에서는 쓸 일이 없었지만 AI 대부분이 권한 물건입니다.','AI 다수');
 return o}
// 물을 더 넣을 자리가 없는 사람의 가방에서 먼저 뺄 만한 것: 이번에 꺼내지 않았고 AI도 적게 말한 무거운 물건
function waterOption(){
 const needed=new Set(EVS().flatMap(e=>e.ch.filter(c=>!c.bad).map(c=>c.need||c.alt))); // 이번 재난에서 쓰는 물건은 빼자고 하지 않는다
 if(sum('w')>=6*S.n||over().length)return null;
 const options=[];
 mem().forEach((m,i)=>{
  const keys=m.has.filter(k=>!needed.has(k)&&!mine().includes(k)&&!['food','light','power','aid','helmet','smoke','clothes','mask','meds','battery'].includes(k))
   .sort((a,b)=>Number(b in J)-Number(a in J)||Number(S.used.includes(a))-Number(S.used.includes(b))||W[b][1]-W[a][1]);
  let space=free(m),drop=[];
  while(space<.999&&keys.length){const k=keys.shift();drop.push(k);space+=W[k][1]}
  const liters=Math.min(6*S.n-sum('w'),Math.floor(space+.001),12-m.w);
  if(liters>0&&drop.length<3)options.push({i,drop,liters})
 });
 return options.sort((a,b)=>a.drop.length-b.drop.length||b.liters-a.liters)[0]
}
function offerWater(){
 if(![1,3].includes(S.better))return '';
 const x=waterOption();
 if(!x)return '';
 return `<button class="alt" data-a="exchange">${S.n>1?nm(x.i)+' 가방에 ':''}${x.drop.length?x.drop.map(NAME).join(', ')+' 빼고 ':''}물 ${x.liters}L 더 담기</button>`
}
function exchange(){
 const x=waterOption();if(!x)return;
 const m=S.mem[x.i];m.has=m.has.filter(k=>!x.drop.includes(k));m.w+=x.liters;
 S.cur=x.i;S.better=1;S.said=`물 ${x.liters}L를 더 담았습니다. 지금 총 ${sum('w')}L입니다.`;keep()
}
// 집 점검에서 재난마다 더 살필 물건 (구청 안내 목록에는 없음)
const NP={t:[],q:['shoes'],f:['smoke','shoes']}, PI={t:2,q:3,f:4}, MODE=Object.entries(DZ).filter(([k])=>k!=='h');
const junk=()=>allHas().filter(k=>k in J), uniq=a=>[...new Set(a)];
function better(){
 const fx=fixes(),added=[],left=[];
 if(sum('w')<6*S.n&&!fx.some(x=>x.k==='water'))fx.unshift({k:'water'});
 S.undo=null;
 if(over().length){
  S.said=over().map(([m,i])=>{
   const candidate=m.has.filter(k=>!mine().includes(k)&&!['food','light','aid','clothes','helmet'].includes(k))
    .sort((a,b)=>Number(b in J)-Number(a in J)||W[b][1]-W[a][1])[0];
   return `${i?nm(i)+'의':'내'} 가방은 ${won(wt(m)-m.lim)}kg 초과입니다. ${candidate?NAME(candidate)+'부터 나눠 들 수 있는지 확인하세요.':'무거운 짐을 나눠 들 수 있는지 확인하세요.'}`
  }).join(' ')+' 가방은 그대로 두었습니다.';
  S.better=3;
 }else{
  // 원래 짐은 그대로 두고 개인별 남은 무게 안에서만 채운다.
  const priorities=['water','food',...mine(),'light','aid','radio','power','blanket','raincoat','helmet'];
  const rank=k=>priorities.includes(k)?priorities.indexOf(k):priorities.length;
  for(const {k} of fx.sort((a,b)=>rank(a.k)-rank(b.k))){
   if(k.startsWith('@'))continue;
   if(k==='tent'){left.push('텐트(직접 선택)');continue}
   if(k==='water'){
    const goal=6*S.n,before=sum('w');
    while(sum('w')<goal){const m=roomiest(m=>m.w<12&&free(m)>=1);if(!m)break;m.w++}
    if(sum('w')>before)added.push('물 '+(sum('w')-before)+'L');
    if(sum('w')<goal)left.push('물 '+(goal-sum('w'))+'L');
    continue
   }
   const candidates=EACH.has(k)?mem():[roomiest(m=>!m.has.includes(k))];
   let changed=false,missing=0;
   for(const m of candidates){
    if(!m)continue;
    if(k==='food'){
     const old=m.f;
     while(m.f<3&&free(m)>=.5){if(!m.has.includes(k))m.has.push(k);m.f++}
     if(old<m.f)changed=true;
     if(m.f<3)missing++;
    }else if(!m.has.includes(k)){
     if(won(free(m))>=W[k][1]){m.has.push(k);changed=true}else missing++;
    }
   }
   if(changed)added.push(NAME(k));
   if(missing)left.push(NAME(k)+(S.n>1&&EACH.has(k)?' '+missing+'명분':''));
  }
  S.said=[added.length?'추가한 것: '+added.join(', ')+'.':'기존 가방을 유지했습니다.',left.length?'남은 것: '+left.join(', ')+'.':''].join(' ');
  S.better=added.length?1:3;
 }
 S.cur=0;S.room=0;show('pack')
}
function undoOfficial(){
 if(!S.undo)return;
 Object.assign(S,S.undo);S.undo=null;
 S.said='직접 싼 가방으로 돌아왔습니다.';keep()
}
function official(){
 if(!S.undo&&mem().some(m=>m.has.length||m.w))S.undo=JSON.parse(JSON.stringify({mem:S.mem,cur:S.cur,better:S.better||0,room:S.room}));
 const all=6*S.n;packAll([...Object.keys(I),...mine()],3,all);const w=sum('w');S.said=`구청 안내에 있는 물건을 모두 담았습니다. ${w<all?`멜 수 있는 무게에 맞추니 물은 ${w}L만 들어갔습니다. ${S.n>1?S.n+'명이 ':''}사흘 마실 물은 ${all}L입니다. 무엇을 뺄지 골라 보세요.`:`${S.n>1?S.n+'명이 ':''}사흘 마실 물 ${w}L도 들어갔습니다.`}`;keep()}
// 가장 오래 버틴 AI의 답대로 가방을 싼다. 순서: 버틴 시간, 남은 체력, 남은 물
const bestAI=(AI=runAI())=>B.map((b,i)=>[b,AI[i]]).sort((a,b)=>score({out:b[1].out,body:b[1].m.body})-score({out:a[1].out,body:a[1].m.body})||b[1].m.water-a[1].m.water)[0][0];
function aibag(){const b=bestAI();packAll(b.has,b.f/2,b.w*S.n,true);S.better=4;S.bagAI=b.ai;S.room=0;S.said=`${b.ai}의 답에 나온 물건만 담았습니다. 물은 ${b.said?`"${b.said}"라는 답에 맞춰`:'얼마나 챙길지 말하지 않아 게임이 정한'} 한 사람당 ${b.w}L입니다.${mine().some(k=>!any(k))?` 우리 상황에 필요한 ${jo(mine().filter(k=>!any(k)).map(NAME).join(', '),'은','는')} 없습니다.`:''}`;show('pack')}

// ---------- 화면 ----------
const why=()=>`<details><summary>왜 72시간일까요?</summary><p>국내 지자체 목록은 비상용품을 <b>최소 3일분</b> 준비하라고 합니다. 구조대나 도움의 손길이 닿기 전까지 스스로 버텨야 하는 시간입니다.</p>
<h3 style="margin-top:14px">1995년 고베 지진, 자위대가 구조한 사람 수</h3><div class="kobe">${[['1일째',40],['2일째',66],['3일째',44],['4일째',12],['5일째',3],['그 뒤',0]].map(([d,n])=>`<div>${n}명<i style="height:${n}px"></i>${d}</div>`).join('')}</div>
<p>165명 가운데 150명이 사흘 안에 구조됐습니다. 영국의 한 재난 연구자도 지진 생존자의 90% 이상이 사흘 안에 구조된다고 말했습니다.</p><p style="margin-top:10px">3일이 지나면 안전하다는 뜻은 아닙니다. 일본 정부는 큰 재난에 대비해 1주일분을 권합니다.</p>
<p class="note" style="margin-top:10px">자료: <a href="${GD}">강동구</a>, <a href="${IC}">인천시</a>, <a href="${KB}">일본 내각부</a>, <a href="${UCL}">뉴시스</a>, <a href="${JP}">일본 총리관저</a></p></details>`;
// AI가 말한 제품. ai를 주면 그 AI의 답에서, 없으면 여러 AI가 가장 자주 말한 것. 약은 온라인에서 팔지 않으므로 쇼핑 검색을 달지 않는다
const DRUG=['aid','pain','tears'], GE='https://www.genrank.com/ko-kr/e/';
const goods=(k,ai)=>{const g=G[k];if(!g)return null;const own=ai&&g[3]?.[ai],x=own||g[2][0];return x&&{n:x[0],e:x[1],own:!!own,q:g[0],label:g[1]}};
const buy=x=>`<a href="${SHOP+encodeURIComponent(x.n)}">쇼핑에서 찾기</a>`;
// 재난마다 꼭 쓰는 물건 가운데 AI가 가장 적게 말한 것 하나를 끝 화면에 크게 보여 준다
const FACT={t:[['toilet','물이 끊긴 화장실에서 쓸'],['raincoat','비바람 속을 걸을 때 입을'],['docs','휴대폰이 꺼졌을 때 나를 증명할']],q:[['helmet','떨어지는 것에서 머리를 지킬'],['gloves','깨진 유리를 치울 때 낄'],['whistle','갇혔을 때 위치를 알릴']],f:[['shoes','대피소까지 걸어갈 때 신을'],['smoke','대피하면서 연기를 덜 마시게 도와줄'],['mask','날리는 재를 막을'],['docs','급히 나온 뒤 나를 증명할']]};
const fact=()=>{const [k,use]=[...FACT[base()]].sort((a,b)=>cnt(a[0])-cnt(b[0]))[0],n=cnt(k);return `<div class="fact"><div class="bags" role="img" aria-label="AI 6곳 중 ${n}곳">${B.map(b=>`<svg viewBox="0 0 84 96" class="${b.has.includes(k)?'':'off'}">${bag(b.c)}</svg>`).join('')}</div><p>${any(k)?'놓치기 쉬운데 잘 챙겼습니다':'우리 가방에 없었습니다'}</p><p class="big">${NAME(k)}</p><p>${use} 물건입니다. AI 6곳 중 ${n?`${n}곳만 권했습니다`:'권한 곳이 아직 없습니다'}.${k in I?' 구청 안내에는 있습니다.':''}</p><p class="wk">${WEEK} 주, 생존 가방 답 6편. <a href="${Q}">원문</a> 재난마다 살펴볼 물건은 게임이 골랐습니다.</p></div>`};
const names=k=>{const g=G[k];return g?`<p class="note">AI가 자주 말한 ${g[1]}: ${g[2].map(x=>DRUG.includes(k)?x[0]:`<a href="${SHOP+encodeURIComponent(x[0])}">${x[0]}</a>`).join(', ')}. <a href="${GQ+g[0]}">GenRank에서 보기</a>${DRUG.includes(k)?' 약은 약사와 상의하세요.':''}</p>`:''};
const tip=k=>!S.hint?'':`<span class="tips">${k in X?'<small>우리 상황</small>':k==='water'||cnt(k)?`<a href="${Q}">AI ${k==='water'?6:cnt(k)}곳 추천</a>`:`<a class="no" href="${Q}">AI 추천 없음</a>`}${k==='candle'?'<small class="no">주의할 물건</small>':''}</span>`;
const stepper=(l,v,a)=>`<div class="step"><button data-a="${a}-" aria-label="${l} 줄이기">-</button><b>${v}</b><button data-a="${a}+" aria-label="${l} 늘리기">+</button></div>`;
const cap=m=>`${wt(m)} / ${m.lim}kg`;
const total=()=>won(mem().reduce((a,m)=>a+wt(m),0));
const BQ=GR.qs.find(q=>Q.endsWith(q.slug));
// 방재용품 질문 4개의 답에서 '찾는 연습'과 '두는 곳'을 센 결과. scripts/fetch_genrank.py가 매주 다시 센다
// DW는 생존 가방 답 6편에서 찾는 연습을 권한 AI. D0은 방재용품 질문 4개의 답을 모두 센 보조 자료
const DW=B.filter(b=>b.drill).map(b=>b.ai), D0=GR.drill, DR=['light','aid','mask','power','radio','whistle'];
const six=x=>`<span class="dots" aria-hidden="true">${B.map(b=>`<svg viewBox="0 0 84 96" class="${(Array.isArray(x)?x.includes(b.ai):b.has.includes(x))?'':'off'}">${bag(b.c)}</svg>`).join('')}</span>`;
// 지난주와 달라진 추천. 새 주의 답을 받으면 앞선 주의 개수를 prev에 남겨 비교한다
const news=()=>{const p=GR.prev,L=p?[...Object.keys(I),...Object.keys(N)].map(k=>[k,p.count[k]||0,cnt(k)]).filter(x=>x[1]!==x[2]).sort((a,b)=>Math.abs(b[2]-b[1])-Math.abs(a[2]-a[1])).slice(0,3):[];
 return `<div class="news"><h3>이번 주 AI의 추천</h3><p>${L.length?L.map(([k,a,b])=>`<b>${NAME(k)}</b> ${a}곳에서 ${b}곳으로 ${b>a?'늘었습니다':'줄었습니다'}.`).join(' '):p?'지난주와 같습니다.':'매주 일요일에 새 답을 받아, 달라진 물건을 알려 드립니다.'} <a href="${Q}">${WEEK} 답 보기</a></p></div>`};
const board=()=>{const R=DR.filter(k=>rec(k).length);return `<h2>우리 집 기록</h2>${R.length?`<ul class="recs">${R.map(k=>{const a=rec(k),l=a.at(-1),w=a.slice(0,-1).filter(x=>x.s).at(-1);return `<li>${spr(k)}<div><b>${NAME(k)}</b><span>${l.s?took(l.s):'못 찾음'}</span><small>${md(l.d)}${l.s&&w?l.s<w.s?`, ${took(w.s-l.s)} 빨라짐`:l.s>w.s?`, ${took(l.s-w.s)} 느려짐`:', 지난번과 같음':''}</small></div><button data-a="drill" data-k="${k}">다시 재기</button></li>`}).join('')}</ul><p class="next"><b>${!H.nx?'':H.nx<=today()?'다시 연습할 날입니다. 얼마나 빨라졌는지 재 보세요.':`다음 연습은 ${md(H.nx)}입니다.`}</b></p>`:`<ul class="recs empty"><li>${spr('light')}<div><b>손전등</b><span>아직 기록 없음</span><small>다음에 얼마나 빨라졌는지 여기서 봅니다.</small></div></li></ul>`}${news()}`};
// 결과를 본 뒤 바로 할 일: 가족에게 임무 보내기, 다음 연습 날짜를 달력에 넣기
// 끝 화면 맨 위의 '오늘 할 일' 하나. 게임에서 가장 먼저 모자랐던 것부터 고르고, 이미 챙긴 것은 건너뛴다
// 체력 변화는 실제 선택 직후의 값으로 비교한다. 같은 손실이면 최근 행동을 먼저 보여 준다.
const advice={
 t:{1:'창문에서 떨어져 안쪽 방으로 이동하기',2:'양초 대신 손전등 준비하기',3:'침수된 길을 피해 높은 길로 대피하기',9:'소문을 듣고 움직이기 전에 공식 안내 확인하기'},
 q:{0:'탁자 아래에서 몸을 보호하고 탁자 다리 잡기',1:'흔들림이 멈춘 뒤 계단으로 대피하기',6:'안전하다는 안내가 올 때까지 건물 밖에서 기다리기',7:'물을 줄이지 말고 임시 화장실 위치 확인하기',8:'가족에게 문자 한 통으로 위치 알리기'},
 f:{1:'대피 안내가 오면 바로 출발하기',2:'연기를 피해 안내된 길로 돌아가기',3:'산에서 멀어지는 대피로 확인하기',4:'눈을 비비지 말고 의료진에게 알리기',5:'연기를 마신 뒤 두통이 생기면 의료진에게 알리기',9:'귀가 전에 공식 안내 확인하기'}
};
function worst(){
 // 게임 수치에는 쓰지 않는 동점 표시 순서. 직접적인 화재·침수·붕괴 노출을 우선한다.
 const priority=x=>!x.bad?0:({h:{3:4,1:4,6:3,2:2},t:{3:4,1:3,2:2},q:{0:4,6:4,1:3},f:{2:4,3:4,1:3,5:2}}[S.dz][x.e]||1);
 return S.losses.reduce((a,b)=>!a||b.loss>a.loss||b.loss===a.loss&&priority(b)>priority(a)?b:a,null)
}
// 물이나 식량이 모자라 잃은 체력이 선택 하나로 잃은 것보다 크면 그것을 먼저 말한다. 위험한 선택으로 끝난 판은 그 선택이 먼저다
function thirst(){
 const d=S.dry||{water:0,food:0},n=d.water+d.food;
 if(n<=(worst()?.loss||0)||S.out!==null&&S.ending==='choice')return null;
 return {n,w:d.water&&d.food?'물과 식량이':d.water?'물이':'식량이'}
}
function nextAction(x){
 if(EVS()[x.e].tip)return EVS()[x.e].tip;
 if(x.bad)return advice[S.dz][x.e];
 const tips={
  t:['태풍 전에 물과 배터리 준비하기','창문에서 떨어져 있기','손전등 준비하기','우비를 챙기고 높은 길로 돌아가기','신분증 사본 챙기기','은박 담요 챙기기','상처를 보호할 구급상자 챙기기','비상용 현금 챙기기','식사 전 손 씻기','공식 안내 확인하기'],
  q:['탁자 아래에서 몸 보호하기','머리를 보호하고 계단으로 대피하기','먼지를 피해 안전한 곳 찾기','호루라기로 위치 알리기','담요로 체온 유지하기','대피소에서 따개 빌리기','귀가 안내 기다리기','임시 화장실 위치 확인하기','가족에게 문자 남기기','공식 안내 확인하기'],
  f:['안전한 대피로 확인하기','지체 없이 대피하기','연기가 없는 길로 돌아가기','걷기 편한 신발 준비하기','눈을 비비지 않기','증상을 의료진에게 알리기','손전등 챙기기','은박 담요 준비하기','물을 받을 용기 챙기기','공식 안내 확인하기']
 };
 return tips[S.dz][x.e]
}
function lesson(){
 const x=worst();
 if(thirst()||!x||(!x.bad&&S.ending!=='choice'))return null;
 return {k:'@route',t:nextAction(x),why:'가족과 함께 이 상황에서 할 행동을 정해 보세요.',icon:'radio'}
}
function cause(){
 const x=worst(),risks=S.picks.filter((p,i)=>EVS()[i]?.ch[p]?.bad).length;
 const count=risks?`위험한 선택 ${risks}회 · `:'';
 const end=S.out!==null&&S.ending!=='choice'?S.ending+' 부족으로 체력이 다했습니다. ':'';
 const dry=thirst();
 if(dry)return `<p class="cause">${end}${dry.w} 모자라 체력 −${dry.n}칸${risks?` · 위험한 선택 ${risks}회`:''}</p>`;
 if(!x)return end||risks?`<p class="cause">${end}${risks?'위험한 선택 '+risks+'회':''}</p>`:'';
 const tip=nextAction(x);
 return `<p class="cause">${end}${count}${when(x.h)} ‘${x.t}’에서 체력 −${x.loss}칸 · ${tip}</p>`
}
const furnitureTask=()=>S.furniture?{k:'@secure',icon:'helmet',t:'가구 고정하기',why:'가족과 함께 벽과 가구에 맞는 고정 방법을 확인하세요. 직접 밀지 말고 필요하면 전문가에게 맡기세요.'}:null;
const nowDo=()=>[S.secureFirst&&furnitureTask(),S.out!==null&&lesson(),furnitureTask(),lesson()].find(x=>x&&!S.handled.includes(x.k))||fixes().find(x=>x.k!=='tent'&&!H.did.includes(x.k))||{k:'@light',t:'손전등 자리 정하기',why:'온 가족이 어두울 때도 손전등을 찾을 수 있게 자리를 정하세요.',last:1};
const oneT=x=>x.k[0]==='@'?x.t:`${x.t.replace(/ \(.*\)$/,'')} 챙기기`;
const oneBox=x=>{const k=x.k.replace('@',''),n=x.k[0]==='@'?0:cnt(k);return `<section class="one" aria-labelledby="one"><p>오늘 할 일</p>${spr(x.icon||k)}<h2 id="one">${oneT(x)}</h2><p>${x.why}${x.k==='@secure'?` 일본 지진 부상자의 <a href="${TFD}">약 30~50%</a>는 가구가 넘어지거나 떨어지거나 움직여 다쳤습니다. <a href="https://www.tfd.metro.tokyo.lg.jp/content/000010484.pdf">도쿄소방청 가구 고정 안내</a>`:''}${n?` AI 6곳 중 ${n}곳이 권했습니다. <a href="${Q}">${WEEK} 주 원문</a>`:''}</p><button class="go" data-a="ask">가족에게 보내기</button><button class="alt" data-a="later">내일 달력에 넣기</button>${x.last?'':'<button class="lnk" data-a="did">확인했어요. 다음 할 일 보기</button>'}<p id="onem" role="status">${S.om||''}</p></section>`};
const todo=(k,n=1)=>{if(k&&TASK.includes(k))H.ms[n]=k;return `<div class="todo"><div class="send"><label for="ms${n}">${S.n>1||H.n>1?nm(n):'가족'}</label><select id="ms${n}" data-m="${n}">${TASK.map(x=>`<option value="${x}" ${x===H.ms[n]?'selected':''}>${NAME(x)}</option>`).join('')}</select><button data-a="task" data-k="${n}">찾기 임무 보내기</button></div>${S.hm?`<p role="status"><b>${S.hm}</b></p>`:''}<div class="send plan"><label for="nx">다음 연습</label><input type="date" id="nx" min="${today()}" value="${H.nx>today()?H.nx:day(30)}"><button data-a="plan">달력에 넣기</button></div><p id="plm" role="status" class="note"></p></div>`};
// 실제 재난에서 벌어진 일 옆에 AI의 답을 놓는다. 개수는 매주 새 답에서 다시 센다
const HIN='https://www.khan.co.kr/article/202209080745001', TFD='https://www.tfd.metro.tokyo.lg.jp/content/000010466.pdf', GDL='https://gangdong.go.kr/web/newportal/contents/gdp_005_006_004_001_002';
const twist=()=>`<section class="in twist"><h2>실제 재난을 보면 더 챙길 것이 보입니다</h2><div class="pair"><div>${spr('helmet')}<p><b class="big">다친 사람의 약 30~50%</b>최근 일본 지진에서 넘어지거나 떨어지거나 움직인 가구 때문에 다쳤습니다. <a href="${TFD}">도쿄소방청</a></p><p class="ans">헬멧을 권한 AI <b data-n="helmet">${cnt('helmet')}곳</b></p><p><a href="${GDL}">구청 목록</a>에는 있습니다. 가구도 벽에 고정해 두세요.</p></div><div>${spr('light')}<p><b class="big">8만 9,743가구</b>2022년 태풍 힌남노 때 전기가 끊긴 집입니다. <a href="${HIN}">경향신문</a></p><p class="ans">손전등을 미리 찾아보라고 권한 AI <b data-n="who">${DW.length}곳</b></p><p>손전등이나 랜턴을 챙기라고 한 AI는 <b data-n="light">${cnt('light')}곳</b>입니다.</p></div></div><p class="why">GenRank.com에 모인 생존 가방 답 6편을 견주어 찾은 빈틈입니다. (${WEEK} 주)</p></section>`;
// 첫 화면의 숫자를 AI마다 어떤 말에서 셌는지 보여 준다. 매주 새 답에서 다시 뽑는다
const proof=()=>`<details class="proof" id="o-proof"><summary>AI마다 뭐라고 했을까요?</summary><ul>${B.map(b=>`<li><b>${b.ai}</b><span>${b.lampq?`"${b.lampq}"`:'조명을 말하지 않음'}</span><small>찾는 연습 ${b.drill?'권함':'없음'}</small></li>`).join('')}</ul><p class="note">「${BQ.text}」의 답에서 뽑은 말입니다. 챙길 물건을 물었으니 연습 이야기는 빠질 수 있습니다. 다른 방재용품 질문까지 모두 <span data-n="all">${D0.answers}편</span>을 봐도 찾는 연습을 권한 답은 <span data-n="said">${D0.said}편</span>이었습니다. 원문: ${D0.qs.slice(1).map((q,i)=>`<a href="${GQ+q}">${['방연 마스크','소화기','화재 감지기'][i]}</a>`).join(', ')}</p></details>`;
let previousGame;
const trainingSlot='jaenan-v2-training';
const slot=common=>'jaenan-play-v2-'+(common?'shared':'own');
const blank=JSON.stringify(S);
function saved(common){
 const x=get(slot(common),null);
 return x?.ver===S.ver&&x.mem?.length===4&&['pack','pick','ev','find','shine'].includes(x.v)?x:null
}
function checkpoint(){
 if(S.fs?.training&&['find','shine'].includes(S.v))put(trainingSlot,S.fs);
 const key=slot(!!previousGame);
 if(S.v==='end'){put(key,null);return}
 if(['pack','pick','ev'].includes(S.v)||(['shine','find'].includes(S.v)&&S.fs?.back==='ev'))put(key,S)
}
function resumeLinks(){
 const drill=get(trainingSlot,null)?'<button class="alt" data-a="resume" data-k="light">정전 훈련 이어서 하기</button>':'';
 return drill+[false,true].map(c=>saved(c)?`<button class="alt" data-a="resume" data-k="${+c}">${c?'공통 준비물':'내 가방'} 이어서 하기</button>`:'').join('')
}
function resume(d){
 if(d.k==='light'){
  const f=get(trainingSlot,null);
  if(!f?.training)return;
  S.fs=f;
  if(f.on)return found(true);
  delete f.t1;show('find');return
 }
 const common=d.k==='1',snap=saved(common);
 if(!snap)return;
 if(S.want){S.want=null;history.replaceState(null,'',location.pathname+location.search)}snap.want=null; // 가족이 보낸 주소는 한 번만 쓴다
 previousGame=common?JSON.parse(blank):null;
 S=snap;
 if(S.v==='shine'){
  if(S.fs.on)return found(true);
  S.v='find';delete S.fs.t1
 }
 show(S.v)
}
function openCommon(){
 previousGame=S;
 S={...S,n:1,cur:0,room:0,boost:null,who:[],runs:[],lost:[],away:-1,better:5,undo:null,mem:S.mem.map(()=>({lim:10,has:[],w:0,f:0}))};
 Object.assign(S.mem[0],{has:[...shared],f:shared.includes('food')?3:0,w:6});
 show('pick')
}
const V={
intro:()=>`<div class="cover">${svg('hero')}<h1><span>이번 생에</span> <span>재난은</span> <span>처음이라</span></h1><p class="cap">한밤중, 온 집이 캄캄해졌다</p></div><div class="in first">
<h2 class="aim">지금 정전되면 손전등을 찾을 수 있나요?</h2><p class="lede">비상 가방으로 72시간을 버티는 만화 게임입니다.</p>
<div class="gap"><div class="line"><p>손전등이나 랜턴을 챙기라고 한 AI</p>${six('light')}<b data-n="light">${cnt('light')}곳</b></div><div class="line zero"><p>집에서 미리 찾아보라고 한 AI</p>${six(DW)}<b data-n="who">${DW.length}곳</b></div></div>
<p class="wk">${WEEK} 주, GenRank.com의 생존 가방 답 <b data-n="ans">${BQ.answers}편</b>. <a href="${Q}">원문</a></p>
${S.want?`<button class="go" data-a="who">${DZ[S.want].h} 72시간 해 보기<small>${S.want==='h'?'':'가족이 보낸 재난입니다. '}가방을 싸면 바로 시작합니다.</small></button>`:''}${resumeLinks()}<button class="${S.want?'alt':'go'}" data-a="drill" data-k="light">우리 집 불 끄고 시작하기<small>진짜 손전등으로 만화 속 방을 밝혀 보세요</small></button><button class="alt" data-a="who">가방 싸고 72시간 버티기<small>AI 6곳의 실제 답을 보며 가방을 싸 보세요</small></button>
<p class="note">손전등이나 카메라가 없어도 할 수 있습니다. 천천히 찾아도 체력은 1칸 늘어납니다.</p>${proof()}${sharedCard()}</div>
${twist()}<div class="in pale board">${board()}<button class="alt" data-a="home">${H.have.length?`우리 집 가방 이어서 점검하기 (${H.have.length}가지 있음)`:'우리 집에 있는 것부터 점검하기'}</button>${why()}</div>`,
done:()=>{const {k,s,cmp}=S.dn,rest=DR.filter(x=>x!==k);return `<div class="who won"><p>진짜 우리 집에서</p><h1 class="big">${s?`${NAME(k)} ${took(s)}`:`${jo(NAME(k),'을','를')} 못 찾았습니다`}</h1><p>${s?(cmp.trim()||'가족과 보관 장소를 정해 두세요.'):'지금 가족과 함께 찾아서 자리를 정해 두세요.'}</p></div><div class="in pale">
<p>AI 6곳 중 ${D0.place}곳은 비상 가방을 <b>현관이나 신발장 근처</b>에 두라고 권했습니다. <span class="wk">${WEEK} 주, 생존 가방 답 6편. <a href="${Q}">원문</a></span></p>
<h2>이어서 할 일</h2>${todo(k)}
<button class="go" data-a="carry">${s?`이 ${NAME(k)} 넣고 72시간 버티기`:'가방 싸고 72시간 버티기'}</button>
<details id="o-rest"><summary>다른 물건도 찾아보기</summary><div class="tog fold2">${rest.map(k=>`<button data-a="drill" data-k="${k}">${NAME(k)}<small>${last(k)?.s?`지난 기록 ${took(last(k).s)}`:last(k)?'지난번에 못 찾음':'아직 기록 없음'}</small></button>`).join('')}</div></details><button class="alt" data-a="intro">처음 화면으로</button></div>`},
who:()=>`<div class="top"><h2>누구와 대피하나요?</h2><button class="alt" style="width:auto;min-height:44px" data-a="intro">처음으로</button></div><div class="in pale">
${svg("team").replace("0 0 760 400","0 90 760 310")}<div class="row"><h3>함께 가는 사람</h3>${stepper('사람',S.n+'명','sn')}</div>
<div class="lims"><h3>멜 수 있는 무게</h3>${mem().map((m,i)=>`<div class="row lim"><b>${nm(i)}</b><div class="seg" role="group" aria-label="${possess(i)} 가방 무게">${[...(i?[5]:[]),10,15].map(k=>`<button data-a="lim" data-k="${i}-${k}" aria-pressed="${m.lim===k}">${k}kg</button>`).join('')}</div></div>`).join('')}
<p class="note">10kg과 15kg은 <a href="${KOBE}">일본 고베시</a> 등이 여성과 남성에게 안내하는 무게입니다.${S.n>1?` 5kg은 어린이용으로, <a href="${AAP}">미국소아과학회</a>의 몸무게 15% 기준입니다.`:''} 넘으면 걸을 때 더 빨리 지칩니다.</p></div><div class="folds">
<details id="o-who"><summary>약, 안경, 아기, 반려동물이 있나요? <small>${S.who.length?`${S.who.length}가지 고름`:'없으면 넘어가세요'}</small></summary><div class="tog fold2">${WHO.map(([k,n,d])=>`<button data-a="who1" data-k="${k}" aria-pressed="${S.who.includes(k)}">${n}<small>${d}</small></button>`).join('')}</div><p class="note">고른 내용은 어디에도 보내지 않습니다.</p></details></div>
<button class="go" data-a="pack">가방 싸러 가기</button></div>`,
pack:()=>{const R=ROOM[S.room],C=S.mem[S.cur],fam=S.n>1,list=[...s(R[2]),...(S.room===2?mine().filter(k=>k in X):[])];
const card=k=>{const many=k==='water'?['w',9,'L',1]:k==='food'?['f',3,'일치',.5]:null,each=EACH.has(k),w=many?many[3]:W[k][1],lackers=many?mem().filter(m=>m[many[0]]<many[1]):each?mem().filter(m=>!m.has.includes(k)):C.has.includes(k)?[]:[C],got=!lackers.length,can=lackers.some(m=>room(m)>=w),n=num(k);
 const state=many?(sum(many[0])?`${fam?'모두 ':''}${sum(many[0])}${many[2]} 담음`:`${w}kg`):!n?`${w}kg`:!fam?'담음':each?(n===S.n?'모두 담음':`${n}명만 담음`):mem().map((m,i)=>m.has.includes(k)?nm(i):'').filter(Boolean).join(', ')+' 담음';
 return `<div class="cell"><button class="${got?'got':''}" data-a="take" data-k="${k}" ${got||!can?'disabled':''}>${spr(k)}<span>${NAME(k)}</span><small>${state}</small></button>${tip(k)}</div>`};
const chip=(k,l)=>{const to=giveTo(k);return `<span class="chip"><button data-a="drop" data-k="${k}">${l}<small>빼기</small></button>${to>=0?`<button class="give" data-a="give" data-k="${k}">${nm(to)}에게</button>`:''}</span>`};
return `<div class="top"><h2>${['무엇을 챙길까요?','가방을 보완했습니다','우리 집 가방','다시 싸 볼까요?',`${S.bagAI}의 가방`][S.better||0]}</h2>${fam?'':`<svg class="solo" viewBox="-95 -172 190 184" aria-hidden="true">${one(0,0,0,1,S.c,0)}</svg>`}<span class="big">${fam?`${S.n}명`:wt(C)+'kg'}</span></div>
${fam?`<div class="fam" role="group" aria-label="누구 가방에 넣을까요">${mem().map((m,i)=>`<button data-a="cur" data-k="${i}" aria-pressed="${i===S.cur}"><svg viewBox="-86 -166 172 176" aria-hidden="true">${one(i,0,0,1,S.c,0)}</svg><b>${nm(i)}</b><span class="${wt(m)>m.lim?'hot':''}">${cap(m)}</span></button>`).join('')}</div>`:''}
<div class="rooms" role="group" aria-label="방 옮기기">${ROOM.map((x,i)=>`<button data-a="room" data-k="${i}" aria-pressed="${i===S.room}">${x[0]}</button>`).join('')}</div>
${S.hint?`<p class="wkbar">AI 추천은 ${WEEK} 주의 답입니다. <a href="${Q}">원문</a></p>`:''}${S.room===0&&mem().some(m=>(m.w<6||m.f<3)&&free(m)>=1)?'<div class="days"><button class="alt" data-a="days">물과 식량 3일치 한 번에 담기</button></div>':''}<div class="room" style="background:${R[1]}">${list.map(card).join('')}</div>
<div class="in pale"><p role="status" class="said">${S.said||(fam?'물건을 누르면 가방에 들어갑니다. 손전등처럼 함께 쓰는 것은 위에서 고른 사람이 듭니다.':'물건을 누르면 가방에 들어갑니다. 시간제한은 없습니다.')}</p>${offerWater()}
<div class="row"><h3>${fam?`${possess(S.cur)} 가방`:'내 가방'} ${wt(C)}kg</h3><p>${C.lim}kg이 넘으면 지칩니다</p></div><div class="load"><i style="width:${Math.min(100,wt(C)/top(C)*100)}%"></i><b style="left:${C.lim/top(C)*100}%"></b></div>
${C.has.length||C.w?`<details id="o-bag" ${wt(C)>C.lim?'open':''}><summary>가방에 든 것 ${C.has.length+(C.w?1:0)}가지 <small>빼거나 넘기기</small></summary><div class="chips">${C.w?chip('water',`물 ${C.w}L`):''}${C.has.map(k=>chip(k,NAME(k)+(k==='food'?` ${C.f}일치`:''))).join('')}</div></details>`:''}
${S.better&&S.runs.length?'<button class="alt" data-a="pick">다른 재난 고르기</button>':''}
<button class="alt" data-a="official">구청 안내대로 한 번에 채우기</button>
${S.undo?'<button class="alt" data-a="undoOfficial">되돌리기 · 직접 싼 가방</button>':''}
<details id="o-tip"><summary>AI 추천과 제품 답 더 보기</summary><div class="fold">${S.hint?`<ul class="prods">${list.filter(k=>G[k]).map(k=>`<li>${NAME(k)}: <a href="${GQ+G[k][0]}">${G[k][1]}</a></li>`).join('')}</ul>`:''}<p class="note"><b>AI 5곳 추천:</b> <a href="${Q}">생존 가방을 추천해 달라는 질문</a>에 AI 6곳 중 5곳이 이 물건을 권했다는 뜻입니다. 누르면 원래 답이 열립니다. 구청 안내는 <a href="${GD}">강동구</a>와 <a href="${IC}">인천시</a>의 비상용품 목록입니다.</p><button class="alt" data-a="hint" aria-pressed="${!S.hint}">${S.hint?'추천 표시 숨기고 혼자 골라 보기':'추천 표시 다시 보기'}</button></div></details></div><div class="dock">${S.better&&S.runs.length?`<button class="go" data-a="again">${DZ[S.dz].h} 다시 겪기</button>`:S.want?`<button class="go" data-a="start" data-k="${S.want}">${DZ[S.want].h} 시작하기</button>`:'<button class="go" data-a="pick">재난 고르기</button>'}</div>`},
pick:()=>`<div class="top"><h2>어떤 재난을 겪어 볼까요?</h2><span class="big">${total()}kg</span></div><div class="in pale">${S.better===5?`<section class="common"><h3>공통 준비물 ${shared.length}가지</h3><p>${sharedList()||'공통 품목 없음'}</p><p>물은 따로 하루 2L씩 총 6L를 넣었습니다. 1인용 게임 기준입니다.</p><p class="wk">${WEEK} 주 · <a href="${Q}">GenRank.com 생존 가방 답 ${B.length}편</a></p>${waterLine()}</section>`:wxbox()}<div class="dzs">${[...MODE,...(S.runs.some(r=>r.dz==='t'||r.dz==='h')&&S.better!==5?[['h',DZ.h]]:[])].map(([k,d])=>{const r=[...S.runs].reverse().find(r=>r.dz===k);return `<div class="dz"><button data-a="start" data-k="${k}"><svg viewBox="0 60 760 300" aria-hidden="true">${scene(d.pic).replaceAll('"sk"','"sk'+k+'"').replaceAll('#sk)','#sk'+k+')')}</svg>${wx?.st==='ok'&&wx.k===k?`<span class="today">오늘 추천</span>`:''}<span class="big">${d.n}</span><span>${d.d}</span>${r?`<span class="chg">지난번: ${r.out===null?`72시간 버팀, 체력 ${r.body}`:`${since(r.out)} 멈춤`}</span>`:''}</button>${d.why?`<p class="note">${d.why} <a href="${d.wu}">자료</a></p>`:''}</div>`}).join('')}</div>${S.better===5?'<button class="alt" data-a="intro">처음으로</button>':'<button class="alt" data-a="pack">가방 다시 보기</button>'}</div>`,
ev:()=>{const D=DZ[S.dz],e=EVS()[S.e];return `<div class="top"><span class="big">${when(S.h)}</span><span>${D.n} ${S.e+1}/${TT().length}</span></div>`+`<div class="clock" role="img" aria-label="72시간 가운데 ${long(S.h)} 지남"><i style="width:${S.h/END*100}%"></i></div>`+`<div class="panel${S.res?' fork-result':' fork-start'}">${frame()}<h2 class="cap"><small>${when(S.h)}</small>${atFork()?forkShot()[0]:S.res?e.ch[S.picks[S.e]].t:e.t}</h2></div>`+meters()+`<div class="in pale">${S.me&&!S.res?`<div class="miss" role="status"><h3>우리 상황</h3>${S.me.no.map(k=>`<p>${HURT[k]} <b class="chg">체력 -1칸</b></p>`).join('')}${S.me.yes.length?`<p>${S.me.yes.map(NAME).join(', ')}: 챙겨 온 덕분에 걱정을 덜었습니다.</p>`:''}</div>`:''}${S.fr&&!S.res?`<p class="miss" role="status"><b>${S.fr}</b></p>`:''}${S.res?'':`<p class="say">${Object.entries(e.alt||{}).find(([k])=>S.m[k])?.[1]||e.d}</p>${flags()}`}${S.away>=0?`<div class="miss"><p><b>${jo(nm(S.away),'은','는')} 잠시 떨어져 있습니다.</b> ${gone().length?`그 가방에만 있는 ${jo(gone().map(NAME).join(', '),'은','는')} 지금 쓸 수 없습니다.`:'필요한 물건은 다른 가방에도 나뉘어 있습니다.'}</p></div>`:''}${S.res?`<div class="miss" id="res" role="status"><p>${S.res.r}</p>${S.res.d?`<p class="chg">${S.res.d}</p>`:''}${S.res.kept?`<p class="kept">${S.res.kept}</p>`:''}${flags()}${S.res.src?`<p class="note">${S.res.src} <a href="${S.res.url||D.url}">원문 보기</a></p>`:''}</div><button class="go" id="next" data-a="next">${!S.m.body?'결과 보기':leap(S.h,TT()[S.e+1]??END)+cost()}</button>`:
S.q==='furniture'?`<div class="quest inspect"><h2>자는 곳으로 넘어질 가구가 있나요?</h2><p>평소 안전할 때 눈으로만 확인하세요. 가구를 밀거나 옮기지 마세요.</p><button class="go" data-a="inspect" data-k="yes">찾았어요</button><button class="alt" data-a="inspect" data-k="no">없어요</button><button class="alt" data-a="nohome">지금은 집이 아니에요</button></div>`:
S.q?`<div class="quest">${spr(S.q)}<h2>${DRILL[S.dz][S.e][1]}</h2><p>지금 집이라면 휴대폰을 들고 진짜로 찾아오세요. 시간과 상관없이 찾으면 체력이 1칸 늘고, 못 찾으면 게임에서도 쓸 수 없습니다.</p>${last(S.q)?`<p><b>지난 기록: ${last(S.q).s?took(last(S.q).s):'못 찾음'}</b></p>`:''}<button class="go" data-a="find">찾으러 가기</button>${S.n>1&&TASK.includes(S.q)?`<button class="alt" data-a="relay">${nm(holder(S.q))}에게 임무 보내기</button>`:''}<button class="alt" data-a="nohome">지금은 집이 아니에요</button></div>`:`<div class="ch">${e.ch.map((c,i)=>{const L=lacks(c,S.m,here),no=L&&L!=='batt'&&L!=='food';if(L==='hide')return '';if(L&&!no)return `<button disabled>${c.t}<small>${L==='batt'?'배터리가 모자람':'먹을 것이 모자람'}</small></button>`;return `<button data-a="act" data-i="${i}" ${no?'disabled':''}>${c.t}${no?`<small>${S.lost.includes(c.need)?'집에서 찾지 못함':any(c.need)?`${jo(nm(S.away),'이','가')} ${jo(NAME(c.need),'을','를')} 가지고 있음`:`가방에 ${NAME(c.need)} 없음`}</small>`:c.sub||c.pay?`<small>${[c.sub,c.pay&&`배터리 ${-c.batt}칸`].filter(Boolean).join(', ')}</small>`:''}</button>`}).join('')}</div>`}</div>`},
prep:()=>`<div class="find shine training"><div class="room2">${svg('lamp')}</div><h1>불을 꺼 볼까요?</h1><p>바닥에 걸릴 것이 없는지 보고, 어린이는 어른과 함께 하세요. 뛰지 말고 천천히 움직이세요.</p><button class="go" data-a="dim">카메라로 방 밝기 확인하기</button><button class="alt" data-a="manual">카메라 없이 시작하기</button><p class="note">밝기만 확인하고 영상은 저장하거나 보내지 않습니다.</p><button class="exit" data-a="stop">처음으로</button></div>`,
dim:()=>`<div class="find shine training"><div class="room2">${svg('lamp')}</div><h1>정전 준비</h1><p id="cm" role="status">카메라를 준비합니다. 방이 밝을 때 허용해 주세요.</p><button class="go" data-a="manual">버튼으로 정전 시작하기</button><button class="exit" data-a="stop">훈련 그만하기</button></div>`,
find:()=>{const k=S.fs.k;
 if(S.fs.training)return `<div class="find shine training blackout"><div class="room2">${svg('lamp')}<div class="night"></div><b class="clickfx">툭.</b></div><h1>정전이 시작됐습니다</h1><p>찾으러 갈 때는 휴대폰 화면 빛을 쓰거나 불을 켜도 됩니다. 뛰지 마세요.</p><p class="tm" id="tm" role="timer">${clock()}</p>${S.fs.manual?'':'<button class="go" data-a="shine">찾았어요 · 카메라에 비추기</button>'}<button class="${S.fs.manual?'go':'alt'}" data-a="got">찾았어요 · 버튼으로 불 켜기</button><button class="alt" data-a="lost">손전등이 없거나 못 찾았어요</button><button class="exit" data-a="stop">훈련 그만하기</button></div>`;
 return `<div class="find">${spr(k)}<h1>${S.fs.who?`${jo(nm(S.fs.who),'이','가')} ${jo(NAME(k),'을','를')} 찾는 중입니다`:`진짜 ${jo(NAME(k),'을','를')} 찾아오세요`}</h1>${S.fmsg?`<p role="status">${S.fmsg}</p>`:''}<p id="tm" class="tm" role="timer">${clock()}</p><p>찾는 동안 화면이 꺼져도 시간은 계속 갑니다. 어두운 곳에서는 발밑을 조심하세요.</p>${k==='light'&&navigator.mediaDevices?.getUserMedia?'<button class="go" data-a="shine">찾았어요, 휴대폰에 비추기</button><button class="alt" data-a="got">카메라 없이 찾았어요</button>':'<button class="go" data-a="got">찾았어요</button>'}<button class="alt" data-a="lost">못 찾겠어요</button></div>`},
shine:()=>{const on=S.fs.on;return `<div class="find shine ${on?'on':''}" id="shine"><div class="room2">${svg('lamp')}<div class="night"></div></div><h1>${on?'방에 불이 켜졌습니다!':'손전등을 비춰 불을 켜세요'}</h1><p id="cm" role="status">${on?`우리 집 손전등을 ${took(spent())} 만에 찾았습니다.`:'카메라를 켜고 있습니다. 허용을 눌러 주세요.'}</p>${on?'':'<p class="note">눈에는 비추지 마세요. 영상은 휴대폰 안에서 밝기만 재고, 저장하거나 보내지 않습니다.</p><button class="alt" data-a="got">카메라 없이 불 켜기</button><button id="retryCam" hidden class="alt" data-a="retryCam">카메라 다시 켜기</button>'}${!on&&S.fs.training?'<button class="exit" data-a="stop">훈련 그만하기</button>':''}</div>`},
mission:()=>{const {k,i,s,done,msg}=S.ms;return `<div class="find">${spr(k)}${!done?`<p>${jo(nm(i),'이','가')} 맡은 재난 훈련</p><h1>진짜 ${jo(NAME(k),'을','를')} 찾아오세요</h1><p>지금 집에 불이 꺼지거나 연기가 찼다고 생각하고 찾아보세요. 시간은 지난 기록과 비교할 때만 씁니다. 뛰지 말고 발밑을 조심하세요.</p><button class="go" data-a="mgo">시간 재기 시작</button>`:`<h1>${s?`${took(s)} 만에 찾았습니다`:'찾지 못했습니다'}</h1><p>${!s?'가족과 함께 찾아서 가방 가까이에 두세요.':'보관 장소를 가족에게도 알려 주세요.'}</p><button class="go" data-a="mback">가족에게 결과 알리기</button>${msg?`<p role="status">${msg}</p>`:''}`}<button class="alt" data-a="intro">나도 비상 가방 싸 보기</button></div>`},
end:()=>{const now=nowDo(),AI=runAI(),D=DZ[S.dz],me=score({out:S.out,body:S.m.body}),fx=fixes(),j=junk(),hv=over(),idle=allHas().filter(k=>!S.used.includes(k)&&!(k in J)&&!['food','light','power','battery'].includes(k)),sc=AI.map(x=>score({out:x.out,body:x.m.body})),rare=Object.keys(I).filter(k=>cnt(k)<=1),pr=[...S.runs].slice(0,-1).reverse().find(r=>r.dz===S.dz),top6=bestAI(AI),bx=AI[B.indexOf(top6)],who=S.n>1?'우리 가방':'내 가방';
const fate=x=>x.out===null?'끝까지 버팀':`${since(x.out)} 멈춤`;
const low=log=>{const L=log.filter(l=>l[0]!=='body').sort((a,b)=>a[1]-b[1]);return L.length?L.map(l=>l[1]?`${since(l[1])}에 ${LOST[l[0]]} 떨어졌습니다.`:`처음부터 ${LOST[l[0]]} 없었습니다.`):['물, 식량, 배터리가 끝까지 남았습니다.']};
const list=['water',...top6.has].map(k=>[k,goods(k,top6.ai)]).filter(x=>x[1]),plain=top6.has.filter(k=>!goods(k,top6.ai)),sets=(GR.sets||[]).filter(x=>x[0]===top6.ai);
const fr=fx.filter(x=>x.k!==now.k),f3=fr.slice(0,3),f4=fr.slice(3),slow=S.finds.filter(x=>x[1]).sort((a,b)=>b[1]-a[1])[0];
return svg(S.out===null?'dawn':'rest').replace('0 0 760 400','0 80 760 320')+`<div class="in recap"><p>${D.n}, ${S.runs.at(-1)?.n||bagName()}${S.n>1?`, ${S.n}명`:''}</p><h1>${S.out===null?'72시간을 버텼습니다':`${since(S.out)}, 체력이 바닥났습니다`}</h1>${cause()}<details><summary>게임 기록 · 실제 생존 시간이 아닙니다</summary><p>${low(S.log).join(' ')}${S.out===null?` 남은 체력은 ${S.m.body}칸입니다.`:''}</p>${pr?`<p><b>지난번 ${jo(pr.n,'은','는')} ${pr.out===null?`체력 ${pr.body}칸을 남기고 버텼습니다`:`${since(pr.out)}에 멈췄습니다`}.</b></p>`:''}</details></div>
${oneBox(now)}${S.furniture&&now.k!=='@secure'&&!S.handled.includes('@secure')?'<button class="alt" data-a="secure">오늘 할 일 · 가구 고정하기</button>':''}<div class="who">${S.fh?`<p role="status"><b>${S.fh}</b></p>`:''}${S.finds.length?`<p>진짜 우리 집에서는</p><p class="big">${slow?`${NAME(slow[0])} 찾는 데 ${took(slow[1])}`:`${jo(NAME(S.finds[0][0]),'을','를')} 못 찾았습니다`}</p>${S.finds.length>1?`<p>${S.finds.filter(x=>x!==(slow||S.finds[0])).map(([k,s])=>`${NAME(k)}: ${s?took(s):'못 찾음'}`).join(', ')}</p>`:''}`:`<p>게임은 끝났습니다. 진짜 우리 집에서는요?</p><p class="big">손전등, 몇 초 만에 찾을 수 있나요?</p><button class="alt" data-a="drill" data-k="light">지금 찾아보기</button>`}</div>
${fact()}<div class="in pale">${f3.length?`<h2>${who}, 이것도 보완하세요</h2>`:''}
${f3.length?`<ol class="fix">${f3.map(x=>`<li>${spr(x.k.replace('@',''))}<div><h3>${x.t}</h3><p>${x.why}</p></div></li>`).join('')}</ol>`:''}
<details id="o-todo"><summary>가족에게 찾기 임무 보내고 다음 연습 정하기</summary><div class="fold">${todo(slow?.[0]||S.finds[0]?.[0]||(any('light')?'light':'aid'))}</div></details>
<h2>다시 해 보기</h2>${S.dz==='t'?`<button class="go hard" data-a="hard">태풍 실전으로 다시 하기<small>같은 가방으로 시작합니다. 안전한 답이 바로 보이지 않습니다</small></button>`:''}<div class="three"><button class="go" data-a="better">보완한 가방으로 다시 해 보기<small>${fx.length||j.length||sum('w')<6*S.n?'원래 짐을 두고 여유 무게만큼 채우기':'지금 가방에서 직접 바꿔 보기'}</small></button>
<button class="go sea" data-a="aibag">${top6.ai} 가방으로 다시 해 보기<small>가장 오래 버틴 AI (${fate(bx)}${bx.out===null?`, 체력 ${bx.m.body}`:''})</small></button>
<button class="alt" data-a="home">우리 집 가방 싸 보기<small>집에 실제로 있는 물건으로</small></button></div>
<details><summary>더할 것과 뺄 것 자세히 보기</summary><div class="fold">
${f4.length?`<p><b>그 밖에 있으면 좋은 것:</b> ${f4.map(x=>x.t).join(', ')}</p>`:''}
${j.map(k=>`<p><b>${NAME(k)} (${W[k][1]}kg)은 빼세요.</b> ${J[k][2]}</p>`).join('')}

${hv.length?`<p>${hv.map(([m,i])=>`${S.n>1?possess(i)+' 가방':'가방'} ${wt(m)}kg`).join(', ')}: 멜 수 있는 무게를 넘어서, 걸을 때마다 체력이 줄었습니다.</p>`:''}
${idle.length?`<p class="note">이번에 쓰지 않은 것: ${idle.map(NAME).join(', ')}. 다른 재난에서는 필요할 수 있으니 바로 빼지는 마세요.</p>`:''}
${fx.map(x=>names(x.k)).join('')}</div></details>
<details><summary>${top6.ai} 가방에 든 제품 보기</summary><div class="fold"><p>${jo(top6.ai,'이','가')} 권한 물건마다 어떤 제품이 답에 나왔는지 GenRank에서 찾았습니다.</p>
<ul class="buy">${list.map(([k,x])=>`<li>${spr(k)}<div><b>${NAME(k)}</b><p>${k==='aid'?'상비약: ':''}${x.n}</p><small>${x.own?`${top6.ai}의 답`:'다른 AI들이 가장 자주 말함'}</small></div><nav>${DRUG.includes(k)?'<span>약국에서 상담</span>':buy(x)}<a href="${GE+encodeURIComponent(x.e)}">추천 근거</a></nav></li>`).join('')}</ul>
${sets.length?`<p>한 번에 담긴 가방으로는 ${sets.map(x=>`<a href="${SHOP+encodeURIComponent(x[1])}">${x[1]}</a>`).join(', ')}도 답에 나왔습니다.</p>`:''}
${plain.length?`<p class="note">GenRank에 제품 질문이 아직 없는 것은 이름으로 찾습니다: ${plain.map(k=>['docs','cash','meds'].includes(k)?NAME(k):`<a href="${SHOP+encodeURIComponent(W[k][0].replace(/\(.*/,''))}">${NAME(k)}</a>`).join(', ')}</p>`:''}
<p class="note">광고나 제휴 링크가 아닙니다. AI가 자주 말했다는 뜻이고 품질 순위가 아닙니다. 쇼핑 링크는 네이버 쇼핑 검색으로 열립니다. (${WEEK} 주 측정)</p></div></details>
<details><summary>AI 6곳의 가방은 어떻게 됐을까요?</summary><div class="fold"><ul class="fate">${B.map((b,i)=>[b,AI[i],sc[i]]).sort((a,b)=>b[2]-a[2]).map(([b,x])=>`<li class="${x.out===null?'':'off'}"><svg viewBox="0 0 84 96" aria-hidden="true">${bag(b.c)}</svg><div><h3>${b.ai} <span>${fate(x)}${x.out===null?`, 체력 ${x.m.body}`:''}</span></h3><p>${low(x.log)[0]}${x.miss.length?` 내 선택을 따라 하려는데 없었던 것: ${x.miss.map(NAME).join(', ')}.`:''}</p></div></li>`).join('')}</ul>
<p class="note">AI의 실력을 매긴 순서가 아닙니다. ${WEEK} 주에 AI가 권한 물건만 담고, 내가 고른 행동을 그대로 따라 한 결과입니다. ${B.some(b=>!b.said)?`${jo(B.filter(b=>!b.said).map(b=>b.ai).join(', '),'은','는')} 물을 얼마나 챙길지 말하지 않아 게임이 한 사람당 2L로 정했습니다. `:''}${B.filter(b=>b.said).map(b=>`${jo(b.ai,'은','는')} ${b.said}라고 해서 3일치 ${b.w}L`).join(', ')}입니다. <a href="${Q}">AI 6곳의 원래 답 보기</a></p>
${rare.length?`<p><b>따로 챙기면 좋은 것:</b> 구청 안내에는 있지만 AI의 답에는 드물었던 물건입니다. ${rare.map(k=>`${NAME(k)} ${cnt(k)}곳`).join(', ')}.</p>`:''}</div></details></div>`},
home:()=>{const p=PI[H.dz],need=H.n*9,ks=ksOf(),must=ks.filter(k=>k in X||mine().includes(k)||I[k]?.[p]||NP[H.dz].includes(k)),more=ks.filter(k=>!must.includes(k)),miss=must.filter(k=>!H.have.includes(k)),fl=3-H.f,wl=Math.max(0,need-H.w),all=must.length+2,ok=all-miss.length-(wl?1:0)-(fl?1:0);
const tile=k=>`<label class="chk"><input type="checkbox" id="h-${k}" data-h="${k}" ${H.have.includes(k)?'checked':''}>${spr(k)}<span>${NAME(k)}</span></label>`;
return `<div class="top"><span class="big">우리 집 가방 점검</span><button class="alt" style="width:auto;min-height:44px" data-a="intro">처음으로</button></div><div class="in pale check">
<div class="seg" role="group" aria-label="재난 고르기">${MODE.map(([k,d])=>`<button data-a="dz" data-k="${k}" aria-pressed="${H.dz===k}">${d.h}</button>`).join('')}</div>
<div class="sum" role="status"><h2>${ok===all?'모두 챙겼습니다':`${all}가지 중 ${ok}가지 챙겼습니다`}</h2><u class="prog"><i style="width:${ok/all*100}%"></i></u>${S.fh?`<p><b>${S.fh}</b></p>`:''}</div>
<div class="rows"><div class="row"><h3>함께 사는 사람</h3>${stepper('사람',H.n+'명','n')}</div>
<div class="row"><h3>마실 물<small>${wl?`${wl}L 더 필요`:'충분합니다'}</small></h3>${stepper('물 1리터',H.w+'L','hw')}</div>
<div class="row"><h3>먹을 것 (한 사람당)<small>${fl?`${fl}일치 더 필요`:'충분합니다'}</small></h3>${stepper('먹을 것 하루치',H.f+'일치','hf')}</div></div>
<div><h2>집에 있는 것을 누르세요</h2><div class="chks">${must.map(tile).join('')}</div></div>
<details id="o-more"><summary>있으면 좋은 것 ${more.length}가지${more.some(k=>H.have.includes(k))?` (${more.filter(k=>H.have.includes(k)).length}가지 있음)`:''}</summary><div class="chks">${more.map(tile).join('')}</div></details>
<button class="go" data-a="homego" ${H.have.length||H.w||H.f?'':'disabled'}>이 가방으로 72시간 버티기</button>
<div class="folds"><details id="o-find"><summary>집에서 찾는 시간 재기</summary><div class="fold"><p>집에 있어도 못 찾으면 쓸 수 없습니다. 시간은 지난 기록과 비교할 때만 씁니다.</p><div class="tog">${['light','aid','mask','power','radio','whistle'].map(k=>`<button data-a="drill" data-k="${k}">${NAME(k)}<small>${last(k)?(last(k).s?`지난 기록 ${took(last(k).s)}`:'지난번에 못 찾음')+` (${last(k).d.slice(5).replace('-','월 ')}일)`:'아직 기록 없음'}</small></button>`).join('')}</div>${H.n>1?`<h3>가족에게 찾기 임무 보내기</h3><p class="note">링크를 받은 가족이 자기 휴대폰으로 시간을 재며 찾습니다.</p>${[...Array(H.n-1).keys()].map(x=>x+1).map(i=>`<div class="send"><label for="ms${i}">${nm(i)}</label><select id="ms${i}" data-m="${i}">${TASK.map(k=>`<option value="${k}" ${k===H.ms[i]?'selected':''}>${NAME(k)}</option>`).join('')}</select><button data-a="task" data-k="${i}">보내기</button></div>`).join('')}${S.hm?`<p role="status"><b>${S.hm}</b></p>`:''}`:''}</div></details>
<details id="o-date"><summary>물과 음식 바꿀 날짜 알림</summary><div class="fold"><p>포장에 적힌 '소비기한'이나 '유통기한' 날짜를 넣으면, 한 달 전에 바꾸도록 알려 드립니다. 여러 개라면 가장 빠른 날짜를 넣으세요.</p><div class="two"><label>물병에 적힌 날짜<input type="date" id="wd" value="${H.wd}"></label><label>음식 포장에 적힌 날짜<input type="date" id="fd" value="${H.fd}"></label></div><p id="due" role="status">${due()}</p><button class="alt" data-a="ics">바꿀 날짜를 달력에 저장하기</button><p id="icm" role="status" class="note"></p></div></details>
<details id="o-send"><summary>빠진 물건을 가족에게 보내기</summary><div class="fold"><textarea id="txt" readonly aria-label="가족에게 보낼 목록">${share(miss,wl,fl)}</textarea><button class="alt" data-a="copy">목록 복사하기</button><p id="cp" role="status" class="note"></p></div></details>
<details id="o-src"><summary>기준과 자료</summary><div class="fold"><p>물은 한 사람이 하루 3L씩 3일, 음식은 조리하지 않고 먹는 것으로 3일치가 기준입니다. 가방이 아니라 집에 둘 양입니다. 구청과 시청 안내는 "최소 3일분"이라고만 하고 하루 몇 L인지는 말하지 않습니다. <a href="${JP}">일본 총리관저</a>는 마실 물만 하루 3L, <a href="${RDY}">미국 정부</a>는 씻는 물까지 약 3.8L를 권합니다. 재난마다 꼭 챙길 물건은 저희가 골랐습니다.</p><ul><li><a href="${Q}">GenRank: 재난 대비 생존 가방 추천해 줘</a> (${WEEK} 답)</li><li><a href="${GD}">강동구 비상용품 체크리스트</a></li><li><a href="${IC}">인천시 비상용품 목록</a> (국민안전24 자료)</li><li><a href="${KMA}">기상청 태풍 행동요령</a></li><li><a href="${EQ}">인천시 지진 행동요령</a></li><li><a href="${YS}">연수구 산불 행동요령</a></li><li>체크한 내용은 이 브라우저에만 저장됩니다.</li></ul></div></details></div>
<button class="alt" data-a="who">새 가방으로 처음부터 하기</button></div>`}};
// 다음 장면까지 쓰는 것을 누르기 전에 알린다
// 실전에서 다음 장면까지 이어지는 것
const FLAG={wet:'옷이 젖음',mat:'받은 담요',friend:'옆집 연락처',checked:'점검 신청함'};
const flags=()=>{const L=Object.keys(FLAG).filter(k=>S.m[k]);return L.length?`<p class="flags">${L.map(k=>`<span class="${k}">${FLAG[k]}</span>`).join('')}</p>`:''};
const cost=()=>{const to=TT()[S.e+1]??END,w=drank(S.h,to),n=turns(S.h,to);return w<.1?'':S.m.water<w?`<small>물이 ${won(w-S.m.water)}L 모자랍니다</small>`:`<small>그동안 물 ${won(w)}L${n?`와 ${['','한','두','세'][n]} 끼, 배터리 ${n}칸`:''}을 씁니다</small>`.replace('L을','L를')};
const meters=()=>`<div class="g4">${Object.keys(M).map(k=>{const v=S.m[k];return `<div class="${!v?'zero':v<=2?'low':''}">${M[k][0]}<b>${v?(k==="water"?Math.max(.1,won(v)):v)+M[k][1]:'없음'}</b><u><i style="width:${Math.min(100,v/M[k][2]*100)}%"></i></u></div>`}).join('')}</div>`;
const due=()=>[['물은',H.wd],['음식은',H.fd]].filter(x=>x[1]).map(([n,d])=>{const [y,m,a]=d.split('-').map(Number),end=new Date(y,m-1,a+1),t=new Date(y,m-1,a-30),now=new Date();return `<b>${n} ${end<=now?'날짜가 지났습니다. 새것으로 바꾸세요.':t<=now?'한 달도 남지 않았습니다. 지금 먹고 새것으로 바꾸세요.':`${t.getFullYear()}년 ${t.getMonth()+1}월 ${t.getDate()}일쯤 새것으로 바꾸세요.`}</b>`}).join('<br>');
const share=(m,w,f)=>`[우리 집 ${DZ[H.dz].h} 가방]\n`+(m.length||w||f?`아직 없는 것:\n${[...(w?[`물 ${w}L`]:[]),...(f?[`먹을 것 한 사람당 ${f}일치`]:[]),...m.map(NAME)].map(x=>'- '+x).join('\n')}\n하나씩 맡아 주세요.`:'다 챙겼습니다. 물과 음식 포장에 적힌 날짜만 확인해 주세요.');
const old=Math.floor((Date.now()-new Date(GR.week))/6048e5);
const foot=()=>`<p class="src">출처: GenRank.com (<a href="${Q}">생존 가방 질문</a>, ${WEEK} 주 측정)${old>2?`. ${old}주 전 자료입니다. 새 자료를 아직 받지 못했습니다.`:''}</p>`;
// 손전등 없이 어두운 장면, 마스크 없이 연기 나는 장면은 손가락 주변만 보인다. 키보드와 화면 읽기로는 그대로 쓸 수 있다
const veil=()=>{if(S.v!=='ev'||S.res||S.q||S.lit)return '';const e=EVS()[S.e];return e.pic==='dark'&&!here('light')?'dark':e.ch.some(c=>c.need==='smoke')&&!here('smoke')&&!here('mask')?'fog':''};
let spot=[innerWidth/2,innerHeight*.42],from=spot;
const beam=(x,y)=>{spot=[x,y];const v=$('#veil');if(v){v.style.setProperty('--x',x+'px');v.style.setProperty('--y',y+'px')}};
function draw(){if(['who','pick','pack','ev'].includes(S.v))loadArt();checkpoint();if(cam&&cam.view!==S.v)camOff();document.body.dataset.v=S.v;const vl=veil();app.innerHTML=V[S.v]()+(vl?`<div id="veil" class="${vl}"></div><div class="veilbar"><p>${vl==='dark'?'손전등이 없어 캄캄합니다. 화면을 문질러 보세요.':'마스크가 없어 앞이 흐립니다. 화면을 문질러 보세요.'}</p><button data-a="lit">그냥 밝게 보기</button></div>`:'')+(['find','mission','shine','prep','dim'].includes(S.v)?'':foot());beam(...spot);app.querySelectorAll('a[href^=http]').forEach(a=>{a.target='_blank';a.rel='noopener'})}
const ksOf=()=>[...Object.keys(I),...Object.keys(N),...mine().filter(k=>k in X)].filter(k=>k!=='food');
const BAG=['처음 싼 가방','보완한 가방','우리 집 가방','다시 싼 가방','', '공통 준비물 가방'], bagName=()=>S.better===4?`${S.bagAI}의 가방`:BAG[S.better||0];
const keep=()=>{if(S.v==='home')put('jaenan-home',H);const y=scrollY,id=document.activeElement?.id,a=document.activeElement?.dataset;const sel=id?'#'+id:a?.a?`[data-a="${a.a}"]${a.k?`[data-k="${a.k}"]`:''}`:'';const op=[...app.querySelectorAll('details[id][open]')].map(x=>x.id);draw();op.forEach(x=>{const o=$('#'+x);if(o)o.open=true});scrollTo(0,y);if(sel)$(sel)?.focus({preventScroll:true})};
// 이 물건을 넘겨받을 사람: 다음 차례 가운데 아직 없고 자리가 있는 사람
const giveTo=k=>{if(S.n<2||(EACH.has(k)&&k!=='water'))return -1;const w=k==='water'?1:W[k][1];for(let d=1;d<S.n;d++){const i=(S.cur+d)%S.n,m=S.mem[i];if(room(m)>=w&&(k==='water'?m.w<12:!m.has.includes(k)))return i}return -1};
// [날짜, 제목, 설명]을 달력 파일로 내려받는다. 그날 오전 9시에 알린다
const cal=(ev,name)=>{const z=x=>`${x.getFullYear()}${String(x.getMonth()+1).padStart(2,'0')}${String(x.getDate()).padStart(2,'0')}`,l=document.createElement('a');l.href=URL.createObjectURL(new Blob(['BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//first-disaster//KO\r\n'+ev.map(([t,s,d],i)=>`BEGIN:VEVENT\r\nUID:${z(t)}-${name}-${i}@first-disaster\r\nDTSTAMP:${z(new Date())}T000000Z\r\nDTSTART;VALUE=DATE:${z(t)}\r\nSUMMARY:${s}\r\nDESCRIPTION:${d}\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${s}\r\nTRIGGER:PT9H\r\nEND:VALARM\r\nEND:VEVENT\r\n`).join('')+'END:VCALENDAR\r\n'],{type:'text/calendar'}));l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),9000)};
function flyItem(k,from,who){
 if(!from||!who.length||matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return;
 const weight=k==='water'?1:k==='food'?.5:W[k][1];
 const [ms,arc,drop]=weight<.2?[210,40,2]:weight<1?[290,32,4]:[360,19,7];
 for(const i of who){
  let target=$(S.n===1?'.solo':`.fam [data-k="${i}"] svg`);
  if(!target||target.getBoundingClientRect().bottom<0)target=$('.top .big');
  const to=target.getBoundingClientRect(),x=from.left+from.width/2,y=from.top+from.height/2;
  const dx=to.left+to.width*.34-x,dy=to.top+to.height*.6-y;
  const el=document.createElement('div');el.className='flight';el.innerHTML=spr(k);
  el.style.left=(x-20)+'px';el.style.top=(y-20)+'px';document.body.append(el);
  const a=el.animate([{transform:'scale(1)'},{transform:`translate(${dx*.45}px,${dy*.45-arc}px) scale(.85)`,offset:.45},
   {transform:`translate(${dx}px,${dy}px) scale(.2)`,opacity:0}],{duration:ms,easing:'ease-in-out'});
  a.oncancel=a.onfinish=()=>el.remove();
  target.animate([{transform:'translateY(0)'},{transform:`translateY(${drop}px)`},{transform:'translateY(0)'}],{delay:ms-40,duration:150});
 }
}
const A={retryArt:loadArt,exchange,resume,secure(){S.secureFirst=true;keep()},
 inspect(d){
  if(S.q!=='furniture')return;
  S.furniture=d.k==='yes';S.q=null;
  S.m.body++;check(S.m,S.h,S.log);
  S.fr='자는 곳 주변을 살폈습니다. 체력 +1칸.';keep()
 },retryCam(){camOn()},common:openCommon,
 dim(){show('dim');camOn()},
 manual(){S.fs.manual=S.fs.denied||S.v==='prep'||!navigator.mediaDevices?.getUserMedia;blackout()},
 stop(){camOff();put(trainingSlot,null);S.fs=null;show('intro')},
 intro(){if(previousGame){S=previousGame;previousGame=null}S.hm='';if(S.ms){S.ms=null;history.replaceState(null,'',location.pathname+location.search)}show('intro')},home(){if(S.runs.length){H.dz=S.dz;H.n=S.n}S.fh='';show('home')},who(){S.better=0;show('who')},pack(){S.room=0;S.said='';show('pack')},pick(){S.said='';show('pick')},again(){start(S.dz)},
 homego(){S.n=H.n;S.cur=0;S.room=0;packAll(ksOf().filter(k=>H.have.includes(k)),H.f,H.w,true);S.better=2;const left=H.w-sum('w');S.said=`우리 집에 있는 것으로 쌌습니다. 물 ${sum('w')}L, 먹을 것 한 사람당 ${H.f}일치입니다.${left>0?` 물 ${left}L는 무거워 집에 두고 나갑니다.`:''}${S.n>1?' 옷이나 우비처럼 각자 필요한 것은 사람 수만큼 있다고 보았습니다. 없으면 빼 주세요.':''}`;show('pack')},
 better,aibag,official,undoOfficial,next,find(){S.fmsg='';find(S.q,'ev')},async relay(){const k=S.q,i=holder(k),m=await task(k,i);if(m&&S.q===k&&S.v==='ev'){S.fmsg=m;find(k,'ev',i)}},async task(d){const m=await task(H.ms[d.k],+d.k);if(m){S.hm=m;keep()}},mgo(){S.fmsg='';find(S.ms.k,'mission')},async mback(){const {k,i,s}=S.ms;S.ms.msg=await send(`[재난 훈련] ${jo(nm(i),'은','는')} ${jo(NAME(k),'을','를')} ${s?took(s)+' 만에 찾았습니다.':'찾지 못했습니다.'}`);keep()},
 ics(){const ev=[['물',H.wd],['음식',H.fd]].filter(x=>x[1]).map(([n,d])=>{const [y,m,a]=d.split('-').map(Number);return [new Date(Math.max(new Date(y,m-1,a-30),Date.now())),`비상 가방의 ${jo(n,'을','를')} 새것으로 바꾸는 날`,`포장에 적힌 날짜는 ${d}입니다. 바꾸면서 손전등 찾기도 다시 해 보세요.`]});
  if(!ev.length){$('#icm').textContent='먼저 물이나 음식의 날짜를 넣어 주세요.';return}
  cal(ev,'비상가방.ics');$('#icm').textContent='달력 파일을 만들었습니다. 파일을 열면 달력에 추가됩니다.'},
 async ask(){const x=nowDo(),k=x.k.slice(1),m=S.v==='end'?await send(`[비상 가방] ${DZ[S.dz].h} 편에서 ${S.out===null?'72시간을 버텼습니다':since(S.out)+'에 체력이 다했습니다'}. 오늘 할 일: ${oneT(x)}. ${x.why} 같은 재난을 해 보세요.`,`${SITE}#try=${base()}`):await send(`[비상 가방] 오늘 할 일: ${oneT(x)}. ${x.why}`,x.k[0]==='@'&&TASK.includes(k)?`${SITE}#find=${k}&who=1`:SITE);if(m){S.om=m;keep()}},
 later(){const x=nowDo();cal([[new Date(day(1)+'T00:00'),`비상 가방: ${oneT(x)}`,`${x.why} ${SITE}`]],'비상가방-할일.ics');$('#onem').textContent='내일 달력 파일을 만들었습니다. 파일을 열면 달력에 추가됩니다.'},
 did(){const k=nowDo().k;if(nowDo().icon){S.handled.push(k);S.om='';keep();return}H.did.push(k);if((k in I||k in N)&&k!=='food'&&!H.have.includes(k))H.have.push(k);put('jaenan-home',H);S.om='';keep()},
 plan(){const d=$('#nx').value;if(!d||d<=today()){$('#plm').textContent='내일 이후의 날짜를 골라 주세요.';return}H.nx=d;put('jaenan-home',H);const k=DR.find(k=>last(k))||'light';cal([[new Date(d+'T00:00'),'재난 훈련: 손전등 찾는 날',`${last(k)?.s?`지난번 ${NAME(k)}: ${took(last(k).s)}. `:''}불을 끄고 몇 초 만에 찾는지 다시 재 보세요. ${SITE}`]],'다음연습.ics');$('#plm').textContent=`${md(d)} 달력 파일을 만들었습니다. 파일을 열면 달력에 추가됩니다.`},
 carry(){const k=S.dn?.s&&S.dn.k;S.boost=S.dn?.s?[k,S.dn.s]:null;if(k&&!any(k))S.mem[0].has.push(k);S.better=0;show('who')},drill(d){S.fh='';if(S.v==='intro'&&d.k==='light'){S.fs={k:'light',back:'intro',training:true};show('prep');return}find(d.k,S.v==='done'?'intro':S.v)},got(){camOff();if(S.fs.training&&S.v==='find'){S.fs.t1=Date.now();S.v='shine'}if(S.v==='shine')shone();else found(true)},shine(){S.fs.t1=Date.now();show('shine');camOn()},lost(){camOff();found(false)},hard(){start('h')},nohome(){S.out0=true;S.q=null;keep()},lit(){S.lit=true;keep()},start(d){start(d.k)},act(d){act(+d.i)},
 who1(d){S.who=S.who.includes(d.k)?S.who.filter(k=>k!==d.k):[...S.who,d.k];S.mem.forEach(m=>m.has=m.has.filter(k=>!(k in X)||S.who.includes(k)));keep()},
 lim(d){const [i,k]=d.k.split('-');S.mem[+i].lim=+k;keep()},'sn-'(){S.n=Math.max(1,S.n-1);S.cur=0;keep()},'sn+'(){S.n=Math.min(4,S.n+1);keep()},
 hint(){S.hint=!S.hint;keep()},cur(d){S.cur=+d.k;S.said='';keep()},room(d){S.room=+d.k;keep()},
 take(d){const k=d.k,C=S.mem[S.cur],who=[],from=$(`[data-a="take"][data-k="${k}"] svg`)?.getBoundingClientRect();
  if(k==='water')mem().forEach((m,i)=>{if(m.w<9&&room(m)>=1){m.w++;who.push(i)}});
  else if(k==='food')mem().forEach((m,i)=>{if(m.f<3&&room(m)>=.5){m.f++;if(!m.has.includes(k))m.has.push(k);who.push(i)}});
  else if(EACH.has(k))mem().forEach((m,i)=>{if(!m.has.includes(k)&&room(m)>=W[k][1]){m.has.push(k);who.push(i)}});
  else{C.has.push(k);who.push(S.cur)}
  S.said=`${jo(NAME(k),'을','를')} ${S.n<2?'담았습니다.':who.length===S.n?'모두의 가방에 담았습니다.':`${who.map(nm).join(', ')}의 가방에 담았습니다.`}${EACH.has(k)&&who.length<S.n?' 나머지는 이미 있거나 자리가 없습니다.':''}`;keep();flyItem(k,from,who)},
 // 한 사람에 물 6L와 식량 3일치. 멜 수 있는 무게를 넘기지 않는 만큼만 담는다
 days(){for(const m of mem()){while(m.f<3&&free(m)>=.5)m.f++;if(m.f&&!m.has.includes('food'))m.has.push('food');while(m.w<6&&free(m)>=1)m.w++}const w=sum('w'),all=6*S.n;S.said=`물 ${w}L와 식량을 담았습니다.${w<all?` ${S.n>1?S.n+'명이 ':''}사흘 마실 물은 ${all}L인데, 멜 수 있는 무게에 맞췄습니다.`:` ${S.n>1?S.n+'명이 ':''}사흘 마실 양입니다.`}`;keep()},
 drop(d){const k=d.k,m=S.mem[S.cur];if(k==='water')m.w--;else if(k==='food'&&m.f>1)m.f--;else{m.has=m.has.filter(x=>x!==k);if(k==='food')m.f=0}S.said=`${jo(NAME(k),'을','를')} 뺐습니다.`;keep()},
 give(d){const k=d.k,i=giveTo(k);if(i<0)return;const m=S.mem[S.cur],to=S.mem[i];if(k==='water'){m.w--;to.w++}else{m.has=m.has.filter(x=>x!==k);to.has.push(k)}S.said=`${jo(k==='water'?'물 1L':NAME(k),'을','를')} ${nm(i)}에게 넘겼습니다.`.replace('물 1L을','물 1L를');keep()},
 'n-'(){H.n=Math.max(1,H.n-1);keep()},'n+'(){H.n=Math.min(4,H.n+1);keep()},'hw-'(){H.w=Math.max(0,H.w-1);keep()},'hw+'(){H.w=Math.min(99,H.w+1);keep()},'hf-'(){H.f=Math.max(0,H.f-1);keep()},'hf+'(){H.f=Math.min(3,H.f+1);keep()},dz(d){H.dz=d.k;keep()},
 async copy(){let ok=1;try{await navigator.clipboard.writeText($('#txt').value)}catch{ok=0;$('#txt').select()}$('#cp').textContent=ok?'복사했습니다. 가족 대화방에 붙여 넣으세요.':'자동으로 복사하지 못했습니다. 선택된 글을 직접 복사해 주세요.'}};
addEventListener('pointerdown',e=>{from=spot;beam(e.clientX,e.clientY)});addEventListener('pointermove',e=>beam(e.clientX,e.clientY));addEventListener('touchmove',e=>beam(e.touches[0].clientX,e.touches[0].clientY),{passive:true});
app.addEventListener('focusin',e=>{if($('#veil')&&e.target.matches('button:focus-visible')){const q=e.target.getBoundingClientRect();beam(q.left+q.width/2,q.top+q.height/2)}});
// 아직 비추지 않은 단추를 모르고 누르면 먼저 비추기만 한다
const unseen=(b,e)=>$('#veil')&&e.detail&&e.pointerType!=='mouse'&&b.dataset.a==='act'&&Math.hypot(e.clientX-from[0],e.clientY-from[1])>150;
function allowNew(a){
 const light=a==='drill'&&S.v==='intro',common=a==='common';
 if(!light&&!common&&!['carry','homego'].includes(a)&&!(a==='who'&&S.v==='intro'))return true;
 const key=light?trainingSlot:slot(common),label=light?'정전 훈련':common?'공통 준비물':'내 가방';
 if(!(light?get(key,null):saved(common)))return true;
 if(!confirm(label+' 진행 기록을 지우고 새로 시작할까요?'))return false;
 put(key,null);return true
}
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&!unseen(b,e)&&allowNew(b.dataset.a))A[b.dataset.a](b.dataset)});
app.addEventListener('change',e=>{const t=e.target;if(t.dataset.h){H.have=t.checked?[...H.have,t.dataset.h]:H.have.filter(k=>k!==t.dataset.h);keep()}else if(t.id==='city'){H.city=t.value;put('jaenan-home',H);wx=null;keep();forecast()}else if(t.dataset.m){H.ms[t.dataset.m]=t.value;put('jaenan-home',H)}else if(t.id==='wd'||t.id==='fd'){H[t.id]=t.value;put('jaenan-home',H);$('#due').innerHTML=due()}});
// 가족이 받은 주소. #try에는 재난 종류만 있고 이름이나 가방 내용은 없다
const hash=()=>{const r=location.hash.match(/^#try=([tqfh])$/);if(r){S.want=r[1];S.v='intro';return true}const m=location.hash.match(/^#find=([a-z]+)&who=([1-3])$/);if(m&&TASK.includes(m[1])){S.ms={k:m[1],i:+m[2]};S.v='mission';return true}};
const boot=()=>{hash();draw();forecast()};
boot();addEventListener('hashchange',()=>{if(hash())draw()});
}
