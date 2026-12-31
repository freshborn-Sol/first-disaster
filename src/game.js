// 이번 생에 재난은 처음이라: 72시간 비상 가방 게임
// data/genrank.json은 scripts/fetch_genrank.py가 GenRank.com API 응답으로 매주 새로 만든다.
const box=document.getElementById('app');
const fail=m=>{box.insertAdjacentHTML('afterbegin',`<div class="fail" role="alert"><p>${m}</p><button class="alt" onclick="location.reload()">다시 불러오기</button></div>`)};
async function load(){
  const stop=new AbortController(),t=setTimeout(()=>stop.abort(),10000);
  try{
    const r=await fetch('data/genrank.json',{signal:stop.signal,cache:'no-cache'});
    if(!r.ok)throw new Error(r.status);
    const d=await r.json();
    if(!d.bags?.length)throw new Error('empty');
    return d;
  }finally{clearTimeout(t)}
}
box.setAttribute('aria-busy','true');
load().then(GR=>{box.removeAttribute('aria-busy');play(GR)}).catch(e=>fail(e.message==='empty'?'GenRank.com에서 받은 답이 비어 있습니다. 잠시 뒤 다시 열어 주세요.':e.name==='AbortError'?'AI 추천 자료를 받는 데 너무 오래 걸립니다. 인터넷 연결을 확인해 주세요.':'AI 추천 자료를 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.'));

function play(GR){
const Q='https://www.genrank.com/ko-kr/q/disaster-survival-bags';
const GQ='https://www.genrank.com/ko-kr/q/';
const GD='https://gangdong.go.kr/web/newportal/contents/gdp_005_006_004_001_002', IC='https://www.incheon.go.kr/safe/SAFE020501', KMA='https://www.weather.go.kr/w/hazard/typhoon/safety-guide.do', EQ='https://www.incheon.go.kr/safe/SAFE020106', RDY='https://www.ready.gov/sites/default/files/2021-11/emergency-supply-list_korean.pdf', JP='https://www.kantei.go.jp/jp/headline/bousai/sonae.html', KB='https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/download/pdf/1-4-1.pdf', UCL='https://mobile.newsis.com/view/NISX20230209_0002187565';
// 공식 목록(강동구, 인천시)에 있는 물건. [이름, 무게kg(게임 규칙), 태풍 우선, 지진 우선]. 우선 표시는 우리가 정한 초안
const I={food:['비상식량',1.5,1,1],light:['손전등',.2,1,1],battery:['여분 건전지',.2,1,1],radio:['라디오',.3,1,1],power:['보조배터리',.4,1,1],aid:['구급상자',.5,1,1],meds:['먹는 약',.1,1,1],raincoat:['우비',.3,1,0],blanket:['은박 담요',.1,1,1],clothes:['여벌 옷과 양말',.8,1,0],docs:['신분증 복사본',.1,1,1],cash:['현금',.1,1,1],whistle:['호루라기',.1,0,1],mask:['마스크',.1,0,1],gloves:['장갑',.1,0,1],helmet:['헬멧',.4,0,1],hygiene:['물티슈와 위생용품',.5,0,0],toilet:['휴대용 화장실 봉투',.5,1,1],tool:['멀티툴(접이식 만능 칼)',.3,0,0],rope:['밧줄이나 방수 천',.8,0,0]};
// 내 상황에 따라 더해지는 물건. meds는 위 목록에 있으므로 상황이 켜지면 꼭 필요한 물건이 된다
const X={glasses:['여분 안경',.1],baby:['분유와 기저귀',1.5],pet:['사료와 배변패드',1],pad:['생리용품',.2]};
const WHO=[['meds','매일 먹는 약이 있어요','약을 꼭 챙겨야 함'],['glasses','안경이나 렌즈를 써요','여분 안경'],['pad','생리용품이 필요해요','생리용품'],['baby','아기와 살아요','분유와 기저귀'],['pet','반려동물과 살아요','사료와 배변패드']];
const HURT={meds:'매일 먹던 약을 이틀째 못 먹었습니다.',glasses:'렌즈를 더 낄 수 없는데 안경이 없습니다.',pad:'생리용품이 없어 대피소를 돌며 구했습니다.',baby:'분유가 없어 아기가 밤새 울었습니다.',pet:'사료가 없어 내 식량을 나눠 줬습니다.'};
// AI도 공식 목록도 권하지 않은 물건. 양초는 공식 목록에는 있지만 기상청은 정전 때 쓰지 말라고 안내
const J={candle:['양초',.2],album:['가족 앨범',1],game:['게임기',.5],laptop:['노트북',1.5]};
const W={...I,...X,...J}, NAME=k=>k==='water'?'물':W[k][0], OFF=k=>k==='water'||k in I||k in X||k==='candle';
const ROOM=[['부엌','#d9e4cf','water food meds hygiene tool candle'],['거실','#f0dcc0','light radio battery aid album game'],['내 방','#cddfe6','power clothes blanket docs cash laptop'],['현관','#e3d5dc','raincoat gloves mask whistle helmet rope toilet']];
const s=x=>x.split(' ');
// 물건별 GenRank 질문, 2026-12-27 주 순위의 위쪽 이름. 맞는 질문이 없는 물건은 넣지 않음
const G=GR.items;
const WEEK=(([y,m,d])=>`${+y}년 ${+m}월 ${+d}일`)(GR.week.split('-'));
// GenRank 질문 「재난 대비 생존 가방 추천해 줘」, 2026-12-27 답. w가 0이 아닌 값은 게임에서 쓰는 물의 양
const B=GR.bags;
// 멜 수 있는 무게는 일본 지자체의 비상 가방 안내(여성 10kg, 남성 15kg)를 따른다. 물건 하나하나의 무게는 게임이 정한 어림값
const MAX=15, heavyAt=()=>S.lim, KOBE='https://www.city.kobe.lg.jp/documents/18487/bichiku.pdf';
const cnt=k=>k==='water'?6:B.filter(b=>b.has.includes(k)).length;
const kg=(has,w,f=3)=>Math.round((w+has.reduce((a,k)=>a+(k==='food'?f*.5:W[k][1]),0))*10)/10;

const DZ={
t:{n:'태풍',d:'미리 알고 준비할 수 있지만, 비와 정전이 길게 이어집니다.',pic:'road',rumor:'둑이 터졌대!',url:KMA,ev:[
 {pic:'home',t:'수도가 곧 끊길 수 있다고 합니다',d:'바람이 창문을 때립니다. 나가기 전에 한 가지를 할 시간이 있습니다.',ch:[
  {t:'욕조에 물을 받아 둔다',r:'씻고 변기에 쓸 물이 생겼습니다. 덕분에 마실 물 1L를 아꼈습니다.',water:1,src:'기상청 태풍 행동요령도 물이 끊길 때를 대비해 욕조에 물을 받아 두라고 안내합니다.'},
  {t:'휴대폰을 끝까지 충전한다',r:'배터리가 가득 찼습니다. 잠시 뒤 수도꼭지에서는 바람 소리만 납니다.',batt:1}]},
 {pic:'home',t:'베란다 창문이 덜컹거립니다',d:'밖에 둔 화분이 흔들리고, 유리에서 삐걱 소리가 납니다.',ch:[
  {t:'밧줄로 화분과 의자를 묶는다',need:'rope',r:'날아갈 물건이 없어졌습니다. 마음 놓고 한숨 잤습니다.',body:1},
  {t:'창문을 잠그고 안쪽 방으로 간다',r:'무언가 유리에 부딪히는 소리가 났지만 안쪽 방은 괜찮았습니다.'},
  {t:'창가에서 밖을 지켜본다',bad:1,r:'화분이 유리를 깨고 들어왔습니다. 팔을 베였습니다.',body:-2}]},
 {pic:'dark',t:'불이 모두 꺼졌습니다',d:'아파트 전체가 정전입니다. 무엇으로 집 안을 밝힐까요?',ch:[
  {t:'손전등을 켠다',need:'light',r:'복도까지 환해졌습니다. 가방을 바로 찾았습니다.'},
  {t:'양초를 켠다',need:'candle',bad:1,r:'바람에 커튼이 촛불 쪽으로 날립니다. 놀라 끄다가 손을 데었습니다.',body:-2,src:'지자체 비상용품 목록에는 양초가 있지만, 기상청은 정전 때 양초 대신 손전등이나 휴대폰을 쓰라고 안내합니다.'},
  {t:'휴대폰 불빛으로 버틴다',r:'밝기는 충분하지만 배터리가 빠르게 줄었습니다.',batt:-1}]},
 {pic:'road',t:'대피소로 가라는 문자가 왔습니다',d:'골목에 물이 차오릅니다. 대피소까지 길이 두 개입니다.',ch:[
  {t:'지하차도로 가로지른다',sub:'5분',bad:1,r:'입구부터 물이 차 있어 되돌아 나왔습니다. 온몸이 젖고 물병 하나를 놓쳤습니다.',body:-2,water:-.5,src:'기상청은 침수된 도로와 지하차도로 다니지 말라고 안내합니다.'},
  {t:'높은 길로 돌아간다',sub:'25분',walk:1,alt:'raincoat',r:'우비를 꺼내 입고 걸었습니다. 옷이 거의 젖지 않았습니다.',no:'우비가 없어 25분 동안 비를 그대로 맞았습니다.',nob:-2}]},
 {pic:'gym',t:'대피소 입구에서 이름을 적습니다',d:'휴대폰이 꺼진 사람들이 신분을 확인하지 못해 줄이 길어집니다.',ch:[
  {t:'신분증 복사본을 보여 준다',need:'docs',r:'바로 자리를 받았습니다. 벽 쪽이라 등을 기댈 수 있습니다.',body:1},
  {t:'휴대폰에 저장한 사진을 찾는다',r:'한참 뒤져 찾았습니다. 화면을 오래 켜 두었습니다.',batt:-1},
  {t:'줄을 다시 선다',r:'젖은 채로 한 시간을 더 서 있었습니다.',body:-1}]},
 {pic:'gym',t:'체육관 바닥이 차갑습니다',d:'대피소의 밤입니다. 나눠 주던 담요는 이미 다 떨어졌습니다.',ch:[
  {t:'은박 담요를 덮는다',need:'blanket',r:'바스락거리지만 따뜻합니다. 몇 시간은 잤습니다.'},
  {t:'마른 옷으로 갈아입는다',need:'clothes',r:'젖은 양말을 벗으니 살 것 같습니다.'},
  {t:'종이 상자를 깔고 눕는다',r:'등은 덜 시리지만 거의 자지 못했습니다.',body:-1}]},
 {pic:'gym',t:'젖은 신발에 발뒤꿈치가 까졌습니다',d:'걸을 때마다 쓰라립니다. 내일도 걸어야 합니다.',ch:[
  {t:'구급상자에서 밴드를 꺼낸다',need:'aid',r:'닦고 붙이니 걸을 만합니다.'},
  {t:'마른 양말로 갈아 신는다',need:'clothes',r:'발이 마르니 통증이 줄었습니다.'},
  {t:'그냥 둔다',r:'다음 날 더 부어올랐습니다.',body:-1}]},
 {pic:'shop',t:'편의점이 현금만 받습니다',d:'정전으로 카드 단말기가 멈췄습니다. 물은 몇 병 남았습니다.',ch:[
  {t:'현금으로 물을 산다',need:'cash',r:'물 1L를 샀습니다. 뒤에 선 사람은 카드만 들고 있었습니다.',water:1},
  {t:'휴대폰을 충전해 주고 물을 얻는다',need:'power',r:'보조배터리를 나눠 쓰고 작은 물 한 병을 받았습니다.',water:.5,batt:-1},
  {t:'그냥 돌아온다',r:'빈손으로 돌아왔습니다. 다리가 무겁습니다.',body:-1}]},
 {pic:'gym',t:'사흘째 씻지 못했습니다',d:'화장실 물도 약하게 나옵니다. 옆 사람이 기침을 합니다.',ch:[
  {t:'물티슈로 손과 얼굴을 닦는다',need:'hygiene',r:'개운해졌습니다. 옆 사람에게도 몇 장 건넸습니다.',body:1},
  {t:'마실 물로 손을 씻는다',r:'깨끗해졌지만 물 0.5L를 썼습니다.',water:-.5},
  {t:'그대로 밥을 먹는다',r:'밤에 배가 아파 거의 자지 못했습니다.',body:-1}]},
 {pic:'rumor',t:'"둑이 터졌대!" 누군가 외칩니다',d:'사람들이 짐을 챙겨 뛰기 시작합니다. 휴대폰은 잘 터지지 않습니다.',ch:[
  {t:'라디오를 켜 확인한다',need:'radio',r:'둑은 멀쩡하고 비가 약해진다고 합니다. 옆 사람들에게도 알려 줬습니다.'},
  {t:'사람들을 따라 뛴다',bad:1,r:'한 시간 뒤 헛소문이었다는 걸 알았습니다. 물을 많이 마셨습니다.',body:-2,water:-.5},
  {t:'관리자를 찾아가 물어본다',r:'한참 줄을 서서 헛소문이라는 말을 들었습니다.',body:-1}]}]},
q:{n:'지진',d:'예고 없이 옵니다. 흔들림이 멈춘 뒤 유리와 먼지를 뚫고 나갑니다.',pic:'quake',rumor:'더 큰 게 온대!',url:EQ,ev:[
 {pic:'quake',t:'집 전체가 흔들립니다',d:'책이 쏟아지고 전등이 크게 흔들립니다.',ch:[
  {t:'바로 밖으로 뛰어나간다',bad:1,r:'넘어지는 책장에 어깨를 부딪혔습니다.',body:-2,src:'행동요령은 흔들리는 동안 탁자 아래로 들어가 몸을 보호하라고 안내합니다.'},
  {t:'탁자 아래로 들어가 다리를 잡는다',r:'책이 탁자 위로 떨어졌습니다. 1분쯤 지나자 흔들림이 멈췄습니다.',src:'흔들림이 멈추면 전기와 가스를 끄고 문을 열어 출구를 확보하라고 안내합니다.'}]},
 {pic:'stairs',t:'이제 건물 밖으로 나가야 합니다',d:'땅이 또 흔들릴 수 있습니다. 복도에 유리 조각이 떨어져 있습니다.',ch:[
  {t:'엘리베이터를 탄다',bad:1,r:'두 층 내려가다 멈췄습니다. 한참 뒤에야 문이 열렸습니다.',body:-2,batt:-1,src:'행동요령은 엘리베이터 대신 계단으로 대피하라고 안내합니다.'},
  {t:'계단으로 내려간다',walk:1,alt:'helmet',r:'헬멧 위로 부스러기가 떨어졌지만 다치지 않았습니다.',no:'가방을 머리 위로 들고 내려왔습니다. 팔이 저립니다.',nob:-1,src:'머리는 가방이나 손으로라도 보호하고, 계단으로 내려가라고 안내합니다.'}]},
 {pic:'park',t:'공원에 도착했지만 먼지가 자욱합니다',d:'무너진 담에서 날린 먼지로 눈과 목이 따갑습니다.',ch:[
  {t:'마스크를 쓴다',need:'mask',r:'숨쉬기가 한결 편해졌습니다.'},
  {t:'수건에 물을 적셔 입을 가린다',r:'조금 낫지만 마실 물을 썼습니다.',water:-.5},
  {t:'그냥 참는다',r:'밤새 기침이 멈추지 않았습니다.',body:-1}]},
 {pic:'alley',t:'골목이 막혀 길을 돌아가야 합니다',d:'담이 무너져 있고, 저쪽에 구조대원이 보입니다.',ch:[
  {t:'호루라기를 분다',need:'whistle',r:'세 번 불자 구조대원이 손을 들어 안전한 길을 알려 줬습니다.'},
  {t:'장갑을 끼고 무너진 돌을 치운다',need:'gloves',r:'한 사람이 지날 틈을 냈습니다. 손은 다치지 않았습니다.',body:-1},
  {t:'목이 쉬도록 외친다',r:'한참 뒤에야 알아봤습니다. 목이 타서 물을 많이 마셨습니다.',body:-1,water:-.5}]},
 {pic:'park',t:'공원에서 밤을 보내야 합니다',d:'건물 안은 아직 위험합니다. 땅에서 찬 기운이 올라옵니다.',ch:[
  {t:'은박 담요를 두른다',need:'blanket',r:'몸이 떨리지 않습니다. 번갈아 눈을 붙였습니다.'},
  {t:'여벌 옷을 겹쳐 입는다',need:'clothes',r:'목과 발이 따뜻해지니 견딜 만합니다.'},
  {t:'신문지를 깔고 앉아 있는다',r:'새벽까지 떨었습니다.',body:-1}]},
 {pic:'park',t:'나눠 받은 통조림에 따개가 없습니다',d:'이웃이 한 캔을 건넸습니다. 그런데 손으로는 열 수 없습니다.',ch:[
  {t:'멀티툴로 연다',need:'tool',r:'금방 열렸습니다. 한 끼를 아꼈습니다.',food:1},
  {t:'시멘트 바닥에 갈아서 연다',r:'겨우 열었지만 손이 까지고 땀이 났습니다.',food:1,body:-1},
  {t:'다른 가족에게 준다',r:'따개가 있는 가족이 고맙다며 물을 조금 나눠 줬습니다.',water:.5}]},
 {pic:'stairs',t:'집에 두고 온 것이 생각났습니다',d:'조용해진 지 몇 시간 됐습니다. 집까지는 5분입니다.',ch:[
  {t:'얼른 들어갔다 나온다',bad:1,r:'계단에서 다시 흔들렸습니다. 난간을 붙잡고 한참 버텼습니다.',body:-2},
  {t:'안전하다는 안내를 기다린다',r:'얼마 뒤 땅이 또 흔들렸습니다. 들어가지 않길 잘했습니다.'}]},
 {pic:'gym',t:'대피소 화장실에 물이 나오지 않습니다',d:'한 칸에 수십 명이 줄을 서 있습니다.',ch:[
  {t:'휴대용 화장실 봉투를 쓴다',need:'toilet',r:'줄을 서지 않고 해결했습니다. 옆 가족에게도 하나 나눠 줬습니다.'},
  {t:'물을 덜 마시며 참는다',bad:1,r:'어지럽고 체력이 빠집니다.',body:-2},
  {t:'한 시간 줄을 선다',r:'추운 복도에서 오래 서 있었습니다.',body:-1}]},
 {pic:'gym',t:'가족과 연락이 닿지 않습니다',d:'모두가 한꺼번에 전화를 걸어 연결이 되지 않습니다.',ch:[
  {t:'보조배터리를 꽂고 문자를 남긴다',need:'power',r:'한 시간 뒤 답이 왔습니다. 모두 무사합니다.',body:1},
  {t:'문자 한 통만 남기고 끈다',r:'짧은 문자는 통화보다 잘 갔습니다. 배터리는 조금 줄었습니다.',batt:-1},
  {t:'연결될 때까지 전화를 건다',bad:1,r:'끝내 연결되지 않았고 휴대폰이 뜨거워졌습니다.',batt:-2,body:-1}]},
 {pic:'rumor',t:'"더 큰 게 온대!" 누군가 외칩니다',d:'메신저로 받은 글이라고 합니다. 사람들이 술렁입니다.',ch:[
  {t:'라디오를 켜 확인한다',need:'radio',r:'그런 발표는 없었습니다. 자리로 돌아와 쉬었습니다.',src:'행동요령은 라디오나 공공기관의 안내에 따라 움직이라고 합니다.'},
  {t:'휴대폰으로 찾아본다',r:'느린 화면을 한 시간 붙잡고서야 헛소문인 걸 알았습니다.',batt:-2}]}]},
z:{n:'좀비',tag:'가상 훈련',d:'실제로 일어나는 재난이 아닙니다. 익숙하지 않은 상황에서 같은 가방을 시험해 봅니다.',pic:'street',rumor:'남쪽은 안전하대!',ev:[
 {pic:'street',t:'창밖 사람들이 이상하게 걷습니다',d:'가상 훈련입니다. 집을 떠나기 전에 한 가지를 할 수 있습니다.',ch:[
  {t:'빈 병에 물을 가득 채운다',r:'수도가 끊기기 전에 1L를 더 받았습니다.',water:1},
  {t:'휴대폰을 끝까지 충전한다',r:'배터리가 가득 찼습니다.',batt:1}]},
 {pic:'dark',t:'현관문이 천천히 흔들립니다',d:'누군가 밖에서 손잡이를 밀고 있습니다.',ch:[
  {t:'밧줄로 손잡이를 묶는다',need:'rope',r:'단단히 고정됐습니다. 소리가 멀어졌습니다.',body:1},
  {t:'책장을 밀어 막는다',r:'막았지만 허리가 뻐근합니다.',body:-1},
  {t:'누구인지 문을 열어 본다',bad:1,r:'얼른 다시 닫았습니다. 온 힘을 다 썼습니다.',body:-2}]},
 {pic:'dark',t:'건물이 어두워졌습니다',d:'소리를 내지 않고 복도를 지나야 합니다.',ch:[
  {t:'손전등을 낮게 비춘다',need:'light',r:'발밑의 깡통을 피했습니다. 아무도 돌아보지 않습니다.'},
  {t:'휴대폰 불빛을 쓴다',r:'가는 내내 알림이 울릴까 조마조마했습니다.',batt:-1}]},
 {pic:'street',t:'옥상 대피소까지 가야 합니다',d:'큰길은 가깝고, 뒷담은 높습니다.',ch:[
  {t:'큰길로 뛴다',sub:'3분',bad:1,r:'전부 이쪽을 봤습니다. 죽을힘을 다해 뛰다 물병을 떨어뜨렸습니다.',body:-2,water:-1},
  {t:'뒷담을 넘는다',sub:'20분',walk:1,alt:'gloves',r:'장갑 덕분에 철망을 쉽게 넘었습니다.',no:'맨손으로 철망을 잡다가 손바닥이 까졌습니다.',nob:-1}]},
 {pic:'stairs',t:'계단에서 무릎이 까졌습니다',d:'물린 건 아닙니다. 그래도 그냥 두면 덧납니다.',ch:[
  {t:'구급상자를 연다',need:'aid',r:'소독하고 밴드를 붙였습니다. 다시 걸을 만합니다.'},
  {t:'마실 물로 씻는다',r:'깨끗해졌지만 물 1L를 썼습니다.',water:-1},
  {t:'참고 걷는다',r:'걸을 때마다 욱신거립니다.',body:-1}]},
 {pic:'stairs',t:'옥상 문의 나사가 녹슬었습니다',d:'손잡이가 헛돕니다. 아래층에서 발소리가 들립니다.',ch:[
  {t:'멀티툴로 나사를 푼다',need:'tool',r:'나사 두 개를 풀자 문이 열렸습니다.'},
  {t:'어깨로 밀어 연다',r:'세 번 만에 열렸습니다. 어깨가 얼얼합니다.',body:-1},
  {t:'휴대폰 불빛으로 다른 계단을 찾는다',r:'옆 동 계단으로 돌아 올라왔습니다.',batt:-1}]},
 {pic:'roof',t:'옥상에 밤바람이 붑니다',d:'가릴 곳이 없습니다. 아침까지 버텨야 합니다.',ch:[
  {t:'우비를 겹쳐 입는다',need:'raincoat',r:'바람이 들지 않으니 한결 낫습니다.'},
  {t:'여벌 옷을 껴입는다',need:'clothes',r:'목까지 감싸니 잠이 왔습니다.'},
  {t:'벽에 붙어 웅크린다',r:'이가 부딪히는 소리를 들으며 밤을 새웠습니다.',body:-1}]},
 {pic:'roof',t:'멀리 헬기가 지나갑니다',d:'옥상에 있다는 걸 알려야 합니다.',ch:[
  {t:'은박 담요를 펼쳐 흔든다',need:'blanket',r:'햇빛이 번쩍 반사됐습니다. 헬기가 방향을 틀었습니다.'},
  {t:'호루라기를 분다',need:'whistle',r:'헬기에는 안 들렸지만 옆 건물 사람들이 손을 흔들어 줬습니다.',body:-1},
  {t:'옷을 벗어 흔든다',r:'한참 흔든 끝에 겨우 알아봤습니다. 몸이 얼었습니다.',body:-2}]},
 {pic:'roof',t:'아래층에서 연기가 올라옵니다',d:'눈이 맵습니다. 헬기가 올 때까지 옥상을 떠날 수 없습니다.',ch:[
  {t:'마스크를 쓰고 바람을 등진다',need:'mask',r:'기침이 멎었습니다.'},
  {t:'수건에 물을 적셔 입을 가린다',r:'조금 낫지만 마실 물을 썼습니다.',water:-.5},
  {t:'그냥 참는다',r:'목이 쉬고 머리가 아픕니다.',body:-1}]},
 {pic:'rumor',t:'"남쪽은 안전하대!" 누군가 외칩니다',d:'헬기는 9시간 뒤에 다시 온다고 했습니다.',ch:[
  {t:'라디오를 켜 확인한다',need:'radio',r:'남쪽 이야기는 없습니다. 옥상에서 기다리라는 방송이 나옵니다.'},
  {t:'사람들을 따라 내려간다',bad:1,r:'두 층 만에 되돌아왔습니다. 괜히 힘만 뺐습니다.',body:-2,water:-.5},
  {t:'난간에서 남쪽을 오래 살핀다',r:'불빛 하나 없습니다. 바람을 맞으며 한참 서 있었습니다.',body:-1}]}]}};
const EVS=()=>DZ[S.dz].ev;
// 72시간을 9시간씩 8구간으로 나눈다. 장면 10개가 시작하는 시각이고, 0시간과 27시간에는 장면이 둘이다
const T=[0,0,9,18,27,27,36,45,54,63], END=72;
const M={water:['물','L',6],food:['식량','끼',6],batt:['배터리','칸',7],body:['체력','칸',8]};
const LOST={water:'물이',food:'식량이',batt:'배터리가',body:'체력이'};

// ---------- 그림 ----------
const bag=(c,x=0,y=0,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M28 14c0-16 28-16 28 0" fill="none" stroke="#12302f" stroke-width="6"/><rect x="6" y="12" width="72" height="80" rx="20" fill="${c}"/><path d="M58 12q20 2 20 20v40q0 20-20 20z" fill="#12302f" opacity=".2"/><path d="M12 22q8-8 18-7" stroke="#fff" stroke-width="4" opacity=".6" fill="none" stroke-linecap="round"/><path d="M6 40q36 14 72 0" stroke="#12302f" stroke-width="4" fill="none"/><rect x="18" y="56" width="48" height="28" rx="8" fill="#fff" opacity=".28"/><path d="M18 64h48" stroke="#12302f" stroke-width="3"/><rect x="37" y="40" width="10" height="14" rx="3" fill="#f2efe2"/></g>`;
const kid=(x,y,c,k=1,lean=0)=>`<g transform="translate(${x} ${y}) rotate(${lean}) scale(${k})"><ellipse cx="4" cy="2" rx="46" ry="7" fill="#0d3033" opacity=".4"/>${bag(c,-62,-122,.92)}<path d="M-6-42l-10 40h15l9-30 8 30h15l-8-42z" fill="#24454f"/><path d="M-16 0h20M16 0h20" stroke="#f2efe2" stroke-width="8" stroke-linecap="round"/><path d="M-10-100q20-10 34 2l4 60h-40z" fill="#f4d35e"/><path d="M16-100q9 2 10 12l2 50h-12z" fill="#c99b2b"/><path d="M-2-96q-8 26 2 48" stroke="#12302f" stroke-width="6" fill="none"/><path d="M12-86q22 14 32 4" stroke="#f4d35e" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="47" cy="-83" r="6" fill="#f3c7a2"/><circle cx="10" cy="-122" r="25" fill="#f3c7a2"/><path d="M-16-120q-4-34 28-32 26 2 24 26-12-12-28-10-8 12-24 16z" fill="#2b2320"/><circle cx="17" cy="-119" r="3" fill="#12302f"/><circle cx="29" cy="-119" r="3" fill="#12302f"/><path d="M19-107q5-4 10 0" stroke="#12302f" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const rain=`<g class="rain" stroke="#e8f6f1" stroke-width="2" opacity=".55" stroke-linecap="round">${Array.from({length:62},(_,i)=>{const x=(i*97)%780,y=(i*61)%430-20;return `<path d="M${x} ${y}l-9 30"/>`}).join('')}</g>`;
const flats=(x,w,h,c,lit)=>`<g transform="translate(${x} ${320-h})"><rect width="${w}" height="${h}" fill="${c}"/><rect x="${w*.76}" width="${w*.24}" height="${h}" fill="#0f3a3f" opacity=".22"/>${Array.from({length:Math.floor(h/30)*3},(_,i)=>`<rect x="${10+(i%3)*(w-20)/3}" y="${12+Math.floor(i/3)*30}" width="${(w-20)/3-7}" height="15" fill="${lit&&(i*7)%5<2?'#ffe3a0':'#2c6468'}"/>`).join('')}</g>`;
const sky=(a,b)=>`<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="760" height="400" fill="url(#sk)"/>`;
const cloud=`<path d="M-20 0h800v62q-50 34-100 6-40 44-104 10-50 38-110 2-52 42-118 4-60 36-112-4-60 40-116 0-60 30-120-6-60 26-120-10z" fill="#2f6b6f"/><path d="M-20 0h800v30q-80 30-160 4-90 34-180 2-90 34-190 0-80 26-270-4z" fill="#205659"/>`;
const pic={
 quake:()=>`<rect width="760" height="400" fill="#d6cbb2"/><g transform="rotate(-3 380 200)"><path d="M-20 320h800v110H-20z" fill="#8a6f52"/><path d="M380-20v70" stroke="#12302f" stroke-width="4"/><g transform="rotate(24 380 50)"><path d="M346 50h68l22 44H324z" fill="#e0a93b"/><circle cx="380" cy="100" r="11" fill="#fff6dc"/></g><g transform="rotate(13 640 320)"><path d="M560 90h140v230H560z" fill="#7a5f45"/><path d="M572 104h116v58H572zM572 174h116v58H572zM572 244h116v62H572z" fill="#4d3a29"/><path d="M578 118h14v44h-14zM622 124h14v38h-14z" fill="#d8482a"/><path d="M596 122h12v40h-12zM600 190h14v42h-14z" fill="#5487b8"/></g><g><path d="M520 210l34-12 10 26-34 12z" fill="#3f9d7c"/><path d="M492 268l36 8-6 26-36-8z" fill="#d8482a"/><path d="M548 296l30-16 12 22-30 16z" fill="#e0a93b"/></g><path d="M120 216h270v20H120z" fill="#5f4935"/><path d="M136 236h18v90h-18zM356 236h18v90h-18z" fill="#5f4935"/><g stroke="#12302f" stroke-width="4" fill="none" opacity=".55"><path d="M60 70q-14 14 0 28t0 28M90 60q-14 14 0 28t0 28M716 50q14 14 0 28t0 28"/></g><g transform="translate(250 326)"><path d="M-40 0q-4-52 34-54 38 4 40 54z" fill="#f4d35e"/><circle cx="6" cy="-60" r="21" fill="#f3c7a2"/><path d="M-16-60q-2-28 24-26 20 2 20 22-24-10-44 4z" fill="#2b2320"/><path d="M-26-30q-10-30 10-44M34-30q12-30-8-46" stroke="#f4d35e" stroke-width="12" fill="none" stroke-linecap="round"/></g>${bag(S.c,170,244,.8)}</g>`,
 stairs:()=>`<rect width="760" height="400" fill="#b9cabf"/><path d="M0 400V120h130v56h130v56h130v56h130v56h240v56z" fill="#7d9490"/><path d="M0 120h130v12H0zM130 176h130v12H130zM260 232h130v12H260zM390 288h130v12H390zM520 344h240v12H520z" fill="#dfe7e4"/><path d="M0 60l520 224" stroke="#5f4935" stroke-width="12"/><path d="M80 94v44M210 150v44M340 206v44M470 262v44" stroke="#5f4935" stroke-width="7"/><rect x="590" y="110" width="110" height="60" rx="6" fill="#2f8f63"/><text x="645" y="149" text-anchor="middle" font-size="25" font-weight="700" fill="#fff">비상구</text><path d="M560 30l22 36 14-22 20 44 18-30 26 26" stroke="#12302f" stroke-width="4" fill="none" opacity=".6"/><g fill="#eaf6f4" stroke="#7d9490" stroke-width="2"><path d="M430 284l12-16 8 18zM556 340l16-20 8 22zM690 340l10-18 14 20z"/></g><g fill="#8a9c98"><path d="M300 90l14-6 6 12-14 6zM380 130l10-4 4 10-10 4zM250 50l10-4 4 10-10 4z"/></g>`+kid(300,238,S.c,1.05,4),
 park:()=>sky('#c9b78f','#e6dcc0')+flats(20,100,150,'#a89c80')+`<g transform="rotate(7 600 320)">${flats(570,110,170,'#a89c80')}</g><path d="M0 300h760v100H0z" fill="#7f9a6a"/><path d="M0 330q190-20 380 0t380-4" stroke="#6b8558" stroke-width="5" fill="none"/><path d="M150 300v-70" stroke="#5f4935" stroke-width="16"/><circle cx="150" cy="196" r="52" fill="#4f7d4b"/><circle cx="186" cy="212" r="34" fill="#5f8f58"/><path d="M640 356h90v12h-90zM650 368h10v22h-10zM710 368h10v22h-10z" fill="#7a5f45"/><rect x="270" y="200" width="120" height="58" rx="6" fill="#2f8f63"/><path d="M325 258h10v60h-10z" fill="#5f6d6a"/><text x="330" y="237" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">대피 장소</text><g fill="#d8c9a3" opacity=".72"><ellipse cx="560" cy="290" rx="130" ry="34"/><ellipse cx="690" cy="262" rx="100" ry="40"/><ellipse cx="60" cy="300" rx="110" ry="26"/></g>`+kid(480,376,S.c,1.25),
 alley:()=>sky('#c9b78f','#e6dcc0')+`<path d="M0 60h250v280H0z" fill="#a0705a"/><path d="M0 110h250M0 160h250M0 210h250M0 260h250M60 60v50M150 60v50M100 110v50M200 110v50M60 160v50M150 160v50M100 210v50M200 210v50" stroke="#84573f" stroke-width="4"/><path d="M560 90h200v250H560z" fill="#a89c80"/><path d="M600 130h50v60h-50zM690 130h50v60h-50z" fill="#5f6d6a"/><path d="M0 330h760v70H0z" fill="#8b8674"/><g transform="translate(500 300)"><path d="M-10-42l-8 42h12l6-30 6 30h12l-8-42z" fill="#24454f"/><path d="M-14-92h30l3 54h-36z" fill="#ff8a3d"/><path d="M-14-70h31v7h-32z" fill="#fff6dc"/><path d="M12-86q20-10 24-34" stroke="#ff8a3d" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="1" cy="-108" r="16" fill="#e2ad86"/><path d="M-19-110q2-22 20-22t20 22z" fill="#d8482a"/></g><g fill="#a0705a" stroke="#84573f" stroke-width="3"><path d="M300 340l24-46 54 10 8 40zM370 344l30-60 58 22 6 40zM440 346l26-40 60 14 14 28zM330 300l30-34 44 14-6 30z"/></g>`+kid(190,378,S.c,1.2),
 street:()=>sky('#3c4b63','#a58a86')+flats(10,120,220,'#4e5f74',1)+flats(150,90,160,'#5d6e80',1)+flats(520,110,190,'#5d6e80',1)+flats(640,120,240,'#4e5f74',1)+`<circle cx="430" cy="82" r="34" fill="#f6e7c0"/><path d="M0 318h760v82H0z" fill="#38424d"/><path d="M40 360h90M190 360h90M340 360h90M490 360h90M640 360h90" stroke="#e8dfc5" stroke-width="6"/>${[[470,322,.78,'#7a6a86'],[560,338,.95,'#8a5a4b'],[665,350,1.1,'#4f6f8a']].map(([x,y,k,c])=>`<g transform="translate(${x} ${y}) scale(${-k} ${k}) rotate(-7)"><path d="M-8-42L-16 0M8-42L18-2" stroke="#2f3a44" stroke-width="12" stroke-linecap="round"/><path d="M-18-98h36l3 28-6 8 5 24h-40z" fill="${c}"/><path d="M8-88h38M8-76h34" stroke="#8fae7c" stroke-width="10" stroke-linecap="round"/><circle cx="4" cy="-118" r="22" fill="#9fbd89"/><path d="M-18-122q0-24 24-22 18 2 18 16-20-6-42 6z" fill="#3b3a30"/><circle cx="8" cy="-117" r="5" fill="#fff"/><circle cx="19" cy="-117" r="4" fill="#fff"/><circle cx="9" cy="-116" r="1.8"/><circle cx="20" cy="-116" r="1.6"/><path d="M6-104q7-5 13 0" stroke="#2f3a22" stroke-width="3" fill="none"/></g>`).join('')}`+kid(220,376,S.c,1.25,-4),
 roof:()=>sky('#7fb2c4','#e9dfc4')+flats(0,90,110,'#8fa9a8')+flats(110,80,80,'#9db4b0')+flats(560,90,90,'#9db4b0')+flats(660,100,130,'#8fa9a8')+`<path d="M0 300h760v100H0z" fill="#8a9c98"/><path d="M0 286h760v20H0z" fill="#b9c7c3"/><path d="M70 210h90v80H70z" fill="#6d7f7b"/><path d="M84 230h30v60H84z" fill="#24454f"/><g transform="translate(560 90)"><path d="M-60 0q0-30 44-30h26q30 0 36 26l80-6v12l-80 8q-8 22-38 22h-26Q-60 32-60 0z" fill="#d8482a"/><path d="M-50-2q2-20 32-20v22z" fill="#cfe9ee"/><path d="M-100-44h190" stroke="#24454f" stroke-width="6"/><path d="M-4-44v14M-34 44h64M-24 32v12M18 32v12" stroke="#24454f" stroke-width="5"/><path d="M122-24v32" stroke="#24454f" stroke-width="5"/></g><path d="M330 372a74 20 0 1 1 1 0z" fill="none" stroke="#f4d35e" stroke-width="7"/>`+kid(330,360,S.c,1.25),
 hero:()=>sky('#4e8787','#a9cdc3')+cloud+flats(20,96,190,'#6d9f9c',1)+flats(128,80,140,'#7fada8',1)+flats(610,120,214,'#649693',1)+flats(530,72,120,'#7fada8',1)+`<path d="M0 316q190-22 380 0t380-6v90H0z" fill="#2b6669"/><path d="M0 352q190-16 380 2t380-6v52H0z" fill="#1d5256"/><g class="sway"><path d="M238 330q-8-90-44-140" stroke="#4a3b2c" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M196 192q-70-34-112 6 48-14 108 8-66 0-84 44 40-34 92-32-28 20-26 56 14-34 34-54z" fill="#2d7a55"/></g><path d="M560 178l52-14 6 22-52 14z" fill="#f2efe2"/><path d="M470 128l26 8-10 16-26-8z" fill="#ffd9cc"/>`+kid(400,366,'#ff5b35',1.5,9)+rain,
 home:()=>`<rect width="760" height="400" fill="#cfe0d6"/><path d="M0 310h760v90H0z" fill="#8a6f52"/><rect x="90" y="50" width="270" height="190" fill="#f2efe2"/><rect x="104" y="64" width="242" height="162" fill="#4e8787"/><path d="M104 170q60-20 120 0t122-6v62H104z" fill="#2b6669"/><path d="M225 64v162" stroke="#f2efe2" stroke-width="10"/><g stroke="#e8f6f1" stroke-width="3" opacity=".7"><path d="M130 80l-12 36M170 90l-12 36M205 76l-12 36M260 84l-12 36M300 74l-12 36M332 96l-12 36"/></g><path d="M500 236h230v24q0 60-60 60H560q-60 0-60-60z" fill="#fff"/><path d="M660 320q60 0 70-60v-24h-40q0 60-30 84z" fill="#b9cfc7"/><path d="M510 240h210v10H510z" fill="#7cc3c9"/><path d="M700 236v-60h-34v18" fill="none" stroke="#7d9490" stroke-width="12"/><path d="M666 198v40" stroke="#7cc3c9" stroke-width="8"/>`+kid(430,376,S.c,1.2),
 dark:()=>`<rect width="760" height="400" fill="#0b2c31"/><rect x="90" y="60" width="180" height="150" fill="#1b4b50"/><path d="M180 60v150M90 135h180" stroke="#0b2c31" stroke-width="8"/><path d="M300 262L760 90v300z" fill="#ffe9ae" opacity=".85"/><path d="M590 190h110v170H590z" fill="#8a6f52"/><path d="M590 190h110v170h-28V210h-82z" fill="#5f4935"/><circle cx="608" cy="280" r="6" fill="#ffe9ae"/><path d="M0 360h760v40H0z" fill="#082327"/>`+kid(240,372,S.c,1.25),
 road:()=>sky('#4e8787','#a9cdc3')+cloud+flats(0,110,170,'#6d9f9c')+flats(640,120,190,'#6d9f9c')+`<path d="M420 320q90-110 340-130v50q-190 10-250 90z" fill="#c9d6c4"/><path d="M60 190h300v150H60z" fill="#7d9490"/><path d="M96 340v-70q114-90 228 0v70z" fill="#0b2c31"/><path d="M130 180h160v30H130z" fill="#f4d35e"/><text x="210" y="202" text-anchor="middle" font-size="20" font-weight="700" fill="#12302f">지하차도</text><path d="M0 318q95-16 190 0t190 0 190 0 190-4v86H0z" fill="#3b7f86"/><path d="M0 346q95-12 190 0t190 0 190 0 190-4" stroke="#a9d6d2" stroke-width="4" fill="none"/>`+kid(480,356,S.c,1.1,6)+rain,
 gym:()=>`<rect width="760" height="400" fill="#a9c4b8"/><path d="M0 0h760v60H0z" fill="#7fa398"/><path d="M60 90h110v60H60zM210 90h110v60H210zM440 90h110v60H440zM590 90h110v60H590z" fill="#2c6468"/><path d="M0 260h760v140H0z" fill="#c78f55"/><path d="M0 300h760M0 350h760" stroke="#a87340" stroke-width="3"/><path d="M380 260v140" stroke="#f2efe2" stroke-width="6"/><path d="M336 90h88v62h-88z" fill="#f2efe2"/><path d="M362 150h36l-6 34h-24z" fill="none" stroke="#ff5b35" stroke-width="5"/><g><g transform="translate(130 344)"><path d="M-62 0h124v10H-62z" fill="#f2efe2"/><path d="M-44 2q-2-66 40-70 44 4 46 70z" fill="#5487b8"/><path d="M18-58q22 14 24 60H22z" fill="#12302f" opacity=".2"/><circle cy="-84" r="20" fill="#f3c7a2"/><path d="M-21-84q0-26 23-24 20 2 19 20-22-8-42 4z" fill="#2b2320"/><circle cx="4" cy="-80" r="2.5" fill="#12302f"/><circle cx="13" cy="-80" r="2.5" fill="#12302f"/></g><g transform="translate(610 330)"><path d="M-62 0h124v10H-62z" fill="#f2efe2"/><path d="M-44 2q-2-66 40-70 44 4 46 70z" fill="#c65d86"/><path d="M18-58q22 14 24 60H22z" fill="#12302f" opacity=".2"/><circle cy="-84" r="20" fill="#e2ad86"/><path d="M-21-84q0-26 23-24 20 2 19 20-22-8-42 4z" fill="#2b2320"/><circle cx="4" cy="-80" r="2.5" fill="#12302f"/><circle cx="13" cy="-80" r="2.5" fill="#12302f"/></g></g>`+kid(400,384,S.c,1.15),
 shop:()=>`<rect width="760" height="400" fill="#174f54"/><path d="M60 60h640v270H60z" fill="#2c6468"/><path d="M60 60h640v50H60z" fill="#f2efe2"/><path d="M60 92h640v18H60z" fill="#ff5b35"/><text x="380" y="86" text-anchor="middle" font-size="24" font-weight="700" fill="#12302f">편의점</text><path d="M90 150h200v8H90zM90 220h200v8H90zM90 290h200v8H90z" fill="#9dbdb3"/><g fill="#8fd3da"><rect x="110" y="178" width="18" height="42" rx="5"/><rect x="136" y="178" width="18" height="42" rx="5"/><rect x="220" y="248" width="18" height="42" rx="5"/></g><path d="M480 230h200v100H480z" fill="#8a6f52"/><path d="M480 230h200v14H480z" fill="#c79f74"/><path d="M500 140h150v64H500z" fill="#fff"/><text x="575" y="180" text-anchor="middle" font-size="24" font-weight="700" fill="#8f2408">현금만 받아요</text><path d="M0 330h760v70H0z" fill="#0b2c31"/>`+kid(400,374,S.c,1.2),
 rumor:()=>`<rect width="760" height="400" fill="#a9c4b8"/><path d="M0 270h760v130H0z" fill="#c78f55"/><path d="M560 70h140v200H560z" fill="#dcebe5"/><path d="M630 70v200" stroke="#7fa398" stroke-width="6"/>${[[520,300,'#5487b8'],[610,320,'#c65d86'],[690,300,'#3f9d7c']].map(([x,y,c])=>`<g transform="translate(${x} ${y}) rotate(12)"><path d="M-8-40L-22 0M6-40L20-6" stroke="#24454f" stroke-width="11" stroke-linecap="round"/><path d="M-16-92h32l4 56h-40z" fill="${c}"/><circle cx="4" cy="-110" r="18" fill="#e2ad86"/><path d="M-14-112q2-22 22-18 12 4 12 14z" fill="#2b2320"/></g>`).join('')}<path d="M330 50h190q18 0 18 18v44q0 18-18 18h-40l-8 26-22-26H330q-18 0-18-18V68q0-18 18-18z" fill="#fff"/><text x="425" y="99" text-anchor="middle" font-size="25" font-weight="700" fill="#8f2408">${DZ[S.dz].rumor}</text>`+kid(230,376,S.c,1.25)};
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
const spr=k=>`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="60" rx="24" ry="3" fill="#12302f" opacity=".18"/>${P[k]}</svg>`;
const svg=k=>`<svg class="pic" viewBox="0 0 760 400" aria-hidden="true">${pic[k]()}</svg>`;

// ---------- 상태 ----------
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let S={ver:5,v:'intro',c:'#ff5b35',who:[],lim:10,dz:'t',has:[],w:0,f:0,room:0,hint:'ai',said:'',runs:[],picks:[],out:null}, H=Object.assign({n:2,have:[],w:0,dz:'t',wd:'',fd:''},get('jaenan-home',{}));H.f??=H.have.includes('food')?3:0;
const $=q=>document.querySelector(q), app=$('#app');
const show=v=>{S.v=v;draw();scrollTo(0,0);app.focus({preventScroll:true})};
// 규칙: 내 가방과 AI 가방에 똑같이 적용
const init=(has,w,f)=>({water:w,food:has.includes('food')?f*2:0,batt:(has.includes('light')?2:0)+(has.includes('power')?2:0)+(has.includes('battery')?3:0),body:8});
function check(m,h,log){for(const k in M){m[k]=Math.min(M[k][2]+1,Math.max(0,m[k]));if(!m[k]&&h<72&&!log.some(l=>l[0]===k))log.push([k,h])}}
function step(m,has,w,c){const ok=!c.alt||has.includes(c.alt),heavy=c.walk&&w>heavyAt();for(const k of['water','batt','body'])m[k]+=c[k]||0;if(!ok)m.body+=c.nob;if(heavy)m.body-=1;return{ok,heavy}}
// 9시간이 지날 때: 물은 0.75L(하루 2L). 식량, 배터리는 잠자는 두 구간(18, 45시간)을 빼고 한 칸씩. 물이나 식량이 없으면 체력이 준다
function pass(m,h){const dry=['water','food'].filter(k=>!m[k]).length;m.water-=.75;if(h!==18&&h!==45){m.food-=1;m.batt-=1;m.body-=dry}}
const score=x=>(x.out??999)*10+x.body;
const top1=log=>log.length?[...log].sort((a,b)=>a[1]-b[1])[0]:null;
// AI 가방 하나를 내 선택대로 움직인다. 내가 고른 행동에 필요한 물건이 그 가방에 없으면, 물건 없이 할 수 있는 행동으로 바꾼다.
// picks: 지금까지 내가 고른 번호. ended가 참이면 마지막 장면 뒤의 9시간까지 계산. 내 상황 물건은 적용하지 않음
function sim(b,picks,ended){const m=init(b.has,b.w,b.f/2),log=[],miss=[],w=kg(b.has,b.w,b.f/2),E=EVS();let out=null;check(m,0,log);
 for(let i=0;i<picks.length;i++){const can=c=>!c.need||b.has.includes(c.need);let c=E[i].ch[picks[i]];
  if(!can(c)){miss.push(c.need);c=E[i].ch.find(x=>!x.need&&!x.bad)||E[i].ch.find(can)}
  if(!step(m,b.has,w,c).ok)miss.push(c.alt);check(m,T[i],log);if(!m.body){out=T[i];break}
  const to=T[i+1]??END;if(to!==T[i]&&(i<picks.length-1||ended)){pass(m,T[i]);check(m,to,log);if(!m.body){out=to;break}}}
 return{m,log,miss:[...new Set(miss)],kg:w,out}}
// 내가 중간에 멈추면 남은 장면은 물건 없이 할 수 있는 나쁘지 않은 행동으로 채운다
const rest=p=>[...p,...EVS().slice(p.length).map(e=>e.ch.findIndex(c=>!c.need&&!c.bad))];
const runAI=()=>B.map(b=>sim(b,S.v==='end'?rest(S.picks):S.picks,S.v==='end'||!S.res));
const mine=()=>S.who;
function personal(){S.me=null;if(S.e!==4||!mine().length)return;const no=mine().filter(k=>!S.has.includes(k)),yes=mine().filter(k=>S.has.includes(k));for(const k of yes)if(!S.used.includes(k))S.used.push(k);S.m.body-=no.length;check(S.m,S.h,S.log);S.me={no,yes}}
function start(k){S.dz=k;S.picks=[];S.out=null;S.m=init(S.has,S.w,S.f);S.h=0;S.e=0;S.log=[];S.used=[];S.lack=[];S.res=null;S.me=null;check(S.m,0,S.log);show('ev')}
function act(i){const e=EVS()[S.e],c=e.ch[i],b={...S.m};S.picks.push(i);const {ok,heavy}=step(S.m,S.has,kg(S.has,S.w,S.f),c),u=c.need||(ok&&c.alt);if(u&&!S.used.includes(u))S.used.push(u);if(!ok&&!S.lack.includes(c.alt))S.lack.push(c.alt);for(const x of e.ch)if(x.need&&!(x.need in J)&&!S.has.includes(x.need)&&!S.lack.includes(x.need))S.lack.push(x.need);
 check(S.m,S.h,S.log);
 S.res={r:(ok?c.r:c.no)+(heavy?` 가방이 ${heavyAt()}kg를 넘어 어깨가 빠질 것 같습니다.`:''),src:c.src,d:Object.keys(M).filter(k=>S.m[k]!==b[k]).map(k=>`${M[k][0]} ${S.m[k]>b[k]?'+':'-'}${Math.abs(S.m[k]-b[k])}${M[k][1]}`).join(', ')};draw();$('#next')?.focus({preventScroll:true});$('#res')?.scrollIntoView({block:'nearest'})}
function next(){const to=T[S.e+1]??END;if(S.m.body&&to!==S.h){pass(S.m,S.h);S.h=to;check(S.m,S.h,S.log)}S.e++;S.res=null;if(S.m.body&&S.e<T.length)personal();
 if(!S.m.body||S.e>=T.length){S.out=S.m.body?null:S.h;const f=first();S.runs.push({n:S.better||0,dz:S.dz,out:S.out,body:S.m.body,h:f?f[1]:END,k:f&&f[0]});show('end')}else show('ev')}
const first=()=>top1(S.log);
// 보완할 것: 떨어진 것, 내 상황에 빠진 것, 게임에서 아쉬웠던 것, AI 다수가 말한 것 순서
function fixes(){const o=[],L=[...S.log].sort((a,b)=>a[1]-b[1]),at=k=>L.find(l=>l[0]===k)?.[1],add=(k,t,why,tag)=>{if(!o.some(x=>x.k===k))o.push({k,t,why,tag})};
 for(const [k,h] of L){
  if(k==='water'&&S.w<6)add('water',`물 ${6-S.w}L 더`,`${h}시간째에 물이 떨어졌습니다. 게임은 하루 2L로 계산했습니다. ${S.w>=4?'가방이 무거우면 나머지는 집에 따로 두세요.':'일본 정부는 마실 물만 하루 3L를 권하므로, 가방에 못 넣는 만큼은 집에 따로 두세요.'}`,'게임에서 떨어짐');
  if(k==='food'&&S.f<3)add('food',`비상식량 ${3-S.f}일치 더`,`${h}시간째에 먹을 것이 떨어졌습니다. 공식 목록은 조리하지 않고 먹는 음식을 최소 3일분 권합니다.`,'게임에서 떨어짐');
  if(k==='batt')for(const x of['battery','power','light'])if(!S.has.includes(x))add(x,NAME(x),`${h}시간째에 배터리가 떨어졌습니다. 불빛과 연락이 함께 끊깁니다.`,'게임에서 떨어짐')}
 for(const k of mine())if(!S.has.includes(k))add(k,NAME(k),`${HURT[k]} 다른 사람의 가방에는 없는, 내 상황에만 필요한 물건입니다.`,'내 상황');
 for(const k of S.lack)if(!S.has.includes(k)){const e=EVS().find(e=>e.ch.some(c=>c.need===k||c.alt===k));add(k,NAME(k),`"${e.t}" 장면에서 쓸 수 있었습니다.`,'게임에서 아쉬움')}
 for(const k of Object.keys(I).filter(k=>!S.has.includes(k)&&cnt(k)>=5).sort((a,b)=>cnt(b)-cnt(a)))add(k,NAME(k),'이번 재난에서는 쓸 일이 없었지만 AI 대부분이 챙기라고 한 물건입니다.','AI 다수');
 return o}
// 물을 더 넣을 자리가 없을 때 먼저 뺄 만한 것: 이번에 꺼내지 않았고 AI도 적게 말한 무거운 물건
function swap(){const f=fixes(),need=f.some(x=>x.k==='water')?6-S.w:0;let over=kg(S.has.filter(k=>!(k in J)),S.w+need,S.f)-heavyAt();if(!need||over<=0)return[];const o=[];for(const k of S.has.filter(k=>k in I&&!S.used.includes(k)&&W[k][1]>=.3&&!mine().includes(k)&&!['food','light','power','aid','helmet'].includes(k)).sort((a,b)=>cnt(a)-cnt(b)||W[b][1]-W[a][1])){if(over<=0||o.length>4)break;o.push(k);over-=W[k][1]}return o}
const junk=()=>S.has.filter(k=>k in J);
function better(){const fx=fixes(),sw=swap();S.has=S.has.filter(k=>!(k in J)&&!sw.includes(k));for(const {k} of fx)if(k!=='water'){if(k==='food')S.f=3;if(!S.has.includes(k))S.has.push(k)}
 const w0=S.w;S.w=0;while(kg(S.has,0,S.f)>MAX-1)S.has.pop();S.w=Math.max(0,Math.min(Math.max(6,w0),Math.floor(MAX-kg(S.has,0,S.f))));S.said=`${sw.length?`뺀 것: ${sw.map(NAME).join(', ')}. `:''}${fx.some(x=>x.k!=='water')?'빠진 물건을 넣고 ':''}물을 ${S.w}L로 맞췄습니다. ${kg(S.has,S.w,S.f)>heavyAt()?`${heavyAt()}kg가 넘어 걸을 때 지칩니다. 더 뺄 것이 있는지 보세요.`:''}`;S.better=1;S.room=0;show('pack')}
function official(){S.has=[...Object.keys(I),...mine().filter(k=>!(k in I))];S.f=3;S.w=Math.max(0,Math.min(6,Math.floor(MAX-kg(S.has,0,3))));S.said=`공식 목록의 물건을 모두 넣고 물을 ${S.w}L 담으니 ${kg(S.has,S.w,3)}kg입니다. ${kg(S.has,S.w,3)>heavyAt()?`${heavyAt()}kg를 넘어 걸을 때 지칩니다. 무엇을 뺄지 골라 보세요.`:'멜 수 있는 무게 안에 들어왔습니다.'}`;keep()}

// ---------- 화면 ----------
const why=()=>`<details><summary>왜 72시간일까요?</summary><p>국내 지자체 목록은 비상용품을 <b>최소 3일분</b> 준비하라고 합니다. 구조와 도움이 닿기 전까지 스스로 버틸 시간입니다.</p>
<h3 style="margin-top:14px">1995년 고베 지진, 자위대가 구조한 사람 수</h3><div class="kobe">${[['1일째',40],['2일째',66],['3일째',44],['4일째',12],['5일째',3],['그 뒤',0]].map(([d,n])=>`<div>${n}명<i style="height:${n}px"></i>${d}</div>`).join('')}</div>
<p>165명 가운데 150명이 사흘 안에 구조됐습니다. 영국의 한 재난 연구자도 지진 생존자의 90% 이상이 사흘 안에 구조된다고 말했습니다.</p><p style="margin-top:10px">3일이 지나면 안전하다는 뜻은 아닙니다. 일본 정부는 큰 재난에 대비해 1주일분을 권합니다.</p>
<p class="note" style="margin-top:10px">자료: <a href="${GD}">강동구</a>, <a href="${IC}">인천시</a>, <a href="${KB}">일본 내각부</a>, <a href="${UCL}">뉴시스</a>, <a href="${JP}">일본 총리관저</a></p></details>`;
const names=k=>G[k]?`<p class="note">AI가 자주 말한 ${G[k][1]}: ${G[k][2].join(', ')}. <a href="${GQ+G[k][0]}">GenRank에서 보기</a>${k==='aid'?' 약은 약사와 상의하세요.':''}</p>`:'';
const tip=k=>S.hint==='off'?'':S.hint==='of'?(OFF(k)?(k==='candle'?'<small class="tip">공식 목록 (주의)</small>':'<small class="tip">공식 목록</small>'):'<small class="tip no">목록에 없음</small>'):k in X?'<small class="tip">내 상황</small>':`<small class="tip ${cnt(k)?'':'no'}">AI ${cnt(k)}/6</small>`;
const V={
intro:()=>svg('hero')+`<div class="in dark"><h1>이번 생에 재난은 처음이라</h1><p>태풍 예보를 본 저녁, 처음 싸는 비상 가방이 72시간을 버틸지 미리 겪어 보세요. 내 선택을 AI 6곳이 추천한 가방도 똑같이 따라갑니다. 누가 끝까지 남을까요?</p>
<button class="go" data-a="who">내 가방 꾸리기</button><button class="alt" data-a="home">우리 집 가방부터 점검하기</button>
<p class="note">AI 6곳의 추천은 ${WEEK} 주에 <a href="${Q}">GenRank 질문</a>에 달린 답입니다. 무게와 줄어드는 속도는 게임 규칙입니다.</p>${why()}</div>`,
who:()=>`<div class="top"><h2>나는 어떤 사람인가요?</h2><button class="alt" style="width:auto;min-height:44px" data-a="intro">처음으로</button></div><div class="in pale"><p>공식 목록은 모두에게 같은 기본 물건입니다. 여기에 내 상황에만 필요한 것을 더합니다. 해당하는 것을 모두 고르세요.</p>
<div class="tog">${WHO.map(([k,n,d])=>`<button data-a="who1" data-k="${k}" aria-pressed="${S.who.includes(k)}">${n}<small>${d}</small></button>`).join('')}</div>
<h3>멜 수 있는 무게</h3><div class="tog"><button data-a="lim" data-k="10" aria-pressed="${S.lim===10}">10kg까지<small>여성에게 안내하는 무게</small></button><button data-a="lim" data-k="15" aria-pressed="${S.lim===15}">15kg까지<small>남성에게 안내하는 무게</small></button></div><p class="note"><a href="${KOBE}">일본 고베시</a> 같은 지자체의 비상 가방 안내를 따랐습니다. 사람마다 다르니 편한 쪽을 고르세요. 이보다 무거우면 게임에서 걸을 때 지칩니다.</p>
<button class="go" data-a="pack">가방 싸러 가기</button><p class="note">해당하는 것이 없으면 그대로 넘어가세요. 고른 내용은 어디에도 보내지 않습니다.</p></div>`,
pack:()=>{const w=kg(S.has,S.w,S.f),R=ROOM[S.room],list=[...s(R[2]),...(S.room===2?mine().filter(k=>k in X):[])];return `<div class="top"><h2>${['무엇을 챙길까요?','가방을 보완했습니다','우리 집 가방','다시 싸 볼까요?'][S.better||0]}</h2><span class="big">${w}kg</span></div>
<div class="rooms" role="group" aria-label="방 옮기기">${ROOM.map((x,i)=>`<button data-a="room" data-k="${i}" aria-pressed="${i===S.room}">${x[0]}</button>`).join('')}</div>
<div class="room" style="background:${R[1]}">${list.map(k=>{const many=k==='water'?[S.w,9,'L',1]:k==='food'?[S.f,3,'일치',.5]:null,got=many?many[0]>=many[1]:S.has.includes(k),kgv=many?many[3]:W[k][1];return `<button class="${got?'got':''}" data-a="take" data-k="${k}" ${got||w+kgv>MAX?'disabled':''}>${spr(k)}<span>${NAME(k)}</span><small>${many&&many[0]?`${many[0]}${many[2]} 담음`:got?'담음':kgv+'kg'}</small>${tip(k)}</button>`}).join('')}</div>
<div class="in pale"><div class="row"><h3>내 가방 ${w}kg</h3><p>${heavyAt()<MAX?`${heavyAt()}kg 넘으면 지침, `:''}최대 ${MAX}kg</p></div><div class="load"><i style="width:${Math.min(100,w/MAX*100)}%"></i></div>
<p role="status" class="note">${S.said||'시간제한은 없습니다. 무게 안에서 무엇을 넣고 뺄지가 전부입니다.'}</p>
<div class="seg" role="group" aria-label="물건에 표시할 힌트">${[['ai','AI 6곳'],['of','공식 목록'],['off','힌트 끄기']].map(([k,n])=>`<button data-a="hint" data-k="${k}" aria-pressed="${S.hint===k}">${n}</button>`).join('')}</div>
${S.has.length||S.w?`<div class="chips">${S.w?`<button data-a="drop" data-k="water">물 ${S.w}L<small>빼기</small></button>`:''}${S.has.map(k=>`<button data-a="drop" data-k="${k}">${NAME(k)}${k==='food'?` ${S.f}일치`:''}<small>빼기</small></button>`).join('')}</div>`:''}
<button class="go" data-a="pick">재난 고르기</button><button class="alt" data-a="official">공식 목록으로 한 번에 채우기</button>
<p class="note">'AI 5/6'은 <a href="${Q}">GenRank의 생존 가방 질문</a>에서 AI 6곳 중 5곳이 챙기라고 했다는 뜻입니다. 공식 목록은 <a href="${GD}">강동구</a>와 <a href="${IC}">인천시</a> 안내입니다.</p></div>`},
pick:()=>`<div class="top"><h2>어떤 재난을 겪어 볼까요?</h2><span class="big">${kg(S.has,S.w,S.f)}kg</span></div><div class="in pale">${S.said&&S.better===2?`<p class="miss" role="status">${S.said}</p>`:''}<p>같은 가방도 재난에 따라 다르게 버팁니다.</p><div class="dzs">${Object.entries(DZ).map(([k,d])=>{const r=[...S.runs].reverse().find(r=>r.dz===k);return `<button data-a="start" data-k="${k}"><svg viewBox="0 60 760 300" aria-hidden="true">${pic[d.pic]().replaceAll('"sk"','"sk'+k+'"').replaceAll('#sk)','#sk'+k+')')}</svg><div><span class="big">${d.n}</span>${d.tag?` <b>(${d.tag})</b>`:''}<p>${d.d}</p>${r?`<p class="chg">지난번: ${r.out===null?`72시간 버팀, 체력 ${r.body}`:`${r.out}시간째 멈춤`}</p>`:''}</div></button>`}).join('')}</div><button class="alt" data-a="pack">가방 다시 보기</button></div>`,
ev:()=>{const AI=runAI(),D=DZ[S.dz],e=EVS()[S.e];return `<div class="top"><span class="big">${S.h}시간째</span><span>${D.n}${D.tag?` (${D.tag})`:''} 장면 ${S.e+1} / ${T.length}</span></div>`+`<div class="clock" role="img" aria-label="72시간 중 ${S.h}시간째">${[0,1,2,3,4,5,6,7].map(i=>`<i class="${S.h>i*9?'past':S.h===i*9?'now':''}"></i>`).join('')}</div>`+svg(e.pic)+meters()+`<div class="in pale">${S.me&&!S.res?`<div class="miss" role="status"><h3>내 상황</h3>${S.me.no.map(k=>`<p>${HURT[k]} <b class="chg">체력 -1칸</b></p>`).join('')}${S.me.yes.length?`<p>${S.me.yes.map(NAME).join(', ')}: 챙겨 온 덕분에 걱정을 덜었습니다.</p>`:''}</div>`:''}<h2>${e.t}</h2><p>${e.d}</p>${S.res?`<div class="miss" id="res" role="status"><p>${S.res.r}</p>${S.res.d?`<p class="chg">${S.res.d}</p>`:''}${S.res.src?`<p class="note">${S.res.src} <a href="${D.url}">원문 보기</a></p>`:''}</div><button class="go" id="next" data-a="next">${!S.m.body?'결과 보기':(T[S.e+1]??END)===S.h?'계속하기':'9시간 뒤로'}</button>`:
`<div class="ch">${e.ch.map((c,i)=>{const no=c.need&&!S.has.includes(c.need);return `<button data-a="act" data-i="${i}" ${no?'disabled':''}>${c.t}${no?`<small>가방에 ${NAME(c.need)} 없음</small>`:c.sub?`<small>${c.sub}</small>`:''}</button>`}).join('')}</div>`}<div><h3 style="margin-bottom:8px">내 선택을 똑같이 따라간 AI 가방</h3><div class="six">${B.map((b,i)=>{const x=AI[i],off=x.out!==null;return `<div class="${off?'off':''}"><svg viewBox="0 0 84 96" aria-hidden="true">${bag(b.c)}</svg><b>${b.sh||b.ai}</b><span>${off?`${x.out}시간 탈락`:`체력 ${x.m.body}`}</span></div>`}).join('')}</div></div></div>`},
end:()=>{const AI=runAI(),D=DZ[S.dz],f=first(),me=score({out:S.out,body:S.m.body}),live=B.filter((b,i)=>AI[i].out===null),fx=fixes(),j=junk(),sw=swap(),idle=S.has.filter(k=>!S.used.includes(k)&&!(k in J)&&!['food','light','power','battery'].includes(k)),sc=AI.map(x=>score({out:x.out,body:x.m.body})),less=sc.filter(x=>x<me).length,more=sc.filter(x=>x>me).length,rare=Object.keys(I).filter(k=>cnt(k)<=1),pr=[...S.runs].slice(0,-1).reverse().find(r=>r.dz===S.dz);
const fate=x=>x.out===null?'살아남음':`${x.out}시간째 탈락`;
const dry=x=>{const l=[...x.log].filter(l=>l[0]!=='body').sort((a,b)=>a[1]-b[1])[0];return [l?(l[1]?`${l[1]}시간째에 ${LOST[l[0]]} 떨어졌습니다.`:`처음부터 ${LOST[l[0]]} 없었습니다.`):'물, 식량, 배터리가 끝까지 남았습니다.',x.miss.length?`내가 고른 대로 하려니 없었던 것: ${x.miss.map(NAME).join(', ')}.`:''].join(' ')};
return `<div class="in"><p>${D.n}${D.tag?` (${D.tag})`:''}, ${BAG[S.better||0]}</p><h1>${S.out===null?'72시간을 버텼습니다':`${S.out}시간째, 체력이 바닥났습니다`}</h1><p>${S.log.filter(l=>l[0]!=='body').length?[...S.log].filter(l=>l[0]!=='body').sort((a,b)=>a[1]-b[1]).map(l=>l[1]?`${l[1]}시간째에 ${LOST[l[0]]} 떨어졌습니다.`:`처음부터 ${LOST[l[0]]} 없었습니다.`).join(' '):'물, 식량, 배터리가 끝까지 남았습니다.'}${S.out===null?` 남은 체력은 ${S.m.body}칸입니다.`:''}</p>${pr?`<p><b>지난번 ${BAG[pr.n||0]}은 ${pr.out===null?`체력 ${pr.body}칸을 남기고 버텼습니다`:`${pr.out}시간째에 멈췄습니다`}.</b></p>`:''}</div>
<div class="who"><p>내 선택을 똑같이 따라간 AI 6곳의 가방 가운데</p><p class="big">${live.length===6?'6곳 모두 살아남았습니다':live.length?`${live.map(b=>b.ai).join(', ')}${live.length>1?` ${live.length}곳이`:'만'} 살아남았습니다`:'아무도 살아남지 못했습니다'}</p><p>${less===6?'내 가방이 6곳보다 모두 오래 버텼습니다.':less?`내 가방은 ${less}곳보다 오래 버텼습니다.`:more===6?'6곳 모두 내 가방보다 오래 버텼습니다.':'내 가방보다 먼저 멈춘 곳은 없습니다.'}</p></div>
<div class="in pale"><ul class="fate">${B.map((b,i)=>[b,AI[i],sc[i]]).sort((a,b)=>b[2]-a[2]).map(([b,x])=>`<li class="${x.out===null?'':'off'}"><svg viewBox="0 0 84 96" aria-hidden="true">${bag(b.c)}</svg><div><h3>${b.ai} <span>${fate(x)}${x.out===null?`, 체력 ${x.m.body}`:''}</span></h3><u><i style="width:${(x.out??END)/END*100}%"></i></u><p>${dry(x)}</p></div></li>`).join('')}</ul>
<p class="note">AI가 똑똑한 순서가 아닙니다. ${WEEK} 주에 AI가 챙기라고 한 물건만 담고, 내 선택을 그대로 따라 한 결과입니다. 선택을 바꾸면 결과도 바뀝니다. ${B.some(b=>!b.said)?`${B.filter(b=>!b.said).map(b=>b.ai).join(', ')}는 물을 얼마나 챙길지 말하지 않아 게임이 2L로 정했습니다. `:''}${B.filter(b=>b.said).map(b=>`${b.ai}는 ${b.said}라고 해서 3일치 ${b.w}L`).join(', ')}입니다. <a href="${Q}">AI 6곳의 원래 답 보기</a></p>
${rare.length?`<div class="miss"><h3>AI가 거의 말하지 않은 것</h3><p>공식 목록에는 있지만, 챙기라고 한 AI는 ${rare.map(k=>`${NAME(k)} ${cnt(k)}곳`).join(', ')}뿐입니다. 물의 양까지 말한 곳은 ${B.filter(b=>b.said).length}곳입니다.</p></div>`:''}
<h2>${fx.length?'내 가방, 이렇게 보완하세요':'더할 물건이 없습니다'}</h2>
${fx.length?`<ol class="fix">${fx.slice(0,5).map(x=>`<li>${spr(x.k)}<div><h3>${x.t}</h3><p>${x.why}</p><div class="why"><span>${x.tag}</span>${OFF(x.k)?'<span>공식 목록</span>':''}${cnt(x.k)&&!(x.k in X)?`<span>AI 6곳 중 ${cnt(x.k)}곳</span>`:''}</div>${names(x.k)}</div></li>`).join('')}</ol>`:''}
${fx.length>5?`<p>그 밖에 있으면 좋은 것: ${fx.slice(5).map(x=>x.t).join(', ')}</p>`:''}
${j.length?`<div class="miss"><h3>빼도 되는 것</h3><p>${j.map(k=>`${NAME(k)}(${W[k][1]}kg)`).join(', ')}. ${j.includes('candle')?'양초는 지자체 목록에는 있지만 기상청은 정전 때 쓰지 말라고 안내합니다. 손전등이면 충분합니다.':'공식 목록에도, AI 6곳의 답에도 없습니다.'}</p></div>`:''}
${sw.length?`<div class="miss"><h3>물을 더 넣으려면 이것부터 빼세요</h3><p>${sw.map(k=>`${NAME(k)}(${W[k][1]}kg)`).join(', ')}. 공식 목록에는 있지만 이번 재난에서 꺼내지 않았고, AI도 비교적 적게 말했습니다. 버리지 말고 집에 두세요.</p></div>`:''}
${kg(S.has,S.w,S.f)>heavyAt()?`<p>가방이 ${kg(S.has,S.w,S.f)}kg입니다. ${heavyAt()}kg를 넘어 걸을 때 체력을 잃습니다.</p>`:''}
${idle.length?`<p class="note">이번에 꺼내지 않은 것: ${idle.map(NAME).join(', ')}. 다른 재난에서는 쓰일 수 있으니 바로 빼지는 마세요.</p>`:''}
${fx.length||j.length?`<button class="go" data-a="better">보완한 가방으로 다시 해 보기</button>`:''}<button class="${fx.length||j.length?'alt':'go'}" data-a="pick">이 가방으로 다른 재난 겪기</button><button class="alt" data-a="edit">내가 직접 다시 싸기</button></div>
<div class="in pale"><h2>진짜 우리 집에는 있나요?</h2><p>게임 속 가방은 끝났습니다. 집에 실제로 있는 것만 체크하면, 그 가방으로 다시 72시간을 겪어 볼 수 있습니다.</p><button class="go" data-a="home">우리 집 가방 싸 보기</button></div>`},
home:()=>{const p=H.dz==='t'?2:3,need=H.n*9,ks=[...Object.keys(I),...mine().filter(k=>k in X)].filter(k=>k!=='food'),miss=ks.filter(k=>(k in X||mine().includes(k)||I[k][p])&&!H.have.includes(k)),fl=3-H.f,wl=Math.max(0,need-H.w);
return `<div class="top"><span class="big">우리 집 가방 점검</span><button class="alt" style="width:auto;min-height:44px" data-a="intro">처음으로</button></div><div class="in pale">
<div class="row"><h3>함께 사는 사람</h3><div class="step"><button data-a="n-" aria-label="한 명 줄이기">-</button><b>${H.n}명</b><button data-a="n+" aria-label="한 명 늘리기">+</button></div></div>
<div class="row"><h3>집에 있는 마실 물</h3><div class="step"><button data-a="hw-" aria-label="1리터 줄이기">-</button><b>${H.w}L</b><button data-a="hw+" aria-label="1리터 늘리기">+</button></div></div>
<div class="row"><h3>먹을 것 (한 사람당)</h3><div class="step"><button data-a="hf-" aria-label="하루치 줄이기">-</button><b>${H.f}일치</b><button data-a="hf+" aria-label="하루치 늘리기">+</button></div></div>
<div class="seg" role="group" aria-label="재난 고르기"><button data-a="dz" data-k="t" aria-pressed="${H.dz==='t'}">태풍</button><button data-a="dz" data-k="q" aria-pressed="${H.dz==='q'}">지진</button></div>
<div class="miss" role="status"><h2>${miss.length||wl||fl?`${H.dz==='t'?'태풍':'지진'} 가방에서 ${miss.length+(wl?1:0)+(fl?1:0)}가지가 비었습니다`:'빠진 물건이 없습니다'}</h2>${wl?`<p><b>물 ${wl}L가 모자랍니다.</b> ${H.n}명이 3일 동안 마실 ${need}L가 기준입니다. 일본 정부가 권하는 1인 하루 3L로 계산했습니다.</p>`:''}${fl?`<p><b>먹을 것이 한 사람당 ${fl}일치 모자랍니다.</b> 조리하지 않고 먹는 음식으로 3일치가 기준입니다.</p>`:''}${miss.length?`<p>${miss.map(NAME).join(', ')}</p>`:''}</div>
<p class="note">국내 공식 목록은 "최소 3일분"이라고만 하고 하루 몇 L인지는 말하지 않습니다. <a href="${JP}">일본 총리관저</a>는 마실 물만 하루 3L, <a href="${RDY}">미국 정부</a>는 씻는 물까지 약 3.8L를 권합니다. 가방이 아니라 집에 둘 양입니다. 태풍과 지진에 더 중요한 물건은 저희가 임시로 정했습니다.</p>
<div><h2 style="margin-bottom:10px">집에 있는 것을 누르세요</h2>${ks.map(k=>`<label class="item"><input type="checkbox" id="h-${k}" data-h="${k}" ${H.have.includes(k)?'checked':''}><span><b>${NAME(k)}</b><small>${mine().includes(k)?'내 상황에 필요, ':''}공식 목록${k in X||!cnt(k)?'':`, AI 6곳 중 ${cnt(k)}곳이 말함`}</small></span></label>`).join('')}</div>
${H.have.length||H.w||H.f?`<div class="who" style="border-radius:14px;display:grid;gap:12px"><h2>이 가방으로 버틸 수 있을까요?</h2><p>지금 체크한 물건을 한 사람 몫으로 담아 72시간을 겪어 봅니다.</p><button class="go" style="background:#12302f;color:#fff" data-a="homego">우리 집 가방으로 게임하기</button></div>`:'<p class="note">집에 있는 것을 누르면, 그 가방으로 게임을 해 볼 수 있습니다.</p>'}
<h2>물과 음식, 언제 새것으로 바꿀까요?</h2><p>포장에 적힌 날짜를 넣어 주세요. 날짜가 지나기 전에 먹고 새것으로 바꿀 수 있게, 한 달 전 날짜를 알려 드립니다.</p><div class="two"><label>물병에 적힌 날짜<input type="date" id="wd" value="${H.wd}"></label><label>음식 포장에 적힌 날짜<input type="date" id="fd" value="${H.fd}"></label></div><p id="due" role="status">${due()}</p><p class="note">포장에서 '소비기한'이나 '유통기한' 옆에 있는 날짜입니다. 여러 개라면 가장 빠른 날짜를 넣으세요.</p>
<h2>가족에게 나눠 맡기기</h2><textarea id="txt" readonly aria-label="가족에게 보낼 목록">${share(miss,wl,fl)}</textarea><button class="go" data-a="copy">목록 복사하기</button><p id="cp" role="status" class="note"></p>
<button class="alt" data-a="who">새 가방으로 처음부터 하기</button>
<details><summary>자료와 한계</summary><ul><li><a href="${Q}">GenRank: 재난 대비 생존 가방 추천해 줘</a> (${WEEK} 답)</li><li><a href="${GD}">강동구 비상용품 체크리스트</a></li><li><a href="${IC}">인천시 비상용품 목록</a> (국민안전24 자료)</li><li><a href="${KMA}">기상청 태풍 행동요령</a></li><li><a href="${EQ}">인천시 지진 행동요령</a></li><li>체크한 내용은 이 브라우저에만 저장됩니다.</li></ul></details>${why()}</div>`}};
const meters=()=>`<div class="g4">${Object.keys(M).map(k=>{const v=S.m[k];return `<div class="${!v?'zero':v<=2?'low':''}">${M[k][0]}<b>${v?Math.round(v*100)/100+M[k][1]:'없음'}</b><u><i style="width:${Math.min(100,v/M[k][2]*100)}%"></i></u></div>`}).join('')}</div>`;
const due=()=>[['물은',H.wd],['음식은',H.fd]].filter(x=>x[1]).map(([n,d])=>{const [y,m,a]=d.split('-').map(Number),end=new Date(y,m-1,a+1),t=new Date(y,m-1,a-30),now=new Date();return `<b>${n} ${end<=now?'날짜가 지났습니다. 새것으로 바꾸세요.':t<=now?'한 달도 남지 않았습니다. 지금 먹고 새것으로 바꾸세요.':`${t.getFullYear()}년 ${t.getMonth()+1}월 ${t.getDate()}일쯤 새것으로 바꾸세요.`}</b>`}).join('<br>');
const share=(m,w,f)=>`[우리 집 ${H.dz==='t'?'태풍':'지진'} 가방]\n`+(m.length||w||f?`아직 없는 것:\n${[...(w?[`물 ${w}L`]:[]),...(f?[`먹을 것 한 사람당 ${f}일치`]:[]),...m.map(NAME)].map(x=>'- '+x).join('\n')}\n하나씩 맡아 주세요.`:'다 챙겼습니다. 물과 음식 포장에 적힌 날짜만 확인해 주세요.');
const old=Math.floor((Date.now()-new Date(GR.week))/6048e5);
const foot=()=>`<p class="src">출처: GenRank.com (<a href="${Q}">생존 가방 질문</a>, ${WEEK} 주 측정)${old>2?`. ${old}주 전 자료입니다. 새 자료를 아직 받지 못했습니다.`:''}</p>`;
function draw(){app.innerHTML=V[S.v]()+foot()}
const ksOf=()=>[...Object.keys(I),...mine().filter(k=>k in X)].filter(k=>k!=='food');
const BAG=['처음 싼 가방','보완한 가방','우리 집 가방','다시 싼 가방'];
const keep=()=>{if(S.v==='home')put('jaenan-home',H);const y=scrollY,id=document.activeElement?.id,a=document.activeElement?.dataset;const sel=id?'#'+id:a?.a?`[data-a="${a.a}"]${a.k?`[data-k="${a.k}"]`:''}`:'';draw();scrollTo(0,y);if(sel)$(sel)?.focus({preventScroll:true})};
const A={intro(){show('intro')},home(){if(DZ[S.dz]&&S.dz!=='z')H.dz=S.dz;show('home')},who(){S.better=0;show('who')},pack(){S.room=0;S.said='';show('pack')},pick(){S.said='';show('pick')},
 homego(){S.has=[...ksOf().filter(k=>H.have.includes(k)),...(H.f?['food']:[])];S.f=H.f;const per=Math.floor(H.w/H.n);S.w=Math.max(0,Math.min(6,per,Math.floor(MAX-kg(S.has,0,S.f))));S.better=2;S.said=`우리 집 가방을 한 사람 몫으로 담았습니다. 물 ${S.w}L, 먹을 것 ${S.f}일치, 물건 ${S.has.filter(k=>k!=='food').length}가지입니다.${per>S.w?' 남는 물은 집에 두고 나갑니다.':''}`;show('pick')},
 edit(){const f=fixes();S.better=3;S.room=0;S.said=f.length?`지난번에 아쉬웠던 것: ${f.slice(0,5).map(x=>x.t).join(', ')}`:'무엇을 바꿔 볼지 골라 보세요.';show('pack')},better,official,next,start(d){start(d.k)},act(d){act(+d.i)},
 who1(d){S.who=S.who.includes(d.k)?S.who.filter(k=>k!==d.k):[...S.who,d.k];S.has=S.has.filter(k=>!(k in X)||S.who.includes(k));keep()},lim(d){S.lim=+d.k;keep()},hint(d){S.hint=d.k;keep()},
 room(d){S.room=+d.k;keep()},
 take(d){const k=d.k;if(k==='water')S.w++;else{if(k==='food')S.f++;if(!S.has.includes(k))S.has.push(k)}S.said=k==='candle'?'양초를 넣었습니다. 어두울 때 쓸 수 있을까요?':`${NAME(k)} 담음.`;keep()},
 drop(d){const k=d.k;if(k==='water')S.w--;else if(k==='food'&&S.f>1)S.f--;else{S.has=S.has.filter(x=>x!==k);if(k==='food')S.f=0}S.said='';keep()},
 'n-'(){H.n=Math.max(1,H.n-1);keep()},'n+'(){H.n=Math.min(12,H.n+1);keep()},'hw-'(){H.w=Math.max(0,H.w-1);keep()},'hw+'(){H.w=Math.min(99,H.w+1);keep()},'hf-'(){H.f=Math.max(0,H.f-1);keep()},'hf+'(){H.f=Math.min(3,H.f+1);keep()},dz(d){H.dz=d.k;keep()},
 async copy(){let ok=1;try{await navigator.clipboard.writeText($('#txt').value)}catch{ok=0;$('#txt').select()}$('#cp').textContent=ok?'복사했습니다. 가족 대화방에 붙여 넣으세요.':'자동으로 복사하지 못했습니다. 선택된 글을 직접 복사해 주세요.'}};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset)});
app.addEventListener('change',e=>{const t=e.target;if(t.dataset.h){H.have=t.checked?[...H.have,t.dataset.h]:H.have.filter(k=>k!==t.dataset.h);keep()}else if(t.id==='wd'||t.id==='fd'){H[t.id]=t.value;put('jaenan-home',H);$('#due').innerHTML=due()}});
const boot=()=>draw();
boot();
}
