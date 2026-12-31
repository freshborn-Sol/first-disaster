"""src와 data/genrank.json으로 dist에 정적 사이트를 만든다. 물건과 AI마다 따로 열리는 쪽도 함께 만든다.

  python3 scripts/build.py
  python3 -m http.server -d dist 8000
"""
import html, json, os, re, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
owner, _, repo = os.environ.get("GITHUB_REPOSITORY", "").partition("/")
SITE = os.environ.get("SITE_URL", f"https://{owner.lower()}.github.io/{repo}/" if repo else "http://localhost:8000/")
NAME = "이번 생에 재난은 처음이라"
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
    "food": ("비상식량", "조리하지 않고 바로 먹을 수 있는 것이 좋습니다. 공식 목록은 최소 3일분을 권합니다."),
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
    "mask": ("마스크", "무너진 담의 먼지와 연기를 막습니다."),
    "gloves": ("장갑", "무너진 돌을 치우거나 철망을 넘을 때 손을 지킵니다."),
    "helmet": ("헬멧", "지진 뒤 계단을 내려올 때 떨어지는 부스러기를 막습니다."),
    "hygiene": ("물티슈와 위생용품", "씻을 물이 없는 대피소에서 손과 얼굴을 닦습니다."),
    "toilet": ("휴대용 화장실 봉투", "물이 나오지 않는 대피소에서 한 시간 줄을 서지 않아도 됩니다."),
    "tool": ("멀티툴", "따개 없는 통조림을 열고, 녹슨 나사를 풉니다."),
    "rope": ("밧줄이나 방수 천", "베란다의 화분을 묶고, 문손잡이를 고정합니다."),
    "pad": ("생리용품", "대피소에 늘 있는 물건이 아니라서, 필요한 사람은 꼭 따로 챙겨야 합니다."),
    "baby": ("분유와 기저귀", "아기와 산다면 어른의 비상식량과 따로 챙겨야 합니다."),
    "pet": ("사료와 배변패드", "반려동물과 산다면 사람의 식량과 따로 챙겨야 합니다."),
}
AI = {"Claude": "claude", "Gemini": "gemini", "ChatGPT": "chatgpt", "구글 AI 개요": "google-ai-overview", "네이버 AI탭": "naver-ai-tab", "네이버 AI 브리핑": "naver-ai-briefing"}
OWN = ("pad", "baby", "pet")
named = lambda k: [b["ai"] for b in D["bags"] if k == "water" or k in b["has"]]


def links(up):
    items = "".join(f'<a href="{up}item/{k}/">{e(v[0])}</a>' for k, v in ITEM.items())
    ais = "".join(f'<a href="{up}ai/{AI[b["ai"]]}/">{e(b["ai"])}의 가방</a>' for b in D["bags"])
    return f'<footer class="foot"><h2>물건별로 보기</h2><nav aria-label="물건별로 보기">{items}</nav><h2>AI별 가방 보기</h2><nav aria-label="AI별 가방 보기">{ais}</nav><p class="note">출처: GenRank.com, {WEEK} 주 측정. AI가 자주 말한 순서이며 품질이나 판매 순위가 아닙니다.</p></footer>'


def page(path, title, desc, body, up, js=""):
    url = SITE + path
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
<meta property="og:image" content="{SITE}og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#174f54">
<link rel="icon" href="{up}icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap">
<link rel="stylesheet" href="{up}style.css">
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
for f in ("style.css", "game.js", "og.png", "icon.svg"):
    shutil.copy(ROOT / "src" / f, DIST / f)
(DIST / "data").mkdir()
shutil.copy(ROOT / "data" / "genrank.json", DIST / "data" / "genrank.json")

intro = (ROOT / "src" / "intro.html").read_text("utf-8").replace("{{WEEK}}", WEEK)
page("", f"{NAME} | 72시간 비상 가방 게임", "태풍, 지진, 좀비 가운데 하나를 골라 내 비상 가방으로 72시간을 버텨 보세요. AI 6곳이 추천한 가방도 내 선택을 똑같이 따라갑니다. 끝나면 무엇을 더 챙길지 알려 줍니다.",
     f'<main id="app" tabindex="-1">{intro}</main><noscript><p class="page">게임을 하려면 브라우저에서 자바스크립트를 켜 주세요. 물건별 안내는 아래에서 바로 읽을 수 있습니다.</p></noscript>', "", '<script src="game.js" defer></script>')

for k, (name, use) in ITEM.items():
    n = named(k)
    top = D["items"].get(k)
    if k in OWN:
        said = "<p>모두에게 필요한 물건은 아니어서, 게임에서는 내 상황에 맞을 때만 가방에 넣습니다.</p>"
        desc = f"재난 때 {name}, 누가 챙겨야 할까요? {use}"
    else:
        rest = [b["ai"] for b in D["bags"] if b["ai"] not in n]
        said = f'<p class="big">AI 6곳 중 {len(n)}곳이 챙기라고 했습니다</p><p>{"챙기라고 한 곳: " + e(", ".join(n)) + "." if n else "챙기라고 한 곳이 없습니다. 하지만 지자체 비상용품 목록에는 들어 있습니다."}{" 말하지 않은 곳: " + e(", ".join(rest)) + "." if n and rest else ""}</p>'
        if k == "water":
            said += "<ul>" + "".join(f'<li>{e(b["ai"])}: {e(b["said"]) if b["said"] else "얼마나 챙길지 말하지 않음"}</li>' for b in D["bags"]) + "</ul>"
        desc = f"비상 가방에 {name}, 넣어야 할까요? AI 6곳 중 {len(n)}곳이 챙기라고 했습니다. {use}"
    src = f'<p class="note">근거: <a href="{BAGQ}">GenRank.com 「재난 대비 생존 가방 추천해 줘」</a>, <a href="{CAT}">방재용품 카테고리</a> ({WEEK} 주 측정)</p>'
    goods = f'<h2>AI가 자주 말한 {e(top[1])}</h2><ul>{"".join(f"<li>{e(x)}</li>" for x in top[2])}</ul><p class="note">품질 순위가 아니라 AI가 말한 횟수가 많은 순서입니다. <a href="{Q}{top[0]}">GenRank.com에서 질문과 답 보기</a> ({WEEK} 주까지 4주)</p>' if top else ""
    page(f"item/{k}/", f"비상 가방에 {name}, 넣어야 할까? | {NAME}", desc,
         f'<main><div class="top"><a class="big" href="../../">{NAME}</a></div><article class="page"><h1>비상 가방에 {e(name)}, 넣어야 할까?</h1><p>{e(use)}</p>{said}{src}{goods}<a class="go" href="../../">내 가방으로 72시간 겪어 보기</a></article></main>', "../../")

for b in D["bags"]:
    has = [ITEM[k][0] for k in b["has"]]
    lack = [v[0] for k, v in ITEM.items() if k not in b["has"] and k != "water" and k not in OWN]
    page(f'ai/{AI[b["ai"]]}/', f'{b["ai"]}가 싸 준 비상 가방 | {NAME}'.replace("브리핑가", "브리핑이").replace("탭가", "탭이").replace("Gemini가", "Gemini가"), f'{b["ai"]}에게 재난 대비 생존 가방을 물었더니 {len(has)}가지를 챙기라고 했습니다. 빠진 물건은 {", ".join(lack)}입니다.',
         f'<main><div class="top"><a class="big" href="../../">{NAME}</a></div><article class="page"><h1>{e(b["ai"])}의 비상 가방</h1><p>「재난 대비 생존 가방 추천해 줘」라는 질문에 {e(b["ai"])}의 답에 나온 물건만 담았습니다.</p><h2>담은 것</h2><p>{"물 " + e(b["said"]) if b["said"] else "물 (얼마나 챙길지는 말하지 않음)"}, {e(", ".join(has))}</p><h2>공식 목록에는 있지만 말하지 않은 것</h2><p>{e(", ".join(lack))}</p><p class="note">근거: <a href="{BAGQ}">GenRank.com에서 원래 답 보기</a> ({WEEK} 주 측정). 답에서 물건 이름을 자동으로 찾은 결과라, 다른 말로 쓴 물건은 빠질 수 있습니다.</p><a class="go" href="../../">이 가방과 함께 72시간 겪어 보기</a></article></main>', "../../")

(DIST / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{u}</loc><lastmod>{D['week']}</lastmod></url>\n" for u in PAGES) + "</urlset>\n", "utf-8")
(DIST / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n", "utf-8")
print(len(PAGES), "쪽:", SITE)
