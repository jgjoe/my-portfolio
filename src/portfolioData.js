export const pick = (value, lang) => value && typeof value === "object" && !Array.isArray(value) && ("ko" in value || "en" in value) ? value[lang] ?? value.ko : value;

export const portfolio = {
  name: { ko: "조지관", en: "Jigwan Joe" },
  siteTitle: { ko: "조지관 | IT 운영·개발·AI 응용 포트폴리오", en: "Jigwan Joe | IT Operations, Development & AI Applications Portfolio" },
  description: { ko: "IT 운영과 개발, AI 응용 신입으로 지원하는 조지관입니다. 주문 조회 DB 인덱스 선택, 공공자전거 데이터 재처리, AI 검색 방식 비교, 로컬 Kubernetes 배포 복구 실습을 정리했습니다.", en: "Jigwan Joe, a new graduate applying for IT operations, development, and AI application roles. Covers choosing a database index for order lookups, reprocessing public bike data, comparing AI search methods, and a local Kubernetes lab on recovering a failed rollout." },
  ui: {
    projects: { ko: "프로젝트", en: "Projects" }, credentials: { ko: "이력", en: "Credentials" }, contact: { ko: "연락", en: "Contact" },
    viewWork: { ko: "대표 프로젝트 보기", en: "See projects" }, resume: { ko: "PDF로 저장", en: "Save as PDF" }, skipToContent: { ko: "본문으로 바로가기", en: "Skip to content" }, languageLabel: { ko: "영문으로 보기", en: "View in Korean" },
    themeToLight: { ko: "라이트 모드로 보기", en: "Use light mode" }, themeToDark: { ko: "다크 모드로 보기", en: "Use dark mode" },
    menuOpen: { ko: "메뉴 열기", en: "Open menu" }, menuClose: { ko: "메뉴 닫기", en: "Close menu" },
    mobileNavigation: { ko: "모바일 포트폴리오 메뉴", en: "Mobile portfolio navigation" },
    closeDialog: { ko: "닫기", en: "Close dialog" },
    projectDeepDive: { ko: "판단과 근거 보기", en: "See decisions and evidence" },
    projectRole: { ko: "내가 한 일", en: "My role" },
    projectProcess: { ko: "진행과 선택", en: "Process and decisions" },
    projectRecovery: { ko: "해결과 재확인", en: "Resolution and verification" },
    projectLearning: { ko: "배운 점", en: "What I learned" },
    enlargeHint: { ko: "눌러서 크게 보기", en: "Click to enlarge" },
    evidenceLinks: { ko: "검증 근거", en: "Evidence" },
    viewEvidence: { ko: "검증 근거 보기", en: "View evidence" },
    evidenceModalIntro: { ko: "무엇을 어떻게 확인했는지 정리했습니다. 공개 검증 자료가 있으면 함께 연결합니다.", en: "See what was checked and how it was checked. Public validation sources are linked when available." },
  },
  hero: {
    profileRole: { ko: "신입 지원 | IT 운영과 개발, AI 응용", en: "Entry-level applicant | IT operations, development, AI applications" },
    title: { ko: "테스트 결과를 보고 수정안을 고릅니다", en: "I choose fixes by looking at test results" },
    openSource: { ko: "오픈소스 수정 반영 사례", en: "Open-source fix merged" },
  },
  proof: {
    "title": {
      "ko": "대표 사례",
      "en": "Selected cases",
    },
    items: [
      { label: { ko: "주문 조회 DB 인덱스 선택", en: "Choosing a database index for order lookups" }, target: "project-build-health" },
      { label: { ko: "공공자전거 데이터, 실패한 달만 다시 처리", en: "Bike data: reprocessing only failed months" }, target: "project-seoul-bike" },
      { label: { ko: "AI 검색 방식 비교 후 선택", en: "Comparing AI search methods and picking one" }, target: "project-benefit-compass" },
      { label: { ko: "로컬 Kubernetes 실습: 배포 실패 복구", en: "Local Kubernetes lab: recovering a failed rollout" }, target: "project-kubernetes" },
    ],
  },
  printSummary: {
    skills: ["Java", "Spring Boot", "Oracle", "SQL", "Python", "DuckDB", "Apache Airflow", "BigQuery", "RAG · pgvector", { ko: "Kubernetes (로컬 kind 실습)", en: "Kubernetes (local kind lab)" }, "Docker", "Kotlin", "Android (Jetpack Compose)"],
    identity: { ko: "기준을 먼저 세우고, 실행계획·건수 대조·사용자 관찰로 결과를 검증합니다.", en: "I set the criteria first, then verify results with execution plans, record counts, and user observation." },
    quickRefs: {
      openSource: { ko: "오픈소스 logfire #2260·#2989", en: "Open source: logfire #2260 · #2989" },
    },
    /* One card per featured project, in page order (p.2 → p.5). The title comes from the project itself. */
    cards: [
      {
        target: "project-build-health",
        metric: { ko: "논리 읽기 6,285 → 14블록", en: "Logical reads 6,285 → 14" },
        copy: { ko: "실행계획을 비교해 인덱스를 골랐고, 후속 V3로 1만 건 회원 첫 페이지는 8,113 → 55블록입니다.", en: "Indexes picked by execution plan; V3 cut a 10,000-order user's first page from 8,113 to 55 blocks." },
        context: { ko: "로컬 Oracle · 생성 주문 60만 건", en: "Local Oracle · 600,000 generated orders" },
      },
      {
        target: "project-seoul-bike",
        metric: { ko: "원본 241,350,472건 정합성", en: "241,350,472 source rows reconciled" },
        copy: { ko: "78개월 원본 = 정상 241,320,806 + 격리 29,666건으로 맞췄고, 실패한 달만 재처리해도 기존 결과가 유지됐습니다.", en: "78 months: 241,320,806 accepted + 29,666 quarantined; rerunning only failed months kept results." },
      },
      {
        target: "project-today-fresh",
        metric: { ko: "ONEstore·Google Play 양대 스토어 출시", en: "Released on ONEstore and Google Play" },
        copy: { ko: "막혔던 사용자 2명의 재시도 8/8 완료, v2 단위 테스트 107/107 통과로 고친 흐름을 확인했습니다.", en: "Blocked users completed 8/8 retries of the fixed flows, and v2 passed 107/107 unit tests." },
      },
      {
        target: "project-benefit-compass",
        metric: { ko: "공식 정책 13,589개 통합 검색", en: "13,589 official policies in one search" },
        copy: { ko: "Recall@10 온통청년 60문항 46.7% → 51.7%, 정부24 21문항 61.9% → 76.2%로 오른 보정만 반영했습니다.", en: "Kept the boost that lifted Recall@10: Youth\u00a0Policy (60\u00a0q) 46.7% → 51.7%, Gov24 (21\u00a0q) 61.9% → 76.2%." },
      },
    ],
    openSourceBanner: {
      title: { ko: "오픈소스 업스트림 병합", en: "Merged upstream in open source" },
      lines: [
        { ko: "pydantic/logfire #2260: 자체 호스팅 서버 주소가 설정돼 있으면 CLI 인증이 그 주소를 쓰도록 한 줄 수정과 회귀 테스트를 작성해 2026년 10월 업스트림에 병합됐습니다.", en: "pydantic/logfire #2260: a one-line fix and regression tests so CLI authentication uses a configured self-hosted server URL, merged upstream in October 2026." },
        { ko: "#2426 → #2989: urllib3 요청 계측을 구현했고, 관리자가 이를 원본 저장소 브랜치로 다시 만들어 #2989로 병합했습니다.", en: "#2426 → #2989: I implemented urllib3 request instrumentation; a maintainer recreated it on an upstream branch and merged it as #2989." },
      ],
    },
    additionalTitle: { ko: "추가 프로젝트와 오픈소스", en: "Additional projects & open source" },
    /* Print-only nature badge on each additional-projects card, keyed by anchor. */
    archiveBadges: {
      "project-gildong": { ko: "팀 6인 · 은상", en: "6-person team · Silver" },
      "project-ssodam": { ko: "팀 11인 · 우수논문상", en: "11-person team · Paper Award" },
      "project-kubernetes": { ko: "로컬 실습", en: "Local lab" },
      "project-traceverity": { ko: "개인", en: "Personal" },
      "project-movie-diary": { ko: "개인", en: "Personal" },
      logfire: { ko: "업스트림 병합", en: "Merged upstream" },
    },
  },
  aiFlow: {
    title: { ko: "AI 작업 체계", en: "How my AI work is organized" },
    note: { ko: "요구사항과 판정 기준 설정부터 교차 검토, 최종 승인까지의 AI 협업 절차입니다.", en: "My AI collaboration workflow from setting requirements and pass criteria to cross-review and final approval." },
    printFlow: [
      { human: true, label: { ko: "제가 기준 설정", en: "I set criteria" } },
      { label: { ko: "리드 Gemini", en: "Lead: Gemini" } },
      { label: { ko: "구현 Codex · 화면 Claude Opus", en: "Build: Codex · UI: Claude Opus" } },
      { label: { ko: "교차 검토 Claude Opus · Codex(작성자와 다른 회사, 읽기 전용)", en: "Cross review: Claude Opus · Codex (different from builder, read-only)" } },
      { label: { ko: "최종 검수 Codex 고강도 추론(외부 공개·보안 변경, 읽기 전용)", en: "Final check: Codex with higher reasoning effort (external release & security, read-only)" } },
      { human: true, label: { ko: "제가 승인(push·배포·공개)", en: "I approve (push, deploy, publish)" } },
    ],
    rolesTitle: { ko: "역할", en: "Roles" },
    principlesTitle: { ko: "검증 원칙", en: "Review rules" },
    principles: [
      { label: { ko: "기준이 먼저", en: "Criteria first" }, copy: { ko: "요구사항과 판정 기준은 제가 먼저 정하고, 리드는 계획·위임·판단을 맡습니다.", en: "I set requirements and pass criteria first; the lead plans, delegates, and decides." } },
      { label: { ko: "작성과 검토 분리", en: "Builder never reviews itself" }, copy: { ko: "교차 검토는 작성자와 다른 회사 모델이 읽기 전용으로 하고, 지적이 나오면 구현으로 되돌립니다.", en: "A model from a different company than the builder cross-checks read-only, and findings go back to the builder." } },
      { label: { ko: "공개 전 별도 검수", en: "Separate final check" }, copy: { ko: "외부 공개·보안 변경은 작성 세션과 분리된 Codex 고강도 추론이 읽기 전용으로 최종 검수합니다.", en: "External releases and security changes get a read-only final check from Codex with higher reasoning effort in a separate session." } },
      { label: { ko: "되돌리기 어려운 일은 사람이", en: "Irreversible steps stay human" }, copy: { ko: "push·배포·외부 공개는 제가 직접 승인하고, 되돌리기 어려운 git·파일 삭제·루트 탐색은 훅이 막습니다.", en: "I approve every push, deploy, and release; a hook blocks destructive Git commands, destructive file deletions, and root-level scans." } },
    ],
    evidence: {
      label: { ko: "제가 계획과 정책을 승인한 AI 작업 기록:", en: "AI work records where I approved the plan and policy:" },
      links: [
        { href: "https://github.com/jgjoe/build-your-health/blob/main/docs/load-test-v3.md#L3-L6", label: { ko: "BYH V3 측정 기록", en: "BYH V3 measurement record" } },
        { href: "https://github.com/jgjoe/build-your-health/pull/8", label: { ko: "병합 PR #8", en: "Merged PR #8" } },
      ],
    },
  },
  projects: {
    title: { ko: "대표 프로젝트", en: "Selected projects" },
    featured: [
      {
        "anchor": "project-build-health",
        "architectureInDetails": false,
        role: { ko: "측정할 쿼리와 판정 기준을 데이터를 만들기 전에 정했고, 실행계획을 비교해 인덱스를 골랐습니다. 주문 상세 조회에서 DB가 읽은 블록 수(논리 읽기)가 6,285에서 14로 줄었습니다(로컬 Oracle, 생성 주문 60만 건 기준).", en: "I fixed the queries and decision rules before generating data, and chose an index by comparing execution plans. The DB blocks read for an order-detail query (logical reads) fell from 6,285 to 14 (local Oracle, 600,000 generated orders)." },
        "title": "Build Your Health",
        "subtitle": {
          "ko": "웹 주문 시스템 재구축과 SQL 인덱스 검증",
          "en": "Order-system rebuild and SQL index validation"
        },
        "type": [
          {
            "ko": "개인",
            "en": "Personal"
          },
          {
            "ko": "측정 설계 / SQL 검증",
            "en": "Measurement design / SQL validation"
          }
        ],
        "period": {
          "ko": "2024 학부 과제 / 2026.10 개인 재구축",
          "en": "2024 course project / personal rebuild in Oct 2026"
        },
        background: { ko: "건강 기록과 쇼핑을 한곳에 모은 학부 과제에서 출발했습니다. 재구축에서는 주문이 쌓일 때 어떤 조회에 인덱스가 필요한지 확인하고자 했습니다.", en: "It began as a course project that brought health tracking and shopping together. In the rebuild, I wanted to find out which queries needed indexes as orders accumulated." },
        "tech": [
          "Java 17",
          "Spring Boot",
          "MyBatis",
          "Oracle",
          "SQL",
          "Docker"
        ],
        detailLabel: { ko: "판단과 근거 보기: 첫 페이지 SQL 전후", en: "See decisions and evidence: first-page SQL before and after" },
        details: [
          { label: "projectProcess", steps: [
            { ko: "JSP와 MySQL 주문 흐름을 Spring Boot, MyBatis, Oracle로 옮기는 범위를 정하고, 데이터 생성 전에 쿼리 3종과 데이터 분포, 비교 조건을 고정했습니다.", en: "I set the scope for moving the JSP/MySQL order flow to Spring Boot, MyBatis, and Oracle, and fixed three queries, the data distribution, and comparison conditions before generating data." },
            { ko: "상세 조회에는 외래 키 인덱스를, 회원별 내역과 건수 조회에는 복합 인덱스 하나를 골라 앱 스키마에 반영됐는지 확인했습니다.", en: "I chose a foreign-key index for order details and one composite index for both per-user queries, then verified that both were applied to the app schema." },
          ] },
          {
            label: "projectRecovery",
            title: { ko: "주문 내역 첫 페이지 SQL 전후", en: "Order history: first-page SQL before and after" },
            copy: { ko: "인덱스를 추가한 뒤에도 주문이 1만 건인 회원의 첫 페이지 조회는 주문 테이블 전체를 읽었습니다. AI 에이전트가 비교한 상수 제한·FIRST_ROWS·ROWNUM 세 안 중 첫 페이지 계약을 유지하는 ROWNUM 조기 종료안을 채택했고, 로컬 Oracle 생성 주문 60만 건에서 실행계획 전환과 같은 결과(주문 10건·상품 조인 23행)를 확인했습니다.", en: "Even after adding the indexes, the first-page query for a user with 10,000 orders still scanned the full orders table. Among three options compared by an AI agent (constant limit, FIRST_ROWS, and ROWNUM), I adopted the ROWNUM early-stop plan that kept the first-page contract, and verified the execution-plan change and identical results (10 orders, 23 joined item rows) on 600,000 generated orders in local Oracle." },
            comparison: [
              {
                label: { ko: "변경 전: 논리 읽기 8,113블록", en: "Before: 8,113 logical reads" },
                code: "OFFSET ? ROWS FETCH NEXT ? ROWS ONLY",
                plan: "TABLE ACCESS FULL (ORDERS)\n→ WINDOW SORT PUSHED RANK",
                copy: { ko: "주문 1만 건을 읽은 뒤 상위 10건을 골랐습니다.", en: "Read all 10,000 matching orders before selecting the first 10." },
                links: [
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-r1/CURRENT/heavy.sql", label: { ko: "SQL 원문", en: "SQL source" } },
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-r1/CURRENT/S2B_Q1_heavy.txt#L76-L89", label: { ko: "실행계획", en: "Execution plan" } },
                ],
              },
              {
                label: { ko: "변경 후: 논리 읽기 55블록", en: "After: 55 logical reads" },
                code: "WHERE ROWNUM <= ?",
                plan: "INDEX RANGE SCAN DESCENDING\n(IX_ORDERS_USER_DATE) → COUNT STOPKEY",
                copy: { ko: "정렬한 내부 쿼리 바깥에서 행 수를 제한해 인덱스가 주문 10건을 읽으면 멈췄습니다.", en: "The outer row limit stopped the index scan after reading 10 orders from the ordered inner query." },
                links: [
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-final-r1/CURRENT/heavy.sql", label: { ko: "SQL 원문", en: "SQL source" } },
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-final-r1/CURRENT/S2B_Q1_heavy.txt#L80-L92", label: { ko: "실행계획", en: "Execution plan" } },
                ],
              },
            ],
            confirmation: { ko: "같은 순서의 주문 10건과 상품 조인 결과 23행이 유지됐습니다.", en: "The same 10 orders came back in the same order, with the same 23 joined item rows." },
            links: [
              { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-final-r1/equivalence.txt", label: { ko: "동일 결과 확인", en: "Result equivalence" } },
              { href: "https://github.com/jgjoe/build-your-health/pull/8", label: { ko: "병합 PR #8", en: "Merged PR #8" } },
            ],
          },
          { label: "projectLearning", copy: { ko: "인덱스는 먼저 비교 기준을 정한 뒤, 실제 실행계획과 읽기 수를 함께 보고 골라야 한다는 점을 배웠습니다.", en: "I learned to set comparison criteria first, then choose indexes by looking at actual execution plans and block reads together." } },
        ],
        "evidenceNotes": [
          {
            "label": {
              "ko": "선정 근거",
              "en": "Selection evidence"
            },
            "copy": {
              "ko": "원본 측정 CSV, 35케이스의 실행계획과 인덱스 적용 마이그레이션을 공개 저장소에서 확인할 수 있습니다.",
              "en": "Raw measurement CSVs, execution plans for 35 cases, and the index migration are available in the public repository."
            }
          }
        ],
        "links": [
          {
            "href": "https://github.com/jgjoe/build-your-health",
            "label": "GitHub"
          },
          {
            "href": "https://github.com/jgjoe/build-your-health/blob/main/docs/db-tuning.md", "doc": true,
            "label": {
              "ko": "측정 설계와 선정 근거",
              "en": "Measurement and selection criteria"
            }
          },
          {
            "href": "https://github.com/jgjoe/build-your-health/tree/main/remake/perf/results", "doc": true,
            "label": {
              "ko": "측정 원자료와 실행계획",
              "en": "Raw results and query plans"
            }
          },
          {
            "href": "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/docs/load-test-v3.md", "doc": true,
            "label": {
              "ko": "후속 SQL 측정 기록",
              "en": "Follow-up SQL measurements"
            }
          }
        ],
        "architecture": {
          "variant": "decision",
          "title": {
            "ko": "측정으로 고른 조회 인덱스",
            "en": "Choosing query indexes from measurements"
          },
          "sources": [
            "Oracle",
            {
              "ko": "생성 주문 60만 건",
              "en": "600K generated orders"
            }
          ],
          "stages": [
            {
              "name": {
                "ko": "기준 고정",
                "en": "Set measurement criteria"
              },
              "copy": {
                "ko": "쿼리 3종 / 미적용 기준선 포함 5개 구성",
                "en": "3 queries / 5 configurations including a no-index baseline"
              }
            },
            {
              "name": {
                "ko": "계획과 DB 블록 읽기 비교",
                "en": "Compare plans and DB block reads"
              },
              "copy": {
                "ko": "외래 키와 컬럼 순서",
                "en": "Foreign key and column order"
              }
            }
          ],
          "decision": {
            "label": {
              "ko": "인덱스 선정",
              "en": "Index selection"
            },
            "result": {
              "ko": "두 조회에 쓸 복합 인덱스",
              "en": "Composite index for both queries"
            },
            "action": {
              "ko": "복합 인덱스 공동 활용",
              "en": "Reuse a composite index"
            }
          },
          "note": {
            "ko": "상세 조회의 외래 키 인덱스와 회원별 조회의 복합 인덱스 2개를 앱 스키마에 반영했습니다.",
            "en": "The order-detail foreign-key index and per-user composite index were integrated into the app schema."
          }
        },
        /* Print-only comparison under the diagram: before/after DB block reads. */
        printStats: {
          kind: "kpi",
          unit: { ko: "블록", en: "blocks" },
          title: { ko: "논리 읽기(DB 블록) 전후", en: "Logical reads (DB blocks), before → after" },
          items: [
            { label: { ko: "주문 상세 조회", en: "Order detail" }, before: 6285, after: 14 },
            { label: { ko: "1만 건 회원 첫 페이지", en: "10K-order user, page 1" }, before: 8113, after: 55 },
          ],
          note: { ko: "로컬 Oracle, 생성 주문 60만 건 · 두 회차 같은 값", en: "Local Oracle, 600,000 generated orders · same value in both runs" },
        },
        "media": {
          "type": "data-flow",
          "label": {
            "ko": "SQL 검증과 반영 흐름",
            "en": "SQL validation and integration"
          },
          "sources": [
            "Oracle",
            {
              "ko": "생성 주문 60만 건",
              "en": "600K generated orders"
            }
          ],
          "steps": [
            {
              "name": {
                "ko": "측정 범위 고정",
                "en": "Fix scope"
              },
              "copy": {
                "ko": "쿼리 3종 / 미적용 기준선 포함 5개 구성",
                "en": "3 queries / 5 configurations including a no-index baseline"
              }
            },
            {
              "name": {
                "ko": "실행계획과 DB 블록 읽기 비교",
                "en": "Compare plans and DB block reads"
              },
              "copy": {
                "ko": "외래 키, 컬럼 순서와 정렬 확인",
                "en": "Check foreign keys, column order, sorting"
              }
            },
            {
              "name": {
                "ko": "선정과 반영 확인",
                "en": "Select and verify integration"
              },
              "copy": {
                "ko": "인덱스 2개 선정과 반영",
                "en": "Select and integrate 2 indexes"
              }
            }
          ],
        }
      },
      {
        anchor: "project-seoul-bike", title: { ko: "서울 공공자전거 데이터 파이프라인", en: "Seoul Public Bike Data Pipeline" }, type: [{ ko: "개인", en: "Personal" }, { ko: "데이터 품질 / 파이프라인", en: "Data quality / pipeline" }], period: { ko: "2026.09~2026.10", en: "2026.09 — 2026.10" },
        role: { ko: "공개 대여 기록 78개월을 로컬에서 처리하는 파이프라인입니다. 원본 파일 변경 추적과 품질 검사의 규칙을 정했습니다. 검사를 통과한 기록과 제외한 기록을 합치면 원본 건수와 같았고, 실패한 달만 다시 돌려도 이미 처리된 달의 결과는 그대로였습니다.", en: "A pipeline that processes 78 months of public rental records locally. I set the rules for tracking source-file changes and for quality checks. Accepted plus excluded records added up to the source count, and rerunning only the failed months left the already-processed months unchanged." },
        subtitle: { ko: "대여 기록 정제와 월별 재처리 파이프라인", en: "Rental data cleaning and monthly reprocessing pipeline" },
        background: { ko: "이미 공개된 대여 파일도 수정되므로, 어떤 원본에서 결과가 나왔는지 추적하고 바뀐 달만 다시 처리할 필요가 있었습니다.", en: "Published rental files can change, so I needed to track which source produced each result and reprocess only the months that changed." },
        tech: ["Python", "DuckDB", "Parquet", "SQL", "Apache Airflow", "Google Cloud Storage", "BigQuery"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "파일 버전과 SHA-256을 기록해 압축 파일이 바뀌어도 실제 내용이 달라진 달만 골랐습니다.", en: "I used file versions and SHA-256 hashes to identify only the months whose contents changed, even within an archive." },
            { ko: "같은 대여로 묶인 기록이 충돌하면 묶음 전체를 격리하고, 검사한 결과만 분석에 쓰도록 했습니다.", en: "I quarantined entire groups of conflicting rental records and published only validated results for analysis." },
          ] },
          { label: "projectRecovery", copy: { ko: "실제 실패 후 문제가 난 달만 다시 처리해도 기존 정상 결과가 유지되는지 확인했습니다. 대표 2개월은 Google Cloud Storage에 보관하고 BigQuery의 건수와 집계를 로컬 결과와 대조했습니다.", en: "After real failures, I confirmed that reprocessing only the affected months kept validated results intact. For two representative months, I stored outputs in Google Cloud Storage and matched BigQuery counts and aggregates against local results." } },
          { label: "projectLearning", copy: { ko: "복구 절차는 실제 실패 상황에서도 작동하는지 확인해야 한다는 점을 배웠습니다.", en: "I learned that a recovery procedure needs to be tested against a real failure." } },
        ],
        evidenceNotes: [
          { label: { ko: "전 기간 건수 검증", en: "Full-period count check" }, copy: { ko: "2020-01~2026-06 78개월 Clean/원천 대조에서 원본 241,350,472건 = 정상 241,320,806건 + 격리 29,666건(충돌 묶음 13,034개)으로 일치했습니다. 격리한 행은 분석에 쓰지 않았습니다. Google Cloud Storage·BigQuery 대조는 대표 2개월 범위입니다.", en: "In the Clean-versus-source check for the 78 months from January 2020 to June 2026, 241,350,472 source rows = 241,320,806 accepted + 29,666 quarantined (13,034 conflict groups). Quarantined rows were excluded from analysis. The Google Cloud Storage and BigQuery check covers two representative months." } },
          { label: { ko: "재처리 기준", en: "Reprocessing rule" }, copy: { ko: "원천 파일의 버전과 SHA-256을 기록해 변경된 월만 다시 처리하도록 구성했습니다.", en: "Source versions and SHA-256 hashes identify changed months so only affected periods are rebuilt." } },        ],
        links: [{ href: "https://github.com/jgjoe/seoul-bike-data-pipeline", label: "GitHub" }, { href: "https://github.com/jgjoe/seoul-bike-data-pipeline/blob/main/docs/production-validation.md", doc: true, label: { ko: "건수 대조 기록", en: "Count-reconciliation record" } }, { href: "https://github.com/jgjoe/seoul-bike-data-pipeline/blob/main/docs/prd-v1.0-final.md", doc: true, label: { ko: "설계 기준 문서", en: "Design specification" } }],
        media: {
          type: "data-flow",
          label: { ko: "서울 공공자전거 데이터 신뢰성 흐름", en: "Seoul Public Bike data reliability flow" },
          sources: [{ ko: "대여이력 원천", en: "Rental history" }, { ko: "대여소 정보", en: "Station data" }],
          steps: [
            { name: { ko: "원본 보관", en: "Raw source" }, copy: { ko: "파일 버전과 SHA-256 기록", en: "file version and SHA-256" } },
            { name: { ko: "정리와 품질 검사", en: "Clean & quality check" }, copy: { ko: "문제 행과 충돌 묶음 격리", en: "quarantine invalid rows and conflicting groups" } },
            { name: { ko: "신뢰 데이터 저장", en: "Trusted warehouse" }, copy: { ko: "분석 가능한 데이터만 저장", en: "store validated analytical data" } },
            { name: { ko: "분석용 집계", en: "Analytical marts" }, copy: { ko: "이동 구간, 대여소 일별, 품질", en: "origin-to-destination trips, station/day, quality" } },
          ],
          callouts: [
            { value: "SHA-256", label: { ko: "원본 변경 추적", en: "source change tracking" } },
            { value: { ko: "검증된 버전만", en: "Validated only" }, label: { ko: "분석 데이터로 전달", en: "published for analysis" } },
            { value: "Airflow", label: { ko: "과거 기간 재처리와 재시도 자동화", en: "backfill and retry automation" } },
          ],
          caption: { ko: "대여 통계에는 격리한 기록을 넣지 않고, 품질 집계에서는 따로 셉니다.", en: "Trip statistics exclude quarantined records; quality totals count them separately." },
        },
        printStats: {
          kind: "ledger",
          placement: "main",
          title: { ko: "2.41억 건 전 기간 정합성", en: "241M rows reconciled across the full period" },
          items: [
            { value: "241,350,472", label: { ko: "원본", en: "Source" } },
            { value: "241,320,806", label: { ko: "정상", en: "Accepted" } },
            { value: "29,666", label: { ko: "격리", en: "Quarantined" } },
            { value: "13,034", label: { ko: "충돌 묶음", en: "Conflict groups" } },
          ],
          note: { ko: "원본 = 정상 + 격리 · 78개월 Clean/원천 대조", en: "Source = accepted + quarantined · 78-month Clean-vs-source check" },
        },
      },
      {
        anchor: "project-benefit-compass", title: { ko: "혜택나침반", en: "BenefitCompass" }, type: [{ ko: "개인", en: "Personal" }, { ko: "RAG 시스템", en: "RAG system" }], period: { ko: "2026.06~2026.09", en: "2026.06 — 2026.09" },
        role: { ko: "공식 출처 검색의 요구사항과 평가 기준을 정했고, 비교 결과로 키워드 보정은 채택하고 재순위 모델은 쓰지 않기로 했습니다. 고정 문항에서 상위 10개 안 정답 포함률이 두 출처 모두 올랐습니다(온통청년 60문항 46.7%→51.7%, 정부24 21문항 61.9%→76.2%).", en: "I set the requirements and evaluation criteria for searching official sources, then adopted keyword boosting and decided against a reranker based on the comparison. On fixed questions, top-10 recall rose for both sources (Youth Policy, 60 questions: 46.7% to 51.7%; Gov24, 21 questions: 61.9% to 76.2%)." },
        subtitle: { ko: "정부 정책 통합 검색과 질의응답 서비스", en: "Unified government policy search and Q&A" },
        background: { ko: "여러 공식 사이트를 따로 뒤지지 않고, 한 번의 질문으로 관련 지원 정책과 답변 근거를 함께 찾도록 만들고자 했습니다.", en: "I wanted a single question to surface relevant benefits and the official sources behind the answer, without searching several sites separately." },
        tech: ["Spring Boot", "FastAPI", "pgvector", "React", "E5", "Prometheus"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "공식 정책 13,589개를 한 검색 경로에 담고 검색된 정책만 근거로 답하도록 요구사항을 정했습니다.", en: "I set requirements for one search path across 13,589 official policies and answers grounded only in retrieved policies." },
            { ko: "공개 데모와 같은 검색 조건에서 출처별 고정 질문(온통청년 60문항, 정부24 21문항, 문항 수가 적은 평가)으로 후보를 비교했습니다.", en: "I compared candidates under the same conditions as the public search service, using fixed questions for each source (60 for Youth Policy, 21 for Gov24; a small evaluation set)." },
          ] },
          { label: "projectRecovery", copy: { ko: "후보 문서를 다시 정렬하는 모델은 온통청년 지표를 떨어뜨렸습니다. 대신 단어 일치에 가점을 주는 보정이 두 출처에서 모두 개선되는지 확인했고, 검증한 검색 경로를 공개 데모에 단계적으로 반영했습니다.", en: "A reranker hurt Youth Policy results. I confirmed that a small boost for keyword matches helped both sources instead, then rolled the tested search path out to the public demo in stages." } },
          { label: "projectLearning", copy: { ko: "새 검색 모델을 넣는 것보다 같은 조건에서 두 출처 모두에 도움이 된 변경을 고르는 일이 더 중요했습니다.", en: "I learned that choosing a change that helped both sources under the same test conditions mattered more than adding a new search model." } },
        ],
        evidenceNotes: [
          { label: { ko: "지표 뜻", en: "Metric meaning" }, copy: { ko: "Recall@10은 각 질문의 정답 정책이 상위 10개 검색 결과 안에 포함된 비율입니다.", en: "Recall@10 is the share of queries whose labeled gold policy appears within the top 10 search results." } },
          { label: { ko: "비교 조건", en: "Comparison" }, copy: { ko: "문서 기반 평가셋의 온통청년 60문항과 정부24 21문항을 고정하고, 공개 데모와 같은 검색 조건에서 키워드 보정 전후와 재순위 모델 후보를 비교했습니다.", en: "Using fixed document-based sets of 60 Youth Policy queries and 21 Gov24 queries, I compared keyword boosting and reranker candidates under the same retrieval conditions as the public demo." } },
        ],
        architecture: {
          variant: "decision",
          title: { ko: "검색 품질을 확인하고 더 나은 경로만 배포", en: "Measure retrieval quality before shipping changes" },
          sources: [{ ko: "온통청년", en: "Youth Policy" }, { ko: "정부24", en: "Gov24" }],
          stages: [
            { name: { ko: "정책 정리", en: "Prepare policies" }, copy: { ko: "13,589개 정책 / 17,609개 검색 단위", en: "13,589 policies / 17,609 search chunks" } },
            { name: { ko: "검색 품질 평가", en: "Evaluate retrieval" }, copy: { ko: "같은 조건에서 결과 비교", en: "compare under the same conditions" } },
            { name: { ko: "근거 기반 답변", en: "Grounded answer" }, copy: { ko: "검색된 정책만 근거로 응답", en: "answer from retrieved policies only" } },
          ],
          decision: {
            label: { ko: "검색 방식 선정", en: "Search method selection" },
            result: { ko: "의미 검색에 단어 일치 가점을 더한 방식을 유지했습니다.", en: "Kept semantic search with a small boost for matching words." },
            action: { ko: "키워드 보정 적용", en: "Apply keyword boosting" },
          },
          note: { ko: "같은 평가 문항으로 어휘 보정 전후와 리랭커 후보를 비교", en: "Lexical bias and reranker candidates compared on the same evaluation queries" },
        },
        printStats: {
          kind: "bars",
          placement: "main",
          scale: 100,
          unit: "%",
          title: { ko: "Recall@10, 키워드 보정 전 → 후", en: "Recall@10, before → after keyword boosting" },
          items: [
            { label: { ko: "온통청년 60문항", en: "Youth Policy, 60 queries" }, before: 46.7, after: 51.7 },
            { label: { ko: "정부24 21문항", en: "Gov24, 21 queries" }, before: 61.9, after: 76.2 },
          ],
          verdict: { label: { ko: "리랭커", en: "Reranker" }, value: "No-Go", copy: { ko: "온통청년 지표가 떨어져 쓰지 않음", en: "dropped Youth Policy recall, not used" } },
          note: { ko: "문항 수가 적은 문서 기반 평가셋 · 공개 데모와 같은 검색 조건", en: "Small document-based evaluation sets · same retrieval conditions as the public demo" },
        },
        printShot: "/benefit-compass-source-print.jpg",
        links: [{ href: "https://jgjoe.github.io/benefit-compass", label: { ko: "데모 보기", en: "View demo" } }, { href: "https://github.com/jgjoe/benefit-compass", label: "GitHub" }, { href: "https://github.com/jgjoe/benefit-compass/tree/main/eval", doc: true, label: { ko: "평가셋과 측정 스크립트", en: "Evaluation set & scripts" } }, { href: "https://github.com/jgjoe/benefit-compass/blob/main/docs/operations/PRODUCTION_LAB_2_2026-07-21.md", doc: true, label: { ko: "실험 기록", en: "Experiment record" } }, { href: "https://github.com/jgjoe/benefit-compass/blob/main/docs/operations/RUNBOOK.md", doc: true, label: { ko: "절차 문서", en: "Procedure notes" } }],
        media: { type: "browser-gallery", host: "jgjoe.github.io/benefit-compass", label: { ko: "혜택나침반 검색 화면 선택", en: "Choose a BenefitCompass search view" }, images: [
          { src: "/benefit-compass-source.jpg", tab: { ko: "답변의 근거", en: "Supporting source" }, alt: { ko: "혜택나침반 답변과 출처, 지원 조건, 공식 안내 링크", en: "BenefitCompass answer, source, eligibility details, and official link" }, caption: { ko: "답변 아래에서 정책의 출처, 지원 조건과 공식 안내 링크를 확인합니다.", en: "The policy card below the answer shows its source, eligibility details, and official link." } },
          { src: "/benefit-compass-answer.jpg", tab: { ko: "검색과 답변", en: "Query & answer" }, alt: { ko: "혜택나침반의 월세 지원 검색어와 답변", en: "BenefitCompass rental-support query and answer" }, caption: { ko: "배포된 서비스에 ‘월세 지원’을 검색한 화면입니다. (2026.10.15)", en: "A rental-support query on the deployed service, captured on Oct 15, 2026." } },
        ] },
      },
      {
        anchor: "project-today-fresh", title: { ko: "오늘도 신선", en: "Fridge D-Day" }, type: [{ ko: "학부 과제 후 개인", en: "Personal, started as coursework" }, { ko: "Android 공개 출시", en: "Android release" }], period: { ko: "2025.09~2026.10", en: "2025.09 — 2026.10" },
        role: { ko: "앱을 기획해 ONEstore와 Google Play에 출시했고, 날짜 오인식이 남은 판은 배포를 보류했습니다. 사용자 4명에게 8개 과업을 시험해 막힌 흐름(직접 입력, 소비 완료 복구)을 고쳤습니다.", en: "I planned the app and released it on ONEstore and Google Play, holding back a build that still misread dates. I tried 8 tasks with four users and fixed the flows that blocked them (manual entry, restoring consumed items)." },
        subtitle: { ko: "식품 유통기한 관리 Android 앱", en: "Food expiry tracking Android app" },
        background: { ko: "유통기한을 일일이 입력하는 부담을 줄이고, 사진과 식품 기록은 기기 안에 두고자 시작했습니다.", en: "I started the app to make expiry dates easier to enter while keeping photos and food records on the device." },
        tech: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "ML Kit OCR", "MVVM"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "촬영으로 날짜 후보를 읽고 식품 기록은 기기에 저장하도록 구현안을 정했습니다.", en: "I chose on-device recognition to read candidate dates from photos and local storage for food records." },
            { ko: "Galaxy A32 실기기에서 백업·복원과 위젯을 확인했습니다. 막혔던 두 사용자에게 고친 네 흐름을 다시 해 보게 했고, 8번 모두 끝까지 완료했습니다.", en: "I checked backup, restore, and the widget on a Galaxy A32. The two users who had been blocked retried the four corrected flows and completed all 8 attempts." },
          ] },
          { label: "projectRecovery", copy: { ko: "고정 라벨 55장 중 15장에서 날짜를 잘못 읽어 v1.1 배포를 보류했습니다. 저장 전 날짜를 확인하는 단계를 넣어 테스트로 검증한 뒤 ONEstore에 재출시했고, 이어 Google Play에 정식 출시했습니다.", en: "Dates were misread on 15 of 55 fixed labels, so I held the v1.1 release. I added a confirm-before-save step, verified it with tests, re-released on ONEstore, and then launched on Google Play." } },
          { label: "projectLearning", copy: { ko: "앱은 출시로 끝나지 않았습니다. 실제 사용에서 드러난 불편을 고친 뒤 같은 흐름을 다시 확인하는 것까지 제품 개발이라는 점을 배웠습니다.", en: "Shipping was not the end. I learned that product development includes fixing issues found in real use and checking those same workflows again." } },
        ],
        evidenceNotes: [
          { label: { ko: "OCR 확인", en: "OCR check" }, copy: { ko: "서로 다른 한국 식품 라벨 55장으로 OCR 변경 전후를 비교해 인식 결과가 떨어지지 않았는지 확인했습니다.", en: "I compared OCR results before and after the change on the same 55 distinct Korean food labels to check for regressions." } },
          { label: { ko: "수정 확인", en: "Fix check" }, copy: { ko: "초기 4명이 각 8과업을 수행한 32건의 관찰 뒤, 결함을 겪은 2명이 수정한 흐름 4개를 다시 수행했고 이 8건의 관찰에서 모두 과업을 완료했습니다.", en: "After 32 initial observations (4 users × 8 tasks), the 2 users who encountered defects retried the 4 corrected flows, and all 8 of those observations ended in completed tasks." } },
          { label: { ko: "v2.0.0 출시 후보 검증", en: "v2.0.0 release-candidate checks" }, copy: { ko: "JVM 단위 테스트 107/107, Galaxy A32 실기기 계측(OCR 외) 65/65, lint 0 errors를 통과했습니다.", en: "Passed 107/107 JVM unit tests, 65/65 on-device instrumentation tests on a Galaxy A32 (excluding OCR), and lint with 0 errors." } },
        ],
        links: [{ href: "https://m.onestore.co.kr/v2/ko-kr/app/0001003331", label: { ko: "ONEstore에서 보기", en: "View on ONEstore" } }, { href: "https://play.google.com/store/apps/details?id=app.fridgedday", label: { ko: "Google Play에서 보기", en: "View on Google Play" } }, { href: "https://github.com/jgjoe/fridge-d-day", label: "GitHub" }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/QA_RELEASE_RECORD.md", doc: true, label: { ko: "QA와 릴리스 기록", en: "QA & release record" } }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/docs/qa/OCR_BENCHMARK.md", doc: true, label: { ko: "OCR 벤치마크", en: "OCR benchmark" } }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/.github/workflows/android-ci.yml", doc: true, label: { ko: "CI 설정", en: "CI workflow" } }],
        media: { type: "gallery", inlineCount: 2, label: { ko: "오늘도 신선 대표 화면", en: "Fridge D-Day highlights" }, images: [
          { src: "/today-fresh-1.png", alt: { ko: "오늘도 신선 Today 화면", en: "Fridge D-Day Today screen" } },
          { src: "/today-fresh-2.png", alt: { ko: "오늘도 신선 Scan 화면", en: "Fridge D-Day Scan screen" } },
          { src: "/today-fresh-3.png", alt: { ko: "오늘도 신선 Record 화면", en: "Fridge D-Day Record screen" } },
        ] },
        printStats: {
          kind: "ledger",
          placement: "main",
          title: { ko: "출시와 검증 기록", en: "Release and verification record" },
          items: [
            { value: { ko: "2곳", en: "2 stores" }, label: { ko: "ONEstore·Google Play 출시", en: "ONEstore, Google Play" } },
            { value: "8/8", label: { ko: "막혔던 사용자 재시도 완료", en: "Blocked users' retries" } },
            { value: "107/107", label: { ko: "JVM 단위 테스트", en: "JVM unit tests" } },
            { value: "65/65", label: { ko: "A32 실기기 계측(OCR 외)", en: "A32 device tests (excl. OCR)" } },
          ],
          note: { ko: "단위·실기기 계측은 v2.0.0 출시 후보 기준이며, 실기기 계측에는 OCR 검사가 포함되지 않습니다.", en: "Unit and on-device results are for the v2.0.0 release candidate; the on-device suite excludes OCR." },
        },
      },
    ],
    posterOpen: { ko: "프로젝트 포스터 보기", en: "View project poster" },
    moreTitle: { ko: "추가 프로젝트", en: "Additional projects" },
    more: [
      {
        anchor: "project-kubernetes", title: { ko: "로컬 Kubernetes 배포 실패·롤백 실습", en: "Local Kubernetes Rollout Failure & Rollback Lab" },
        subtitle: { ko: "내 PC의 kind 클러스터에서 실패한 배포를 되돌린 학습 실습", en: "A learning lab on rolling back a failed rollout on a local kind cluster" },
        background: { ko: "로컬 kind 실습입니다. 같은 이미지에 태그와 설정만 바꿔 배포 동작을 시험했습니다.", en: "A local kind lab. One image, with only tags and config changed, was used to exercise rollout behavior." },
        role: { ko: "일부러 잘못 지정한 검사 경로로 배포를 실패시키고, 상태·이벤트·로그에서 원인(HTTP 404)을 찾아 직전 정상 배포로 되돌린 뒤 HTTP 응답을 확인했습니다.", en: "I made a rollout fail with a deliberately wrong probe path, found the cause (HTTP 404) in status, events, and logs, rolled back to the last healthy deployment, and checked the HTTP response." },
        tech: ["Kubernetes", { ko: "kind (로컬 실습)", en: "kind (local lab)" }, "Docker", "Spring Boot"],
        links: [{ href: "https://github.com/jgjoe/kubernetes-ops-lab", label: "GitHub" }, { href: "https://github.com/jgjoe/kubernetes-ops-lab/blob/main/docs/runbook.md", label: { ko: "실습 기록", en: "Lab record" } }],
      },
      {
        anchor: "project-traceverity", title: "TraceVerity",
        subtitle: { ko: "공개 업무 로그의 처리 시간과 재작업을 보는 분석 도구", en: "Analytics for processing times and rework in public business logs" },
        background: { ko: "개인 프로젝트이고 공개 예제 데이터(BPIC12, Help Desk)를 썼습니다.", en: "A personal project on public example datasets (BPIC12, Help Desk)." },
        role: { ko: "웹과 AI가 같은 계산 결과를 쓰도록 요구사항을 정했고, 같은 질문으로 AI 답이 근거를 맞게 짚는지 확인했습니다. 공개 로그 2종의 지표는 독립 계산과 대조해 불일치가 없었습니다.", en: "I set the requirement that the web and the AI use the same calculation results, and checked with the same questions that the AI's answers point to the right evidence. Metrics on the two public logs matched independent calculations with no mismatches." },
        tech: ["Python", "DuckDB", "FastAPI", "React", "MCP", "PM4Py"],
        links: [{ href: "https://github.com/jgjoe/traceverity", label: "GitHub" }, { href: "https://github.com/jgjoe/traceverity/blob/ecb7504/docs/V2-VERIFICATION.md", label: { ko: "검증 요약", en: "Verification summary" } }, { href: "https://github.com/jgjoe/traceverity/blob/main/docs/REPRODUCTION.md", label: { ko: "재현 가이드", en: "Reproduction guide" } }],
      },
      {
        anchor: "project-gildong", title: { ko: "길동이", en: "GildongE" },
        subtitle: { ko: "AI 차량 어시스턴트의 차량 데이터 API", en: "Vehicle data APIs for an AI assistant" },
        background: { ko: "6인 팀 프로젝트(2025.03~2025.06)입니다. 팀은 심화 캡스톤디자인 경진대회에서 은상을 받았습니다.", en: "A six-person team project (Mar–Jun 2025). The team won silver in the Advanced Capstone Design Competition." },
        role: { ko: "차량 데이터 5개 도메인의 REST API와 MongoDB 모델을 만들었고, 요청·응답·오류 형식을 OpenAPI 3.0 문서로 고정해 팀과 공유했습니다. 앱 알림용 SSE는 팀 프로젝트와 별도로 만든 개인 확장입니다.", en: "I built the REST APIs and MongoDB models for five vehicle data domains and fixed the request, response, and error formats in an OpenAPI 3.0 document shared with the team. The SSE for app alerts is an individual extension, separate from the team project." },
        tech: ["Java 17", "Spring Boot", "MongoDB", "OpenAPI"],
        links: [{ href: "https://github.com/jgjoe/gildonge-backend", label: { ko: "GitHub (백엔드)", en: "GitHub (backend)" } }, { href: "https://github.com/jgjoe/gildonge-alert", label: { ko: "GitHub (개인 확장)", en: "GitHub (individual extension)" } }],
        media: { src: "/gildongE_poster.jpg", alt: { ko: "길동이 프로젝트 포스터", en: "GildongE project poster" } },
      },
      {
        anchor: "project-ssodam", title: { ko: "쓰담", en: "SSeudam" },
        subtitle: { ko: "쓰레기 줍기를 유도하는 대화형 로봇", en: "Interactive robot that encourages litter pickup" },
        background: { ko: "11인 팀 프로젝트입니다. 공동 논문이 2024 대학생 논문경진대회 우수논문상을 받았습니다.", en: "An 11-person team project. Our joint paper won an Outstanding Paper Award at a 2024 student paper competition." },
        role: { ko: "객체 탐지 모델 학습과 로봇·태블릿 연동을 맡았습니다. 학습 자료가 부족해 공개 자료 TACO와 국내 생활폐기물 자료를 조합하자고 제안했고, 팀이 합의해 통합을 이어 갔습니다.", en: "I trained the object detection model and connected it to the robot and tablet. When training data ran short, I proposed combining the public TACO dataset with Korean household-waste data, and the team agreed." },
        tech: ["YOLOv8", "Android", "OpenCV"],
        media: { src: "/ssodam_poster.jpg", alt: { ko: "쓰담 프로젝트 포스터", en: "SSeudam project poster" } },
      },
      {
        anchor: "project-movie-diary", title: { ko: "오늘극장", en: "DiaryFilm" },
        subtitle: { ko: "일기를 읽고 오늘 볼 영화를 고르는 웹 서비스", en: "A web app that picks films from a diary entry" },
        background: { ko: "개인 프로젝트입니다. 감정 한 단어로 영화를 고르던 2025년 첫 버전을 일기에 적힌 요청까지 읽도록 다시 설계해 2026년 12월 공개했습니다.", en: "A personal project. I redesigned my 2025 one-mood-word version to read the diary itself and released it in Dec. 2026." },
        role: { ko: "일기에 피하고 싶은 장면이나 아이 동반이 적혀 있으면 관람 등급을 확인한 180편에서 먼저 걸러 내고, 남은 영화 안에서만 AI가 고르도록 했습니다. 무료 사용량을 넘거나 요청이 몰리면 브라우저가 같은 180편에서 같은 안전 기준으로 고르게 했습니다. 자체 시험 문장 80개를 개발 환경에서 실제 API로 돌려 등급·제외 조건 위반 0건을 확인했습니다.", en: "When a diary mentions scenes to avoid or a child viewer, I made the app filter 180 rating-checked films first, so the AI picks only from what passes. Under load or past the free quota, the browser picks by the same rules. A dev test of 80 sentences on real APIs showed no rating or exclusion violations." },
        tech: ["React", "Cloudflare Pages Functions", "Workers AI", "TMDB"],
        links: [{ href: "https://diaryfilm.pages.dev", label: { ko: "웹에서 보기", en: "Open the web app" } }, { href: "https://github.com/jgjoe/movie-diary#readme", label: "GitHub" }],
      },
    ],
  },
  credentials: {
    eyebrow: { ko: "CREDENTIALS", en: "CREDENTIALS" }, title: { ko: "학력과 자격, 연구 및 수상", en: "Education, certifications, research & awards" }, skillsTitle: { ko: "핵심 기술", en: "Core stack" },
    groups: [
      { title: { ko: "학력", en: "Education" }, items: [{ ko: "경기대학교 컴퓨터공학부 졸업", en: "B.S. in Computer Engineering, Kyonggi University" }, { ko: "2020.03 — 2026.02 / 학점 4.04/4.5", en: "Mar. 2020 — Feb. 2026 / GPA 4.04/4.5" }] },
      { title: { ko: "자격증", en: "Certificates" }, items: [{ ko: "정보처리기사", en: "Engineer Information Processing" }, "SQLD", "ADsP", "CSTS Foundation Level"] },
      { title: { ko: "어학", en: "Language" }, items: ["OPIc IH"] },
      { title: { ko: "연구와 수상", en: "Research & awards" }, items: [{ ko: "한국정보기술학회 논문 2편 공저", en: "Co-author of 2 KIIT conference papers" }, { ko: "2025 산학협력 캡스톤디자인 경진대회 심화캡스톤디자인 부문 은상", en: "2025 Industry-Academia Capstone Design Competition, Advanced Division Silver Prize" }, { ko: "2024 한국정보기술학회 대학생 논문경진대회 우수논문상", en: "2024 KIIT Student Paper Competition, Outstanding Paper Award" }] },
    ],
  },
  openSource: {
    anchor: "logfire-auth-case",
    title: { ko: "logfire #2260: 자체 서버로 인증", en: "logfire #2260: authenticate with a self-hosted server" },
    problem: { ko: "자체 호스팅 서버 주소가 환경변수에 있어도 명령줄 인증은 지역을 다시 물었습니다.", en: "The CLI asked users to choose a region even when a self-hosted server URL was already set in the environment." },
    code: "return os.environ.get('LOGFIRE_BASE_URL') or None",
    change: { ko: "서버 주소 선택 함수에 한 줄을 추가하고 회귀 테스트와 사용 문서를 작성했습니다.", en: "I added one line to the server URL selection function and wrote regression tests and usage docs." },
    checks: [
      { ko: "설정된 주소로 인증 요청이 가는지 요청 기록을 대조했습니다.", en: "The request history confirms authentication goes to the configured server." },
      { ko: "명시한 주소 또는 지역 옵션이 환경변수보다 우선하는지 확인했습니다.", en: "An explicit URL or region option takes precedence over the environment variable." },
      { ko: "환경변수가 없거나 비어 있으면 기존 지역 선택으로 넘어가는지 확인했습니다.", en: "An unset or empty variable preserves the region prompt." },
    ],
    merge: { ko: "관리자 Kludex가 최종 테스트를 정리했고, alexmojaki가 2026년 10월 8일 업스트림에 병합했습니다.", en: "Maintainer Kludex made the final test cleanup, and alexmojaki merged the PR upstream on October 8, 2026." },
    links: [
      { href: "https://github.com/pydantic/logfire/pull/2260/commits/e13564cbf7b29da3ee5fde5a73fbc5fbf8ced3d5", label: { ko: "본인 변경과 테스트", en: "My change and tests" } },
      { href: "https://github.com/pydantic/logfire/pull/2260", label: { ko: "병합 PR #2260", en: "Merged PR #2260" } },
    ],
    /* Short card for the printed additional-projects grid (subtitle, title, body). */
    printCard: {
      subtitle: { ko: "오픈소스 기여 · pydantic/logfire", en: "Open-source contribution\u00a0· pydantic/logfire" },
      title: "logfire #2260 · #2989",
      lines: [
        { ko: "자체 호스팅 서버 주소가 환경변수에 있어도 CLI 인증이 지역을 다시 물었습니다.", en: "CLI authentication asked for a region even when a self-hosted server URL was set." },
        { ko: "서버 주소 선택 함수에 한 줄을 추가하고 회귀 테스트를 작성해 업스트림에 병합됐습니다(#2260).", en: "I added one line to the URL selection function with regression tests, merged upstream (#2260)." },
        { ko: "#2426 → #2989: urllib3 요청 계측을 구현했고, 관리자가 원본 저장소 브랜치로 다시 만들어 병합했습니다.", en: "#2426 → #2989: I implemented urllib3 instrumentation; a maintainer recreated it upstream and merged it." },
      ],
      links: [
        { href: "https://github.com/pydantic/logfire/pull/2260", label: { ko: "병합 PR #2260", en: "Merged PR #2260" } },
        { href: "https://github.com/pydantic/logfire/pull/2989", label: { ko: "재작성·병합 PR #2989", en: "Recreated and merged PR #2989" } },
      ],
      tech: ["Python", "pytest", "OpenTelemetry"],
    },
    related: { href: "https://github.com/pydantic/logfire/pull/2989", label: { ko: "별도 기여: urllib3 요청 계측을 구현했고(PR #2426), 관리자가 이를 원본 저장소 브랜치로 다시 만들어 #2989로 병합", en: "Separate contribution: I implemented urllib3 request instrumentation (PR #2426); a maintainer recreated it on an upstream branch and merged it as #2989" } },
  },
  skills: [
    { title: { ko: "언어와 개발", en: "Languages & Development" }, items: ["Java", "Kotlin", "Python", "SQL", "Spring Boot", "MyBatis", "FastAPI", "Android (Jetpack Compose)"] },
    { title: { ko: "데이터", en: "Data" }, items: ["Oracle", "MongoDB", "PostgreSQL / pgvector", "DuckDB", "Apache Airflow", "BigQuery"] },
    { title: { ko: "AI 응용", en: "AI Applications" }, items: ["RAG", "MCP"] },
    { title: { ko: "배포", en: "Delivery" }, items: ["Docker", { ko: "Kubernetes (로컬 kind 실습)", en: "Kubernetes (local kind lab)" }, "GitHub Actions", "Google Cloud Run"] },
  ],
  contact: { eyebrow: { ko: "LET'S TALK", en: "LET'S TALK" }, title: { ko: "연락 주세요", en: "Get in touch" }, copy: { ko: "프로젝트나 포지션 제안은 이메일로 연락해 주세요.", en: "Interested in my work? I'd be happy to discuss junior developer opportunities." }, email: "jigwan.joe@gmail.com", github: "https://github.com/jgjoe" },
};

const featuredOrder = ["project-build-health", "project-seoul-bike", "project-today-fresh", "project-benefit-compass"];
portfolio.projects.featured.sort((a, b) => featuredOrder.indexOf(a.anchor) - featuredOrder.indexOf(b.anchor));
