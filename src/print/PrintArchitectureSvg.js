/* Print-only architecture diagrams for the featured project pages.
   They share the p.7 AiDiagram vocabulary (white node with ink stroke, soft
   zone, blue focal node, muted arrows, dashed blue for a follow-up step) so
   the whole PDF reads as one system. Geometry sits on a 4-unit grid inside a
   320-unit-wide viewBox that fills the side column; strings are bilingual and
   kept short enough that no line is clipped in either language. */

const TYPE = {
  name: { size: 12, lead: 15.5 },
  sub: { size: 10.5, lead: 14 },
  mono: { size: 10, lead: 13.5 },
  label: { size: 10.5, lead: 14 },
  value: { size: 14, lead: 18 },
};

/* Vertically centers the stacked lines of a node inside its box. */
function NodeText({ node, t }) {
  const lines = node.lines.map(([cls, text]) => [cls, t(text)]);
  const block = lines.reduce((sum, [cls]) => sum + TYPE[cls].lead, 0);
  let cursor = node.y + (node.h - block) / 2;
  return lines.map(([cls, text]) => {
    const { size, lead } = TYPE[cls];
    const baseline = cursor + (lead + size * 0.72) / 2;
    cursor += lead;
    return (
      <text key={`${cls}-${text}`} className={`pdg-${cls}`} x={node.x + 10} y={baseline}>
        {text}
      </text>
    );
  });
}

function Diagram({ spec, t, id }) {
  const { W, H, zones = [], edges, nodes, notes = [] } = spec;
  return (
    <svg className="pdg-svg" viewBox={`-1 -1 ${W + 2} ${H + 2}`} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>{t(spec.title)}</title>
      <desc id={`${id}-desc`}>{t(spec.desc)}</desc>
      <defs>
        {["muted", "blue"].map((tone) => (
          <marker key={tone} id={`${id}-arrow-${tone}`} markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon className={`pdg-head is-${tone}`} points="0 0, 8 3, 0 6" />
          </marker>
        ))}
      </defs>

      {zones.map((zone) => (
        <g key={zone.key}>
          <rect className={`pdg-zone${zone.dashed ? " is-dashed" : ""}`} x={zone.x} y={zone.y} width={zone.w} height={zone.h} rx="8" />
          <text
            className="pdg-zone-label"
            x={zone.labelEnd ? zone.x + zone.w - 10 : zone.x + 10}
            y={zone.y + 17}
            textAnchor={zone.labelEnd ? "end" : "start"}
          >
            {t(zone.label)}
          </text>
        </g>
      ))}

      {/* Arrows before boxes so every line sits behind the nodes it joins. */}
      {edges.map((edge) => (
        <path
          key={edge.d}
          className={`pdg-edge is-${edge.tone || "muted"}${edge.dashed ? " is-dashed" : ""}`}
          d={edge.d}
          markerEnd={`url(#${id}-arrow-${edge.tone || "muted"})`}
        />
      ))}

      {nodes.map((node) => (
        <g key={node.key} className="pdg-node">
          <rect className="pdg-mask" x={node.x} y={node.y} width={node.w} height={node.h} rx="6" />
          <rect className={`pdg-box is-${node.kind || "plain"}`} x={node.x} y={node.y} width={node.w} height={node.h} rx="6" />
          <NodeText node={node} t={t} />
        </g>
      ))}

      {notes.map((note) => (
        <g key={note.key} className="pdg-node">
          <rect className="pdg-note-box" x={note.x} y={note.y} width={note.w} height={note.h} rx="6" />
          <text className="pdg-note" x={note.x + 10} y={note.y + note.h / 2 + 3.8}>
            <tspan className="pdg-note-lead">{t(note.lead)}</tspan>
            {t(note.copy)}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* Build Your Health: the query path, then the index choice (stage 1), then the
   later V3 query rewrite (stage 2). 8,113 is already the composite-index state,
   so ROWNUM sits in its own stage below the composite index, not merged with it. */
const BUILD_HEALTH = {
  W: 320,
  H: 388,
  title: { ko: "주문 조회 인덱스 선정과 후속 쿼리 수정", en: "Order-query index choice and follow-up query fix" },
  desc: {
    ko: "조회 3종이 MyBatis XML을 거쳐 Oracle로 가고, 1단계에서 외래 키 인덱스와 복합 인덱스를 고른 뒤, 2단계 후속 V3에서 ROWNUM 조기 종료를 채택한 흐름입니다.",
    en: "Three queries run through MyBatis XML to Oracle; stage 1 picks a foreign-key index and a composite index, and the follow-up V3 stage adopts a ROWNUM early stop.",
  },
  zones: [
    { key: "z1", x: 0, y: 120, w: 320, h: 160, label: { ko: "1단계 · 인덱스 선정", en: "Stage 1 · Index selection" } },
    { key: "z2", x: 0, y: 300, w: 320, h: 88, dashed: true, labelEnd: true, label: { ko: "2단계 · 후속 V3 쿼리 수정", en: "Stage 2 · Follow-up V3 query fix" } },
  ],
  edges: [
    { d: "M74 44 V60" },
    { d: "M148 82 H172" },
    { d: "M246 104 V120" },
    { d: "M150 172 H174" },
    { d: "M150 238 H174" },
    { d: "M80 268 V328", tone: "blue", dashed: true },
    { d: "M150 352 H174" },
  ],
  nodes: [
    { key: "q", x: 0, y: 0, w: 320, h: 44, lines: [["name", { ko: "조회 3종", en: "3 queries" }], ["sub", { ko: "주문 상세 · 회원 내역 · 건수", en: "Order detail · user history · count" }]] },
    { key: "mybatis", x: 0, y: 60, w: 148, h: 44, lines: [["name", "MyBatis XML"]] },
    { key: "oracle", x: 172, y: 60, w: 148, h: 44, lines: [["name", "Oracle"], ["sub", { ko: "생성 주문 60만 건", en: "600K generated orders" }]] },
    { key: "fk", x: 10, y: 148, w: 140, h: 48, lines: [["name", { ko: "외래 키 인덱스", en: "Foreign-key index" }], ["mono", "ORDER_ITEMS(ORDER_ID)"]] },
    { key: "fk-result", x: 174, y: 148, w: 136, h: 48, kind: "focal", lines: [["label", { ko: "주문 상세", en: "Order detail" }], ["value", { ko: "6,285 → 14블록", en: "6,285 → 14" }]] },
    { key: "composite", x: 10, y: 208, w: 140, h: 60, lines: [["name", { ko: "복합 인덱스", en: "Composite index" }], ["mono", "ORDERS(USER_ID,"], ["mono", "ORDER_DATE, ORDER_ID)"]] },
    { key: "composite-result", x: 174, y: 208, w: 136, h: 60, lines: [["name", { ko: "회원 내역·건수 조회", en: "User history · count" }], ["sub", { ko: "두 조회에 적용", en: "applied to both queries" }]] },
    { key: "rownum", x: 10, y: 328, w: 140, h: 48, lines: [["name", { ko: "ROWNUM 조기 종료", en: "ROWNUM early stop" }], ["sub", { ko: "후속 V3에서 채택", en: "adopted in V3" }]] },
    { key: "rownum-result", x: 174, y: 328, w: 136, h: 48, kind: "focal", lines: [["label", { ko: "1만 건 회원 첫 페이지", en: "10K-order user, page 1" }], ["value", { ko: "8,113 → 55블록", en: "8,113 → 55" }]] },
  ],
};

/* Seoul bike: the 78-month Clean-versus-source scope is one group; the trusted
   load and the GCS/BigQuery check cover representative months only, so they sit
   in a separate dashed group. Exact row counts live in the ledger beside it. */
const SEOUL_BIKE = {
  W: 320,
  H: 404,
  title: { ko: "공공자전거 데이터 정합성과 대표 월 검증 범위", en: "Bike data reconciliation and sample-month scope" },
  desc: {
    ko: "78개월 원천을 Raw 보관과 Clean/DQ 판정으로 정상 통과와 격리 보관으로 나누고, 대표 월만 Trusted 집계와 GCS·BigQuery 대조로 검증한 흐름입니다.",
    en: "78 months of source data pass through a raw archive and Clean/DQ checks into accepted and quarantined rows; only representative months are loaded to Trusted and matched in GCS and BigQuery.",
  },
  zones: [
    { key: "z1", x: 0, y: 0, w: 320, h: 260, label: { ko: "78개월 Clean / 원천 대조 범위", en: "78 months · Clean vs. source check" } },
    { key: "z2", x: 0, y: 280, w: 320, h: 84, dashed: true, labelEnd: true, label: { ko: "대표 월 적재 · 검증 범위", en: "Sample months · load & check" } },
  ],
  edges: [
    { d: "M160 72 V88" },
    { d: "M160 132 V148" },
    { d: "M80 192 V212" },
    { d: "M240 192 V212" },
    { d: "M80 248 V308" },
    { d: "M150 330 H170" },
  ],
  nodes: [
    { key: "source", x: 10, y: 28, w: 300, h: 44, lines: [["name", { ko: "원천", en: "Source" }], ["sub", { ko: "대여이력 · 대여소", en: "Rental history · stations" }]] },
    { key: "raw", x: 10, y: 88, w: 300, h: 44, lines: [["name", { ko: "Raw 보관", en: "Raw archive" }], ["sub", { ko: "버전 · SHA-256으로 변경 월 선별", en: "Version · SHA-256 pick the changed months" }]] },
    { key: "clean", x: 10, y: 148, w: 300, h: 44, kind: "focal", lines: [["name", "Clean / DQ"], ["sub", { ko: "문제 행 · 충돌 묶음 판정", en: "Flags bad rows and conflict groups" }]] },
    { key: "accepted", x: 10, y: 212, w: 140, h: 36, lines: [["name", { ko: "정상 통과", en: "Accepted" }]] },
    { key: "quarantined", x: 170, y: 212, w: 140, h: 36, kind: "soft", lines: [["name", { ko: "격리 보관", en: "Quarantined" }]] },
    { key: "trusted", x: 10, y: 308, w: 140, h: 44, lines: [["name", { ko: "Trusted · 분석 집계", en: "Trusted · marts" }], ["sub", { ko: "대표 월 적재", en: "sample months loaded" }]] },
    { key: "bigquery", x: 170, y: 308, w: 140, h: 44, lines: [["name", "GCS · BigQuery"], ["sub", { ko: "대표 2개월 대조", en: "2 months matched" }]] },
  ],
  notes: [
    { key: "airflow", x: 0, y: 372, w: 320, h: 32, lead: "Airflow", copy: { ko: ": 변경 월 재처리 · 재시도 흐름 제어", en: ": orchestrates changed-month reruns and retries" } },
  ],
};

/* BenefitCompass: two official sources into one index, semantic search with a
   keyword boost (kept), the reranker branch (No-Go), then the grounded answer. */
const BENEFIT_COMPASS = {
  W: 320,
  H: 240,
  title: { ko: "혜택나침반 검색과 답변 경로", en: "BenefitCompass search and answer path" },
  desc: {
    ko: "온통청년 2,631개와 정부24 10,958개 정책을 E5 임베딩과 pgvector로 색인하고, 키워드 보정 검색을 채택하고 리랭커는 쓰지 않은 뒤 Gemini가 검색 근거로 답하는 흐름입니다.",
    en: "2,631 Youth Policy and 10,958 Gov24 policies are indexed with E5 embeddings in pgvector; keyword-boosted search was kept, the reranker was not used, and Gemini answers from the retrieved policies.",
  },
  edges: [
    { d: "M74 44 V60" },
    { d: "M246 44 V60" },
    { d: "M90 104 V120" },
    { d: "M180 148 H200", dashed: true },
    { d: "M90 176 V192" },
  ],
  nodes: [
    { key: "youth", x: 0, y: 0, w: 148, h: 44, lines: [["name", { ko: "온통청년", en: "Youth Policy" }], ["sub", { ko: "정책 2,631개", en: "2,631 policies" }]] },
    { key: "gov24", x: 172, y: 0, w: 148, h: 44, lines: [["name", { ko: "정부24", en: "Gov24" }], ["sub", { ko: "정책 10,958개", en: "10,958 policies" }]] },
    { key: "index", x: 0, y: 60, w: 320, h: 44, lines: [["name", { ko: "E5 임베딩 · pgvector", en: "E5 embeddings · pgvector" }], ["sub", { ko: "17,609 청크 · 임베딩 누락 0", en: "17,609 chunks · 0 missing embeddings" }]] },
    { key: "search", x: 0, y: 120, w: 180, h: 56, kind: "focal", lines: [["name", { ko: "의미 검색 + 키워드 보정", en: "Semantic + keyword boost" }], ["sub", { ko: "두 출처 모두 개선해 채택", en: "kept: both sources improved" }]] },
    { key: "reranker", x: 200, y: 120, w: 120, h: 56, kind: "soft", lines: [["name", { ko: "리랭커 → No-Go", en: "Reranker: No-Go" }], ["sub", { ko: "온통청년 지표 하락", en: "Youth Policy recall" }], ["sub", { ko: "적용하지 않음", en: "dropped, not used" }]] },
    { key: "answer", x: 0, y: 192, w: 180, h: 48, lines: [["name", { ko: "검색 근거 기반 답변", en: "Grounded answer" }], ["sub", { ko: "Gemini · 검색된 정책만 근거", en: "Gemini · retrieved policies only" }]] },
  ],
};

const DIAGRAMS = {
  "project-build-health": BUILD_HEALTH,
  "project-seoul-bike": SEOUL_BIKE,
  "project-benefit-compass": BENEFIT_COMPASS,
};

export const hasPrintDiagram = (anchor) => Boolean(DIAGRAMS[anchor]);

export default function PrintArchitectureSvg({ anchor, t }) {
  const spec = DIAGRAMS[anchor];
  if (!spec) return null;
  return (
    <figure className="pdg-figure">
      <Diagram spec={spec} t={t} id={`pdg-${anchor}`} />
    </figure>
  );
}
