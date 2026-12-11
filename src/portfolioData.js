export const pick = (value, lang) => value && typeof value === "object" && !Array.isArray(value) && ("ko" in value || "en" in value) ? value[lang] ?? value.ko : value;

export const portfolio = {
  name: { ko: "조지관", en: "Jigwan Joe" },
  siteTitle: { ko: "조지관 | IT 운영·개발·AI 응용 포트폴리오", en: "Jigwan Joe | IT Operations, Development & AI Applications Portfolio" },
  description: { ko: "IT 운영과 개발, AI 응용 신입으로 지원하는 조지관입니다. 주문 조회 인덱스 비교, 공공자전거 데이터 재처리 검증, AI 답변 재시험, 로컬 Kubernetes 배포 복구를 정리했습니다.", en: "Jigwan Joe, a new graduate applying for IT operations, development, and AI application roles. Covers an order-query index comparison, reprocessing checks on public bike data, retesting AI answers on the same questions, and failed-rollout recovery on local Kubernetes." },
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
    summary: { ko: "주문 조회에 쓸 인덱스는 실행계획을 비교해 골랐고, AI 답변은 같은 질문으로 다시 시험한 결과를 확인했습니다. 공공자전거 데이터는 실패한 달만 다시 돌렸을 때도 기존 결과가 그대로 남았습니다.", en: "I chose the index for order queries by comparing execution plans, and reviewed the results when AI answers were retested on the same questions. When the public-bike data was rerun for only the failed months, the existing results stayed intact." },
    openSource: { ko: "오픈소스 인증 설정 수정과 병합 사례", en: "Open source: authentication fix and merge" },
  },
  proof: {
    "title": {
      "ko": "핵심 역량",
      "en": "Core strengths"
    },
    items: [
      { label: { ko: "주문 조회 인덱스 비교", en: "Order-query index comparison" }, target: "project-build-health" },
      { label: { ko: "공공자전거 월별 재처리·건수 대조", en: "Monthly reprocessing and count checks" }, target: "project-seoul-bike" },
      { label: { ko: "AI 답변 고정 질문 재시험", en: "AI answers retested on fixed questions" }, target: "project-traceverity" },
      { label: { ko: "로컬 Kubernetes 배포 실패 복구", en: "Local Kubernetes rollout recovery" }, target: "project-kubernetes" },
      { label: { ko: "AI 검색 평가와 채택", en: "AI search evaluation and adoption" }, target: "project-benefit-compass" },
      { label: { ko: "병합된 오픈소스 기여", en: "Merged open-source contribution" }, target: "logfire-auth-case" },
    ],
  },
  printSummary: {
    skills: ["Java", "Spring Boot", "Oracle", "SQL", "Python", "DuckDB", "Apache Airflow", "BigQuery", "RAG · pgvector", "MCP", "Kubernetes (kind)", "Docker", "Kotlin", "Android (Jetpack Compose)", "MongoDB"],
    cards: [
      {
        title: { ko: "조회 인덱스는 실행계획으로 고릅니다", en: "Choose query indexes from execution plans" },
        copy: { ko: "로컬 Oracle의 생성 주문 60만 건에서 인덱스를 비교해, 주문 상세 조회의 논리 읽기를 6,285블록에서 14블록으로 줄였습니다.", en: "On 600,000 generated orders in local Oracle I compared indexes and cut logical reads for order-detail queries from 6,285 to 14 blocks." },
        targets: ["project-build-health"]
      },
      {
        title: { ko: "실패한 작업은 복구 뒤 결과를 대조합니다", en: "Check results after recovering failed work" },
        copy: { ko: "공공자전거 데이터는 실패한 달만 다시 처리해 기존 결과가 유지되는지 보고, 78개월 건수를 로컬에서 원본과 대조했습니다. Kubernetes 실습(로컬)에서는 실패한 배포를 되돌리고 HTTP 응답을 확인했습니다.", en: "For the Seoul bike data I reran only failed months, checked that existing results held, and reconciled 78 months of counts against the source locally. In the local Kubernetes lab I rolled back a failed deployment and checked the HTTP response." },
        targets: ["project-seoul-bike", "project-kubernetes"]
      },
      {
        title: { ko: "AI 개선안은 평가로 고릅니다", en: "Evaluate AI changes before adoption" },
        copy: { ko: "고정 질문으로 업무 분석과 정책 검색 AI를 시험한 결과를 보고, 나아진 변경을 골랐습니다.", en: "I reviewed results from fixed-question tests of a business analytics tool and a policy search service, then adopted the changes that improved them." },
        targets: ["project-traceverity", "project-benefit-compass"]
      },
      {
        title: { ko: "출시 후 사용자 관찰로 개선합니다", en: "Release and improve with users" },
        copy: { ko: "사용자 4명의 관찰로 입력과 복구를 고치고, 불편을 겪은 2명에게 수정한 흐름을 확인받았습니다.", en: "I improved entry and restore flows after watching four people use the app and retested with the two affected users." },
        targets: ["project-today-fresh"]
      },
      {
        title: { ko: "AI 에이전트는 역할과 검토를 나눠 씁니다", en: "Split AI agent work into roles and reviews" },
        copy: { ko: "작업을 역할로 나누고, 다른 회사 모델이 읽기 전용으로 교차 검토하게 하고, 배포·공개는 제가 승인합니다.", en: "I split agent work into roles, have a model from another provider review changes read-only, and approve deployments and publication myself." },
        targets: ["project-ai-workflow"]
      }
    ]
  },
  projects: {
    title: { ko: "대표 프로젝트", en: "Selected projects" },
    featured: [
      {
        "anchor": "project-build-health",
        "architectureInDetails": false,
        role: { ko: "실행계획을 비교해 고른 인덱스로 주문 상세 조회의 논리 읽기를 6,285블록에서 14블록으로 줄였습니다. 로컬 Oracle에서 생성 주문 60만 건으로 시험했습니다.", en: "I selected an index from execution plans that cut order-detail logical reads from 6,285 to 14 blocks, tested locally on Oracle with 600,000 generated orders." },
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
            copy: { ko: "인덱스를 추가한 뒤에도 주문이 1만 건인 회원의 첫 페이지 조회는 전체 주문 테이블을 읽었습니다. 후속 쿼리 개선 계획을 채택했습니다(SQL 수정과 측정은 AI 에이전트 활용). 같은 인덱스와 로컬 Oracle의 생성 주문 60만 건에서 해당 회원의 첫 10건으로 결과를 비교했습니다.", en: "Even after adding the indexes, the first-page query for a user with 10,000 orders still scanned the full orders table. I adopted the follow-up query plan (using an AI agent for the SQL changes and measurements). With the same indexes and 600,000 generated orders on local Oracle, I compared results on that user's first 10 orders." },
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
        role: { ko: "원천 변경과 품질 검사 기준을 정했습니다. 실패한 달만 다시 처리해도 기존 정상 결과가 유지되는지 확인했고, 78개월 약 2억 4천만 건의 정상 기록과 격리 기록의 합이 원본과 일치하는지 로컬에서 대조했습니다.", en: "I set rules for source changes and quality checks. I confirmed that rerunning only the failed months kept existing validated results, and reconciled accepted plus quarantined counts against about 240 million source records across 78 months locally." },
        subtitle: { ko: "대여 기록 정제와 월별 재처리 파이프라인", en: "Rental data cleaning and monthly reprocessing pipeline" },
        background: { ko: "이미 공개된 대여 파일도 수정되므로, 어떤 원본에서 결과가 나왔는지 추적하고 바뀐 달만 다시 처리할 필요가 있었습니다.", en: "Published rental files can change, so I needed to track which source produced each result and reprocess only the months that changed." },
        tech: ["Python", "DuckDB", "Parquet", "SQL", "Apache Airflow", "Google Cloud Storage", "BigQuery"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "파일 버전과 SHA-256을 기록해 압축 파일이 바뀌어도 실제 내용이 달라진 달만 골랐습니다.", en: "I used file versions and SHA-256 hashes to identify only the months whose contents changed, even within an archive." },
            { ko: "같은 대여로 묶인 기록이 충돌하면 묶음 전체를 격리하고, 검사한 결과만 분석에 쓰도록 했습니다.", en: "I quarantined entire groups of conflicting rental records and published only validated results for analysis." },
          ] },
          { label: "projectRecovery", copy: { ko: "실제 실패 후 문제가 난 달만 다시 처리해 기존 정상 결과가 유지되는지 확인했습니다. 대표 2개월은 Google Cloud Storage에 보관하고 BigQuery의 건수와 집계를 로컬 결과와 대조했습니다.", en: "After real failures, I reran only the affected months and checked that validated results stayed intact. For two representative months, I stored outputs in Google Cloud Storage and matched BigQuery counts and aggregates against local results." } },
          { label: "projectLearning", copy: { ko: "복구 절차는 실제 실패 상황에서도 작동하는지 확인해야 한다는 점을 배웠습니다.", en: "I learned that a recovery procedure needs to be tested against a real failure." } },
        ],
        evidenceNotes: [
          { label: { ko: "전 기간 건수 검증", en: "Full-period count check" }, copy: { ko: "2020-01~2026-06의 78개월에서 정상 241,320,806 + 격리 29,666 = 원본 241,350,472행을 확인했습니다. 격리한 행은 분석에 쓰지 않았습니다.", en: "For January 2020 through June 2026: 241,320,806 accepted + 29,666 quarantined = 241,350,472 source rows. Quarantined rows were excluded from analysis." } },
          { label: { ko: "재처리 기준", en: "Reprocessing rule" }, copy: { ko: "원천 파일의 버전과 SHA-256을 기록해 변경된 월만 다시 처리하도록 구성했습니다.", en: "Source versions and SHA-256 hashes identify changed months so only affected periods are rebuilt." } },        ],
        links: [{ href: "https://github.com/jgjoe/seoul-bike-data-pipeline", label: "GitHub" }, { href: "https://github.com/jgjoe/seoul-bike-data-pipeline/blob/main/docs/production-validation.md", doc: true, label: { ko: "실데이터 규모 검증", en: "Real-data scale validation" } }, { href: "https://github.com/jgjoe/seoul-bike-data-pipeline/blob/main/docs/prd-v1.0-final.md", doc: true, label: { ko: "설계 기준 문서", en: "Design specification" } }],
        media: {
          type: "data-flow",
          label: { ko: "서울 공공자전거 데이터 신뢰성 흐름", en: "Seoul Public Bike data reliability flow" },
          sources: [{ ko: "대여이력 원천", en: "Rental history" }, { ko: "대여소 정보", en: "Station data" }],
          steps: [
            { name: { ko: "원천 보관", en: "Raw source" }, copy: { ko: "파일 버전과 SHA-256 기록", en: "file version and SHA-256" } },
            { name: { ko: "정리와 품질 검사", en: "Clean & quality check" }, copy: { ko: "문제 행과 충돌 묶음 격리", en: "quarantine invalid rows and conflicting groups" } },
            { name: { ko: "신뢰 데이터 저장", en: "Trusted warehouse" }, copy: { ko: "분석 가능한 데이터만 저장", en: "store validated analytical data" } },
            { name: { ko: "분석용 집계", en: "Analytical marts" }, copy: { ko: "이동 구간, 대여소 일별, 품질", en: "origin-to-destination trips, station/day, quality" } },
          ],
          callouts: [
            { value: "SHA-256", label: { ko: "원천 변경 추적", en: "source change tracking" } },
            { value: { ko: "검증된 버전만", en: "Validated only" }, label: { ko: "분석 데이터로 전달", en: "published for analysis" } },
            { value: "Airflow", label: { ko: "과거 기간 재처리와 재시도 자동화", en: "backfill and retry automation" } },
          ],
          caption: { ko: "원천 버전과 품질 검사를 기준으로 검증된 데이터만 신뢰 데이터와 분석용 집계로 전달합니다.", en: "Source versions and quality checks gate what moves into trusted data and analytical marts." },
        },
      },
      {
        anchor: "project-traceverity", title: "TraceVerity", subtitle: { ko: "업무 로그 분석 도구와 AI 답변 검증", en: "Business-log analytics and AI answer verification" }, type: [{ ko: "개인", en: "Personal" }, { ko: "프로세스 분석", en: "Process analytics" }], period: { ko: "2026.09~2026.10", en: "2026.09 — 2026.10" },
        role: { ko: "웹과 AI가 같은 숫자로 답하도록 공통 계산 규칙을 정했습니다. 고정 질문 12개로 AI 답변을 시험한 결과를 확인했고, 실제 업무 로그 두 종의 지표는 독립 계산과 대조해 불일치가 없었습니다.", en: "I set the shared calculation rules so the web and the AI give the same numbers, and reviewed the results of testing the AI's answers on 12 fixed questions. Metrics on two real business logs matched independent calculations with no mismatches." },
        background: { ko: "업무 로그를 분석할 때 웹 화면과 AI가 같은 질문에 서로 다른 숫자를 내놓지 않게 하고자 했습니다.", en: "I wanted the web dashboard and the AI to agree on the numbers when answering questions about the same business logs." },
        tech: ["Python", "DuckDB", "FastAPI", "React", "Power BI", "MCP", "PM4Py"],
        detailLabel: { ko: "판단과 근거 보기: AI 답변 평가와 불러오기 성능", en: "See decisions and evidence: AI answer evaluation and import speed" },
        details: [
          { label: "projectProcess", steps: [
            { ko: "웹과 AI가 공통 계산 엔진의 결과만 읽도록 정했습니다. PM4Py로 업무 단계와 소요 시간, 재작업의 정의를 맞춘 뒤 대조했습니다.", en: "I required the web and AI to read from one calculation engine. I aligned the definitions for workflow steps, durations, and rework before cross-checking them with PM4Py." },
            { ko: "AI는 읽기 전용 조회로 제한하고, 고정 질문 12개를 연결 방식별로 3회씩 반복했습니다. 도구 안내를 고친 뒤 수치와 근거 기록 번호가 맞는 구조화 답변은 직접 연결 24/36에서 35/36, MCP 연결 24/36에서 36/36으로 늘었습니다.", en: "I kept AI lookups read-only and tested 12 fixed questions three times per route. With revised guidance, structured answers with the correct figures and evidence IDs improved from 24/36 to 35/36 on the direct route and from 24/36 to 36/36 via MCP." },
          ] },
          { label: "projectRecovery", copy: { ko: "가장 느렸던 불러오기에서 중복 읽기와 시각 변환을 줄인 수정안을 채택했습니다. 같은 PC의 200만 이벤트 실험 로그에서 불러오기 중앙값이 24.1초에서 14.8초로 줄었고, 실제 로그 두 종과 실험 로그의 분석 결과는 전후 일치했습니다.", en: "Import was the bottleneck. I adopted a change that reduced repeated reads and timestamp conversions. On the same PC with two million synthetic events, median import time fell from 24.1 to 14.8 seconds, while analysis outputs matched on both real logs and the synthetic logs." } },
          { label: "projectLearning", copy: { ko: "가장 느릴 것으로 예상한 단계는 집계였지만, 측정 결과로는 불러오기가 가장 느렸습니다. 무엇을 고칠지는 예상이 아니라 측정으로 정해야 한다는 점을 배웠습니다.", en: "I expected aggregation to be the slowest step, but measurement showed that importing was. I learned to decide what to optimize from measurements, not expectations." } },
        ],
        evidenceNotes: [
          { label: { ko: "분석 결과", en: "Analysis finding" }, copy: { ko: "Help Desk 로그에서 상위 3개 활동이 재작업 이벤트 1,905개 중 1,632개인 85.67%를 차지했습니다. 기록상 소요 시간이 긴 경로도 찾아 추가 확인할 업무 가설을 정리했습니다.", en: "Three activities accounted for 1,632 of 1,905 rework events (85.67%) in the Help Desk log. I also identified paths associated with longer recorded case durations and documented hypotheses for further investigation." } },
          { label: { ko: "회귀 시험", en: "Regression tests" }, copy: { ko: "원본 로그와 평가용 라이브러리를 갖춘 환경에서 회귀 시험 235건, 웹 빌드, 브라우저 시험 2건을 통과했습니다.", en: "With the original datasets and evaluation dependencies, all 235 regression tests, the web build, and both browser tests passed." } },
        ],
        architecture: {
          variant: "hub",
          title: { ko: "하나의 공통 계산 기준", en: "One shared calculation path" },
          sources: ["BPI Challenge 2012 XES", "Help Desk CSV", { ko: "로컬 CSV/XES 가져오기", en: "Local CSV/XES import" }],
          hub: { name: { ko: "Python / DuckDB 계산 엔진", en: "Python / DuckDB engine" }, copy: { ko: "핵심 프로세스 지표를 한 곳에서 계산", en: "calculates core process metrics once" } },
          spokes: [
            { name: { ko: "브라우저 가져오기", en: "Browser import" }, copy: { ko: "필드 매핑과 형식 검증", en: "field mapping and validation" } },
            { name: "FastAPI / React", copy: { ko: "같은 결과를 웹에 표시", en: "shows the same results on the web" } },
            { name: "Agent / MCP", copy: { ko: "검증된 분석 결과만 사용", en: "uses validated analysis results" } },
            { name: "BPIC12 Power BI", copy: { ko: "별도 분석 화면", en: "separate analysis view" } },
          ],
          note: { ko: "CSV와 XES 업무 로그를 가져와 필드를 연결하고 형식을 검사한 뒤 분석합니다.", en: "Import CSV or XES business logs, map fields, and validate their format before analysis." },
        },
        links: [{ href: "https://github.com/jgjoe/traceverity", label: "GitHub" }, { href: "https://github.com/jgjoe/traceverity/blob/main/evidence/public-verification-summary.json", doc: true, label: { ko: "검증 요약", en: "Verification summary" } }, { href: "https://github.com/jgjoe/traceverity/blob/main/docs/ARCHITECTURE.md", doc: true, label: { ko: "아키텍처", en: "Architecture" } }, { href: "https://github.com/jgjoe/traceverity/blob/main/docs/REPRODUCTION.md", doc: true, label: { ko: "재현 가이드", en: "Reproduction guide" } }, { href: "https://github.com/jgjoe/traceverity/blob/ecb7504/docs/V2-VERIFICATION.md", doc: true, label: { ko: "지표와 AI 검증", en: "Metrics & AI verification" } }, { href: "https://github.com/jgjoe/traceverity/blob/ecb7504/docs/HELPDESK-ANALYSIS.md", doc: true, label: { ko: "분석 리포트", en: "Analysis report" } }, { href: "https://github.com/jgjoe/traceverity/pull/4", doc: true, label: { ko: "성능 검증 PR #4", en: "Performance PR #4" } }, { href: "https://github.com/jgjoe/traceverity/blob/98c78981c2d22e49e7fbe3e9fc82646bb0a811a1/evidence/performance/README.md", doc: true, label: { ko: "성능 측정", en: "Performance measurements" } }],
        media: { type: "browser-gallery", host: "TraceVerity / local", label: { ko: "TraceVerity 대표 화면 선택", en: "Choose a TraceVerity view" }, images: [
          { src: "/traceverity-summary.jpg", tab: { ko: "핵심 지표", en: "Core metrics" }, alt: { ko: "TraceVerity BPI Challenge 2012 데이터의 핵심 분석 지표", en: "TraceVerity core metrics for BPI Challenge 2012" }, caption: { ko: "BPI Challenge 2012의 COMPLETE 관점에서 건수, 소요 시간과 재작업을 계산한 실제 로컬 화면입니다.", en: "Local analysis of BPI Challenge 2012 in the COMPLETE perspective: counts, cycle times, and rework." } },
          { src: "/traceverity-variants.jpg", tab: { ko: "프로세스 흐름", en: "Process flow" }, alt: { ko: "TraceVerity 주요 업무 흐름별 건수와 비율", en: "TraceVerity case counts and shares by process variant" }, caption: { ko: "같은 데이터에서 업무 단계의 순서별 건수와 비율을 비교합니다.", en: "Compare case counts and shares for different activity sequences in the same dataset." } },
          { src: "/traceverity-activity.jpg", tab: { ko: "활동 / 재작업", en: "Activity & rework" }, alt: { ko: "TraceVerity 활동별 이벤트, 케이스와 재작업 건수", en: "TraceVerity event, case, and rework counts by activity" }, caption: { ko: "활동별 발생 건수와 재작업 건수를 분리해 확인합니다.", en: "View event counts and rework counts separately for each activity." } },
        ] },
      },
      {
        anchor: "project-benefit-compass", title: { ko: "혜택나침반", en: "BenefitCompass" }, type: [{ ko: "개인", en: "Personal" }, { ko: "RAG 시스템", en: "RAG system" }], period: { ko: "2026.06~2026.09", en: "2026.06 — 2026.09" },
        role: { ko: "두 출처의 검색 결과를 비교해 키워드 보정을 채택했습니다. 고정 문항에서 상위 10개 안 정답 포함률은 온통청년 60문항 46.7%→51.7%, 정부24 21문항 61.9%→76.2%로 올랐습니다.", en: "I chose keyword boosting after comparing both sources. On fixed questions, top-10 recall rose from 46.7% to 51.7% for Youth Policy (60 questions) and from 61.9% to 76.2% for Gov24 (21 questions)." },
        subtitle: { ko: "정부 정책 통합 검색과 질의응답 서비스", en: "Unified government policy search and Q&A" },
        background: { ko: "여러 공식 사이트를 따로 뒤지지 않고, 한 번의 질문으로 관련 지원 정책과 답변 근거를 함께 찾도록 만들고자 했습니다.", en: "I wanted a single question to surface relevant benefits and the official sources behind the answer, without searching several sites separately." },
        tech: ["Spring Boot", "FastAPI", "pgvector", "React", "E5", "Prometheus"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "공식 정책 13,589개를 한 검색 경로에 담고 검색된 정책만 근거로 답하도록 요구사항을 정했습니다.", en: "I set requirements for one search path across 13,589 official policies and answers grounded only in retrieved policies." },
            { ko: "공개 데모와 같은 검색 조건에서 출처별 고정 질문으로 후보를 비교했습니다.", en: "I compared candidates on fixed questions for each source under the same conditions as the public search service." },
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
            result: { ko: "검증 결과: 뜻 기반 검색에 어휘 보정을 더한 방식 유지", en: "Result: keep semantic search with a small keyword-match boost" },
            action: { ko: "키워드 보정 적용", en: "Apply keyword boosting" },
          },
          note: { ko: "같은 평가 문항으로 어휘 보정 전후와 리랭커 후보를 비교", en: "Lexical bias and reranker candidates compared on the same evaluation queries" },
        },
        links: [{ href: "https://jgjoe.github.io/benefit-compass", label: { ko: "데모 보기", en: "View demo" } }, { href: "https://github.com/jgjoe/benefit-compass", label: "GitHub" }, { href: "https://github.com/jgjoe/benefit-compass/tree/main/eval", doc: true, label: { ko: "평가셋과 측정 스크립트", en: "Evaluation set & scripts" } }, { href: "https://github.com/jgjoe/benefit-compass/blob/main/docs/operations/PRODUCTION_LAB_2_2026-07-21.md", doc: true, label: { ko: "운영 실험 기록", en: "Production lab record" } }, { href: "https://github.com/jgjoe/benefit-compass/blob/main/docs/operations/RUNBOOK.md", doc: true, label: { ko: "운영 런북", en: "Runbook" } }],
        media: { type: "browser-gallery", host: "jgjoe.github.io/benefit-compass", label: { ko: "혜택나침반 검색 화면 선택", en: "Choose a BenefitCompass search view" }, images: [
          { src: "/benefit-compass-answer.jpg", tab: { ko: "검색과 답변", en: "Query & answer" }, alt: { ko: "혜택나침반의 월세 지원 검색어와 답변", en: "BenefitCompass rental-support query and answer" }, caption: { ko: "배포된 서비스에 ‘월세 지원’을 검색한 화면입니다. (2026.10.15)", en: "A rental-support query on the deployed service, captured on Oct 15, 2026." } },
          { src: "/benefit-compass-source.jpg", tab: { ko: "답변의 근거", en: "Supporting source" }, alt: { ko: "혜택나침반 답변과 출처, 지원 조건, 공식 안내 링크", en: "BenefitCompass answer, source, eligibility details, and official link" }, caption: { ko: "답변 아래에서 정책의 출처, 지원 조건과 공식 안내 링크를 확인합니다.", en: "The policy card below the answer shows its source, eligibility details, and official link." } },
        ] },
      },
      {
        anchor: "project-today-fresh", title: { ko: "오늘도 신선", en: "Fridge D-Day" }, type: [{ ko: "학부 과제 후 개인", en: "Personal, started as coursework" }, { ko: "Android 공개 출시", en: "Android release" }], period: { ko: "2025.09~2026.10", en: "2025.09 — 2026.10" },
        role: { ko: "앱을 기획하고 출시 후보를 검증해 ONEstore와 Google Play에 출시했습니다. 사용자 4명의 관찰로 직접 입력과 소비 완료 복구 흐름을 고쳤습니다.", en: "I planned the app, tested release candidates, and shipped it on ONEstore and Google Play. Observing four users helped me fix manual entry and the flow for restoring consumed items." },
        subtitle: { ko: "식품 유통기한 관리 Android 앱", en: "Food expiry tracking Android app" },
        background: { ko: "유통기한을 일일이 입력하는 부담을 줄이고, 사진과 식품 기록은 기기 안에 두고자 시작했습니다.", en: "I started the app to make expiry dates easier to enter while keeping photos and food records on the device." },
        tech: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "ML Kit OCR", "MVVM"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "촬영으로 날짜 후보를 읽고 식품 기록은 기기에 저장하도록 구현안을 정했습니다.", en: "I chose on-device recognition to read candidate dates from photos and local storage for food records." },
            { ko: "Galaxy A32에서 백업과 복원, 위젯을 확인했고, 관찰에서 불편을 겪은 두 사용자에게 수정한 네 흐름을 다시 부탁해 여덟 번 모두 완료하는지 확인했습니다.", en: "I verified backup, restore, and widgets on a Galaxy A32. The two users who hit usability issues retried four corrected flows and completed all eight attempts." },
          ] },
          { label: "projectRecovery", copy: { ko: "날짜를 잘못 읽는 사례를 발견해 차기 배포를 보류했습니다. 저장 전 날짜를 확인하는 단계를 넣어 테스트로 검증한 뒤 ONEstore에 재출시했습니다.", en: "I held the next release after finding misread dates. I added a confirm-before-save step, verified it with tests, and re-released on ONEstore." } },
          { label: "projectLearning", copy: { ko: "앱은 출시로 끝나지 않았습니다. 실제 사용에서 드러난 불편을 고친 뒤 같은 흐름을 다시 확인하는 것까지 제품 개발이라는 점을 배웠습니다.", en: "Shipping was not the end. I learned that product development includes fixing issues found in real use and checking those same workflows again." } },
        ],
        evidenceNotes: [
          { label: { ko: "OCR 확인", en: "OCR check" }, copy: { ko: "서로 다른 한국 식품 라벨 55장으로 OCR 변경 전후를 비교해 인식 결과가 떨어지지 않았는지 확인했습니다.", en: "I compared OCR results before and after the change on the same 55 distinct Korean food labels to check for regressions." } },
          { label: { ko: "사용성 재확인", en: "Usability retest" }, copy: { ko: "초기 4명이 각 8과업을 수행한 32건의 관찰 뒤, 결함을 겪은 2명이 수정한 흐름 4개를 다시 수행했고 이 8건의 관찰에서 모두 과업을 완료했습니다.", en: "After 32 initial observations (4 users × 8 tasks), the 2 users who encountered defects retested the 4 corrected flows, and all 8 of those observations ended in completed tasks." } },
        ],
        links: [{ href: "https://m.onestore.co.kr/v2/ko-kr/app/0001003331", label: { ko: "ONEstore에서 보기", en: "View on ONEstore" } }, { href: "https://play.google.com/store/apps/details?id=app.fridgedday", label: { ko: "Google Play에서 보기", en: "View on Google Play" } }, { href: "https://github.com/jgjoe/fridge-d-day", label: "GitHub" }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/QA_RELEASE_RECORD.md", doc: true, label: { ko: "QA와 릴리스 기록", en: "QA & release record" } }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/docs/qa/OCR_BENCHMARK.md", doc: true, label: { ko: "OCR 벤치마크", en: "OCR benchmark" } }, { href: "https://github.com/jgjoe/fridge-d-day/blob/main/.github/workflows/android-ci.yml", doc: true, label: { ko: "CI 설정", en: "CI workflow" } }],
        media: { type: "gallery", inlineCount: 2, label: { ko: "오늘도 신선 대표 화면", en: "Fridge D-Day highlights" }, images: [
          { src: "/today-fresh-1.png", alt: { ko: "오늘도 신선 Today 화면", en: "Fridge D-Day Today screen" } },
          { src: "/today-fresh-2.png", alt: { ko: "오늘도 신선 Scan 화면", en: "Fridge D-Day Scan screen" } },
          { src: "/today-fresh-3.png", alt: { ko: "오늘도 신선 Record 화면", en: "Fridge D-Day Record screen" } },
        ] },
      },
      {
        anchor: "project-kubernetes", title: { ko: "Kubernetes 운영 실습", en: "Kubernetes Operations Lab" }, type: [{ ko: "개인", en: "Personal" }, { ko: "로컬 실습 / 배포 복구", en: "Local lab / rollout recovery" }], period: { ko: "2026.09", en: "2026.09" },
        subtitle: { ko: "로컬 kind 클러스터의 배포 실패 진단과 롤백", en: "Failed-rollout diagnosis and rollback on a local kind cluster" },
        background: { ko: "트래픽에서 제외되는 상황과 컨테이너가 재시작되는 상황, 그리고 실패한 배포를 되돌리는 과정을 로컬에서 직접 확인하려 했습니다.", en: "I wanted to see locally when Kubernetes removes an instance from traffic, when it restarts a container, and how a failed rollout is reversed." },
        role: { ko: "로컬 클러스터에서 실패한 배포를 진단하고 직전 정상 배포로 되돌려 실제 HTTP 응답까지 확인했습니다.", en: "On a local cluster, I diagnosed a failed rollout, restored the last healthy deployment, and verified the actual HTTP response." },
        tech: ["Kubernetes", "kind", "Docker", "Spring Boot"],
        details: [
          { label: "projectProcess", steps: [
            { ko: "kind에 Spring Boot를 배포하고 준비 상태 검사와 생존 검사를 각각 실패시켰습니다.", en: "I deployed Spring Boot on kind and triggered readiness and liveness probe failures separately." },
            { ko: "준비 상태 실패는 트래픽 제외, 생존 검사 실패는 컨테이너 재시작으로 이어지는 것을 관찰했습니다.", en: "I observed that readiness failures removed pods from traffic, while liveness failures restarted the container." },
          ] },
          { label: "projectRecovery", copy: { ko: "의도적으로 잘못 지정한 검사 경로가 HTTP 404를 내는 것을 이벤트와 로그로 확인했습니다. 직전 정상 배포로 되돌린 뒤 준비 상태와 서비스 응답을 재확인했습니다.", en: "Events and logs traced the deliberately failed rollout to a probe path returning HTTP 404. After rolling back, I checked readiness and the service response." } },
          { label: "projectLearning", copy: { ko: "배포 실패를 진단할 때 상태와 이벤트, 로그를 순서대로 보면 추측 대신 근거로 원인을 좁힐 수 있다는 점을 배웠습니다.", en: "I learned to narrow down the cause of a failed rollout by following status, events, and logs instead of guessing." } },
        ],
        evidenceTitle: { ko: "실행 범위와 복구 기록", en: "Scope and recovery record" },
        evidenceNotes: [
          { label: { ko: "실행한 시나리오", en: "Scenarios run" }, copy: { ko: "Pod 삭제 뒤 자동 재생성, 준비 상태·생존 검사 실패, 롤링 업데이트, 실패한 배포의 롤백, 복제본 2→4→2 조정을 모두 실행했습니다.", en: "I ran pod deletion with automatic recreation, readiness and liveness failures, a rolling update, a failed rollout with rollback, and scaling from 2 to 4 and back to 2 replicas." } },
          { label: { ko: "마친 상태", en: "End state" }, copy: { ko: "Spring 시험 8/8 통과, 최종 Deployment 2/2 Ready, 트래픽을 받는 엔드포인트 2개로 마쳤습니다.", en: "Spring tests passed 8/8, the final Deployment was 2/2 Ready, and two endpoints were receiving traffic." } },
          { label: { ko: "범위", en: "Scope" }, copy: { ko: "로컬 kind에서 한 학습 실습입니다. 배포 버전 v1~v3은 같은 이미지에 태그와 설정만 바꿔 롤아웃 동작을 확인한 것입니다.", en: "This was a learning lab on local kind. Versions v1 to v3 reuse one image with different tags and config to exercise rollout behavior." } },
        ],
        links: [{ href: "https://github.com/jgjoe/kubernetes-ops-lab", label: "GitHub" }, { href: "https://github.com/jgjoe/kubernetes-ops-lab/blob/main/docs/runbook.md", doc: true, label: { ko: "실습 실행과 복구 기록", en: "Lab and recovery runbook" } }],
        media: {
          type: "data-flow",
          label: { ko: "Kubernetes 배포 실패 복구 흐름", en: "Kubernetes rollout failure and recovery flow" },
          sources: [{ ko: "로컬 kind 클러스터", en: "Local kind cluster" }, "Spring Boot"],
          steps: [
            { name: { ko: "검사 실패 시험", en: "Probe failures" }, copy: { ko: "준비 상태·생존 검사를 각각 실패", en: "readiness and liveness, separately" } },
            { name: { ko: "동작 관찰", en: "Observe" }, copy: { ko: "트래픽 제외와 컨테이너 재시작 구분", en: "traffic removal vs container restart" } },
            { name: { ko: "실패한 배포 진단", en: "Diagnose rollout" }, copy: { ko: "상태·이벤트·로그에서 HTTP 404 확인", en: "status, events, logs show HTTP 404" } },
            { name: { ko: "롤백과 재확인", en: "Roll back & verify" }, copy: { ko: "정상 배포로 복귀, 응답 확인", en: "restore healthy revision, check response" } },
          ],
          caption: { ko: "모든 단계를 로컬 kind 클러스터에서 재현했습니다.", en: "Every step was reproduced on a local kind cluster." },
        },
      },
    ],
    posterOpen: { ko: "프로젝트 포스터 보기", en: "View project poster" },
    moreTitle: { ko: "추가 프로젝트", en: "Additional projects" },
    more: [
      {
        anchor: "project-gildong", title: { ko: "길동이", en: "GildongE" },
        subtitle: { ko: "AI 차량 어시스턴트의 차량 데이터 API", en: "Vehicle data APIs for an AI assistant" },
        background: { ko: "서로 다른 장치와 앱에서 나오는 데이터를 사용자와 차량 단위로 묶어 앱에 제공할 백엔드가 필요했습니다.", en: "The team needed a backend that grouped data from different devices and apps by user and vehicle and served it to the app." },
        tech: ["Java 17", "Spring Boot", "MongoDB", "Spring Data MongoDB", "Kakao OAuth API", "OpenAPI"],
        role: { ko: "6인 팀에서 차량 데이터 5개 도메인의 API와 MongoDB 모델을 만들었습니다. 팀은 캡스톤디자인 경진대회 심화 부문에서 은상을 받았습니다.", en: "In a six-person team I built APIs and MongoDB models for five vehicle data domains. The team won silver in the Advanced Division of the Capstone Design Competition." },
        details: [
          { label: "projectProcess", steps: [
            { ko: "장치마다 데이터 형태가 달라 문서 모델을 택하고 차량, 차종, 소모품, 주행 패턴, 사용자로 나눴습니다.", en: "I used document models for data with different shapes and split it into vehicles, vehicle models, consumables, driving patterns, and users." },
            { ko: "사용자별 주간 평균 집계와 카카오 사용자 조회·등록을 연결하고, 장치와 앱이 같은 규격을 쓰도록 OpenAPI 명세를 공유했습니다.", en: "I added weekly averages and Kakao user lookup and registration, then shared the OpenAPI specification with the device and app teams." },
            { ko: "팀 프로젝트와 별도로 서버가 앱에 알림을 보내도록 SSE 개인 확장을 구현했습니다.", en: "Separately from the team project, I built an individual SSE extension so the server could push alerts to the app." },
          ] },
          { label: "projectLearning", copy: { ko: "장치와 앱이 맞물리려면 저장 구조뿐 아니라 API 요청, 응답, 오류의 형식까지 팀과 공유해야 한다는 점을 배웠습니다.", en: "I learned that connecting devices and apps means sharing not just the data model, but also the API request, response, and error formats." } },
        ],
        links: [{ href: "https://github.com/jgjoe/gildonge-backend", label: { ko: "GitHub (백엔드)", en: "GitHub (backend)" } }, { href: "https://github.com/jgjoe/gildonge-alert", label: { ko: "GitHub (개인 확장)", en: "GitHub (individual extension)" } }],
        media: { src: "/gildongE_poster.jpg", alt: { ko: "길동이 프로젝트 포스터", en: "GildongE project poster" } },
      },
      {
        anchor: "project-ssodam", title: { ko: "쓰담", en: "SSeudam" },
        subtitle: { ko: "쓰레기 줍기를 유도하는 대화형 로봇", en: "Interactive robot that encourages litter pickup" },
        background: { ko: "좁은 보도에서는 자동 청소만으로 대응하기 어려워, 사람이 직접 쓰레기를 줍도록 돕는 로봇을 만들고자 했습니다.", en: "Automated cleaning had limits on narrow sidewalks, so the team set out to build a robot that encouraged people to pick up litter themselves." },
        role: { ko: "11인 팀에서 객체 탐지와 로봇 연동을 맡았습니다. 공동 논문은 대학생 논문경진대회 우수논문상을 받았습니다.", en: "I handled object detection and robot integration in an 11-person team. Our paper won an Outstanding Paper Award at a student competition." },
        details: [
          { label: "projectProcess", steps: [
            { ko: "공개 자료 TACO로 큰 분류를 잡고 국내 생활폐기물 자료 일부로 보완하자고 제안했습니다.", en: "I proposed using TACO for broad litter categories and supplementing it with Korean household-waste examples." },
            { ko: "팀원과 정확도 및 일정을 검토해 합의하고, 선택한 자료로 객체 탐지 모델을 학습했습니다.", en: "We weighed accuracy and schedule together, agreed on the datasets, and trained the detection model." },
          ] },
          { label: "projectRecovery", copy: { ko: "자료 확보에 막혀 있던 인식 파트를 다시 진행해 로봇과 태블릿에 연동했고, 시연에서 대상 물건을 분류했습니다.", en: "The data collection bottleneck had blocked integration. With the combined data, I connected detection to the robot and tablet and demonstrated object classification." } },
          { label: "projectLearning", copy: { ko: "맡은 인식 기능만 완성하는 것보다 주행 파트도 쓸 수 있는 대안을 내고, 정확도와 일정에 대한 우려를 함께 풀어야 한다는 점을 배웠습니다.", en: "I learned to propose an option the robot team could actually integrate and work through accuracy and scheduling concerns together." } },
        ],
        tech: ["YOLOv8", "Android", "OpenCV"],
        media: { src: "/ssodam_poster.jpg", alt: { ko: "쓰담 프로젝트 포스터", en: "SSeudam project poster" } },
      },
      {
        anchor: "project-movie-diary", title: "Movie Diary",
        subtitle: { ko: "일기 속 감정으로 영화를 추천하는 서비스", en: "Film recommendations from the mood of a diary entry" },
        background: { ko: "영화만 추천하는 대신, 일기에 적은 감정으로 영화를 찾고 이전 추천을 돌아볼 수 있게 하고자 했습니다.", en: "I wanted the service to do more than pick a film: use the mood in a diary entry and let people revisit past recommendations." },
        role: { ko: "일기의 감정 분석과 영화 조회를 연결해 공개 데모로 배포했습니다.", en: "I connected diary mood analysis to film lookup and shipped a public demo." },
        details: [
          { label: "projectProcess", steps: [
            { ko: "Gemini로 일기에서 감정을 파악하고 TMDB에서 그 감정에 맞는 영화를 찾았습니다. 추천 이력은 브라우저에 남겼습니다.", en: "Gemini identified the mood and TMDB supplied matching films. Recommendation history stayed in the browser." },
            { ko: "백엔드를 Cloud Run에 배포하고 GitHub Actions로 프론트엔드 배포를 자동화했습니다.", en: "I deployed the backend on Cloud Run and automated frontend deployment with GitHub Actions." },
          ] },
          { label: "projectLearning", copy: { ko: "혜택나침반과 Movie Diary를 공개 데모로 배포하며, 기능 구현만큼 배포가 안전한지와 어떤 정보를 서버에만 둬야 하는지 확인하는 일이 중요하다는 점을 배웠습니다. Movie Diary에서는 API 키를 서버 환경변수에 뒀습니다.", en: "Deploying BenefitCompass and Movie Diary as public demos taught me that getting the features to work is only part of the job. I also need to verify that the deployment is safe and check what information should stay on the server. In Movie Diary, I kept the API keys in server-side environment variables." } },
        ],
        tech: ["React", "FastAPI", "Cloud Run"],
        links: [{ href: "https://github.com/jgjoe/movie-diary#readme", label: "GitHub" }],
      },
      {
        anchor: "project-ai-workflow", title: { ko: "AI 작업 환경 설계", en: "AI Agent Workflow Design" },
        subtitle: { ko: "역할별 모델 배치, 교차 검토, 승인 게이트", en: "Role-based models, cross-provider review, and approval gates" },
        background: { ko: "개인 프로젝트를 AI 코딩 에이전트로 진행하면서, 한 모델이 구현과 검토를 함께 맡으면 자기 실수를 놓치기 쉽고 push나 배포처럼 되돌리기 어려운 작업에는 확인 단계가 필요했습니다.", en: "Building personal projects with AI coding agents, I saw that one model reviewing its own work misses its own mistakes, and that hard-to-reverse steps such as pushes and deployments needed a checkpoint." },
        role: { ko: "역할 분할과 모델 배치, 검토와 승인 규칙을 설계했고, 그 기준으로 각 작업의 결과를 확인해 채택했습니다. 설정 문서와 스크립트 작성은 AI 에이전트가 맡았습니다.", en: "I designed the role split, model assignments, and review and approval rules, and used them to check and adopt each result. AI agents wrote the configuration documents and scripts." },
        details: [
          { label: "projectProcess", steps: [
            { ko: "판단과 위임을 맡는 리드, 구현 작업자, 한 번 실패한 일과 보안 변경을 맡는 작업자, 화면 작업자, 검토자로 역할을 나누고 역할마다 다른 모델을 배치했습니다.", en: "I split the work into a lead for decisions and delegation, an implementer, an escalation worker for failed attempts and security changes, a UI worker, and a reviewer, each on a different model." },
            { ko: "여러 모듈이나 규칙, 보안에 걸친 변경은 작성한 모델과 다른 회사의 모델이 수정 권한 없이 검토합니다. 작업자는 실행한 검증 출력과 커밋 SHA로 보고합니다.", en: "Changes that span modules, rules, or security are reviewed read-only by a model from a different provider. Workers report with their verification output and a commit SHA." },
            { ko: "push, 배포, 외부 공개, 계정 작업은 제가 승인한 뒤에만 진행하고, 되돌리기 어려운 git 명령은 훅이 막도록 했습니다.", en: "Pushes, deployments, publication, and account actions wait for my approval, and a hook blocks destructive git commands." },
          ] },
          { label: "projectLearning", copy: { ko: "AI가 빠르게 만들수록 무엇을 채택하고 내보낼지 정하는 기준과 검토 단계가 결과의 품질을 정한다는 점을 배웠습니다.", en: "I learned that the faster AI builds, the more the adoption criteria and review steps determine the quality of the result." } },
        ],
        tech: ["AI coding agents", "Multi-model routing", "Agent safety hooks"],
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
    related: { href: "https://github.com/pydantic/logfire/pull/2989", label: { ko: "별도 기여: urllib3 요청 계측을 구현했고(PR #2426), 관리자가 이를 원본 저장소 브랜치로 다시 만들어 #2989로 병합", en: "Separate contribution: I implemented urllib3 request instrumentation (PR #2426); a maintainer recreated it on an upstream branch and merged it as #2989" } },
  },
  skills: [
    { title: { ko: "언어와 애플리케이션 개발", en: "Languages & Application Development" }, items: ["Java", "Kotlin", "Python", "TypeScript", "SQL", "Spring Boot", "MyBatis", "FastAPI", "REST API", "OpenAPI", "Android (Jetpack Compose)"] },
    { title: { ko: "데이터 시스템", en: "Data & Systems" }, items: ["Oracle", "PostgreSQL / pgvector", "MySQL", "MongoDB", "DuckDB", "Parquet", "Apache Airflow", "BigQuery"] },
    { title: { ko: "AI 응용", en: "AI Applications" }, items: ["RAG", "Embedding · Vector Search (pgvector)", "Retrieval Evaluation (Recall · MRR)", "MCP", "LLM Agent Tool Restriction"] },
    { title: { ko: "품질과 배포", en: "Quality & Delivery" }, items: ["Pytest", "Playwright", "JUnit", "GitHub Actions", "Docker", "Kubernetes (로컬 kind)", "Prometheus", "Google Cloud Run"] },
  ],
  contact: { eyebrow: { ko: "LET'S TALK", en: "LET'S TALK" }, title: { ko: "검증된 결과물을 함께 만듭니다", en: "Get in touch" }, copy: { ko: "프로젝트나 포지션 제안은 이메일로 연락해 주세요.", en: "Interested in my work? I'd be happy to discuss junior developer opportunities." }, email: "jigwan.joe@gmail.com", github: "https://github.com/jgjoe" },
};

const featuredOrder = ["project-build-health", "project-seoul-bike", "project-traceverity", "project-kubernetes", "project-benefit-compass", "project-today-fresh"];
portfolio.projects.featured.sort((a, b) => featuredOrder.indexOf(a.anchor) - featuredOrder.indexOf(b.anchor));
