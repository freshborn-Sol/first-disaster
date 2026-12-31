# 이번 생에 재난은 처음이라

태풍 예보를 본 저녁, 비상 가방을 처음 싸는 사람을 위한 72시간 게임입니다.

1. 매일 먹는 약, 안경, 아기, 반려동물처럼 내 상황을 고르고 가방을 쌉니다. 멜 수 있는 무게(10kg 또는 15kg)를 넘으면 걸을 때 지칩니다.
2. 태풍, 지진, 좀비(가상 훈련) 가운데 하나를 골라 9시간씩 8구간, 장면 10개를 겪습니다.
3. AI 6곳이 추천한 가방이 내 선택을 똑같이 따라갑니다. 필요한 물건이 그 가방에 없으면 물건 없이 버팁니다.
4. 끝나면 어느 AI의 가방이 살아남았는지, 내 가방에 무엇을 더하고 뺄지 근거와 함께 보여 줍니다.
5. 우리 집에 있는 물건을 체크해 빠진 것을 찾고, 그 가방으로 다시 해 봅니다.

출처: GenRank.com

## GenRank.com API를 쓰는 곳

- `GET /api/v2/questions/results?slugs=...&language=ko`
- 질문 8개를 한 번에 받습니다. 생존 가방 질문(`disaster-survival-bags`) 1개와 생수, 보조배터리, 가정 상비약, 멀티툴, 생리대, 분유, 강아지 사료 질문 7개입니다.
- `scripts/fetch_genrank.py`가 AI 6곳의 답변 글에서 물건 20가지와 하루 물의 양을 찾아 `data/genrank.json`으로 저장합니다. 이 파일이 게임 속 AI 가방이 됩니다.
- GitHub Actions가 매주 일요일과 월요일에 자료를 다시 받아 바뀌었을 때만 저장하고 배포합니다. 받지 못하면 앞서 받은 자료를 그대로 쓰고, 오래되면 화면에 알립니다.

## 실행 방법

파이썬 3.10 이상만 있으면 됩니다. 설치할 패키지는 없습니다.

```sh
python3 scripts/build.py                 # 저장된 자료로 dist 만들기
python3 -m http.server -d dist 8000      # http://localhost:8000
```

자료를 새로 받으려면 [GenRank.com API 키](https://www.genrank.com/api-key)가 필요합니다.

```sh
export GENRANK_API_KEY=발급받은_키
python3 scripts/fetch_genrank.py
```

키는 저장소와 화면에 두지 않습니다. 배포할 때는 저장소의 Actions secret `GENRANK_API_KEY`에서 읽습니다.

## 파일

| 위치 | 하는 일 |
|---|---|
| `src/game.js` | 게임 규칙, 장면, 그림, 화면 |
| `src/style.css` | 색, 글꼴, 배치 |
| `src/intro.html` | 자바스크립트가 돌기 전에 보이는 첫 화면 |
| `scripts/fetch_genrank.py` | API 응답을 가방으로 바꾸기 |
| `scripts/build.py` | 첫 화면과 물건별, AI별 쪽 만들기 |

## 게임이 정한 것

물건 하나하나의 무게, 하루 물 2L, 배터리와 체력이 줄어드는 속도는 게임 규칙입니다. 물의 양을 말하지 않은 AI의 가방은 물 2L로 시작합니다. 결과는 AI의 성능 순위가 아닙니다.

## 자료

- [강동구 비상용품 목록](https://gangdong.go.kr/web/newportal/contents/gdp_005_006_004_001_002), [인천시 비상용품 목록](https://www.incheon.go.kr/safe/SAFE020501), [인천시 지진 행동요령](https://www.incheon.go.kr/safe/SAFE020106)
- [기상청 태풍 행동요령](https://www.weather.go.kr/w/hazard/typhoon/safety-guide.do)
- [일본 총리관저 비축 안내](https://www.kantei.go.jp/jp/headline/bousai/sonae.html), [일본 내각부 고베 지진 자료](https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/download/pdf/1-4-1.pdf)
- 멜 수 있는 무게: [고베시](https://www.city.kobe.lg.jp/documents/18487/bichiku.pdf), [나가노시](https://www.city.nagano.nagano.jp/n024000/contents/p000062.html), [니시노미야시](https://www.nishi.or.jp/kurashi/anshin/bosaijoho/kateinotaisaku/higoro.html) 비상 가방 안내 (남성 15kg, 여성 10kg)
- 글꼴: Black Han Sans, IBM Plex Sans KR (Google Fonts, OFL)

## AI를 쓴 범위

주제, 게임 흐름, 화면 문구의 방향은 팀이 정하고 고쳤습니다. 코드, 그림(SVG), 장면 글의 초안은 Claude로 만들었습니다.
