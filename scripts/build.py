"""src와 data/genrank.json으로 dist에 정적 사이트를 만든다. 물건과 AI마다 따로 열리는 쪽도 함께 만든다.

  python3 scripts/build.py
  python3 -m http.server -d dist 8000
"""
import hashlib
import html, json, os, re, shutil
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
owner, _, repo = os.environ.get("GITHUB_REPOSITORY", "").partition("/")
SITE = os.environ.get("SITE_URL", f"https://{owner.lower()}.github.io/{repo}/" if repo else "http://localhost:8000/")
NAME = "이번 생에 재난은 처음이라"


def ver(name):
    """파일이 바뀌면 주소도 바뀌게 해, 브라우저가 예전 파일을 쓰지 않게 한다."""
    return hashlib.md5((ROOT / "src" / name).read_bytes()).hexdigest()[:8]


D = json.loads((ROOT / "data" / "genrank.json").read_text("utf-8"))
Y, M, DAY = map(int, D["week"].split("-"))
WEEK = f"{Y}년 {M}월 {DAY}일"
Q = "https://www.genrank.com/ko-kr/q/"
BAGQ = Q + "disaster-survival-bags"
CAT = "https://www.genrank.com/ko-kr/c/products-home-emergency"
e = html.escape
# 물건: 이름, 언제 쓰는지. 게임 장면에 나오는 쓰임만 적는다
ITEM = {
    "water": ("물", "게임에서는 하루 2L씩 줄어듭니다. 태풍 때는 나가기 전에 욕조에 물을 받아 두면 마실 물을 아낄 수 있습니다."),
    "food": ("비상식량", "조리하지 않고 바로 먹을 수 있는 것이 좋습니다. 구청 안내는 최소 3일분을 권합니다."),
    "light": ("손전등", "정전된 집과 어두운 복도에서 씁니다. 기상청은 정전 때 양초 대신 손전등이나 휴대폰을 쓰라고 안내합니다."),
    "battery": ("여분 건전지", "손전등과 라디오가 꺼지지 않게 합니다. 게임에서는 배터리 3칸이 늘어납니다."),
    "radio": ("라디오", "휴대폰이 터지지 않을 때 소문이 사실인지 확인합니다."),
    "power": ("보조배터리", "가족에게 연락하고, 물과 바꾸기도 합니다."),
    "aid": ("구급상자", "젖은 신발에 까진 발뒤꿈치나 계단에서 다친 무릎을 치료합니다."),
    "meds": ("먹는 약", "매일 먹는 약이 있다면 가장 먼저 챙길 물건입니다."),
    "raincoat": ("우비", "태풍 속을 25분 걸을 때, 바람 부는 옥상에서 밤을 보낼 때 씁니다."),
    "blanket": ("은박 담요", "차가운 체육관 바닥에서 체온을 지키고, 옥상에서 햇빛을 반사해 위치를 알립니다."),
    "clothes": ("여벌 옷과 양말", "젖은 몸을 말리고, 밤공기를 막습니다."),
    "docs": ("신분증 복사본", "휴대폰이 꺼졌을 때 대피소에서 신분을 확인합니다."),
    "cash": ("현금", "정전으로 카드 단말기가 멈추면 물도 현금으로만 살 수 있습니다."),
    "whistle": ("호루라기", "목이 쉬도록 외치지 않고 구조대원에게 위치를 알립니다."),
    "mask": ("마스크", "날리는 먼지나 재를 덜 마시게 합니다. 산불 연기의 해로운 기체는 막지 못합니다."),
    "gloves": ("장갑", "지진 뒤 유리 조각이 붙은 난간을 잡을 때 손을 보호합니다. 무너진 돌은 직접 치우지 않습니다."),
    "helmet": ("헬멧", "지진 뒤 계단을 내려올 때 떨어지는 부스러기를 막습니다."),
    "hygiene": ("물티슈와 위생용품", "씻을 물이 없는 대피소에서 손과 얼굴을 닦습니다."),
    "toilet": ("휴대용 화장실 봉투", "물이 나오지 않는 대피소에서 한 시간 줄을 서지 않아도 됩니다."),
    "tool": ("멀티툴", "따개 없는 통조림을 열고, 녹슨 나사를 풉니다."),
    "rope": ("밧줄이나 방수 천", "태풍이 오기 전에 베란다의 화분을 묶습니다. 바람이 세진 뒤에는 밖에 나가지 않습니다."),
    "smoke": ("화재 대피용 마스크", "산불을 피해 다른 길로 돌아갈 때 연기를 덜 마시게 합니다. 제품마다 막는 것이 다르고, 써도 짙은 연기 속으로 들어가면 안 됩니다."),
    "shoes": ("발 편한 등산화", "대피소까지 40분을 걸어야 할 때 발을 지킵니다."),
    "tent": ("텐트", "칸막이가 없는 대피소에서 바람을 막고 옷을 갈아입습니다. 2.5kg이라 물과 저울질해야 합니다."),
    "goggle": ("수경", "재가 날리는 마당에서 눈을 뜰 수 있게 합니다."),
    "tumbler": ("텀블러", "물차가 왔을 때 물을 받아 옵니다."),
    "choco": ("초콜릿", "조리 없이 먹고, 필요한 물건과 바꾸기도 합니다."),
    "tears": ("인공눈물", "재가 들어간 눈을 마실 물 없이 씻습니다."),
    "pain": ("진통제", "대피소에서 아플 때 씁니다. 연기를 마신 뒤 머리가 아프면 약부터 먹지 말고 의료진에게 먼저 알리세요."),
    "thermo": ("체온계", "여럿이 모인 대피소에서 열이 나는지 확인합니다."),
    "paper": ("두루마리 휴지", "대피소 화장실에서 가장 먼저 떨어지는 물건입니다."),
    "pad": ("생리용품", "대피소에 늘 있는 물건이 아니라서, 필요한 사람은 꼭 따로 챙겨야 합니다."),
    "baby": ("분유와 기저귀", "아기와 산다면 어른의 비상식량과 따로 챙겨야 합니다."),
    "pet": ("사료와 배변패드", "반려동물과 산다면 사람의 식량과 따로 챙겨야 합니다."),
}
AI = {"Claude": "claude", "Gemini": "gemini", "ChatGPT": "chatgpt", "구글 AI 개요": "google-ai-overview", "네이버 AI탭": "naver-ai-tab", "네이버 AI 브리핑": "naver-ai-briefing"}
EXTRA = ('smoke', 'shoes', 'tent', 'goggle', 'tumbler', 'choco', 'tears', 'pain', 'thermo', 'paper')  # 구청 안내 목록에는 없는 물건
DRUG = ('aid', 'pain', 'tears')
OWN = ("pad", "baby", "pet")
KIRI = "http://www.kiri.or.kr/pdf/%EC%97%B0%EA%B5%AC%EC%9E%90%EB%A3%8C/%EC%97%B0%EA%B5%AC%EB%B3%B4%EA%B3%A0%EC%84%9C/nre2024-16_3.pdf"
# 재난: 주소, 이름, 고른 근거, 근거 링크, 행동요령 링크, 먼저 챙길 물건
DIS = [
    ("typhoon", "태풍·호우", "2013~2022년 자연재난 재산피해의 약 93%가 태풍과 호우였습니다. 보고서 표의 10년 평균으로 계산한 값입니다.", KIRI, "https://www.weather.go.kr/w/hazard/typhoon/safety-guide.do", "태풍이 오기 전에 화분을 들여놓고 창문을 잠급니다. 바람이 세지면 창문에서 떨어져 안쪽 방에 있습니다. 정전되면 양초 대신 손전등을 씁니다.", "water food light battery radio power raincoat clothes blanket toilet"),
    ("earthquake", "지진", "2017년 규모 5.4 포항 지진으로 1,797명이 집을 떠났습니다.", "https://www.koreajoongangdaily.com/korea/pohang-quake-leaves-1797-people-displaced/10213065", "https://www.incheon.go.kr/safe/SAFE020106", "흔들릴 때는 탁자 아래에서 머리를 보호하고, 멈추면 계단으로 나갑니다.", "water food light radio aid helmet gloves whistle mask shoes"),
    ("wildfire", "산불", "2025년 3월 산불로 75명이 죽거나 다쳤고, 3월 30일까지 5,581명이 집에 돌아가지 못했습니다.", "https://www.newsis.com/view/NISX20250330_0003119114", "https://www.yeonsu.go.kr/safety/cyber/act/fire_forest.asp", "문과 창문을 닫고 옆집에 알린 뒤, 산에서 먼 논밭이나 학교로 갑니다. 불보다 높은 곳은 피합니다.", "water food light radio power smoke mask tears clothes meds docs"),
]
shop = lambda n: "https://search.shopping.naver.com/search/all?query=" + quote(n)
def pick(k, x):  # x: [제품 이름, GenRank 주소 끝]
    return f'{e(x[0])}{"" if k in DRUG else f""" (<a href="{shop(x[0])}">쇼핑에서 찾기</a>)"""} <a href="https://www.genrank.com/ko-kr/e/{quote(x[1])}">추천 근거</a>'
named = lambda k: [b["ai"] for b in D["bags"] if k == "water" or k in b["has"]]


def links(up):
    items = "".join(f'<a href="{up}item/{k}/">{e(v[0])}</a>' for k, v in ITEM.items())
    ais = "".join(f'<a href="{up}ai/{AI[b["ai"]]}/">{e(b["ai"])}의 가방</a>' for b in D["bags"])
    return f'<footer class="foot"><details><summary>물건별로 보기</summary><nav aria-label="물건별로 보기">{items}</nav></details><details><summary>재난별로 보기</summary><nav aria-label="재난별로 보기">{"".join(f'<a href="{up}disaster/{d[0]}/">{d[1]} 가방</a>' for d in DIS)}</nav></details><details><summary>GenRank.com 질문별로 보기</summary><nav aria-label="질문별로 보기">{"".join(f'<a href="{up}question/{q["slug"]}/">{e(q["text"])}</a>' for q in D["qs"])}</nav></details><details><summary>AI별 가방 보기</summary><nav aria-label="AI별 가방 보기">{ais}</nav></details><p class="note">출처: GenRank.com, {WEEK} 주 측정. AI가 자주 말한 순서이며 품질이나 판매 순위가 아닙니다.</p></footer>'


def page(path, title, desc, body, up, js=""):
    url = SITE + path
    og = 'og/' + path.strip('/').replace('/', '-') + '.png'
    if not (ROOT / 'src' / og).exists():
        og = 'og.png'
    out = DIST / path / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}{og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffd93b">
<link rel="icon" href="{up}icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap">
<link rel="stylesheet" href="{up}style.css?v={ver("style.css")}">
<link rel="stylesheet" href="{up}phone.css?v={ver("phone.css")}">
</head>
<body>
{body}
{links(up)}
{js}
</body>
</html>
''', "utf-8")
    PAGES.append(url)


PAGES = []
shutil.rmtree(DIST, ignore_errors=True)
DIST.mkdir()
for f in ("style.css", "phone.css", "load.js", "game.js", "stage.js", "actor.js", "og.png", "icon.svg"):
    shutil.copy(ROOT / "src" / f, DIST / f)
game = DIST / "game.js"
game.write_text(game.read_text("utf-8").replace("__ART__", ver("stage.js")), "utf-8")
shutil.copytree(ROOT / "src" / "og", DIST / "og")
(DIST / "data").mkdir()
shutil.copy(ROOT / "data" / "genrank.json", DIST / "data" / "genrank.json")

intro = (ROOT / "src" / "intro.html").read_text("utf-8").replace("{{WEEK}}", WEEK)
# 첫 화면의 숫자도 이번 주 자료로 바꾼다. 자바스크립트가 돌기 전에도 맞는 숫자가 보인다
for key, val in {"light": f"{sum('light' in b['has'] for b in D['bags'])}곳", "who": f"{sum(bool(b.get('drill')) for b in D['bags'])}곳", "ans": f"{len(D['bags'])}편", "all": f"{D['drill']['answers']}편", "said": f"{D['drill']['said']}편", "helmet": f"{sum('helmet' in b['has'] for b in D['bags'])}곳"}.items():
    intro = re.sub(rf'(data-n="{key}">)[^<]*', rf"\g<1>{val}", intro)
said6 = "".join(f'<li><b>{e(b["ai"])}</b><span>{chr(34) + e(b["lampq"]) + chr(34) if b.get("lampq") else "조명을 말하지 않음"}</span><small>찾는 연습 {"권함" if b.get("drill") else "없음"}</small></li>' for b in D["bags"])
intro = re.sub(r'(<details class="proof".*?<ul>).*?(</ul>)', lambda m: m[1] + said6 + m[2], intro, count=1, flags=re.S)
sets = [set(b["has"]) - {"water"} for b in D["bags"]]
common = f'<section class="common"><h3>AI {len(sets)}곳이 말한 {len(set.union(*sets))}가지 중<br>모두가 말한 건 {len(set.intersection(*sets))}가지</h3><p class="wk">물 제외 · {WEEK} 주 · <a href="{Q}disaster-survival-bags">GenRank.com 생존 가방 원문</a></p><button class="alt" data-a="common">공통 준비물로 72시간 버텨 보기</button></section>'
intro = intro.replace('</details>', '</details>' + common, 1)
page("", f"{NAME} | 72시간 비상 가방 게임", "지금 정전되면 손전등을 찾을 수 있나요? 가족과 비상 가방을 싸고, 진짜 집에서 물건을 찾아오며 태풍, 지진, 산불의 72시간을 겪어 보세요. 무엇을 더 챙길지 알려 줍니다.",
     f'<main id="app" tabindex="-1">{intro}</main><noscript><p class="page">게임을 하려면 브라우저에서 자바스크립트를 켜 주세요. 물건별 안내는 아래에서 바로 읽을 수 있습니다.</p></noscript>', "", f'<script src="load.js?v={ver("load.js")}" defer></script>\n<script src="actor.js?v={ver("actor.js")}" defer></script>\n<script src="game.js?v={ver("game.js")}{ver("stage.js")}" defer></script>')

for k, (name, use) in ITEM.items():
    n = named(k)
    top = D["items"].get(k)
    if k in OWN:
        said = "<p>모두에게 필요한 물건은 아니어서, 게임에서는 내 상황에 맞을 때만 가방에 넣습니다.</p>"
        desc = f"재난 때 {name}, 누가 챙겨야 할까요? {use}"
    else:
        rest = [b["ai"] for b in D["bags"] if b["ai"] not in n]
        said = f'<p class="big">{f"AI 6곳 중 {len(n)}곳이 권했습니다" if n else "AI 6곳의 답에는 아직 없습니다"}</p><p>{"권한 곳: " + e(", ".join(n)) + "." if n else ("게임에서 쓸모가 있어 저희가 더한 물건입니다." if k in EXTRA else "구청과 시청의 비상용품 목록에는 들어 있으니 따로 챙겨 보세요.")}{" 답에 없던 곳: " + e(", ".join(rest)) + "." if n and rest else ""}</p>'
        if k == "water":
            said += "<ul>" + "".join(f'<li>{e(b["ai"])}: {e(b["said"]) if b["said"] else "얼마나 챙길지 말하지 않음"}</li>' for b in D["bags"]) + "</ul>"
        desc = f"비상 가방에 {name}, 넣어야 할까요? {f"AI 6곳 중 {len(n)}곳이 권했습니다." if n else "AI 6곳의 답에는 아직 없는 물건입니다."} {use}"
    src = f'<p class="note">근거: <a href="{BAGQ}">GenRank.com 「재난 대비 생존 가방 추천해 줘」</a>, <a href="{CAT}">방재용품 카테고리</a> ({WEEK} 주 측정)</p>'
    goods = f'<h2>AI가 자주 말한 {e(top[1])}</h2><ul>{"".join(f"<li>{pick(k, x)}</li>" for x in top[2])}</ul><p class="note">품질 순위가 아니라 AI가 말한 횟수가 많은 순서입니다. 광고나 제휴 링크가 아닙니다.{' 약은 약사와 상의하세요.' if k in DRUG else ''} <a href="{Q}{top[0]}">GenRank.com에서 질문과 답 보기</a> ({WEEK} 주까지 4주)</p>' if top else ""
    page(f"item/{k}/", f"비상 가방에 {name}, 넣어야 할까? | {NAME}", desc,
         f'<main><div class="top"><a class="big" href="../../">{NAME}</a></div><article class="page"><h1>비상 가방에 {e(name)}, 넣어야 할까?</h1><p>{e(use)}</p>{said}{src}{goods}<a class="go" href="../../">내 가방으로 72시간 버텨 보기</a></article></main>', "../../")

for b in D["bags"]:
    has = [ITEM[k][0] for k in b["has"]]
    lack = [v[0] for k, v in ITEM.items() if k not in b["has"] and k != "water" and k not in OWN + EXTRA]
    mine = [(k, D["items"][k][3][b["ai"]]) for k in ["water", *b["has"]] if k in D["items"] and b["ai"] in D["items"][k][3]]
    own = f'<h2>{e(b["ai"])}의 답에 나온 제품</h2><ul>{"".join(f"<li>{e(ITEM[k][0])}: {pick(k, x)}</li>" for k, x in mine)}</ul><p class="note">물건마다 따로 물은 질문에 {e(b["ai"])}의 답에서 가장 먼저 꼽힌 제품입니다. 광고나 제휴 링크가 아니며 품질 순위가 아닙니다.</p>' if mine else ""
    page(f'ai/{AI[b["ai"]]}/', f'{b["ai"]}가 싸 준 비상 가방 | {NAME}'.replace("브리핑가", "브리핑이").replace("탭가", "탭이"), f'{b["ai"]}에게 재난 대비 생존 가방을 물었더니 {len(has)}가지를 권했습니다. 구청 안내에서 더 챙길 물건은 {", ".join(lack)}입니다.',
         f'<main><div class="top"><a class="big" href="../../">{NAME}</a></div><article class="page"><h1>{e(b["ai"])}의 비상 가방</h1><p>「재난 대비 생존 가방 추천해 줘」라는 질문에 {e(b["ai"])}의 답에 나온 물건만 담았습니다.</p><h2>담은 것</h2><p>{"물 " + e(b["said"]) if b["said"] else "물 (얼마나 챙길지는 말하지 않음)"}, {e(", ".join(has))}</p>{own}<h2>구청 안내를 보고 더 챙길 것</h2><p>{e(", ".join(lack))}</p><p class="note">근거: <a href="{BAGQ}">GenRank.com에서 원래 답 보기</a> ({WEEK} 주 측정). 답에서 물건 이름을 자동으로 찾은 결과라, 다른 말로 쓴 물건은 빠질 수 있습니다.</p><a class="go" href="../../">내 가방으로 72시간 버텨 보기</a></article></main>', "../../")

for slug, name, why, wu, act, do, keys in DIS:
    li = "".join(f'<li><a href="../../item/{k}/">{e(ITEM[k][0])}</a>: {e(ITEM[k][1])} (AI {len(named(k))}곳 추천)</li>' for k in keys.split())
    low = min([k for k in keys.split() if k not in ("water", "food")], key=lambda k: len(named(k)))
    gap = f'<h2>놓치기 쉬운 것</h2><p><b>{e(ITEM[low][0])}</b>: 권한 AI는 6곳 중 {len(named(low))}곳입니다. {e(ITEM[low][1])} <a href="{BAGQ}">AI의 답 보기</a></p>'
    page(f"disaster/{slug}/", f"{name} 비상 가방, 무엇을 챙길까? | {NAME}", f"{why} {name} 때 먼저 챙길 물건 {len(keys.split())}가지와 AI 6곳의 추천을 함께 봅니다.",
         f'<main><div class="top"><a class="big" href="../../">{NAME}</a></div><article class="page"><h1>{e(name)} 비상 가방, 무엇을 챙길까?</h1><p>{e(why)} <a href="{wu}">자료</a></p>{gap}<h2>대피할 때</h2><p>{e(do)} <a href="{act}">행동요령 원문</a></p><h2>먼저 챙길 것</h2><ul>{li}</ul><p class="note">먼저 챙길 물건은 저희가 골랐습니다. AI 추천 수는 <a href="{BAGQ}">GenRank.com 생존 가방 질문</a>의 {WEEK} 주 답에서 셌습니다.</p><a class="go" href="../../">{e(name)} 72시간 버텨 보기</a></article></main>', "../../")

# 질문마다 따로 여는 쪽. GenRank.com의 질문 하나에 주소 하나
WHY = {"ext": ("소화기", "집에 꼭 필요하지만 5kg이라 가방에 넣으면 짐이 됩니다. 게임에서는 집에 둘 물건입니다."), "stove": ("캠핑용 난로", "실내에서 쓰면 위험하고 연료도 따로 들어야 해서, 게임에서는 짐이 되는 물건입니다."),
       "ramen": ("봉지 라면", "끓일 물과 불이 있어야 해서, 게임에서는 짐이 되는 물건입니다."), "drink": ("에너지 드링크", "물을 대신하지 못해서, 게임에서는 짐이 되는 물건입니다."), "kit": ("공구 세트", "3kg이나 됩니다. 게임에서는 멀티툴 하나면 충분합니다."),
       "speaker": ("블루투스 스피커", "휴대폰이 끊기면 재난 방송을 들을 수 없습니다. 게임에서는 라디오가 그 일을 합니다."), "candle": ("양초", "기상청은 정전 때 양초 대신 손전등이나 휴대폰을 쓰라고 안내합니다."), "laptop": ("노트북", "1.5kg이라 물 1.5L와 무게가 같습니다. 게임에서는 짐이 되는 물건입니다.")}
day = lambda w: "{}월 {}일".format(*map(int, w.split("-")[1:]))
for q in D["qs"]:
    k, s = q["item"], q["slug"]
    src = f'<p class="note">근거: <a href="{Q}{s}">GenRank.com에서 질문과 답 원문 보기</a> ({day(q["to"])} 주{"" if s in D["drill"]["qs"] else "까지 4주"} 측정). 많은 AI가 말한 순서이며 품질이나 판매 순위가 아닙니다.</p>'
    if s == "disaster-survival-bags":
        cnt = sorted(((len(named(x)), v[0], x) for x, v in ITEM.items() if x not in OWN), key=lambda x: -x[0])
        desc = f"AI 6곳에 물었습니다. 손전등이나 랜턴은 {len(named('light'))}곳, 헬멧은 {len(named('helmet'))}곳이 권했습니다. 물건 {len(cnt)}가지를 몇 곳이 권했는지 모았습니다."
        main = '<h2>물건마다 몇 곳이 권했을까요?</h2><ul class="by">' + "".join(f'<li><b>{g}곳</b><span>' + "".join(f'<a href="../../item/{x}/">{e(n)}</a>' for c, n, x in cnt if c == g) + '</span></li>' for g in range(6, -1, -1) if any(c == g for c, _, _ in cnt)) + f'</ul><p>손전등을 집에서 미리 찾아보라고 권한 답은 {q["answers"]}편 중 {q["said"]}편입니다. 찾는 연습은 첫 화면에서 바로 해 볼 수 있습니다.</p>'
    else:
        lead = f"가장 많은 AI가 말한 이름은 {q['top'][0][0]}({q['top'][0][2]}곳)입니다. " if q["top"] else ""
        name, use = (ITEM.get(k) or WHY.get(k) or ("화재 감지기", "불이 난 것을 먼저 알려 주는 물건입니다. 가방이 아니라 집에 달아 두는 것이라 게임의 물건에는 넣지 않았습니다."))[:2]
        desc = f"AI 6곳의 답에서 자주 나온 이름을 모았습니다. {lead}비상 가방에 넣을 때 알아 둘 점도 함께 담았습니다."
        more = f' <a href="../../item/{k}/">{e(name)} 안내 보기</a>' if k in ITEM else ""
        main = f'<h2>여러 AI가 말한 이름</h2><ol>{"".join(f"<li>{pick(k, x)}: AI {x[2]}곳</li>" for x in q["top"])}</ol><h2>AI마다 가장 자주 말한 이름</h2><ul>{"".join(f"<li>{e(a)}: {e(x[0])}</li>" for a, x in q["first"].items())}</ul><h2>비상 가방에는?</h2><p><b>{e(name)}</b>: {e(use)}{more}</p>'
        if s in D["drill"]["qs"]:
            main += f'<p>이 질문의 답 {q["answers"]}편 중 집에서 물건을 미리 찾아보라고 권한 답은 {q["said"]}편입니다. 찾는 연습은 첫 화면에서 바로 해 볼 수 있습니다.</p>'
        if k in DRUG:
            main += '<p class="note">약은 약사와 상의하세요.</p>'
    page(f"question/{s}/", f'{q["text"]} | AI 6곳의 답, {NAME}', desc,
         f'<main><div class="top"><a class="big" href="../../">{NAME}</a></div><article class="page"><h1>{e(q["text"])}</h1><p>GenRank.com이 AI 6곳에 물은 질문입니다.</p>{main}{src}<a class="go" href="../../">내 가방으로 72시간 버텨 보기</a></article></main>', "../../")

(DIST / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{u}</loc><lastmod>{D['week']}</lastmod></url>\n" for u in PAGES) + "</urlset>\n", "utf-8")
(DIST / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n", "utf-8")
print(len(PAGES), "쪽:", SITE)
