# My Portfolio — 개인 포트폴리오 사이트

**신입 지원 | IT 운영과 개발, AI 응용. 테스트 결과로 수정안을 고른 프로젝트의 본인 역할과 근거를 보여주는 포트폴리오 사이트**

[![Live](https://img.shields.io/badge/live-jgjoe.github.io-success)](https://jgjoe.github.io/my-portfolio/)
[![Stack](https://img.shields.io/badge/React-Tailwind%20CSS-61DAFB?logo=react&logoColor=black)](#기술-스택)
[![Deploy](https://img.shields.io/badge/deploy-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)

**[포트폴리오 바로가기](https://jgjoe.github.io/my-portfolio/)**

첫 화면에서 지원 직무와 확인한 일을 보여주고, 프로젝트마다 본인 역할을 적고, 공개 근거가 있는 프로젝트에는 링크를 붙였습니다.
대표 프로젝트 위에는 현재 AI 작업 체계를 사람·조율·실행·검증 4개 레인의 구조도로 보여 줍니다. 제가 기준을 정하고, 리드 Claude Opus가 구현 Codex와 화면 Claude Sonnet에 일을 나누며, 일상 검토 Gemini와 최종 검수 Codex 상위 모델을 거쳐 제가 승인합니다. 지적이 나오면 구현으로 되돌아가고, 되돌리기 어려운 git·파일 삭제 명령은 훅이 막습니다. 모델 선택 이유는 제 판단이며 측정 결과가 아니고, 아래 프로젝트가 모두 이 구성으로 만들어졌다는 뜻은 아닙니다.

대표 프로젝트는 다음 순서로 배치했습니다.

1. **Build Your Health**: 측정할 쿼리와 판정 기준을 먼저 정하고 실행계획을 비교해 인덱스를 선택, 주문 상세 조회의 논리 읽기가 6,285에서 14로 감소(로컬 Oracle, 생성 주문 60만 건 기준)
2. **서울 공공자전거 데이터 파이프라인**: 공개 대여 기록 78개월을 로컬에서 처리, 검사를 통과한 기록과 제외한 기록의 합이 원본 건수와 같고 실패한 달만 다시 돌려도 기존 결과 유지
3. **오늘도 신선**: 식품 유통기한 관리 Android 앱 기획·출시, 사용자 4명에게 8개 과업을 시험해 막힌 흐름 수정
4. **혜택나침반**: 평가 기준을 정하고 두 공식 출처의 검색 후보를 같은 조건에서 비교해 키워드 보정 채택, 재순위 모델은 미채택

추가 프로젝트는 로컬 Kubernetes 배포 실패·롤백 실습, TraceVerity, 길동이, 쓰담, 오늘극장(Movie Diary 개편판)입니다.

---

## 주요 기능

| 기능 | 내용 |
|---|---|
| **대표 사례** | 주문 조회 DB 인덱스, 공공자전거 재처리, AI 검색 방식 비교, 로컬 Kubernetes 배포 복구로 바로 이동 |
| **프로젝트** | 카드에서 용도, 배경, 본인 기여와 결과를 읽고 상세에서 진행, 해결, 배운 점과 근거 확인 |
| **이력** | 학력, 자격증, 연구와 수상, 핵심 기술, 병합된 logfire 인증 수정 사례 |
| **연락** | 이메일과 GitHub 연결 |
| **다국어** | 한국어 / 영어 전환 |
| **PDF 저장** | `PDF로 저장` 버튼이나 브라우저 인쇄로 요약, 대표 및 추가 프로젝트를 현재 언어로 A4 출력. 1쪽에는 AI 작업 체계를 한 줄 흐름으로 줄여 싣습니다 |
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
├── aiDiagramLayout.json AI 작업 체계 구조도의 좌표와 문구(scripts/ai-diagram/gen.py가 만듦)
├── components/          내비게이션, 모달, 프로젝트 미디어, AI 작업 체계 구조도
├── sections/            Hero, Proof, Projects, Credentials, Contact
├── print/               PDF 저장용 A4 문서
└── index.css            디자인 토큰과 반응형 스타일
public/                  프로젝트 이미지, OG 이미지
scripts/ai-diagram/      구조도 좌표 생성기. `python scripts/ai-diagram/gen.py <폴더>`로 HTML·JSON을 만든 뒤 JSON을 `src/aiDiagramLayout.json`에 복사
```

## 실행

```bash
npm ci
npm start
```

내용을 고칠 때는 화면 코드가 아니라 `src/portfolioData.js`를 수정합니다.

## 만든 사람

**Jigwan Joe** — Entry-level applicant for IT operations, development, and AI applications

- GitHub: [@jgjoe](https://github.com/jgjoe)
- Email: jigwan.joe@gmail.com
