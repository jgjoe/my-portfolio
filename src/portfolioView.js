/* One link, four tracks: ?track=backend|data|ops|ai changes the role label and the
   order of projects and quick links. No project is hidden and no copy or figure
   changes. The track is read from the URL only and never stored. */

const BYH = "project-build-health";
const BIKE = "project-seoul-bike";
const FRESH = "project-today-fresh";
const BENEFIT = "project-benefit-compass";
const KUBERNETES = "project-kubernetes";
const TRACE = "project-traceverity";
const GILDONG = "project-gildong";
const SSODAM = "project-ssodam";
const MOVIE = "project-movie-diary";

export const TRACKS = {
  default: {
    featured: [BYH, BIKE, FRESH, BENEFIT],
    more: [KUBERNETES, TRACE, GILDONG, SSODAM, MOVIE],
    proof: [BYH, BIKE, BENEFIT, KUBERNETES],
  },
  backend: {
    featured: [BYH, BIKE, BENEFIT, FRESH],
    more: [GILDONG, TRACE, MOVIE, KUBERNETES, SSODAM],
    proof: [BYH, GILDONG, BIKE, BENEFIT],
  },
  data: {
    featured: [BIKE, BYH, BENEFIT, FRESH],
    more: [TRACE, GILDONG, MOVIE, SSODAM, KUBERNETES],
    proof: [BIKE, BYH, TRACE, BENEFIT],
  },
  ops: {
    featured: [BYH, BIKE, BENEFIT, FRESH],
    more: [KUBERNETES, TRACE, GILDONG, MOVIE, SSODAM],
    proof: [BYH, KUBERNETES, BIKE, BENEFIT],
  },
  ai: {
    featured: [BENEFIT, BYH, BIKE, FRESH],
    more: [MOVIE, TRACE, SSODAM, GILDONG, KUBERNETES],
    proof: [BENEFIT, MOVIE, TRACE, BYH],
  },
};

const SELECTABLE = Object.keys(TRACKS).filter((track) => track !== "default");

/* Missing, empty, unknown, or repeated values fall back to the default view. */
export function resolveTrack(search) {
  const values = new URLSearchParams(search || "").getAll("track");
  if (values.length !== 1) return "default";
  const value = values[0].trim().toLowerCase();
  return SELECTABLE.includes(value) ? value : "default";
}

/* Returns a new array. Projects missing from the order stay visible at the end. */
function orderBy(projects, anchors) {
  const listed = anchors.map((anchor) => projects.find((project) => project.anchor === anchor)).filter(Boolean);
  return [...listed, ...projects.filter((project) => !anchors.includes(project.anchor))];
}

export function buildPortfolioView(portfolio, track = "default") {
  const key = SELECTABLE.includes(track) ? track : "default";
  const order = TRACKS[key];
  const featured = orderBy(portfolio.projects.featured, order.featured);
  return {
    track: key,
    profileRole: portfolio.hero.profileRoles[key],
    featured,
    more: orderBy(portfolio.projects.more, order.more),
    proof: order.proof.map((target) => portfolio.proof.items.find((item) => item.target === target)).filter(Boolean),
    /* Page-1 print cards follow the featured order; a project without a card is skipped. */
    printCards: featured
      .map((project) => ({ project, card: portfolio.printSummary.cards.find((card) => card.target === project.anchor) }))
      .filter((entry) => entry.card),
  };
}
