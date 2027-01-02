# 이번 생에 재난은 처음이라

AI 6곳은 모두 비상 가방에 손전등이나 랜턴을 챙기라고 합니다. 그런데 **그 손전등을 집에서 미리 찾아보라는 답은 아직 없었습니다.** (GenRank.com, 2026년 12월 27일 주, 생존 가방 답 6편) 그래서 진짜 집에서 손전등을 찾아 비추면 만화 속 방에 불이 켜지고, 가족과 싼 가방으로 72시간을 버텨 보는 웹 게임을 만들었습니다.

[생존 가방 답변](https://www.genrank.com/ko-kr/q/disaster-survival-bags) 6편의 물품 22종 중 공통 6종으로 도전합니다(2026-12-27 주, 물 제외). 매주 합집합과 교집합을 다시 세며 물은 1인 하루 2L씩 넣습니다. 결과는 실제 생존 시간이 아닙니다.

열자마자 정전된 방이 나오고, 휴대폰 불빛, 양초, 손전등 가운데 하나를 누르면 바로 결과가 보입니다. 손전등을 비추면 방이 켜지고, 그다음에 진짜 우리 집 손전등을 찾거나 가방을 싸고 72시간을 버팁니다. 카메라는 불을 끄는 순간과 손전등 빛을 감지할 때만, 원하는 사람만 씁니다. 영상은 저장하거나 보내지 않습니다.

내 가방과 공통 가방은 이 기기에서 따로 이어 할 수 있습니다. 찾기 훈련은 시간과 관계없이 성공하면 체력 한 칸을 얻습니다. 지진 편에서는 잠자리 쪽으로 넘어질 가구를 눈으로만 확인합니다. [도쿄소방청 부상 통계](https://www.tfd.metro.tokyo.lg.jp/content/000010466.pdf) · [가구 고정 방법](https://www.tfd.metro.tokyo.lg.jp/content/000010484.pdf)

**작품: https://freshborn-sol.github.io/first-disaster/** (무료, 로그인 없음)

| 첫 화면 | 손전등을 비춰 불 켜기 | 선택 장면 | 끝나면 오늘 할 일 하나 |
|---|---|---|---|
| ![휴대폰 첫 화면](docs/phone.png) | ![손전등을 비추자 방에 불이 켜진 화면](docs/phone-shine.png) | ![휴대폰 선택 장면](docs/phone-scene.png) | ![72시간을 버틴 가족과 오늘 할 일](docs/phone-end.png) |

## 자료를 못 받으면 화면에서 알립니다

| 3초 넘게 느릴 때 | 10초가 지나도 안 올 때 | 답이 비어 있을 때 | 오류가 났을 때 |
|---|---|---|---|
| ![AI의 답을 받고 있습니다](docs/state-slow.png) | ![AI의 답이 오지 않습니다](docs/state-timeout.png) | ![이번 주 AI의 답이 비어 있습니다](docs/state-empty.png) | ![AI의 답을 불러오지 못했습니다](docs/state-error.png) |
| [열어 보기](https://freshborn-sol.github.io/first-disaster/?test=slow) | 왼쪽 주소에서 10초 기다리기 | [열어 보기](https://freshborn-sol.github.io/first-disaster/?test=empty) | [열어 보기](https://freshborn-sol.github.io/first-disaster/?test=error) |

코드는 [`src/load.js`](src/load.js) 한 파일에 있습니다. 문구는 [`NOTICE`](src/load.js#L4), 화면에 띄우는 곳은 [`notice`](src/load.js#L13), 느림과 오류를 가르는 곳은 [`start`](src/load.js#L33)입니다.

## 실행 방법

파이썬 3.10 이상만 있으면 됩니다. 설치할 패키지는 없습니다.

```sh
python3 scripts/build.py                 # 저장된 자료로 dist 만들기
python3 -m http.server -d dist 8000      # http://localhost:8000
```

자료를 새로 받을 때만 [GenRank.com API 키](https://www.genrank.com/api-key)가 필요합니다. 키는 저장소와 화면에 두지 않고, 배포할 때는 Actions secret에서 읽습니다.

```sh
export GENRANK_API_KEY=발급받은_키
python3 scripts/fetch_genrank.py
```

## GenRank.com API를 쓰는 곳

- **경로:** `GET /api/v2/questions/results?slugs=...&language=ko` ([호출하는 코드](scripts/fetch_genrank.py#L96))
- **쓰임:** 질문 27개의 답에서 물건 30가지를 찾아 `data/genrank.json`에 저장합니다. 이것이 게임 속 AI 가방과 "AI 6곳 중 몇 곳"이 됩니다.
- **갱신:** [매주 일요일 12:00와 월요일 09:00에 자동으로](.github/workflows/site.yml#L5) 다시 받아 [저장하고 배포합니다](.github/workflows/site.yml#L22). [실행 기록](https://github.com/freshborn-Sol/first-disaster/actions/workflows/site.yml)
- **연결:** 숫자 옆에 측정 주와 질문 원문 링크를 둡니다. [예: 생존 가방 질문](https://www.genrank.com/ko-kr/q/disaster-survival-bags)

## 휴대폰에서 자동으로 잰 결과

[![화면과 규칙 확인](https://github.com/freshborn-Sol/first-disaster/actions/workflows/check.yml/badge.svg)](https://github.com/freshborn-Sol/first-disaster/actions/workflows/check.yml)

main에 코드를 올리면 GitHub가 정전 훈련과 공통 가방을 포함해 휴대폰 일곱 크기(폭 320~430px)에서 화면을 검사합니다. 가로 넘침이 있거나, 버튼이 44px보다 작거나, 글씨가 13px보다 작으면 실패로 표시합니다. 실행 기록을 열면 아래 Annotations에 크기마다 잰 값이 나옵니다. 실제 휴대폰이 아니라 브라우저의 휴대폰 보기로 잰 값입니다. [재는 코드](scripts/measure_phone.js), [휴대폰 배치](src/phone.css), [최근 표](docs/phone-check.md)

| 태블릿 (820px) | 컴퓨터 (1366px) |
|---|---|
| ![태블릿 첫 화면](docs/tablet.png) | ![컴퓨터 끝 화면](docs/desktop-end.png) |

## 실제 재난과 AI의 답

| 실제 재난 | AI 6곳의 답 |
|---|---|
| 최근 일본 지진에서 다친 사람의 약 30~50%가 가구가 넘어지거나 떨어지거나 움직여 다침 ([도쿄소방청](https://www.tfd.metro.tokyo.lg.jp/content/000010466.pdf)) | 머리를 지킬 헬멧을 권한 곳 **0곳** (지자체 비상용품 목록에는 있음) |
| 2022년 태풍 힌남노 때 8만 9,743가구 정전 ([경향신문](https://www.khan.co.kr/article/202209080745001)) | 손전등이나 랜턴을 챙기라고 한 곳 6곳, 미리 찾아보라고 한 곳 **0곳** |

일본 자료는 가구 때문에 다친 사람의 비율이며, 헬멧이 그 부상을 모두 막는다는 뜻은 아닙니다.

## 코드에서 바로 확인하는 곳

| 무엇 | 어디 |
|---|---|
| 오늘 할 일 하나를 고르고 보내기, 달력에 잇기 | [`nowDo`](src/game.js#L906), [`ask`, `later`](src/game.js#L1116) |
| "찾는 연습 0곳"을 세는 규칙과 계산 | [`DRILL`](scripts/fetch_genrank.py#L17), [세는 곳](scripts/fetch_genrank.py#L156) |
| 열자마자 하나를 골라 보는 정전 장면과 그 결과 | [`opening`](src/game.js#L923) |
| 첫 화면의 숫자와 AI마다 한 말 | [`intro`](src/game.js#L972), [`proof`](src/game.js#L914) |
| 손전등 빛을 알아채는 카메라 (영상은 저장하거나 보내지 않음) | [`camOn`](src/game.js#L656) |
| 위험한 선택이 더 유리하지 않은지 확인 | [`step`](src/game.js#L603), [`check_rules.js`](scripts/check_rules.js) |
| 태풍, 지진, 산불 실전: 결과가 이어지는 11장면씩과 [난이도](docs/scenes.md#실전-난이도-1명-계산한-값) | [`lacks`](src/game.js#L605), [`check_hard.js`](scripts/check_hard.js) |
| 장면 사이 시간을 상황에 맞추고 물과 식량을 지난 시간만큼 줄이기 | [`T`](src/game.js#L346), [`pass`](src/game.js#L610) |
| 가방을 쌀 때 AI의 추천은 먼저 숨기고, 버튼을 누르면 추천 수, 측정 주, GenRank 질문 링크 보여 주기 | [추천 보기](src/game.js#L997) |
| 챙긴 물건이 막아 준 손해를 계산해 보여 주기 | [`kept`](src/game.js#L719) |
| 고른 행동, 쓴 물건, 장소를 만화로 그리기 | [`shots`, `paint`](src/stage.js#L3), [관절로 움직이는 인물 `figure`, 손동작 `deed`](src/actor.js), [장면표](docs/scenes.md) |
| 질문 27개의 쪽 만들기 | [`build.py`](scripts/build.py#L205) |
| 태블릿, 컴퓨터 배치 | [700px부터](src/style.css#L123), [1040px부터](src/style.css#L131) |

써 보는 순서, 답을 센 방법, 게임이 정한 숫자, 참고한 자료는 [자세한 설명](docs/more.md)에 있습니다.

## 출처와 AI를 쓴 범위

출처: GenRank.com. 날씨 예보는 [Open-Meteo](https://open-meteo.com/) (CC BY 4.0), 글꼴은 Black Han Sans와 IBM Plex Sans KR (OFL)입니다. 주제, 게임 흐름, 화면 문구의 방향은 팀이 정하고 고쳤습니다. 코드, 그림(SVG), 장면 글의 초안은 Claude로 만들었습니다. 정전 훈련과 재난 장면 그림의 일부 구현, 완성도 의견에는 GPT(Codex)도 썼습니다.
