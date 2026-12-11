import ArchitectureDiagram from "../components/ArchitectureDiagram";
import OpenSourceCase from "../components/OpenSourceCase";
import ProjectDetails from "../components/ProjectDetails";
import { portfolio } from "../portfolioData";
import { publicAsset } from "../publicAsset";

const PORTFOLIO_URL = "https://jgjoe.github.io/my-portfolio/";
const PAGE_COUNT = portfolio.projects.featured.length + 2;

/* Printed URLs stay readable on one line: drop the scheme, and shorten deep
   GitHub file paths to repo/…/file. The anchor keeps the full address. */
const displayUrl = (href) => {
  const bare = href.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  const parts = bare.split("/");
  if (parts[0] === "github.com" && parts.length > 5) {
    return `${parts.slice(0, 3).join("/")}/…/${parts[parts.length - 1]}`;
  }
  return bare;
};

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
  return (
    <section className="print-page print-summary-page">
      <div className="print-summary-copy">
        <h1 className="print-headline">{t(portfolio.name)}</h1>
        <p className="print-role">{t(portfolio.hero.profileRole)}</p>
        <div className="print-contact-lines">
          <a href={`mailto:${portfolio.contact.email}`}>{portfolio.contact.email}</a>
          <a href={portfolio.contact.github}>{displayUrl(portfolio.contact.github)}</a>
          <a href={PORTFOLIO_URL}>{displayUrl(PORTFOLIO_URL)}</a>
        </div>
        <div className="print-ai-flow">
          <p className="print-ai-flow-title">{t(portfolio.aiFlow.title)}</p>
          <p className="print-ai-flow-note">{t(portfolio.aiFlow.note)}</p>
          <ol>
            {portfolio.aiFlow.stages.map((stage) => (
              <li key={t(stage.items[0].role)} className={stage.human ? "is-mine" : undefined}>
                {stage.items.map((item) => t(item.short)).join(" · ")}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <h2 className="print-section-title">{t(portfolio.proof.title)}</h2>
      <div className="print-proof-row">
        {portfolio.printSummary.cards.map((item) => (
          <article className="print-proof-card" key={t(item.title)}>
            <h3 className="print-proof-value">{t(item.title)}</h3>
            <p className="print-proof-label">{t(item.copy)}</p>
            <p className="print-proof-project">
              {t({ ko: "상세", en: "Details" })}{" "}
              {item.targets.map((target) => {
                const index = portfolio.projects.featured.findIndex((project) => project.anchor === target);
                return `p.${index >= 0 ? index + 2 : PAGE_COUNT}`;
              }).join(", ")}
            </p>
          </article>
        ))}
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
      <OpenSourceCase t={t} print />

      <PageFooter t={t} page={1} />
    </section>
  );
}

function ProjectPage({ project, index, t }) {
  const typeItems = Array.isArray(project.type) ? project.type : [project.type];
  const evidenceNotes = project.evidenceNotes.filter((note) => note.showInPrint !== false);

  return (
    <section className="print-page print-project-page">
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
        <ProjectDetails details={project.details} t={t} />

        <div className="print-project-side">
          {/* A diagram explains the solution better than a screenshot, so it wins when both exist. */}
          {project.architecture ? (
            <div className="print-architecture">
              <ArchitectureDiagram architecture={project.architecture} t={t} />
            </div>
          ) : (
            <PrintMedia media={project.media} t={t} />
          )}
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

      <PageFooter t={t} page={index + 2} />
    </section>
  );
}

function AdditionalProjectsPage({ t }) {
  return (
    <section className="print-page print-additional">
      <h2 className="print-project-title">{t(portfolio.projects.moreTitle)}</h2>
      <div className="print-archive-grid">
        {portfolio.projects.more.map((project) => (
          <article key={project.anchor} className="print-archive">
            <p className="print-project-subtitle">{t(project.subtitle)}</p>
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
      </div>
      <PageFooter t={t} page={PAGE_COUNT} />
    </section>
  );
}

function PrintLinks({ links, t }) {
  return (
    <div className="print-evidence-links">
      {links.map((link) => (
        <span className="print-link" key={link.href}>
          <a href={link.href}>{t(link.label)}</a>
          <span className="print-link-url">{displayUrl(link.href)}</span>
        </span>
      ))}
    </div>
  );
}

function PrintMedia({ media, t }) {
  if (!media) return null;

  if (media.type === "browser-gallery") {
    const shot = media.images[0];
    return (
      <figure className="print-shot">
        <img src={publicAsset(shot.src)} alt={t(shot.alt)} />
        {shot.caption && <figcaption>{t(shot.caption)}</figcaption>}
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
