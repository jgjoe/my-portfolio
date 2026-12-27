# 조지관 | 개발자 포트폴리오

**신입 개발자 · 백엔드 · 데이터 · AI 응용. 만든 것을 측정하고, 결과를 보고 고친 프로젝트와 근거를 보여주는 포트폴리오 사이트**

[![Live](https://img.shields.io/badge/live-jgjoe.github.io-success)](https://jgjoe.github.io/my-portfolio/)
[![Stack](https://img.shields.io/badge/React-Tailwind%20CSS-61DAFB?logo=react&logoColor=black)](#기술-스택)
[![Deploy](https://img.shields.io/badge/deploy-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)

**[포트폴리오 바로가기](https://jgjoe.github.io/my-portfolio/)**

첫 화면에서 지원 직무와 대표 사례를 보여주고, 프로젝트마다 만든 것과 측정 결과를 적었습니다. 공개 근거가 있는 프로젝트에는 링크를 붙였습니다.

화면은 Hero, 대표 사례 바로가기, 프로젝트, 오픈소스, AI를 개발에 쓰는 방식, 이력, 연락 순서입니다.

대표 프로젝트는 기본 화면에서 다음 순서로 배치했습니다.

1. **Build Your Health**: 주문 흐름을 Spring Boot·Oracle로 재구축하고 실행계획을 비교해 인덱스를 선택, 주문 상세 조회의 논리 읽기가 6,285에서 14로 감소(로컬 Oracle, 생성 주문 60만 건 기준)
2. **서울 공공자전거 데이터 파이프라인**: 공개 대여 기록 78개월을 로컬에서 처리, 검사를 통과한 기록과 제외한 기록의 합이 원본 건수와 같고 실패한 달만 다시 돌려도 기존 결과 유지
3. **오늘도 신선**: 식품 유통기한 관리 Android 앱을 만들어 출시, 사용자 4명에게 8개 과업을 시험해 막힌 흐름 수정
4. **혜택나침반**: 두 공식 출처의 정책 검색 서비스를 만들고 검색 방식을 같은 조건에서 비교해 키워드 보정 채택, 재순위 모델은 제외

추가 프로젝트는 로컬 Kubernetes 배포 실패·롤백 실습, TraceVerity, 길동이, 쓰담, 오늘극장(Movie Diary 개편판)입니다.

## 직무별 보기

주소 하나에 `?track=`을 붙이면 지원 직무에 맞춰 역할 문구, 대표 사례 바로가기, 프로젝트 순서가 바뀝니다. 프로젝트를 숨기거나 내용과 수치를 바꾸지는 않습니다.

| 주소 | 역할 문구 | 대표 프로젝트 순서 |
|---|---|---|
| [기본](https://jgjoe.github.io/my-portfolio/) | 신입 개발자 · 백엔드 · 데이터 · AI 응용 | Build Your Health → 공공자전거 → 오늘도 신선 → 혜택나침반 |
| [`?track=backend`](https://jgjoe.github.io/my-portfolio/?track=backend) | 신입 개발자 · 백엔드 · 웹 · SI | Build Your Health → 공공자전거 → 혜택나침반 → 오늘도 신선 |
| [`?track=data`](https://jgjoe.github.io/my-portfolio/?track=data) | 신입 개발자 · 데이터 엔지니어링 · 품질 | 공공자전거 → Build Your Health → 혜택나침반 → 오늘도 신선 |
| [`?track=ops`](https://jgjoe.github.io/my-portfolio/?track=ops) | 신입 개발자 · IT 운영 · 전산 · 시스템 | Build Your Health → 공공자전거 → 혜택나침반 → 오늘도 신선 |
| [`?track=ai`](https://jgjoe.github.io/my-portfolio/?track=ai) | 신입 개발자 · AI 응용 · AX | 혜택나침반 → Build Your Health → 공공자전거 → 오늘도 신선 |

값이 없거나 틀리거나 여러 개면 기본 화면을 보여주며, 선택한 트랙은 브라우저에 저장하지 않습니다. `?track=ai#project-movie-diary`처럼 특정 프로젝트로 바로 연결할 수도 있습니다.

---

## 주요 기능

| 기능 | 내용 |
|---|---|
| **대표 사례** | 트랙마다 고른 네 가지 사례로 바로 이동 |
| **프로젝트** | 카드에서 용도, 배경, 본인 기여와 결과를 읽고 상세에서 진행, 해결, 배운 점과 근거 확인 |
| **오픈소스** | 병합된 logfire 인증 수정 사례와 별도 기여 |
| **AI를 개발에 쓰는 방식** | 혜택나침반, 오늘극장, TraceVerity에서 결과를 확인하고 방식을 바꾼 사례 3개 |
| **이력** | 학력, 자격증, 연구와 수상, 핵심 기술 |
| **연락** | 이메일과 GitHub 연결 |
| **다국어** | 한국어 / 영어 전환 |
| **PDF 저장** | `PDF로 저장` 버튼이나 브라우저 인쇄로 A4 7쪽(요약, 대표 프로젝트 4쪽, 추가 프로젝트, 오픈소스와 AI 활용)을 현재 언어와 트랙 순서로 출력 |
| **반응형 UI** | 모바일·데스크톱 대응, 다크 모드 |

## 설계 판단

### 내용을 코드에서 분리했다

문구가 컴포넌트 안에 있으면 프로젝트 하나를 고칠 때마다 화면 코드를 열어야 합니다.
포트폴리오 내용 전체를 `src/portfolioData.js` 한 곳에 모으고, 화면과 PDF 문서는 그 데이터를 그리기만 합니다.
다국어도 같은 파일에서 처리합니다. 값마다 `{ ko, en }`으로 두고 `pick(value, lang)` 헬퍼가 현재 언어를 고릅니다.

### 판단과 결과가 먼저 보이게 했다

"무엇을 썼다"만 적으면 프로젝트가 서로 비슷해 보입니다.
카드에서 프로젝트가 왜 필요했고 본인이 무엇을 확인했는지 읽을 수 있습니다. 상세에서는 과정과 근거를 같은 순서로 따라갈 수 있고, PDF에서도 같은 사례를 읽을 수 있습니다.

### 푸시하면 배포되게 했다

포트폴리오는 자주 고치는 문서라 배포가 번거로우면 갱신을 미루게 됩니다.
`main`에 푸시하면 GitHub Actions가 빌드해 GitHub Pages에 배포합니다.

## 기술 스택

| 영역 | 기술 |
|---|---|
| 프론트엔드 | React, Tailwind CSS, Framer Motion |
| 다국어 | 데이터 파일 내 `{ ko, en }` 병기 + `pick()` 헬퍼 |
| 배포 | GitHub Pages, GitHub Actions |

## 프로젝트 구조

```text
src/
├── index.js             React 진입점
├── App.js               전체 화면 조합
├── portfolioData.js     포트폴리오 내용 + 한/영 번역
├── portfolioView.js     ?track= 값에 따른 역할 문구와 프로젝트 순서
├── components/          내비게이션, 모달, 프로젝트 미디어, AI 활용 사례
├── sections/            Hero, Proof, Projects, OpenSource, Credentials, Contact
├── print/               PDF 저장용 A4 문서
└── index.css            디자인 토큰과 반응형 스타일
public/                  프로젝트 이미지, OG 이미지
scripts/og/              OG 이미지 원본과 렌더링 스크립트
scripts/check-portfolio-content.cjs  내용 검사(필수 필드, 한·영 짝, anchor, 금지 문구)
```

## 실행

```bash
npm ci
npm start
```

내용을 고칠 때는 화면 코드가 아니라 `src/portfolioData.js`를 수정하고, 아래 검사를 돌립니다. 같은 검사가 CI의 build 잡에서도 돕니다.

```bash
node scripts/check-portfolio-content.cjs
```

## 만든 사람

**Jigwan Joe** — Entry-level Developer · Backend · Data · Applied AI

- GitHub: [@jgjoe](https://github.com/jgjoe)
- Email: jigwan.joe@gmail.com
