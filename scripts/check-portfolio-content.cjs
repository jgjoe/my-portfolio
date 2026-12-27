// Checks portfolio copy before a build: node scripts/check-portfolio-content.cjs
// Errors exit 1. Warnings are printed only, for wording that needs a human read.
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.join(__dirname, "..");
const errors = [];
const warnings = [];
const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");

// The app sources are ES modules in .js files without "type": "module",
// so load them through data URLs instead of depending on Node's syntax detection.
const load = (file) => import(`data:text/javascript;base64,${Buffer.from(read(file)).toString("base64")}`);

const BANNED = ["리드 Gemini", "구현 Codex", "화면 Claude", "Lead: Gemini", "Build: Codex", "UI: Claude", "계획과 정책을 승인", "approved the plan and policy", "AI 에이전트가 비교한", "compared by an AI agent", "load-test-v3.md", "build-your-health/pull/8"];
const DELEGATING = [/(요구사항|기준|규칙|구현안|범위)[을를]? ?정했/, /승인했/, /승인합니다/, /\bI set (the )?(requirements?|rules|scope|criteria)/i, /\bI approved?\b/i];

const REQUIRED_TRACKS = ["default", "backend", "data", "ops", "ai"];
const AI_CASE_COUNT = 3;
const AI_CASE_FIELDS = ["target", "project", "title", "problem", "check", "decision"];

function checkWording(file) {
  read(file).split(/\r?\n/).forEach((line, index) => {
    BANNED.filter((text) => line.includes(text)).forEach((text) => errors.push(`${file}:${index + 1} 금지 문구: ${text}`));
    DELEGATING.forEach((pattern) => {
      const match = line.match(pattern);
      if (match) warnings.push(`${file}:${index + 1} 위임자 어조 확인: ${match[0]}`);
    });
  });
}

// Any object with ko or en must have both, filled in.
function checkLanguages(value, where) {
  if (!value || typeof value !== "object") return;
  if (!Array.isArray(value) && ("ko" in value || "en" in value)) {
    ["ko", "en"].forEach((lang) => {
      if (typeof value[lang] !== "string" || !value[lang].trim()) errors.push(`${where}.${lang} 문구가 없습니다`);
    });
    return;
  }
  Object.entries(value).forEach(([key, item]) => checkLanguages(item, `${where}.${key}`));
}

function checkFields(project, fields, group) {
  fields.forEach((field) => {
    const value = project[field];
    if (!value || (Array.isArray(value) && value.length === 0)) errors.push(`${group} ${project.anchor || "(anchor 없음)"}: ${field} 필드가 없습니다`);
  });
}

const sameSet = (a, b) => a.length === b.length && new Set(a).size === a.length && a.every((item) => b.includes(item));

(async () => {
  const { portfolio } = await load("src/portfolioData.js");
  const { TRACKS, buildPortfolioView, resolveTrack } = await load("src/portfolioView.js");
  const { featured, more } = portfolio.projects;

  checkLanguages(portfolio, "portfolio");
  featured.forEach((project) => checkFields(project, ["anchor", "title", "subtitle", "background", "role", "type", "period", "tech", "details", "evidenceNotes", "links", "media"], "대표"));
  more.forEach((project) => checkFields(project, ["anchor", "title", "subtitle", "background", "role", "tech"], "추가"));

  const featuredAnchors = featured.map((project) => project.anchor);
  const moreAnchors = more.map((project) => project.anchor);
  const anchors = [...featuredAnchors, ...moreAnchors];
  if (new Set(anchors).size !== anchors.length) errors.push("프로젝트 anchor가 중복됩니다");

  const known = (target, where) => { if (!anchors.includes(target)) errors.push(`${where}: 없는 anchor ${target}`); };
  portfolio.proof.items.forEach((item) => known(item.target, "proof.items"));
  Object.keys(portfolio.printSummary.archiveBadges).forEach((key) => known(key, "archiveBadges"));
  if (!sameSet(portfolio.printSummary.cards.map((card) => card.target), featuredAnchors)) errors.push("printSummary.cards와 대표 프로젝트가 일치하지 않습니다");

  const practice = portfolio.aiPractice || {};
  const cases = practice.cases || [];
  if (cases.length !== AI_CASE_COUNT) errors.push(`AI 판단 사례가 ${AI_CASE_COUNT}개가 아니라 ${cases.length}개입니다`);
  cases.forEach((item, index) => {
    AI_CASE_FIELDS.filter((field) => !item[field]).forEach((field) => errors.push(`AI 판단 사례 ${index + 1}: ${field} 필드가 없습니다`));
    if (item.target) known(item.target, "aiPractice.cases");
  });
  const targets = cases.map((item) => item.target);
  if (new Set(targets).size !== targets.length) errors.push("AI 판단 사례의 대상 프로젝트가 중복됩니다");
  ["problem", "check", "decision"].filter((field) => !practice.labels?.[field]).forEach((field) => errors.push(`aiPractice.labels.${field}가 없습니다`));

  REQUIRED_TRACKS.forEach((track) => {
    const order = TRACKS[track];
    if (!order) { errors.push(`${track}: 필수 트랙 정의가 없습니다`); return; }
    const missing = ["featured", "more", "proof"].filter((field) => !Array.isArray(order[field]) || order[field].length === 0);
    if (missing.length) { errors.push(`${track}: ${missing.join(", ")} 순서가 없습니다`); return; }
    if (resolveTrack(`?track=${track}`) !== track) errors.push(`${track}: ?track= 값으로 열리지 않습니다`);
    if (!portfolio.hero.profileRoles[track]) errors.push(`${track}: 역할 문구가 없습니다`);
    if (!sameSet(order.featured, featuredAnchors)) errors.push(`${track}: 대표 순서와 대표 프로젝트가 일치하지 않습니다`);
    if (!sameSet(order.more, moreAnchors)) errors.push(`${track}: 추가 순서와 추가 프로젝트가 일치하지 않습니다`);
    if (buildPortfolioView(portfolio, track).proof.length !== order.proof.length) errors.push(`${track}: proof에 라벨이 없는 anchor가 있습니다`);
  });

  const html = read("public/index.html");
  const count = (text) => html.split(text).length - 1;
  if (!html.includes(`<title>${portfolio.siteTitle.ko}</title>`) || count(portfolio.siteTitle.ko) < 2) errors.push("public/index.html 제목이 siteTitle과 다릅니다");
  if (count(portfolio.description.ko) < 2) errors.push("public/index.html 설명이 description과 다릅니다");

  ["src/portfolioData.js", "README.md", "public/index.html"].forEach(checkWording);

  warnings.forEach((text) => console.warn(`경고 ${text}`));
  errors.forEach((text) => console.error(`오류 ${text}`));
  console.log(`포트폴리오 내용 검사: 대표 ${featured.length}, 추가 ${more.length}, 트랙 ${Object.keys(TRACKS).length} / 오류 ${errors.length}, 경고 ${warnings.length}`);
  if (errors.length) process.exit(1);
})().catch((error) => { console.error(error); process.exit(1); });
