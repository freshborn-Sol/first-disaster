# 이번 생에 재난은 처음이라

GenRank.com에서 AI 6곳의 답을 모아 보니, 6곳 모두 비상 가방에 손전등이나 랜턴을 챙기라고 권했습니다. 그런데 **그 손전등을 집에서 미리 찾아보라는 조언은 아직 없었습니다.** 그 빈틈을 채우려고 만들었습니다. 정전된 밤에 우리 집 손전등을 몇 초 만에 찾는지 재고, 비상 가방을 처음 싸는 사람과 가족이 72시간을 미리 겪어 보는 웹 게임입니다.

작품: https://freshborn-sol.github.io/first-disaster/

## 휴대폰 화면

폭 390px에서 찍은 실제 화면입니다. 첫 화면에서 바로 찾기를 시작하고, 버튼은 엄지로 누르기 쉽게 한 줄로 이어집니다.

| 첫 화면 | 손전등을 비춰 불 켜기 | 손전등을 찾은 뒤 | 가방 싸기 | 정전 장면 | 보완할 것 |
|---|---|---|---|---|---|
| ![휴대폰 첫 화면](docs/phone.png) | ![손전등을 비추자 방에 불이 켜진 화면](docs/phone-shine.png) | ![휴대폰 찾기 결과와 가족 임무](docs/phone-done.png) | ![휴대폰 가방 싸기](docs/phone-pack.png) | ![휴대폰 정전 장면](docs/phone-scene.png) | ![휴대폰 끝 화면](docs/phone-end.png) |

폭 여섯 가지에서 첫 화면부터 끝 화면까지 여덟 화면을 열어 쟀습니다. 다시 재려면 `node scripts/measure_phone.js`를 돌리면 됩니다. 컴퓨터의 휴대폰 보기로 잰 값입니다.

| 화면 크기 | 가로 넘침 | 가장 작은 버튼 | 가장 작은 글씨 | 시작 버튼 아래 끝 |
|---|---|---|---|---|
| 320x568 | 0px | 44px | 13px | 452px (바로 보임) |
| 360x640 | 0px | 44px | 13px | 522px (바로 보임) |
| 375x667 | 0px | 44px | 13px | 532px (바로 보임) |
| 390x664 | 0px | 44px | 13px | 513px (바로 보임) |
| 412x732 | 0px | 44px | 13px | 536px (바로 보임) |
| 430x740 | 0px | 44px | 13px | 541px (바로 보임) |

| 태블릿 (820px) | 컴퓨터 (1366px) |
|---|---|
| ![태블릿 첫 화면](docs/tablet.png) | ![컴퓨터 첫 화면](docs/desktop.png) |
| ![태블릿 가방 싸기](docs/tablet-pack.png) | ![컴퓨터 끝 화면](docs/desktop-end.png) |

## 코드에서 바로 확인하는 곳

| 무엇 | 어디 |
|---|---|
| 매주 자료를 다시 받는 예약 (일요일 12:00, 월요일 09:00) | [`.github/workflows/site.yml` 5번째 줄](.github/workflows/site.yml#L5-L7) |
| 받은 자료를 저장하고 배포하는 단계 | [`.github/workflows/site.yml` 23번째 줄](.github/workflows/site.yml#L23-L41), [직접 실행해 성공한 기록](https://github.com/freshborn-Sol/first-disaster/actions/runs/52889422654) |
| GenRank.com API 호출 | [`scripts/fetch_genrank.py`의 `get`](scripts/fetch_genrank.py#L73) |
| "찾는 연습 0곳"을 세는 규칙과 계산 | [`DRILL`](scripts/fetch_genrank.py#L17), [세는 곳](scripts/fetch_genrank.py#L133) |
| 첫 화면의 숫자, 근거, 원문 링크 | [`src/game.js`의 `intro`](src/game.js#L442), AI마다 한 말은 [`proof`](src/game.js#L440) |
| 손전등 빛을 알아채는 카메라 | [`camOn`](src/game.js#L345) |
| 실제 재난 자료와 AI의 답 | [`twist`](src/game.js#L438) |
| 질문 27개의 쪽을 만드는 곳 | [`scripts/build.py`](scripts/build.py#L183), [예: 보조배터리 질문](https://freshborn-sol.github.io/first-disaster/question/power-banks-ko/) |
| 위험한 선택이 안전한 선택보다 낫거나 같지 않은지 확인 | [`step`](src/game.js#L301), [`scripts/check_rules.js`](scripts/check_rules.js) (`node scripts/check_rules.js`) |
| 휴대폰 배치 | [`src/phone.css`](src/phone.css), [폭별로 잰 결과](docs/phone-check.md) |
| 태블릿, 컴퓨터 배치 | [700px부터](src/style.css#L122), [1040px부터](src/style.css#L130) |

## GenRank.com의 답에서 찾은 것

2026년 12월 27일 주에 GenRank.com 방재용품 카테고리의 질문 4개([생존 가방](https://www.genrank.com/ko-kr/q/disaster-survival-bags), [방연 마스크](https://www.genrank.com/ko-kr/q/fire-escape-smoke-masks), [소화기](https://www.genrank.com/ko-kr/q/home-fire-extinguishers), [화재 감지기](https://www.genrank.com/ko-kr/q/home-fire-detectors))에 AI 6곳이 단 답 24편을 모두 확인했습니다.

- 생존 가방 답 6편 가운데 손전등이나 랜턴을 챙기라고 한 답: **6편** (손전등 5편, 랜턴 1편)
- 가방을 현관이나 신발장 근처에 두라고 한 답: **4편**
- 생존 가방 답 6편 가운데 집에서 물건을 찾아보는 연습을 권한 답: **0편** (다른 방재용품 질문까지 답 24편을 봐도 0편)

첫 화면의 숫자는 모두 생존 가방 답 6편을 기준으로 셉니다. "AI마다 뭐라고 했을까요?"를 열면 AI마다 조명을 권한 문장이 보입니다.

실제 재난 자료와 함께 보면 무엇을 더 챙길지 보입니다. AI에게는 챙길 물건을 물었으니 연습 이야기는 빠질 수 있습니다. 여러 AI의 답을 한곳에 모아 둔 GenRank.com 덕분에 찾을 수 있었던 빈틈입니다.

| 실제 재난 | AI 6곳의 답 |
|---|---|
| 최근 일본 지진에서 다친 사람의 약 30~50%가 가구가 넘어지거나 떨어지거나 움직여 다침 ([도쿄소방청](https://www.tfd.metro.tokyo.lg.jp/content/000010466.pdf)) | 머리를 지킬 헬멧을 권한 곳 **0곳** (지자체 비상용품 목록에는 있음) |
| 2022년 태풍 힌남노 때 8만 9,743가구 정전 ([경향신문](https://www.khan.co.kr/article/202209080745001)) | 손전등이나 랜턴을 챙기라고 한 곳 6곳, 미리 찾아보라고 한 곳 **0곳** |

일본 자료는 가구 때문에 다친 사람의 비율이며, 헬멧이 그 부상을 모두 막는다는 뜻은 아닙니다.

세는 규칙은 `scripts/fetch_genrank.py`의 `DRILL`, `PLACE`, `WORDS`에 있고, 이번 주 답은 관련 낱말이 든 문장을 모두 뽑아 하나씩 다시 읽고 확인했습니다. 가방을 메고 걸어 보라는 답(1편)은 찾는 연습이 아니어서 세지 않았습니다. 매주 새 답으로 다시 세어 첫 화면의 숫자를 바꿉니다.

## 써 보는 순서

**진짜 손전등을 찾아 휴대폰 앞 카메라에 비추면 만화 속 캄캄한 방에 불이 켜집니다.** 찾은 시간은 게임 속 가족의 체력이 됩니다(1분 안이면 +1칸, 3분을 넘기면 -1칸). `src/game.js`의 `camOn`이 0.1초마다 화면에서 하얗게 넘친 점의 비율을 재고, 처음보다 5%p 넘게 커진 상태가 세 번 이어지면 불을 켭니다. 영상은 휴대폰 안에서만 읽고 저장하거나 보내지 않습니다. 카메라가 없거나 허용하지 않으면 버튼으로 켭니다.

첫 화면의 **지금 손전등 찾기**를 누르면 설명 없이 바로 시간을 잽니다. 찾은 뒤에는 가족에게 찾기 임무를 보내고, 다음 연습 날짜를 달력에 넣고, 그 손전등을 가방에 넣어 72시간을 버팁니다. 다시 오면 첫 화면에 지난 기록, 빨라진 시간, 다음 연습 날짜, 이번 주에 달라진 AI의 추천이 보입니다.

1. 혼자 또는 가족 4명까지, 각자 멜 수 있는 무게(5, 10, 15kg)와 우리 가족에게만 필요한 것을 고릅니다.
2. 물, 음식, 옷처럼 각자 필요한 물건은 모두의 가방에, 손전등처럼 함께 쓰는 물건은 한 사람의 가방에 넣습니다. 그 사람이 잠시 떨어지면 쓸 수 없습니다.
3. 태풍·호우, 지진, 산불 가운데 하나를 골라 9시간씩 8구간, 장면 10개를 겪습니다. 지역을 고르면 오늘과 내일의 예보를 보고 먼저 연습할 재난을 권합니다. 그림 속 사람 수와 가방 크기, 숙인 몸은 처음에 고른 인원과 각자의 짐 무게를 따릅니다.
4. 두 장면에서는 가방에 넣은 물건을 진짜 우리 집에서 찾아옵니다. 걸린 시간이 체력에 반영되고, 못 찾으면 게임에서도 쓸 수 없습니다. 집이 아니면 건너뛸 수 있습니다. 가족에게 링크로 찾기 임무를 보내면 가족도 자기 휴대폰으로 시간을 재고 결과를 알려 줄 수 있습니다.
5. 손전등이 없으면 화면이 어두워지고, 마스크가 없으면 연기로 흐려져 손가락 주변만 보입니다. 끝나면 무엇을 더하고 뺄지 보여 주고, 보완한 가방, 내 선택을 똑같이 따라온 AI 6곳 가운데 가장 오래 버틴 가방, 우리 집에 실제로 있는 물건으로 다시 해 봅니다.
6. AI가 말한 제품은 쇼핑 검색과 GenRank.com의 추천 근거로 이어집니다. 광고나 제휴 링크가 아닙니다.
7. 끝 화면에서 바로 가족에게 찾기 임무를 보내고, 다음 연습 날짜를 달력 파일로 저장합니다. 이번 재난에서 놓치기 쉬운 물건도 하나 알려 줍니다. 물과 음식을 바꿀 날짜는 달력 파일로 저장할 수 있습니다.

출처: GenRank.com

## GenRank.com API를 쓰는 곳

- `GET /api/v2/questions/results?slugs=...&language=ko`
- 질문 27개를 10개씩 나눠 받습니다. 방재용품 카테고리의 질문 4개와 생수, 보조배터리, 등산화, 텐트, 인공눈물 같은 제품 질문 23개입니다.
- `scripts/fetch_genrank.py`가 AI 6곳의 답변 글에서 물건 30가지와 하루 물의 양을 찾아 `data/genrank.json`으로 저장합니다. 이 파일이 게임 속 AI 가방이 됩니다.
- 물건마다 붙는 "AI 5곳 추천"은 생존 가방 질문으로 이어집니다. 물건의 제품 질문은 같은 화면의 "AI 추천과 제품 답 더 보기"에 모았습니다.
- 주가 바뀌면 앞선 주의 개수를 `prev`에 남겨, 지난주와 달라진 물건을 첫 화면에 보여 줍니다.
- GitHub Actions(`.github/workflows/site.yml`)가 매주 일요일 12:00(`0 3 * * 0`, UTC)과 월요일 09:00(`0 0 * * 1`, UTC)에 자료를 다시 받아 바뀌었을 때만 저장하고 배포합니다. 받지 못하면 앞서 받은 자료를 그대로 쓰고, 오래되면 화면에 알립니다.

## 예보로 재난을 권하는 방법

브라우저가 [Open-Meteo](https://open-meteo.com/)에서 오늘과 내일의 비, 순간 바람, 가장 낮은 습도를 받습니다. 키는 필요 없고, 고른 지역의 좌표만 보냅니다. 비 30mm 이상이거나 순간 바람이 초속 20m 이상이면 태풍·호우, 습도 40% 이하이고 비가 1mm보다 적으면 산불, 나머지는 예고 없이 오는 지진을 권합니다. 이 숫자는 게임이 정한 것이고 기상 특보가 아닙니다. 예보를 받지 못하면 직접 고르면 됩니다.

## 화면 크기별 배치

`src/phone.css`와 `src/style.css`에서 세 가지로 나눕니다.

| 폭 | 배치 |
|---|---|
| 699px까지 (`src/phone.css`) | 한 줄로 이어지고, 물건은 3칸. 첫 화면의 그림과 글을 줄여 시작 버튼이 바로 보임 |
| 700px부터 | 물건 4칸, 재난과 다시 하기 버튼은 3칸, 선택지는 2칸 |
| 1040px부터 | 그림과 물건은 왼쪽, 읽고 고르는 것은 오른쪽 |

화면은 만화책처럼 그렸습니다. 굵은 먹선과 망점을 쓰고, 장면마다 노란 칸에 지난 시간과 상황을 적습니다. 효과음은 바람과 비, 흔들림, 정전에만 넣고 사람이 다치는 장면에는 넣지 않습니다. 그림은 모두 코드로 그린 SVG라 글자처럼 선명하고, 움직임 줄이기를 켠 기기에서는 멈춥니다.

키보드로도 모두 할 수 있고, 움직임을 줄이도록 설정한 기기에서는 비와 나무가 움직이지 않습니다.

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
| `src/style.css` | 색, 글꼴, 태블릿과 컴퓨터 배치 |
| `src/phone.css` | 휴대폰 배치 |
| `scripts/measure_phone.js` | 휴대폰 폭별 넘침, 버튼 크기, 시작 버튼 위치 재기 (Playwright 필요) |
| `src/intro.html` | 자바스크립트가 돌기 전에 보이는 첫 화면 |
| `scripts/fetch_genrank.py` | API 응답을 가방으로 바꾸기 |
| `scripts/build.py` | 첫 화면과 물건별, 재난별, AI별, 질문별 쪽 만들기 |
| `scripts/make_og.js` | 쪽마다 다른 공유 그림을 `src/og`에 만들기 (Playwright 필요) |

## 게임이 정한 것

물건 하나하나의 무게, 하루 물 2L, 배터리와 체력이 줄어드는 속도, 물건 찾기의 1분과 3분 기준, 한 달 뒤 다시 연습하라는 날짜, 예보로 재난을 권하는 기준은 게임 규칙입니다. 물의 양을 말하지 않은 AI의 가방은 물 2L로 시작합니다. 위험한 선택이 있는 장면에서 안전한 선택은, 물건이 없거나 가방이 무거워도 체력을 한 칸까지만 잃습니다. 결과는 AI의 성능 순위가 아닙니다.

## 자료

- [강동구 비상용품 목록](https://gangdong.go.kr/web/newportal/contents/gdp_005_006_004_001_002), [인천시 비상용품 목록](https://www.incheon.go.kr/safe/SAFE020501), [인천시 지진 행동요령](https://www.incheon.go.kr/safe/SAFE020106)
- [기상청 태풍 행동요령](https://www.weather.go.kr/w/hazard/typhoon/safety-guide.do)
- [일본 총리관저 비축 안내](https://www.kantei.go.jp/jp/headline/bousai/sonae.html), [일본 내각부 고베 지진 자료](https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/download/pdf/1-4-1.pdf)
- 멜 수 있는 무게: [고베시](https://www.city.kobe.lg.jp/documents/18487/bichiku.pdf), [나가노시](https://www.city.nagano.nagano.jp/n024000/contents/p000062.html), [니시노미야시](https://www.nishi.or.jp/kurashi/anshin/bosaijoho/kateinotaisaku/higoro.html) 비상 가방 안내 (남성 15kg, 여성 10kg)
- 재난 세 가지를 고른 근거: [보험연구원 자연재난 피해 분석](http://www.kiri.or.kr/pdf/%EC%97%B0%EA%B5%AC%EC%9E%90%EB%A3%8C/%EC%97%B0%EA%B5%AC%EB%B3%B4%EA%B3%A0%EC%84%9C/nre2024-16_3.pdf), [포항 지진 이재민](https://www.koreajoongangdaily.com/korea/pohang-quake-leaves-1797-people-displaced/10213065), [2025년 3월 산불 피해](https://www.newsis.com/view/NISX20250330_0003119114)
- [연수구 산불 행동요령](https://www.yeonsu.go.kr/safety/cyber/act/fire_forest.asp), 어린이 가방 무게는 [미국소아과학회](https://www.healthychildren.org/English/safety-prevention/at-play/pages/Backpack-Safety.aspx) 안내(몸무게의 15%). 산불 장면의 정답은 연기를 뚫는 것이 아니라 다른 길로 돌아가거나 119에 위치를 알리는 것입니다
- 날씨 예보: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0)
- 글꼴: Black Han Sans, IBM Plex Sans KR (Google Fonts, OFL)

## AI를 쓴 범위

주제, 게임 흐름, 화면 문구의 방향은 팀이 정하고 고쳤습니다. 코드, 그림(SVG), 장면 글의 초안은 Claude로 만들었습니다.
