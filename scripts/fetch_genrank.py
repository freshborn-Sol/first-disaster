"""GenRank.com API에서 생존 가방 답변과 품목별 추천을 받아 data/genrank.json을 만든다.

키는 환경 변수 GENRANK_API_KEY로 받는다. 저장소와 화면에는 키를 두지 않는다.
  python3 scripts/fetch_genrank.py            새로 받기 (질문 27개)
  python3 scripts/fetch_genrank.py --cached   마지막으로 받은 raw.json을 다시 정리
한국 자료는 매주 일요일에 바뀌므로 일주일에 한 번이면 된다.
"""
import json, os, re, sys, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "genrank.json"
BASE = os.environ.get("GENRANK_BASE", "https://www.genrank.com/api/v2")
BAG = "disaster-survival-bags"
SAFETY = [BAG, "fire-escape-smoke-masks", "home-fire-extinguishers", "home-fire-detectors"]  # 방재용품 카테고리의 질문 전부
# 있는지가 아니라 찾을 수 있는지를 연습하라는 말
DRILL = r"찾[^\n.]{0,20}(연습|훈련)|(연습|훈련)[^\n.]{0,20}(찾|꺼내)|(어두운|불을 끄고|정전)[^\n.]{0,20}찾아\s*보|찾는\s*데\s*걸리|시간을\s*재"
PLACE = r"현관|신발장"
LAMP = r"손전등|헤드랜턴|헤드램프|랜턴|플래시"
NOT = r"[^\n.]{0,12}(대신|말고|없어도|빼도|빼세요)"  # 물건 이름 바로 뒤에 오면 챙기라는 말이 아니다


# 완제품 세트에 들어 있다는 소개는 그 물건을 권한 말로 세지 않는다
def NOSET(t):
    return "\n".join(x for x in t.split("\n") if "세트" not in x)


def says(p, t):
    """물건을 챙기라고 한 글인지 본다. 대신하거나 빼라는 말은 세지 않는다."""
    return re.search(rf"(?:{p})(?!{NOT})", t)


def quote(p, t, most=80):
    """근거로 보여 줄 글. 그 말이 든 가장 짧은 문장이나 목록 한 줄을 통째로 쓴다.
    표는 줄 이름과 그 말이 든 칸만 쓰고, most자를 넘으면 괄호 속 설명을 뺀 뒤 쉼표 단위로만 줄인다."""
    out = []
    for x in re.split(r"\n|(?<=[.!?])\s", t):
        if not says(p, x):
            continue
        x = re.sub(r"\[\d+\]|[*#`]+", "", x)
        cell = [c.strip() for c in x.split("|") if c.strip()]
        if x.count("|") > 1:
            hit = next((c for c in cell if re.search(p, c)), cell[0])
            x = hit if hit == cell[0] else f"{cell[0]}: {hit}"
        out.append(re.sub(r"\s+", " ", x).strip(" -|"))
    if not out:
        return ""
    x = min(out, key=len)
    if len(x) > most:
        x = re.sub(r"\s*\([^()]*\)", "", x)
    if len(x) <= most:
        return x
    part = re.split(r"(?<=,)\s+", x)
    a = next((n for n, c in enumerate(part) if re.search(p, c)), 0)
    b = a + 1
    while a or b < len(part):  # 앞뒤 마디를 통째로 붙일 수 있을 때까지만 늘린다
        if b < len(part) and len(" ".join(part[a:b + 1])) <= most:
            b += 1
        elif a and len(" ".join(part[a - 1:b])) <= most:
            a -= 1
        else:
            break
    return ("… " if a else "") + " ".join(part[a:b]).rstrip(",") + (" …" if b < len(part) else "")


ITEMS = {  # 물건: (GenRank.com 질문, 화면에 쓰는 이름)
    "water": ("small-bottled-water-guests", "생수"), "power": ("power-banks-ko", "보조배터리"),
    "aid": ("over-counter-medicines-family-medicine-cabinet-ko", "가정 상비약"), "tool": ("home-tools-best-multi-tool", "멀티툴"),
    "pad": ("beauty-feminine-best-general", "생리대"), "baby": ("baby-formula-best-general", "분유"),
    "pet": ("dog-food-brands-trusted-ko", "강아지 사료"), "smoke": ("fire-escape-smoke-masks", "화재 대피용 마스크"),
    "ext": ("home-fire-extinguishers", "가정용 소화기"), "shoes": ("sports-camping-best-general-4", "발 편한 등산화"),
    "tent": ("sports-camping-best-general", "캠핑 텐트"), "stove": ("sports-camping-best-general-3", "캠핑용 난로"),
    "goggle": ("sports-water-best-general", "수경"), "tumbler": ("home-tableware-best-tumbler", "보온 텀블러"),
    "choco": ("food-chocolate-best-dark-chocolate", "다크 초콜릿"), "ramen": ("food-instant-best-spicy-ramen", "매운 라면"),
    "drink": ("food-energy-drinks-best-stamina-fatigue", "에너지 드링크"), "tears": ("health-vision-best-artificial-tears", "인공눈물"),
    "pain": ("health-otc-best-pain-relief", "진통제"), "thermo": ("health-monitors-best-thermometer", "체온계"),
    "paper": ("home-paper-best-general", "두루마리 휴지"), "kit": ("home-tools-transactional-hand-tools", "가정용 공구 세트"),
    "speaker": ("electronics-speakers-best-general", "블루투스 스피커"), "candle": ("home-decor-best-lighting-candle", "향초"),
    "laptop": ("electronics-computers-best-general", "노트북")}
# 답변 글에서 품목을 찾는 말. 비슷한 말이 다른 뜻으로 걸리지 않게 좁게 둔다
WORDS = {"food": r"비상식량|식량|통조림|에너지바|전투식량|즉석식품|건빵|식품", "light": r"손전등|랜턴|헤드램프|플래시",
         "battery": r"(여분|예비)[^,.\n]{0,6}(건전지|배터리)", "radio": r"라디오", "power": r"보조\s*배터리|파워\s*뱅크",
         "aid": r"구급|응급\s*(키트|처치)|붕대|밴드", "meds": r"상비약|복용|처방약|개인\s*약|의약품|지병",
         "raincoat": r"우비|우의|판초|비옷", "blanket": r"담요|블랭킷|보온포", "clothes": r"여벌|속옷|양말|갈아입을",
         "docs": r"신분증|서류|여권", "cash": r"현금", "whistle": r"호루라기|호각|휘슬", "mask": r"마스크", "gloves": r"장갑",
         "helmet": r"헬멧|안전모", "hygiene": r"물티슈|위생|세면도구", "toilet": r"간이\s*(화장실|변기)|휴대용\s*(화장실|변기)",
         "tool": r"멀티\s*툴|다용도\s*(칼|나이프)|다목적\s*칼|맥가이버", "rope": r"로프|밧줄|파라코드|방수포|타프",
         "smoke": r"방독면|방연", "shoes": r"운동화|등산화|여분[^,.\n]{0,6}신발", "tent": r"텐트", "tumbler": r"텀블러|물통|수통",
         "choco": r"초콜릿|양갱", "paper": r"휴지|화장지", "pain": r"진통", "thermo": r"체온계", "stove": r"버너|난로|스토브",
         "goggle": r"고글|수경", "ext": r"소화기"}
AIS = [(r"tab|탭", "네이버 AI탭", "AI탭", "#3f9d7c"), (r"briefing|브리핑", "네이버 AI 브리핑", "브리핑", "#7d8f3c"),
       (r"overview|개요", "구글 AI 개요", "구글 AI", "#5487b8"), (r"gemini", "Gemini", "", "#e0a93b"),
       (r"gpt|openai", "ChatGPT", "", "#ff5b35"), (r"claude|anthropic", "Claude", "", "#c65d86")]


def get(slugs):
    url = f"{BASE}/questions/results?slugs={','.join(slugs)}&language=ko"
    head = {"Accept": "application/json", "User-Agent": "weekly-reader/1.0"}
    if os.environ.get("GENRANK_API_KEY"):
        head["Authorization"] = "Bearer " + os.environ["GENRANK_API_KEY"]
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=head), timeout=60) as r:
            print("오늘 남은 횟수:", r.headers.get("X-Quota-Remaining", "알 수 없음"))
            return json.load(r)
    except urllib.error.HTTPError as e:
        try:
            code = json.loads(e.read().decode("utf-8", "replace")).get("code", "")
        except ValueError:
            code = ""
        sys.exit(f"GenRank가 {e.code} {code}로 답했습니다. " + {401: "키가 없거나 맞지 않습니다.", 429: f"{e.headers.get('Retry-After', '?')}초 뒤에 다시 하세요."}.get(e.code, ""))
    except urllib.error.URLError as e:
        sys.exit(f"GenRank에 연결하지 못했습니다: {e.reason}")


def who(model):
    text = f"{model.get('model_id', '')} {model.get('name', '')}".lower()
    return next((a for a in AIS if re.search(a[0], text)), None)


def water(text):
    """하루 물의 양을 말한 문장만 읽는다. 못 읽으면 None이고 게임 규칙 2L를 쓴다."""
    for part in re.split(r"[\n.!?](?!\d)", text):
        if not re.search(r"물|생수|식수", part) or not re.search(r"하루|1일|매일", part):
            continue
        nums = [float(n) / (1000 if u.lower() == "ml" else 1) for n, u in re.findall(r"(\d+(?:\.\d+)?)\s*(ml|mL|ML|L|ℓ|리터)", part)]
        nums = [n for n in nums if .3 <= n <= 4]
        if nums:
            return min(nums), max(nums)
    return None


def short(name):
    """괄호 설명을 빼고 긴 상품명은 24자 안에서 낱말 단위로 자른다."""
    name = re.sub(r"\s*\([^)]*브랜드\)", "", name)
    while len(name) > 24 and " " in name:
        name = name.rsplit(" ", 1)[0]
    return name


def build(res):
    by = {r["question"]["slug"]: r for r in res["results"]}
    if BAG not in by:
        sys.exit("생존 가방 질문의 답이 없습니다: " + ", ".join(res.get("missing", [])))
    bag, bags = by[BAG], []
    names = {m["model_id"]: m for m in bag["models"]}
    for r in bag["responses"]:
        a = who(names.get(r["model_id"], {"model_id": r["model_id"]}))
        if r.get("status") != "ok" or not a or any(b["ai"] == a[1] for b in bags):
            print("건너뜀:", r["model_id"], r.get("status"))
            continue
        t = r["response_text"]
        d = water(t)
        bags.append({"ai": a[1], "sh": a[2], "c": a[3], "w": min(9, round((d[1] if d else 2 / 3) * 3)), "said": ("하루 " + "~".join(f"{x:g}L" for x in dict.fromkeys(d))) if d else "",
                     "has": [k for k, p in WORDS.items() if says(p, NOSET(t) if k == "smoke" else t)], "f": 6,
                     # 화면의 '근거 보기'에 쓰는 자료: 말한 조명의 이름, 두라고 한 곳, 찾는 연습
                     "lamp": list(dict.fromkeys(re.findall(LAMP, t))), "lampq": quote(LAMP, t), "placeq": quote(PLACE, t), "drill": bool(re.search(DRILL, t))})
    out = {}
    for k, (slug, label) in ITEMS.items():
        if slug not in by:
            print("답이 없는 질문:", slug)
            continue
        r = by[slug]
        title = {e["id"]: (short(e["name"]), e["slug"]) for e in r["entities"]}
        model = {m["model_id"]: m for m in r["models"]}
        n, by_ai = {}, {}
        for c in r["cells_4w"]["cells"]:
            if not c["mentions"] or c["entity_id"] not in title:
                continue
            n[c["entity_id"]] = n.get(c["entity_id"], 0) + c["mentions"]
            a = who(model.get(c["model_id"], {"model_id": c["model_id"]}))
            if a:  # 그 AI가 가장 자주, 같으면 가장 앞에 말한 제품
                by_ai.setdefault(a[1], []).append((-c["mentions"], c["mean_rank"] or 99, title[c["entity_id"]]))
        top = [title[i] for i, _ in sorted(n.items(), key=lambda x: -x[1])][:3]
        if top:
            out[k] = [slug, label, top, {a: min(v)[2] for a, v in by_ai.items()}]
    # 방재용품 질문의 답을 모두 읽어 '집에서 찾아보는 연습'을 권한 답을 센다
    said, answers, who_said = 0, 0, []
    for s in SAFETY:
        for r in by.get(s, {"responses": []})["responses"]:
            if r.get("status") != "ok":
                continue
            answers += 1
            if re.search(DRILL, r["response_text"]):
                said += 1
                a = who(names.get(r["model_id"], {"model_id": r["model_id"]}))
                if a and a[1] not in who_said:
                    who_said.append(a[1])
    drill = {"qs": [s for s in SAFETY if s in by], "answers": answers, "said": said, "who": who_said,
             "place": sum(bool(re.search(PLACE, r["response_text"])) for r in bag["responses"] if r.get("status") == "ok")}
    # 질문마다 따로 여는 쪽에 쓸 자료: 많은 AI가 말한 이름부터 다섯 개, AI마다 가장 먼저 꼽은 이름
    of = {s: (k, label) for k, (s, label) in ITEMS.items()}
    qs = []
    for s, r in by.items():
        title = {e["id"]: (short(e["name"]), e["slug"]) for e in r["entities"]}
        model = {m["model_id"]: m for m in r["models"]}
        ais, n, first = {}, {}, {}
        for c in r["cells_4w"]["cells"]:
            a = who(model.get(c["model_id"], {"model_id": c["model_id"]}))
            i = c["entity_id"]
            if not c["mentions"] or i not in title or not a:
                continue
            ais.setdefault(i, set()).add(a[1])
            n[i] = n.get(i, 0) + c["mentions"]
            first.setdefault(a[1], []).append((-c["mentions"], c["mean_rank"] or 99, title[i]))
        ok = [x["response_text"] for x in r["responses"] if x.get("status") == "ok"]
        qs.append({"slug": s, "text": r["question"]["text"], "item": of.get(s, ("", ""))[0], "from": r["cells_4w"]["from_week"], "to": r["cells_4w"]["to_week"],
                   "answers": len(ok), "said": sum(bool(re.search(DRILL, t)) for t in ok),
                   "top": [[*title[i], len(ais[i])] for i in sorted(ais, key=lambda i: (-len(ais[i]), -n[i]))[:5]], "first": {a: min(v)[2] for a, v in first.items()}})
    # 라면은 비상식량으로 알맞지 않다고 말한 AI
    noramen = [who(names.get(r["model_id"], {"model_id": r["model_id"]}))[1] for r in bag["responses"] if re.search(r"라면[^\n]{0,60}(부적합|적합하지|피하)", r["response_text"])]
    sets = [[who(names.get(r["model_id"], {"model_id": r["model_id"]}))[1], e["name"], e["slug"]] for r in bag["responses"] for e in r["entities"] if e.get("role") == "answer"]
    return {"week": bag["week_start"], "source": "GenRank.com", "bags": bags, "items": out, "sets": sets, "noramen": noramen, "drill": drill, "qs": qs}


def main():
    raw = ROOT / "raw.json"  # 답변 원문. 저장소에는 올리지 않는다
    if "--cached" in sys.argv:
        res = json.loads(raw.read_text("utf-8"))
    else:
        slugs = list(dict.fromkeys([*SAFETY, *[s for s, _ in ITEMS.values()]]))
        res = {"results": [], "missing": []}
        for i in range(0, len(slugs), 10):
            part = get(slugs[i:i + 10])
            res["results"] += part["results"]
            res["missing"] += part.get("missing", [])
        raw.write_text(json.dumps(res, ensure_ascii=False, indent=1), "utf-8")
    data = build(res)
    if len(data["bags"]) < 6:
        sys.exit(f"AI 6곳 중 {len(data['bags'])}곳만 읽었습니다. 앞서 받은 자료를 그대로 둡니다.")
    # 주가 바뀌면 앞선 주에 몇 곳이 챙기라고 했는지 남겨, 화면에서 달라진 물건을 보여 준다
    old = json.loads(OUT.read_text("utf-8")) if OUT.exists() else {}
    if old.get("week", data["week"]) < data["week"]:
        data["prev"] = {"week": old["week"], "count": {k: sum(k in b["has"] for b in old["bags"]) for k in WORDS}}
    elif old.get("prev"):
        data["prev"] = old["prev"]
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", "utf-8")
    print("저장:", OUT.relative_to(ROOT), data["week"])


if __name__ == "__main__":
    main()
