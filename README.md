# 이번 생에 재난은 처음이라

대피 문자를 받은 날, 비상 가방을 처음 싸는 사람과 가족을 위한 72시간 게임입니다.

1. 혼자 또는 가족 4명까지, 각자 멜 수 있는 무게(5, 10, 15kg)와 우리 가족에게만 필요한 것을 고릅니다.
2. 물, 음식, 옷처럼 각자 필요한 물건은 모두의 가방에, 손전등처럼 함께 쓰는 물건은 한 사람의 가방에 넣습니다. 그 사람이 잠시 떨어지면 쓸 수 없습니다.
3. 태풍·호우, 지진, 산불 가운데 하나를 골라 9시간씩 8구간, 장면 10개를 겪습니다. 지역을 고르면 오늘과 내일의 예보를 보고 먼저 연습할 재난을 권합니다. 그림 속 사람 수와 가방 크기, 숙인 몸은 처음에 고른 인원과 각자의 짐 무게를 따릅니다.
4. 두 장면에서는 가방에 넣은 물건을 진짜 우리 집에서 찾아옵니다. 걸린 시간이 체력에 반영되고, 못 찾으면 게임에서도 쓸 수 없습니다. 집이 아니면 건너뛸 수 있습니다. 가족에게 링크로 찾기 임무를 보내면 가족도 자기 휴대폰으로 시간을 재고 결과를 알려 줄 수 있습니다.
5. 손전등이 없으면 화면이 어두워지고, 마스크가 없으면 연기로 흐려져 손가락 주변만 보입니다. 끝나면 무엇을 더하고 뺄지 보여 주고, 보완한 가방, 내 선택을 똑같이 따라온 AI 6곳 가운데 가장 오래 버틴 가방, 우리 집에 실제로 있는 물건으로 다시 해 봅니다.
6. AI가 말한 제품은 쇼핑 검색과 GenRank.com의 추천 근거로 이어집니다. 광고나 제휴 링크가 아닙니다.
7. 끝 화면은 이번 재난에 필요한데 AI가 가장 적게 말한 물건을 보여 줍니다. 물과 음식을 바꿀 날짜는 달력 파일로 저장할 수 있습니다.

출처: GenRank.com

## GenRank.com API를 쓰는 곳

- `GET /api/v2/questions/results?slugs=...&language=ko`
- 질문 26개를 10개씩 나눠 받습니다. 생존 가방 질문(`disaster-survival-bags`) 1개와 생수, 보조배터리, 화재 대피용 마스크, 등산화, 텐트, 인공눈물 같은 제품 질문 25개입니다.
- `scripts/fetch_genrank.py`가 AI 6곳의 답변 글에서 물건 30가지와 하루 물의 양을 찾아 `data/genrank.json`으로 저장합니다. 이 파일이 게임 속 AI 가방이 됩니다.
- GitHub Actions가 매주 일요일과 월요일에 자료를 다시 받아 바뀌었을 때만 저장하고 배포합니다. 받지 못하면 앞서 받은 자료를 그대로 쓰고, 오래되면 화면에 알립니다.

## 예보로 재난을 권하는 방법

브라우저가 [Open-Meteo](https://open-meteo.com/)에서 오늘과 내일의 비, 순간 바람, 가장 낮은 습도를 받습니다. 키는 필요 없고, 고른 지역의 좌표만 보냅니다. 비 30mm 이상이거나 순간 바람이 초속 20m 이상이면 태풍·호우, 습도 40% 이하이고 비가 3mm보다 적으면 산불, 나머지는 예고 없이 오는 지진을 권합니다. 이 숫자는 게임이 정한 것이고 기상 특보가 아닙니다. 예보를 받지 못하면 직접 고르면 됩니다.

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
| `scripts/build.py` | 첫 화면과 물건별, 재난별, AI별 쪽 만들기 |
| `scripts/make_og.js` | 쪽마다 다른 공유 그림을 `src/og`에 만들기 (Playwright 필요) |

## 게임이 정한 것

물건 하나하나의 무게, 하루 물 2L, 배터리와 체력이 줄어드는 속도, 물건 찾기의 1분과 3분 기준, 예보로 재난을 권하는 기준은 게임 규칙입니다. 물의 양을 말하지 않은 AI의 가방은 물 2L로 시작합니다. 결과는 AI의 성능 순위가 아닙니다.

## 자료

- [강동구 비상용품 목록](https://gangdong.go.kr/web/newportal/contents/gdp_005_006_004_001_002), [인천시 비상용품 목록](https://www.incheon.go.kr/safe/SAFE020501), [인천시 지진 행동요령](https://www.incheon.go.kr/safe/SAFE020106)
- [기상청 태풍 행동요령](https://www.weather.go.kr/w/hazard/typhoon/safety-guide.do)
- [일본 총리관저 비축 안내](https://www.kantei.go.jp/jp/headline/bousai/sonae.html), [일본 내각부 고베 지진 자료](https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/download/pdf/1-4-1.pdf)
- 멜 수 있는 무게: [고베시](https://www.city.kobe.lg.jp/documents/18487/bichiku.pdf), [나가노시](https://www.city.nagano.nagano.jp/n024000/contents/p000062.html), [니시노미야시](https://www.nishi.or.jp/kurashi/anshin/bosaijoho/kateinotaisaku/higoro.html) 비상 가방 안내 (남성 15kg, 여성 10kg)
- 재난 세 가지를 고른 근거: [보험연구원 자연재난 피해 분석](http://www.kiri.or.kr/pdf/%EC%97%B0%EA%B5%AC%EC%9E%90%EB%A3%8C/%EC%97%B0%EA%B5%AC%EB%B3%B4%EA%B3%A0%EC%84%9C/nre2024-16_3.pdf), [포항 지진 이재민](https://www.koreajoongangdaily.com/korea/pohang-quake-leaves-1797-people-displaced/10213065), [2025년 3월 산불 피해](https://www.newsis.com/view/NISX20250330_0003119114)
- [연수구 산불 행동요령](https://www.yeonsu.go.kr/safety/cyber/act/fire_forest.asp), 어린이 가방 무게는 [미국소아과학회](https://www.healthychildren.org/English/safety-prevention/at-play/pages/Backpack-Safety.aspx) 안내(몸무게의 15%)
- 날씨 예보: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0)
- 글꼴: Black Han Sans, IBM Plex Sans KR (Google Fonts, OFL)

## AI를 쓴 범위

주제, 게임 흐름, 화면 문구의 방향은 팀이 정하고 고쳤습니다. 코드, 그림(SVG), 장면 글의 초안은 Claude로 만들었습니다.
