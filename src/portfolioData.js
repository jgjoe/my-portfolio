export const pick = (value, lang) => value && typeof value === "object" && !Array.isArray(value) && ("ko" in value || "en" in value) ? value[lang] ?? value.ko : value;

export const portfolio = {
  name: { ko: "조지관", en: "Jigwan Joe" },
  siteTitle: { ko: "조지관 | 개발자 포트폴리오", en: "Jigwan Joe | Developer Portfolio" },
  description: { ko: "만든 것을 측정하고, 결과를 보고 고칩니다. 백엔드와 데이터, AI 응용을 다루는 신입 개발자 조지관의 포트폴리오입니다. 주문 조회 DB 인덱스 선택, 공공자전거 데이터 재처리, AI 검색 방식 비교, 로컬 Kubernetes 배포 복구 실습을 정리했습니다.", en: "I build, measure, and refine based on results. This is the portfolio of Jigwan Joe, an entry-level developer working on backend, data, and applied AI. It covers database indexes for order lookups, public bike data reprocessing, AI search comparisons, and a local Kubernetes rollout-recovery lab." },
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
    evidenceModalIntro: { ko: "무엇을 어떻게 확인했는지 정리했습니다. 공개된 검증 자료는 링크로 연결했습니다.", en: "I list what I checked and how, with links to public validation sources where available." },
  },
  hero: {
    /* One label per track; src/portfolioView.js picks it from ?track=. */
    profileRoles: {
      default: { ko: "신입 개발자 · 백엔드 · 데이터 · AI 응용", en: "Entry-level Developer · Backend · Data · Applied AI" },
      backend: { ko: "신입 개발자 · 백엔드 · 웹 · SI", en: "Entry-level Developer · Backend · Web · Systems" },
      data: { ko: "신입 개발자 · 데이터 엔지니어링 · 품질", en: "Entry-level Developer · Data Engineering · Quality" },
      ops: { ko: "신입 개발자 · IT 운영 · 전산 · 시스템", en: "Entry-level Developer · IT Operations · Systems" },
      ai: { ko: "신입 개발자 · AI 응용 · AX", en: "Entry-level Developer · Applied AI · AX" },
    },
    title: { ko: "만든 것을 측정하고, 결과를 보고 고칩니다", en: "I build, measure, and refine based on results" },
    subtitle: {
      ko: "Oracle 주문 조회를 개선하고 2.41억 건 데이터 파이프라인을 만들었습니다. 앱을 양대 스토어에 출시하고 AI 검색 방식을 비교했습니다.",
      en: "I improved Oracle order queries, built a 241M-row data pipeline, released an Android app on two stores, and compared AI search methods.",
    },
    openSource: { ko: "오픈소스 수정 반영 사례", en: "Open-source fix merged" },
  },
  proof: {
    "title": {
      "ko": "대표 사례",
      "en": "Selected cases",
    },
    /* Every label a track can show; src/portfolioView.js picks four and their order. */
    items: [
      { label: { ko: "주문 조회 DB 인덱스 선택", en: "Choosing a database index for order lookups" }, target: "project-build-health" },
      { label: { ko: "공공자전거 데이터, 실패한 달만 다시 처리", en: "Bike data: reprocessing only failed months" }, target: "project-seoul-bike" },
      { label: { ko: "AI 검색 방식 비교 후 선택", en: "Comparing AI search methods and picking one" }, target: "project-benefit-compass" },
      { label: { ko: "로컬 Kubernetes 실습: 배포 실패 복구", en: "Local Kubernetes lab: recovering a failed rollout" }, target: "project-kubernetes" },
      { label: { ko: "차량 데이터 5개 도메인 REST API", en: "REST APIs for five vehicle data domains" }, target: "project-gildong" },
      { label: { ko: "업무 로그 지표, 독립 계산과 대조", en: "Business-log metrics checked independently" }, target: "project-traceverity" },
      { label: { ko: "일기로 영화를 고르는 AI 추천 웹", en: "AI film picks from a diary entry" }, target: "project-movie-diary" },
    ],
  },
  printSummary: {
    skills: ["Java", "Spring Boot", "Oracle", "SQL", "Python", "DuckDB", "Apache Airflow", "BigQuery", "RAG · pgvector", { ko: "Kubernetes (로컬 kind 실습)", en: "Kubernetes (local kind lab)" }, "Docker", "Kotlin", "Android (Jetpack Compose)"],
    identity: { ko: "만든 것을 측정하고, 실행계획과 건수 대조, 사용자 관찰에서 나온 결과로 고칩니다.", en: "I build, measure, and refine based on execution plans, record counts, and user observation." },
    quickRefs: {
      openSource: { ko: "오픈소스 logfire #2260·#2989", en: "Open source: logfire #2260 · #2989" },
    },
    /* One card per featured project. The title and the page order come from the current view. */
    cards: [
      {
        target: "project-build-health",
        metric: { ko: "논리 읽기 6,285 → 14블록", en: "Logical reads 6,285 → 14" },
        copy: { ko: "실행계획을 비교해 인덱스를 골랐습니다. 후속 개선(V3)에서 주문 1만 건 회원의 첫 페이지는 8,113 → 55블록으로 줄었습니다.", en: "I picked indexes by execution plan. In the V3 follow-up, a 10,000-order user's first page fell from 8,113 to 55 blocks." },
        context: { ko: "로컬 Oracle · 생성 주문 60만 건", en: "Local Oracle · 600,000 generated orders" },
      },
      {
        target: "project-seoul-bike",
        metric: { ko: "원본 241,350,472건 정합성", en: "241,350,472 source rows reconciled" },
        copy: { ko: "78개월 원본이 정상 241,320,806건과 격리 29,666건의 합과 일치했습니다. 실패한 달만 재처리해도 기존 결과가 유지됐습니다.", en: "Over 78 months, 241,320,806 accepted + 29,666 quarantined rows matched the source. Rerunning only failed months left earlier results unchanged." },
      },
      {
        target: "project-today-fresh",
        metric: { ko: "ONEstore·Google Play 양대 스토어 출시", en: "Released on ONEstore and Google Play" },
        copy: { ko: "막혔던 사용자 2명이 고친 흐름을 다시 시도해 8/8 완료했습니다. v2 단위 테스트는 107/107 통과했습니다.", en: "The two blocked users completed 8/8 retries of the fixed flows, and v2 passed 107/107 unit tests." },
      },
      {
        target: "project-benefit-compass",
        metric: { ko: "공식 정책 13,589개 통합 검색", en: "13,589 official policies in one search" },
        copy: { ko: "Recall@10을 온통청년 60문항 46.7% → 51.7%, 정부24 21문항 61.9% → 76.2%로 올린 보정만 반영했습니다.", en: "I shipped only the keyword boost that raised Recall@10: Youth\u00a0Policy (60\u00a0questions) 46.7% → 51.7%, Gov24 (21\u00a0questions) 61.9% → 76.2%." },
      },
    ],
    openSourceBanner: {
      title: { ko: "오픈소스 업스트림 병합", en: "Merged upstream in open source" },
      lines: [
        { ko: "pydantic/logfire #2260: 자체 호스팅 서버 주소가 설정돼 있으면 CLI 인증이 그 주소를 쓰도록 한 줄을 고치고 회귀 테스트를 작성했습니다. 2026년 10월 업스트림에 병합됐습니다.", en: "pydantic/logfire #2260: I wrote a one-line fix and regression tests so that CLI authentication uses a configured self-hosted server URL. It was merged upstream in October 2026." },
        { ko: "#2426 → #2989: urllib3 요청 계측을 구현했고, 관리자가 원본 저장소 브랜치에 다시 만들어 #2989로 병합했습니다.", en: "#2426 → #2989: I implemented urllib3 request instrumentation; a maintainer recreated it on an upstream branch and merged it as #2989." },
      ],
    },
    additionalTitle: { ko: "추가 프로젝트", en: "Additional projects" },
    /* Print-only nature badge on each additional-projects card, keyed by anchor. */
    archiveBadges: {
      "project-gildong": { ko: "팀 6인 · 은상", en: "6-person team · Silver" },
      "project-ssodam": { ko: "팀 11인 · 우수논문상", en: "11-person team · Paper Award" },
      "project-kubernetes": { ko: "로컬 실습", en: "Local lab" },
      "project-traceverity": { ko: "개인", en: "Personal" },
      "project-movie-diary": { ko: "개인", en: "Personal" },
    },
  },
  aiPractice: {
    title: { ko: "AI를 개발에 쓰는 방식", en: "How I use AI in development" },
    intro: { ko: "AI로 만든 결과도 같은 질문과 테스트로 확인하고 맞지 않으면 방식을 바꿨습니다.", en: "I checked AI output with the same questions and tests, and changed the approach when it fell short." },
    labels: { problem: { ko: "문제", en: "Problem" }, check: { ko: "검증", en: "Check" }, decision: { ko: "판단", en: "Decision" } },
    projectLink: { ko: "프로젝트 보기", en: "See the project" },
    cases: [
      {
        target: "project-benefit-compass",
        project: { ko: "혜택나침반", en: "BenefitCompass" },
        title: { ko: "재순위 모델은 빼고 키워드 보정을 채택", en: "Dropped the reranker, kept keyword boosting" },
        problem: { ko: "정책 13,589개를 검색할 때 정답 정책이 상위 10개 안에 더 자주 나오게 해야 했습니다.", en: "Searches across 13,589 policies needed to place the right policy in the top 10 more often." },
        check: { ko: "온통청년 60문항과 정부24 21문항을 고정하고 두 방식을 같은 조건에서 비교했습니다.", en: "I compared both methods under the same conditions on a fixed set of 60 Youth Policy and 21 Gov24 questions." },
        decision: { ko: "재순위 모델은 온통청년 지표를 떨어뜨려 제외하고 두 출처 모두 개선된 키워드 보정만 반영했습니다.", en: "The reranker lowered Youth Policy recall, so I left it out and shipped only the keyword boost that improved both sources." },
      },
      {
        target: "project-movie-diary",
        project: { ko: "오늘극장", en: "DiaryFilm" },
        title: { ko: "일기 4문장 시험 후 하이브리드로 전환", en: "Moved to a hybrid after a four-sentence trial" },
        problem: { ko: "규칙 엔진만으로 일기의 상황과 피할 장면을 제대로 읽을 수 있는지 확인해야 했습니다.", en: "I needed to know whether a rule engine alone could read the situation and unwanted scenes in a diary entry." },
        check: { ko: "직접 쓴 일기 4문장을 넣어 보니 3건이 오탐이나 미정으로 실패했습니다.", en: "Of four diary sentences I wrote as a trial, three failed as false matches or undecided results." },
        decision: { ko: "안전 조건에 맞는 영화를 먼저 거른 뒤 Workers AI가 고르는 하이브리드 구조로 바꿨습니다.", en: "I switched to a hybrid: safety conditions filter the films first, then Workers AI picks from them." },
      },
      {
        target: "project-traceverity",
        project: "TraceVerity",
        title: { ko: "AI의 조회 권한을 제한하고 근거를 채점", en: "Limited AI access and scored its evidence" },
        problem: { ko: "AI가 업무 로그를 조회하더라도 SQL을 실행하거나 데이터를 바꿀 수 없어야 했습니다.", en: "The AI had to query business logs without being able to run SQL or change data." },
        check: { ko: "읽기 전용 도구 5개만 열고 고정 질문 12개를 3회씩 반복해 답의 수치와 근거를 채점했습니다.", en: "I exposed only five read-only tools and scored the figures and evidence in answers to a fixed set of 12 questions, three runs each." },
        decision: { ko: "틀린 답을 보고 도구 안내를 고친 뒤 정답 수가 직접 연결 24→35/36, MCP 24→36/36으로 올랐습니다.", en: "I revised the tool guidance based on wrong answers; correct answers rose from 24 to 35/36 (direct) and 24 to 36/36 (MCP)." },
      },
    ],
  },
  projects: {
    title: { ko: "대표 프로젝트", en: "Selected projects" },
    featured: [
      {
        "anchor": "project-build-health",
        "architectureInDetails": false,
        role: { ko: "JSP와 MySQL로 만든 주문 흐름을 Spring Boot, MyBatis, Oracle로 재구축하고 조회 3종의 실행계획을 비교해 인덱스를 골랐습니다. 주문 상세 조회에서 DB가 읽은 블록 수(논리 읽기)는 6,285에서 14로 줄었습니다(로컬 Oracle, 생성 주문 60만 건 기준).", en: "I rebuilt the JSP/MySQL order flow on Spring Boot, MyBatis, and Oracle, and chose indexes by comparing execution plans for three queries. Logical reads (DB blocks read) for an order-detail query fell from 6,285 to 14 (local Oracle, 600,000 generated orders)." },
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
          "en": "2024 course project / personal rebuild, Oct 2026"
        },
        background: { ko: "건강 기록과 쇼핑을 한곳에 모은 학부 과제에서 출발했습니다. 재구축하면서는 주문이 쌓일 때 어떤 조회에 인덱스가 필요한지 확인하려 했습니다.", en: "It began as a course project that brought health tracking and shopping together. In the rebuild, I wanted to find out which queries needed indexes as orders accumulated." },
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
            { ko: "JSP와 MySQL 주문 흐름을 Spring Boot, MyBatis, Oracle로 옮겼습니다. 데이터를 만들기 전에 쿼리 3종과 데이터 분포, 비교 조건을 고정했습니다.", en: "I moved the JSP/MySQL order flow to Spring Boot, MyBatis, and Oracle. Before generating data, I locked the three queries, data distribution, and comparison conditions." },
            { ko: "상세 조회에는 외래 키 인덱스를, 회원별 내역과 건수 조회에는 단일 인덱스 대신 두 조회가 함께 쓰는 복합 인덱스를 골랐습니다. 두 인덱스가 앱 스키마에 반영된 것도 확인했습니다.", en: "For order details I chose a foreign-key index. The per-user history and count queries share one composite index instead of a single-column one. I verified both indexes in the app schema." },
          ] },
          {
            label: "projectRecovery",
            title: { ko: "주문 내역 첫 페이지 SQL 전후", en: "Order history: first-page SQL before and after" },
            copy: { ko: "인덱스를 추가한 뒤에도 주문이 1만 건인 회원의 첫 페이지 조회는 주문 테이블 전체를 읽었습니다. 후속 개선(V3)에서 첫 페이지에 필요한 행만 읽고 멈추는 ROWNUM 조건을 적용하자 로컬 Oracle의 생성 주문 60만 건에서 실행계획이 인덱스 범위 스캔으로 바뀌었습니다. 첫 페이지 논리 읽기는 8,113에서 55블록으로 줄었습니다.", en: "Even with the indexes in place, the first-page query for a user with 10,000 orders still scanned the full orders table. In a follow-up change (V3), a ROWNUM limit stopped the query once it had the rows for the first page. On 600,000 generated orders in local Oracle, the plan switched to an index range scan and logical reads fell from 8,113 to 55 blocks." },
            comparison: [
              {
                label: { ko: "변경 전: 논리 읽기 8,113블록", en: "Before: 8,113 logical reads" },
                code: "OFFSET ? ROWS FETCH NEXT ? ROWS ONLY",
                plan: "TABLE ACCESS FULL (ORDERS)\n→ WINDOW SORT PUSHED RANK",
                copy: { ko: "주문 1만 건을 읽은 뒤 상위 10건을 골랐습니다.", en: "The query read all 10,000 matching orders before selecting the first 10." },
                links: [
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-r1/CURRENT/heavy.sql", label: { ko: "SQL 원문", en: "SQL source" } },
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-r1/CURRENT/S2B_Q1_heavy.txt#L76-L89", label: { ko: "실행계획", en: "Execution plan" } },
                ],
              },
              {
                label: { ko: "변경 후: 논리 읽기 55블록", en: "After: 55 logical reads" },
                code: "WHERE ROWNUM <= ?",
                plan: "INDEX RANGE SCAN DESCENDING\n(IX_ORDERS_USER_DATE) → COUNT STOPKEY",
                copy: { ko: "정렬한 내부 쿼리 바깥에서 행 수를 제한하자 인덱스에서 주문 10건만 읽고 멈췄습니다.", en: "An outer row limit on the ordered inner query stopped the index scan after 10 orders." },
                links: [
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-final-r1/CURRENT/heavy.sql", label: { ko: "SQL 원문", en: "SQL source" } },
                  { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-final-r1/CURRENT/S2B_Q1_heavy.txt#L80-L92", label: { ko: "실행계획", en: "Execution plan" } },
                ],
              },
            ],
            confirmation: { ko: "수정 전후로 주문 10건과 그 순서, 상품 조인 결과 23행이 모두 같았습니다.", en: "Both versions returned the same 10 orders in the same order, with the same 23 joined item rows." },
            links: [
              { href: "https://github.com/jgjoe/build-your-health/blob/ebfe1e3/remake/perf/results/v3-orders-final-r1/equivalence.txt", label: { ko: "동일 결과 확인", en: "Result equivalence" } },
            ],
          },
          { label: "projectLearning", copy: { ko: "인덱스를 고를 때는 비교 기준부터 정하고 실제 실행계획과 읽기 수를 함께 봐야 합니다.", en: "Choosing an index starts with setting comparison criteria, then looking at actual execution plans and block reads together." } },
        ],
        "evidenceNotes": [
          {
            "label": {
              "ko": "선정 근거",
              "en": "Selection evidence"
            },
            "copy": {
              "ko": "원본 측정 CSV와 35개 케이스의 실행계획, 인덱스 적용 마이그레이션을 공개 저장소에서 확인할 수 있습니다.",
              "en": "The public repository has the raw measurement CSVs, execution plans for 35 cases, and the index migration."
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
            "ko": "상세 조회용 외래 키 인덱스와 회원별 조회용 복합 인덱스, 모두 2개를 앱 스키마에 반영했습니다.",
            "en": "I added the order-detail foreign-key index and the per-user composite index to the app schema."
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
                "en": "Lock scope"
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
        anchor: "project-seoul-bike", title: { ko: "서울 공공자전거 데이터 파이프라인", en: "Seoul Public Bike Data Pipeline" }, type: [{ ko: "개인", en: "Personal" }, { ko: "데이터 품질 / 파이프라인", en: "Data quality / pipeline" }], period: { ko: "2026.09~2026.10", en: "Sep 2026 - Oct 2026" },
        role: { ko: "공개 대여 기록 78개월을 로컬에서 처리하는 파이프라인을 만들었습니다. 바뀐 원본 파일을 추적하고 품질 검사에서 걸린 기록은 따로 격리합니다. 검사를 통과한 기록과 제외한 기록을 합치면 원본 건수와 같았습니다. 실패한 달만 다시 돌려도 이미 처리된 달의 결과는 그대로였습니다.", en: "I built a pipeline that processes 78 months of public rental records locally. It tracks changed source files and quarantines records that fail quality checks. Accepted plus excluded records added up to the source count, and rerunning only the failed months left the already-processed months unchanged." },
        subtitle: { ko: "대여 기록 정제와 월별 재처리 파이프라인", en: "Rental data cleaning and monthly reprocessing pipeline" },
        background: { ko: "이미 공개된 대여 파일도 수정되므로 어떤 원본에서 결과가 나왔는지 추적하고 바뀐 달만 다시 처리해야 했습니다.", en: "Published rental files can change, so I needed to track which source produced each result and reprocess only the months that changed." },
        tech: ["Python", "DuckDB", "Parquet", "SQL", "Apache Airflow", "Google Cloud Storage", "BigQuery"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "파일 버전과 SHA-256을 기록해 압축 파일이 바뀌어도 실제 내용이 달라진 달만 골랐습니다.", en: "File versions and SHA-256 hashes let me pick only the months whose contents had changed, even when the archive file itself was different." },
            { ko: "같은 대여로 묶인 기록이 충돌하면 묶음 전체를 격리하고 검사한 결과만 분석에 쓰도록 했습니다.", en: "When records grouped as the same rental conflicted, I quarantined the whole group and used only validated results for analysis." },
          ] },
          { label: "projectRecovery", copy: { ko: "실제로 실패한 뒤 문제가 난 달만 다시 처리해도 기존 정상 결과가 유지되는 것을 확인했습니다. 대표 2개월은 Google Cloud Storage에 보관하고 BigQuery의 건수와 집계를 로컬 결과와 대조했습니다.", en: "After real failures, I confirmed that reprocessing only the affected months kept validated results intact. For two representative months, I stored outputs in Google Cloud Storage and matched BigQuery counts and aggregates against local results." } },
          { label: "projectLearning", copy: { ko: "복구 절차는 실제 실패 상황에서도 작동하는지 확인해야 한다는 점을 배웠습니다.", en: "I learned that a recovery procedure has to be tested against a real failure." } },
        ],
        evidenceNotes: [
          { label: { ko: "전 기간 건수 검증", en: "Full-period count check" }, copy: { ko: "2020년 1월부터 2026년 6월까지 78개월의 정제 결과와 원천을 대조했습니다. 원본 241,350,472건은 정상 241,320,806건과 격리 29,666건(충돌 묶음 13,034개)의 합과 일치했습니다. 격리한 행은 분석에 쓰지 않았습니다. Google Cloud Storage와 BigQuery 대조는 대표 2개월을 대상으로 했습니다.", en: "I compared the cleaned output with the source for the 78 months from January 2020 to June 2026: 241,350,472 source rows = 241,320,806 accepted + 29,666 quarantined (13,034 conflict groups). Quarantined rows were excluded from analysis. The Google Cloud Storage and BigQuery check covers two representative months." } },
          { label: { ko: "재처리 기준", en: "Reprocessing rule" }, copy: { ko: "원천 파일의 버전과 SHA-256을 기록해 바뀐 달만 다시 처리하도록 구성했습니다.", en: "Source versions and SHA-256 hashes identify the changed months, so only those months are rebuilt." } },        ],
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
        anchor: "project-benefit-compass", title: { ko: "혜택나침반", en: "BenefitCompass" }, type: [{ ko: "개인", en: "Personal" }, { ko: "RAG 시스템", en: "RAG system" }], period: { ko: "2026.06~2026.09", en: "Jun 2026 - Sep 2026" },
        role: { ko: "두 공식 출처의 정책을 한 번에 찾고 근거와 함께 답하는 서비스를 만들었습니다. 검색 방식을 비교해 키워드 보정은 넣고 재순위 모델은 뺐습니다. 고정 문항에서 상위 10개 안 정답 포함률이 두 출처 모두 올랐습니다(온통청년 60문항 46.7%→51.7%, 정부24 21문항 61.9%→76.2%).", en: "I built a service that searches two official sources at once and answers with evidence. After comparing search methods, I kept keyword boosting and left out the reranker. On a fixed question set, top-10 recall rose for both sources (Youth Policy, 60 questions: 46.7% to 51.7%; Gov24, 21 questions: 61.9% to 76.2%)." },
        subtitle: { ko: "정부 정책 통합 검색과 질의응답 서비스", en: "Unified government policy search and Q&A" },
        background: { ko: "여러 공식 사이트를 따로 뒤지지 않고도 한 번의 질문으로 관련 지원 정책과 답변 근거를 함께 찾을 수 있게 하고 싶었습니다.", en: "I wanted a single question to surface relevant benefits and the official sources behind the answer, without searching several sites separately." },
        tech: ["Spring Boot", "FastAPI", "pgvector", "React", "E5", "Prometheus"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "공식 정책 13,589개를 한 검색 경로에 담고 검색된 정책만 근거로 답하도록 만들었습니다.", en: "I put 13,589 official policies behind one search path and grounded answers only in the retrieved policies." },
            { ko: "공개 데모와 같은 검색 조건에서 출처별 고정 질문(온통청년 60문항, 정부24 21문항)으로 후보를 비교했습니다.", en: "Under the same search conditions as the public demo, I compared candidates on a fixed question set for each source (60 for Youth Policy, 21 for Gov24)." },
          ] },
          { label: "projectRecovery", copy: { ko: "후보 문서를 다시 정렬하는 모델은 온통청년 지표를 떨어뜨렸습니다. 반면 단어가 일치하면 가점을 주는 보정은 두 출처의 결과를 모두 개선했습니다. 그래서 검증한 검색 경로를 공개 데모에 단계적으로 반영했습니다.", en: "A reranker lowered Youth Policy results. A small boost for keyword matches improved both sources instead, so I rolled the tested search path out to the public demo in stages." } },
          { label: "projectLearning", copy: { ko: "새 검색 모델을 넣는 것보다 같은 조건에서 두 출처 모두에 도움이 된 변경을 고르는 일이 더 중요했습니다.", en: "Choosing a change that helped both sources under the same test conditions mattered more than adding a new search model." } },
        ],
        evidenceNotes: [
          { label: { ko: "지표 뜻", en: "Metric meaning" }, copy: { ko: "Recall@10은 각 질문의 정답 정책이 상위 10개 검색 결과 안에 포함된 비율입니다.", en: "Recall@10 is the share of queries whose labeled correct policy appears within the top 10 search results." } },
          { label: { ko: "비교 조건", en: "Comparison" }, copy: { ko: "문서 기반 평가셋의 온통청년 60문항과 정부24 21문항을 고정하고 공개 데모와 같은 검색 조건에서 키워드 보정 전후와 재순위 모델 후보를 비교했습니다.", en: "Using fixed document-based sets of 60 Youth Policy queries and 21 Gov24 queries, I compared keyword boosting and reranker candidates under the same retrieval conditions as the public demo." } },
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
          note: { ko: "같은 평가 문항으로 키워드 보정 전후와 재순위 모델 후보를 비교", en: "Keyword boosting and reranker candidates compared on the same evaluation queries" },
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
        links: [{ href: "https://jgjoe.github.io/benefit-compass", label: { ko: "데모 보기", en: "View demo" } }, { href: "https://github.com/jgjoe/benefit-compass", label: "GitHub" }, { href: "https://github.com/jgjoe/benefit-compass/tree/main/eval", doc: true, label: { ko: "평가셋과 측정 스크립트", en: "Evaluation set & scripts" } }, { href: "https://github.com/jgjoe/benefit-compass/blob/6efbc5b/docs/CUSTOM_SEARCH_MVP.md", doc: true, label: { ko: "실험 기록", en: "Experiment record" } }, { href: "https://github.com/jgjoe/benefit-compass/blob/main/docs/operations/RUNBOOK.md", doc: true, label: { ko: "절차 문서", en: "Procedure notes" } }],
        media: { type: "browser-gallery", host: "jgjoe.github.io/benefit-compass", label: { ko: "혜택나침반 검색 화면 선택", en: "Choose a BenefitCompass search view" }, images: [
          { src: "/benefit-compass-source.jpg", tab: { ko: "답변의 근거", en: "Supporting source" }, alt: { ko: "혜택나침반 답변과 출처, 지원 조건, 공식 안내 링크", en: "BenefitCompass answer, source, eligibility details, and official link" }, caption: { ko: "답변 아래에서 정책의 출처, 지원 조건과 공식 안내 링크를 확인합니다.", en: "The policy card below the answer shows its source, eligibility details, and official link." } },
          { src: "/benefit-compass-answer.jpg", tab: { ko: "검색과 답변", en: "Query & answer" }, alt: { ko: "혜택나침반의 월세 지원 검색어와 답변", en: "BenefitCompass rental-support query and answer" }, caption: { ko: "배포된 서비스에 ‘월세 지원’을 검색한 화면입니다. (2026.10.15)", en: "A rental-support query on the deployed service, captured on Oct 15, 2026." } },
        ] },
      },
      {
        anchor: "project-today-fresh", title: { ko: "오늘도 신선", en: "Fridge D-Day" }, type: [{ ko: "학부 과제 후 개인", en: "Personal, started as coursework" }, { ko: "Android 공개 출시", en: "Android release" }], period: { ko: "2025.09~2026.10", en: "Sep 2025 - Oct 2026" },
        role: { ko: "유통기한 관리 앱을 만들어 ONEstore와 Google Play에 출시했습니다. 날짜 인식 결과가 정답과 맞지 않은 버전은 배포를 보류하고 저장 전 확인 단계를 더했습니다. 사용자 4명에게 8개 과업을 시험해 막힌 흐름(직접 입력, 소비 완료 복구)을 고쳤습니다.", en: "I built a food-expiry app and released it on ONEstore and Google Play. When one build's date results did not match the labels, I held it back and added a confirm-before-save step. Testing 8 tasks with four users showed which flows blocked them (manual entry, restoring consumed items), and I fixed those." },
        subtitle: { ko: "식품 유통기한 관리 Android 앱", en: "Food expiry tracking Android app" },
        background: { ko: "유통기한을 일일이 입력하는 부담을 줄이고 사진과 식품 기록은 기기 안에 두려고 시작했습니다.", en: "I started the app to make expiry dates easier to enter while keeping photos and food records on the device." },
        tech: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "ML Kit OCR", "MVVM"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "사진에서 날짜 후보를 읽고 식품 기록은 기기에 저장하도록 만들었습니다.", en: "I built on-device recognition that reads candidate dates from photos, and kept food records in local storage." },
            { ko: "Galaxy A32 실기기에서 백업과 복원, 위젯을 확인했습니다. 막혔던 두 사용자에게 고친 네 흐름을 다시 해 보게 한 결과 8번 모두 끝까지 완료했습니다.", en: "I checked backup, restore, and the widget on a physical Galaxy A32. The two users who had been blocked retried the four corrected flows and completed all 8 attempts." },
          ] },
          { label: "projectRecovery", copy: { ko: "고정 라벨 55장 중 15장에서 날짜가 정답과 일치하지 않아 v1.1 배포를 보류했습니다. 저장 전 날짜를 확인하는 단계를 넣어 테스트로 검증한 뒤 ONEstore에 재출시했고 이어 Google Play에 정식 출시했습니다.", en: "On a fixed set of 55 food labels, 15 gave dates that did not match the ground truth, so I held the v1.1 release. After adding a confirm-before-save step and verifying it with tests, I re-released on ONEstore and then launched on Google Play." } },
          { label: "projectLearning", copy: { ko: "실제 사용에서 드러난 불편을 고치고 같은 흐름을 다시 확인하는 일까지가 제품 개발이라고 생각하게 됐습니다.", en: "Product development also includes fixing the issues that real use reveals and checking those same workflows again." } },
        ],
        evidenceNotes: [
          { label: { ko: "OCR 확인", en: "OCR check" }, copy: { ko: "서로 다른 한국 식품 라벨 55장으로 OCR 변경 전후를 비교해 인식 결과가 떨어지지 않았는지 확인했습니다.", en: "I compared OCR results before and after the change on the same 55 distinct Korean food labels to check for regressions." } },
          { label: { ko: "수정 확인", en: "Fix check" }, copy: { ko: "처음에는 4명이 8개 과업씩 모두 32번 수행했습니다. 이때 결함을 겪은 2명이 수정한 흐름 4개를 다시 시도해 8번 모두 완료했습니다.", en: "Four users each ran 8 tasks, for 32 initial observations. The 2 users who hit defects then retried the 4 corrected flows and completed all 8 attempts." } },
          { label: { ko: "v2.0.0 출시 후보 검증", en: "v2.0.0 release-candidate checks" }, copy: { ko: "JVM 단위 테스트 107/107과 Galaxy A32 실기기 계측(OCR 외) 65/65를 통과했고 lint 오류는 0건이었습니다.", en: "The release candidate passed 107/107 JVM unit tests and 65/65 on-device instrumentation tests on a Galaxy A32 (excluding OCR), with 0 lint errors." } },
        ],
        links: [{ href: "https://m.onestore.co.kr/v2/ko-kr/app/0001003331", label: { ko: "ONEstore에서 보기", en: "View on ONEstore" } }, { href: "https://play.google.com/store/apps/details?id=app.fridgedday", label: { ko: "Google Play에서 보기", en: "View on Google Play" } }, { href: "https://www.mangomarket.ai.kr/service/fridgedday", label: { ko: "검은망고에서 보기", en: "View on Black Mango" } }, { href: "https://github.com/jgjoe/fridge-d-day", label: "GitHub" }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/QA_RELEASE_RECORD.md", doc: true, label: { ko: "QA와 릴리스 기록", en: "QA & release record" } }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/docs/qa/OCR_BENCHMARK.md", doc: true, label: { ko: "OCR 벤치마크", en: "OCR benchmark" } }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/.github/workflows/android-ci.yml", doc: true, label: { ko: "CI 설정", en: "CI workflow" } }],
        media: { type: "gallery", inlineCount: 2, label: { ko: "오늘도 신선 대표 화면", en: "Fridge D-Day highlights" }, images: [
          { src: "/today-fresh-1.png", alt: { ko: "오늘도 신선 Today 화면", en: "Fridge D-Day Today screen" } },
          { src: "/today-fresh-2.png", alt: { ko: "오늘도 신선 Scan 화면", en: "Fridge D-Day Scan screen" } },
          { src: "/today-fresh-3.png", alt: { ko: "오늘도 신선 Record 화면", en: "Fridge D-Day Record screen" } },
        ] },
        printStats: {
          kind: "ledger",
          placement: "wide",
          title: { ko: "출시와 검증 기록", en: "Release and verification record" },
          items: [
            { value: { ko: "2곳", en: "2 stores" }, label: { ko: "ONEstore·Google Play 출시", en: "ONEstore, Google Play" } },
            { value: "8/8", label: { ko: "막혔던 사용자 재시도 완료", en: "Blocked users' retries" } },
            { value: "107/107", label: { ko: "JVM 단위 테스트", en: "JVM unit tests" } },
            { value: "65/65", label: { ko: "A32 실기기 계측(OCR 외)", en: "A32 device tests (excl. OCR)" } },
          ],
          note: { ko: "단위 테스트와 실기기 계측은 v2.0.0 출시 후보 기준이며 실기기 계측에는 OCR 검사가 포함되지 않습니다.", en: "Unit and on-device results are for the v2.0.0 release candidate; the on-device suite excludes OCR." },
        },
      },
    ],
    posterOpen: { ko: "프로젝트 포스터 보기", en: "View project poster" },
    moreTitle: { ko: "추가 프로젝트", en: "Additional projects" },
    more: [
      {
        anchor: "project-kubernetes", title: { ko: "로컬 Kubernetes 배포 실패·롤백 실습", en: "Local Kubernetes Rollout Failure & Rollback Lab" },
        subtitle: { ko: "내 PC의 kind 클러스터에서 실패한 배포를 되돌린 기록", en: "Rolling back a failed rollout on a kind cluster on my PC" },
        background: { ko: "같은 이미지에 태그와 설정만 바꿔 가며 배포 동작을 시험했습니다.", en: "I used one image and changed only its tags and config to exercise rollout behavior." },
        role: { ko: "일부러 잘못 지정한 검사 경로로 배포를 실패시키고 상태와 이벤트, 로그에서 원인(HTTP 404)을 찾았습니다. 이어 직전 정상 배포로 되돌린 뒤 HTTP 응답을 확인했습니다.", en: "I made a rollout fail with a deliberately wrong probe path, found the cause (HTTP 404) in status, events, and logs, rolled back to the last healthy deployment, and checked the HTTP response." },
        tech: ["Kubernetes", { ko: "kind (로컬 실습)", en: "kind (local lab)" }, "Docker", "Spring Boot"],
        links: [{ href: "https://github.com/jgjoe/kubernetes-ops-lab", label: "GitHub" }, { href: "https://github.com/jgjoe/kubernetes-ops-lab/blob/main/docs/runbook.md", label: { ko: "실습 기록", en: "Lab record" } }],
      },
      {
        anchor: "project-traceverity", title: "TraceVerity",
        subtitle: { ko: "공개 업무 로그의 처리 시간과 재작업을 보는 분석 도구", en: "Analytics for processing times and rework in public business logs" },
        background: { ko: "공개 예제 데이터(BPIC12, Help Desk)로 진행한 개인 프로젝트입니다.", en: "This personal project uses public example datasets (BPIC12, Help Desk)." },
        role: { ko: "업무 로그의 처리 시간과 재작업을 계산해 웹과 AI가 같은 결과를 쓰는 도구를 만들었습니다. 고정 질문을 반복해 AI 답의 수치와 근거를 확인했으며 공개 로그 2종의 지표는 독립 계산 결과와 모두 일치했습니다. 이어 독립 Ubuntu 24.04 가상머신에 전용 서비스 계정과 방화벽, Nginx 리버스 프록시, systemd 자원 제한, Bash 운영 자동화를 구성하고 포트 충돌과 삭제된 열린 로그, 메모리 상한 초과, 방화벽과 프록시 장애 4종의 복구와 API 응답 일치를 검증했습니다.", en: "I built a tool that calculates processing times and rework so the web and the AI share the same results. I repeated a fixed set of questions to check the figures and evidence in the AI's answers, and metrics on two public logs matched independent calculations. I then deployed it on an isolated Ubuntu 24.04 VM with a dedicated service account, firewall rules, an Nginx reverse proxy, systemd resource limits, and Bash ops scripts, and verified recovery from four fault scenarios (port conflict, deleted open log, memory-limit OOM, and firewall or upstream failures) with matching API responses." },
        tech: ["Python", "DuckDB", "FastAPI", "React", "MCP", "PM4Py", "Linux (Ubuntu VM)", "Nginx", "systemd", "Bash"],
        links: [{ href: "https://github.com/jgjoe/traceverity", label: "GitHub" }, { href: "https://github.com/jgjoe/traceverity/blob/ecb7504/docs/V2-VERIFICATION.md", label: { ko: "검증 요약", en: "Verification summary" } }, { href: "https://github.com/jgjoe/traceverity/blob/main/docs/V3-LINUX-OPS.md", label: { ko: "Linux 운영과 복구", en: "Linux ops & recovery" } }, { href: "https://github.com/jgjoe/traceverity/blob/main/docs/REPRODUCTION.md", label: { ko: "재현 가이드", en: "Reproduction guide" } }],
      },
      {
        anchor: "project-gildong", title: { ko: "길동이", en: "GildongE" },
        subtitle: { ko: "AI 차량 어시스턴트의 차량 데이터 API", en: "Vehicle data APIs for an AI assistant" },
        background: { ko: "6인 팀 프로젝트(2025.03~2025.06)로, 심화 캡스톤디자인 경진대회에서 은상을 받았습니다.", en: "This six-person team project (Mar 2025 - Jun 2025) won silver in the Advanced Capstone Design Competition." },
        role: { ko: "차량 데이터 5개 도메인의 REST API와 MongoDB 모델을 만들었습니다. 요청과 응답, 오류 형식은 OpenAPI 3.0 문서로 고정해 팀과 공유했습니다. 앱 알림용 SSE는 팀 프로젝트와 별도로 만든 개인 확장입니다.", en: "I built the REST APIs and MongoDB models for five vehicle data domains and standardized the request, response, and error formats in an OpenAPI 3.0 document shared with the team. The SSE for app alerts is an individual extension, separate from the team project." },
        tech: ["Java 17", "Spring Boot", "MongoDB", "OpenAPI"],
        links: [{ href: "https://github.com/jgjoe/gildonge-backend", label: { ko: "GitHub (백엔드)", en: "GitHub (backend)" } }, { href: "https://github.com/jgjoe/gildonge-alert", label: { ko: "GitHub (개인 확장)", en: "GitHub (individual extension)" } }],
        media: { src: "/gildongE_poster.jpg", alt: { ko: "길동이 프로젝트 포스터", en: "GildongE project poster" } },
      },
      {
        anchor: "project-ssodam", title: { ko: "쓰담", en: "SSeudam" },
        subtitle: { ko: "쓰레기 줍기를 유도하는 대화형 로봇", en: "Interactive robot that encourages litter pickup" },
        background: { ko: "11인 팀 프로젝트입니다. 공동 논문이 2024 대학생 논문경진대회 우수논문상을 받았습니다.", en: "This was an 11-person team project. Our joint paper won an Outstanding Paper Award at a 2024 student paper competition." },
        role: { ko: "객체 탐지 모델 학습과 로봇, 태블릿 연동을 맡았습니다. 학습 자료가 부족해 공개 자료 TACO와 국내 생활폐기물 자료를 조합하자고 제안했고, 팀이 합의해 인식 파트와 주행 파트의 통합을 이어 갔습니다.", en: "I trained the object detection model and connected it to the robot and tablet. When training data ran short, I proposed combining the public TACO dataset with Korean household-waste data, the team agreed, and we continued integrating object detection with the robot's navigation system." },
        tech: ["YOLOv8", "Android", "OpenCV"],
        media: { src: "/ssodam_poster.jpg", alt: { ko: "쓰담 프로젝트 포스터", en: "SSeudam project poster" } },
      },
      {
        anchor: "project-movie-diary", title: { ko: "오늘극장", en: "DiaryFilm" },
        subtitle: { ko: "일기를 읽고 오늘 볼 영화를 고르는 웹 서비스", en: "A web app that picks films from a diary entry" },
        background: { ko: "개인 프로젝트입니다. 감정 한 단어로 추천하던 2025년 버전을 2026년 12월 무광고 웹으로 다시 만들었습니다. 일기 본문에서 상황과 취향을 읽어 영화 최대 3편과 한국 OTT를 추천합니다. 1인 제작자와 소규모 팀의 서비스를 다루는 마켓 검은망고에서 먼저 입점 안내를 받아, 개편판이 정식 공개됐습니다.", en: "In December 2026 I rebuilt this personal project, which picked films from a single mood word in 2025, as an ad-free web app. It reads a diary entry and suggests up to three films with their Korean streaming availability. Black Mango, a marketplace for services by solo makers and small teams, reached out with a listing invitation, and the rebuilt version is published there." },
        role: { ko: "일반 일기는 AI가 고른 작품을 TMDB와 한국 관람 등급으로 대조해 보여 줍니다. 피할 장면이 있거나 아이와 함께 볼 때는 검수한 180편을 먼저 거른 뒤 그 안에서 AI가 추천하게 만들었습니다. 무료 한도를 넘거나 오프라인이면 브라우저 엔진으로 이어지며 테스트 159건과 교차 검증 176건으로 확인했습니다.", en: "For ordinary entries, the app checks AI picks against TMDB and Korean ratings before showing them. When there are scenes to avoid or a child is watching, it first filters 180 reviewed films and the AI picks from those. Past the free quota or offline, a browser engine takes over. I verified it with 159 tests and 176 cross-checks." },
        tech: ["React", "Cloudflare Pages Functions", "Workers AI", "TMDB"],
        printShot: "/today-theater-print.jpg",
        printShotAlt: { ko: "예시 일기를 적어 둔 오늘극장 첫 화면과 오늘의 상영작 고르기 버튼", en: "DiaryFilm home screen with a sample diary entry and the button that picks today's films" },
        links: [{ href: "https://diaryfilm.pages.dev", label: { ko: "웹에서 보기", en: "Open the web app" } }, { href: "https://www.mangomarket.ai.kr/service/oneultheater", label: { ko: "검은망고 보기", en: "View on Black Mango" } }, { href: "https://github.com/jgjoe/movie-diary#readme", label: "GitHub" }],
      },
    ],
  },
  credentials: {
    eyebrow: { ko: "CREDENTIALS", en: "CREDENTIALS" }, title: { ko: "학력과 자격, 연구 및 수상", en: "Education, certifications, research & awards" }, skillsTitle: { ko: "핵심 기술", en: "Core stack" },
    groups: [
      { title: { ko: "학력", en: "Education" }, items: [{ ko: "경기대학교 컴퓨터공학부 졸업", en: "B.S. in Computer Engineering, Kyonggi University" }, { ko: "2020.03~2026.02 / 학점 4.04/4.5", en: "Mar 2020 - Feb 2026 / GPA 4.04/4.5" }] },
      { title: { ko: "자격증", en: "Certificates" }, items: [{ ko: "정보처리기사", en: "Engineer Information Processing" }, "SQLD", "ADsP", "CSTS Foundation Level"] },
      { title: { ko: "어학", en: "Language" }, items: ["OPIc IH"] },
      { title: { ko: "연구와 수상", en: "Research & awards" }, items: [{ ko: "한국정보기술학회 논문 2편 공저", en: "Co-author of 2 KIIT conference papers" }, { ko: "2025 산학협력 캡스톤디자인 경진대회 심화캡스톤디자인 부문 은상", en: "2025 Industry-Academia Capstone Design Competition, Advanced Division Silver Prize" }, { ko: "2024 한국정보기술학회 대학생 논문경진대회 우수논문상", en: "2024 KIIT Student Paper Competition, Outstanding Paper Award" }] },
    ],
  },
  openSource: {
    anchor: "logfire-auth-case",
    sectionTitle: { ko: "오픈소스 기여", en: "Open-source contributions" },
    title: { ko: "logfire #2260: 자체 서버로 인증", en: "logfire #2260: authenticate with a self-hosted server" },
    problem: { ko: "자체 호스팅 서버 주소를 환경변수에 설정해도 명령줄 인증은 지역을 다시 물었습니다.", en: "The CLI asked users to choose a region even when a self-hosted server URL was already set in the environment." },
    code: "return os.environ.get('LOGFIRE_BASE_URL') or None",
    change: { ko: "서버 주소 선택 함수에 한 줄을 추가하고 회귀 테스트와 사용 문서를 작성했습니다.", en: "I added one line to the server URL selection function and wrote regression tests and usage docs." },
    checks: [
      { ko: "요청 기록을 대조해 설정한 주소로 인증 요청이 가는 것을 확인했습니다.", en: "I checked the request history and confirmed that authentication went to the configured server." },
      { ko: "주소나 지역 옵션을 직접 지정하면 환경변수보다 우선 적용됐습니다.", en: "An explicit URL or region option took precedence over the environment variable." },
      { ko: "환경변수가 없거나 비어 있을 때는 기존처럼 지역 선택으로 넘어갔습니다.", en: "With the variable unset or empty, the CLI still asked for a region." },
    ],
    merge: { ko: "관리자 Kludex가 최종 테스트를 정리했고, alexmojaki가 2026년 10월 8일 업스트림에 병합했습니다.", en: "Maintainer Kludex did the final test cleanup, and alexmojaki merged the PR upstream on October 8, 2026." },
    links: [
      { href: "https://github.com/pydantic/logfire/pull/2260/commits/e13564cbf7b29da3ee5fde5a73fbc5fbf8ced3d5", label: { ko: "본인 변경과 테스트", en: "My change and tests" } },
      { href: "https://github.com/pydantic/logfire/pull/2260", label: { ko: "병합 PR #2260", en: "Merged PR #2260" } },
    ],
    related: { href: "https://github.com/pydantic/logfire/pull/2989", label: { ko: "별도 기여: urllib3 요청 계측을 구현했고(PR #2426), 관리자가 원본 저장소 브랜치에 다시 만들어 #2989로 병합", en: "Separate contribution: I implemented urllib3 request instrumentation (PR #2426); a maintainer recreated it on an upstream branch and merged it as #2989" } },
  },
  skills: [
    { title: { ko: "언어와 개발", en: "Languages & Development" }, items: ["Java", "Kotlin", "Python", "SQL", "Spring Boot", "MyBatis", "FastAPI", "Android (Jetpack Compose)"] },
    { title: { ko: "데이터", en: "Data" }, items: ["Oracle", "MongoDB", "PostgreSQL / pgvector", "DuckDB", "Apache Airflow", "BigQuery"] },
    { title: { ko: "AI 응용", en: "AI Applications" }, items: ["RAG", "MCP"] },
    { title: { ko: "배포", en: "Delivery" }, items: ["Docker", { ko: "Linux (Ubuntu VM 운영과 복구)", en: "Linux (Ubuntu VM ops & recovery)" }, { ko: "Kubernetes (로컬 kind 실습)", en: "Kubernetes (local kind lab)" }, "GitHub Actions", "Google Cloud Run"] },
  ],
  contact: { eyebrow: { ko: "LET'S TALK", en: "LET'S TALK" }, title: { ko: "연락 주세요", en: "Get in touch" }, copy: { ko: "프로젝트나 포지션 제안은 이메일로 연락해 주세요.", en: "Please email me about projects or positions." }, email: "jigwan.joe@gmail.com", github: "https://github.com/jgjoe" },
};
