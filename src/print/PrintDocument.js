import AiDiagram from "../components/AiDiagram";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import PrintArchitectureSvg, { hasPrintDiagram } from "./PrintArchitectureSvg";
import ProjectDetails from "../components/ProjectDetails";
import { portfolio } from "../portfolioData";
import { publicAsset } from "../publicAsset";

const PORTFOLIO_URL = "https://jgjoe.github.io/my-portfolio/";
/* Page 1 summary, one page per featured project, then additional projects and
   open source, and the AI work system last. */
const FIRST_PROJECT_PAGE = 2;
const ADDITIONAL_PAGE = 6;
const AI_PAGE = 7;
const PAGE_COUNT = portfolio.projects.featured.length + 3;

/* Print-only order for the additional-projects grid: team projects first, then
   the two labs, then Movie Diary beside the open-source card. The site keeps
   the order of portfolio.projects.more. */
const ADDITIONAL_ORDER = ["project-gildong", "project-ssodam", "project-kubernetes", "project-traceverity", "project-movie-diary"];

const pageOf = (anchor) => {
  const index = portfolio.projects.featured.findIndex((project) => project.anchor === anchor);
  return index >= 0 ? index + FIRST_PROJECT_PAGE : ADDITIONAL_PAGE;
};

/* Entry addresses (repository roots, demos, store pages) print in full.
   Deep documents print as a short repository path under a clickable label;
   the anchor always keeps the full address. */
const bareUrl = (href) => href.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/#.*$/, "").replace(/\/$/, "");
const DEEP_PATH = /github\.com\/[^/]+\/[^/]+\/(blob|tree)\/[^/]+\/(.+?)\/?(?:#.*)?$/;
const isDeepLink = (link) => Boolean(link.doc) || DEEP_PATH.test(link.href);
const shortPath = (href) => {
  const match = href.match(DEEP_PATH);
  if (!match) return bareUrl(href);
  return match[1] === "tree" ? `${match[2]}/` : match[2];
};

const formatNumber = (value) => value.toLocaleString("en-US", { maximumFractionDigits: 1, minimumFractionDigits: Number.isInteger(value) ? 0 : 1 });

/* The document is hidden on screen and becomes the only printed content under
   @media print. Every sentence comes from portfolioData.js. */
export default function PrintDocument({ t }) {
  return (
    <div className="print-document" aria-hidden="true">
      <SummaryPage t={t} />
      {portfolio.projects.featured.map((project, index) => (
        <ProjectPage key={project.anchor} project={project} index={index} t={t} />
      ))}
      <AdditionalProjectsPage t={t} />
      <AiSystemPage t={t} />
    </div>
  );
}

function PageFooter({ t, page }) {
  return (
    <footer className="print-footer">
      <span>
        {t(portfolio.name)}, {PORTFOLIO_URL}
      </span>
      <span>
        {page} / {PAGE_COUNT}
      </span>
    </footer>
  );
}

function CredentialGroup({ group, t }) {
  return (
    <div className="print-credential">
      <h3 className="print-subtitle">{t(group.title)}</h3>
      <ul>
        {group.items.map((item) => (
          <li key={t(item)}>{t(item)}</li>
        ))}
      </ul>
    </div>
  );
}

function SummaryPage({ t }) {
  const { identity, quickRefs, cards, openSourceBanner } = portfolio.printSummary;
  const details = t({ ko: "상세", en: "Details" });
  return (
    <section className="print-page print-summary-page">
      <header className="print-summary-copy">
        <h1 className="print-headline">{t(portfolio.name)}</h1>
        <p className="print-role">{t(portfolio.hero.profileRole)}</p>
        <p className="print-identity">{t(identity)}</p>
        <div className="print-contact-lines">
          <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
          <a href={portfolio.contact.github}>{bareUrl(portfolio.contact.github)}</a>
          <a href={PORTFOLIO_URL}>{bareUrl(PORTFOLIO_URL)}</a>
        </div>
        <p className="print-quick-refs">
          <span>{t(quickRefs.openSource)} · p.{ADDITIONAL_PAGE}</span>
          <span>{t(portfolio.aiFlow.title)} · p.{AI_PAGE}</span>
        </p>
      </header>

      <h2 className="print-section-title">{t(portfolio.proof.title)}</h2>
      <div className="print-proof-row">
        {cards.map((card) => {
          const project = portfolio.projects.featured.find((item) => item.anchor === card.target);
          return (
            <article className="print-proof-card" key={card.target}>
              <h3 className="print-proof-value">{t(project.title)}</h3>
              <p className="print-proof-metric">{t(card.metric)}</p>
              <p className="print-proof-label">{t(card.copy)}</p>
              <p className="print-proof-project">
                <span>{details} p.{pageOf(card.target)}</span>
                {card.context && <span className="print-proof-context">{t(card.context)}</span>}
              </p>
            </article>
          );
        })}
      </div>

      <div className="print-skills">
        <h2 className="print-section-title">{t(portfolio.credentials.skillsTitle)}</h2>
        <div className="print-tags">
          {portfolio.printSummary.skills.map((item) => <span key={t(item)}>{t(item)}</span>)}
        </div>
      </div>

      <div className="print-credentials">
        {portfolio.credentials.groups.map((group) => <CredentialGroup key={t(group.title)} group={group} t={t} />)}
      </div>

      <aside className="print-oss-banner">
        <p className="print-oss-banner-head">
          <strong>{t(openSourceBanner.title)}</strong>
          <span>{details} p.{ADDITIONAL_PAGE}</span>
        </p>
        {openSourceBanner.lines.map((line) => <p key={t(line)}>{t(line)}</p>)}
      </aside>

      <PageFooter t={t} page={1} />
    </section>
  );
}

function AiSystemPage({ t }) {
  const { title, note, printFlow, rolesTitle, principlesTitle, principles, evidence } = portfolio.aiFlow;
  return (
    <section className="print-page print-ai-page">
      <header>
        <h2 className="print-project-title">{t(title)}</h2>
        <p className="print-project-lead">{t(note)}</p>
      </header>

      <div className="print-ai-diagram">
        <AiDiagram t={t} forceWide idPrefix="print-dg" />
      </div>

      <div className="print-ai-columns">
        <div>
          <h3 className="print-subtitle">{t(rolesTitle)}</h3>
          <ol className="print-ai-roles">
            {printFlow.map((step) => (
              <li key={t(step.label)} className={step.human ? "is-mine" : undefined}>{t(step.label)}</li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="print-subtitle">{t(principlesTitle)}</h3>
          <dl className="print-ai-principles">
            {principles.map((item) => (
              <div key={t(item.label)}>
                <dt>{t(item.label)}</dt>
                <dd>{t(item.copy)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="print-evidence-band">
        <p className="print-ai-evidence-label">{t(evidence.label)}</p>
        <PrintLinks links={evidence.links} t={t} />
      </div>

      <PageFooter t={t} page={AI_PAGE} />
    </section>
  );
}

function ProjectPage({ project, index, t }) {
  const typeItems = Array.isArray(project.type) ? project.type : [project.type];
  const evidenceNotes = project.evidenceNotes.filter((note) => note.showInPrint !== false);

  return (
    <section className={`print-page print-project-page print-project-page--${project.anchor}`}>
      <header>
        <p className="print-project-meta">
          <span>0{index + 1}</span>
          <span>{typeItems.map((item) => t(item)).join(" · ")}</span>
          <span>{t(project.period)}</span>
        </p>
        <p className="print-project-subtitle">{t(project.subtitle)}</p>
        <h2 className="print-project-title">{t(project.title)}</h2>
        <p className="print-project-lead">{t(project.background)}</p>
        <p className="print-project-lead"><strong>{t(portfolio.ui.projectRole)}: </strong>{t(project.role)}</p>
      </header>

      <div className={`print-project-body${!project.architecture && project.media?.type === "gallery" ? " print-project-body-gallery" : ""}`}>
        <div className="print-project-main">
          <ProjectDetails details={project.details} t={t} />
          {project.printStats?.placement === "main" && <PrintStats stats={project.printStats} t={t} />}
        </div>

        <div className="print-project-side">
          {/* A diagram explains the solution better than a screenshot, so it wins when both exist.
              The print-only SVG takes precedence over the site's HTML diagram. */}
          {hasPrintDiagram(project.anchor) ? (
            <PrintArchitectureSvg anchor={project.anchor} t={t} />
          ) : project.architecture ? (
            <div className="print-architecture">
              <ArchitectureDiagram architecture={project.architecture} t={t} />
            </div>
          ) : (
            <PrintMedia media={project.media} t={t} />
          )}
          {typeof project.printShot === "string" ? (
            <figure className="print-shot print-shot-crop">
              <img src={publicAsset(project.printShot)} alt={t(project.media.images[0].alt)} />
            </figure>
          ) : (
            project.architecture && project.printShot && <PrintMedia media={project.media} t={t} compact />
          )}
          {project.printStats && project.printStats.placement !== "main" && <PrintStats stats={project.printStats} t={t} />}
          <div className="print-tags print-tech">
            {project.tech.map((tech) => (
              <span key={t(tech)}>{t(tech)}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="print-evidence-band">
        <h3 className="print-subtitle">{t(project.evidenceTitle || portfolio.ui.evidenceLinks)}</h3>
        {evidenceNotes.length > 0 && <div className="print-evidence-notes">
          {evidenceNotes.map((note) => (
            <p key={t(note.label)}>
              <strong>{t(note.label)}</strong>: {t(note.copy)}
            </p>
          ))}
        </div>}
        <PrintLinks links={project.links} t={t} />
      </div>

      <PageFooter t={t} page={index + FIRST_PROJECT_PAGE} />
    </section>
  );
}

/* Before/after bars, before/after KPI figures, or a small count ledger beside the project write-up. */
function PrintStats({ stats, t }) {
  const unit = typeof stats.unit === "string" ? stats.unit : "";
  return (
    <div className={`print-stats print-stats-${stats.kind}`}>
      <p className="print-stats-title">
        <strong>{t(stats.title)}</strong>
        {stats.kind === "bars" && (
          <span className="print-stats-legend">
            <span className="is-before">{t({ ko: "전", en: "Before" })}</span>
            <span className="is-after">{t({ ko: "후", en: "After" })}</span>
          </span>
        )}
      </p>

      {stats.kind === "bars" && (
        <ul className="print-bars">
          {stats.items.map((item) => {
            const scale = stats.scale || Math.max(item.before, item.after);
            return (
              <li key={t(item.label)}>
                <p className="print-bar-label">
                  <span>{t(item.label)}</span>
                  <strong>{formatNumber(item.before)}{unit} → {formatNumber(item.after)}{unit}</strong>
                </p>
                <span className="print-bar is-before" style={{ width: `${(item.before / scale) * 100}%` }} />
                <span className="print-bar is-after" style={{ width: `${(item.after / scale) * 100}%` }} />
              </li>
            );
          })}
        </ul>
      )}

      {stats.kind === "kpi" && (
        <div className="print-kpis">
          {stats.items.map((item) => (
            <div className="print-kpi" key={t(item.label)}>
              <p className="print-kpi-label">{t(item.label)}</p>
              <p className="print-kpi-value">
                <span className="is-before">{formatNumber(item.before)}</span>
                <span className="print-kpi-arrow" aria-hidden="true">→</span>
                <strong>{formatNumber(item.after)}</strong>
                <span className="print-kpi-unit">{t(stats.unit)}</span>
              </p>
            </div>
          ))}
        </div>
      )}

      {stats.kind === "ledger" && (
        <dl className="print-ledger">
          {stats.items.map((item) => (
            <div key={t(item.label)}>
              <dt>{t(item.label)}</dt>
              <dd>{t(item.value)}</dd>
            </div>
          ))}
        </dl>
      )}

      {stats.verdict && (
        <p className="print-stats-verdict">
          <strong>{t(stats.verdict.label)} {stats.verdict.value}</strong>
          <span>{t(stats.verdict.copy)}</span>
        </p>
      )}
      {stats.note && <p className="print-stats-note">{t(stats.note)}</p>}
    </div>
  );
}

function AdditionalProjectsPage({ t }) {
  const projects = ADDITIONAL_ORDER
    .map((anchor) => portfolio.projects.more.find((project) => project.anchor === anchor))
    .filter(Boolean);
  const oss = portfolio.openSource.printCard;
  const badges = portfolio.printSummary.archiveBadges;
  return (
    <section className="print-page print-additional">
      <h2 className="print-project-title">{t(portfolio.printSummary.additionalTitle)}</h2>
      <div className="print-archive-grid">
        {projects.map((project) => (
          <article key={project.anchor} className="print-archive">
            <ArchiveKicker badge={badges[project.anchor]} subtitle={project.subtitle} t={t} />
            <h3>{t(project.title)}</h3>
            <div>
              {project.background && <p className="print-detail-copy">{t(project.background)}</p>}
              <p className="print-detail-copy"><strong>{t(portfolio.ui.projectRole)}: </strong>{t(project.role)}</p>
              {(project.links || project.media) && (
                <PrintLinks
                  links={[
                    ...(project.links || []),
                    ...(project.media ? [{ href: `${PORTFOLIO_URL}${project.media.src.slice(1)}`, label: portfolio.projects.posterOpen }] : []),
                  ]}
                  t={t}
                />
              )}
              {project.tech.length > 0 && (
                <div className="print-tags print-tech">
                  {project.tech.map((tech) => <span key={t(tech)}>{t(tech)}</span>)}
                </div>
              )}
            </div>
          </article>
        ))}
        <article className="print-archive print-archive-oss">
          <ArchiveKicker badge={badges.logfire} subtitle={oss.subtitle} t={t} />
          <h3>{oss.title}</h3>
          <div>
            {oss.lines.map((line) => <p key={t(line)} className="print-detail-copy">{t(line)}</p>)}
            <PrintLinks links={oss.links} t={t} />
            <div className="print-tags print-tech">
              {oss.tech.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </div>
        </article>
      </div>
      <PageFooter t={t} page={ADDITIONAL_PAGE} />
    </section>
  );
}

/* The badge (team size, award, lab, upstream merge) rides in the subtitle row so
   the shared subgrid rows stay subtitle, title, body. */
function ArchiveKicker({ badge, subtitle, t }) {
  return (
    <p className="print-project-subtitle print-archive-kicker">
      {badge && <span className="print-archive-badge">{t(badge)}</span>}
      <span>{t(subtitle)}</span>
    </p>
  );
}

function PrintLinks({ links, t }) {
  return (
    <div className="print-evidence-links">
      {links.map((link) => {
        const deep = isDeepLink(link);
        return (
          <span className="print-link" key={link.href}>
            <a href={link.href}>{t(link.label)}{deep && <span className="print-link-mark"> ↗</span>}</a>
            <a className="print-link-url" href={link.href}>{deep ? shortPath(link.href) : bareUrl(link.href)}</a>
          </span>
        );
      })}
    </div>
  );
}

function PrintMedia({ media, t, compact = false }) {
  if (!media) return null;

  if (media.type === "browser-gallery") {
    const shot = media.images[0];
    return (
      <figure className="print-shot">
        <img src={publicAsset(shot.src)} alt={t(shot.alt)} />
        {shot.caption && !compact && <figcaption>{t(shot.caption)}</figcaption>}
      </figure>
    );
  }

  if (media.type === "image") {
    return (
      <figure className="print-shot">
        <img src={publicAsset(media.src)} alt={t(media.alt)} />
        {media.caption && <figcaption>{t(media.caption)}</figcaption>}
      </figure>
    );
  }

  if (media.type === "gallery") {
    return (
      <div className="print-gallery">
        {media.images.slice(0, media.inlineCount).map((item) => (
          <img key={item.src} src={publicAsset(item.src)} alt={t(item.alt)} />
        ))}
      </div>
    );
  }

  if (media.type === "data-flow") {
    return (
      <div className="print-flow">
        <div className="print-tags print-flow-sources">
          {media.sources.map((source) => (
            <span key={t(source)}>{t(source)}</span>
          ))}
        </div>
        <ol className="print-flow-steps">
          {media.steps.map((step, index) => (
            <li key={t(step.name)}>
              <span className="print-flow-index">{index + 1}</span>
              <div>
                <strong>{t(step.name)}</strong>
                <span>{t(step.copy)}</span>
              </div>
            </li>
          ))}
        </ol>
        {media.callouts && (
          <div className="print-flow-callouts">
            {media.callouts.map((callout) => (
              <div key={t(callout.label)}>
                <strong>{t(callout.value)}</strong>
                <span>{t(callout.label)}</span>
              </div>
            ))}
          </div>
        )}
        {media.caption && <p className="print-caption">{t(media.caption)}</p>}
      </div>
    );
  }

  return (
    <figure className="print-poster">
      <img src={publicAsset(media.src)} alt={t(media.alt)} />
      {media.caption && <figcaption>{t(media.caption)}</figcaption>}
    </figure>
  );
}
