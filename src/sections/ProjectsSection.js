import { Fragment } from "react";
import { motion } from "framer-motion";
import { portfolio } from "../portfolioData";
import { publicAsset } from "../publicAsset";
import { reveal } from "../motionPresets";
import SectionHeading from "../components/SectionHeading";
import ProjectMedia from "../components/ProjectMedia";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import ProjectDetails from "../components/ProjectDetails";

export default function ProjectsSection({ t, view, onOpenMedia, onOpenEvidence }) {
  return (
    <section id="projects" className="section-shell section-gap">
      <SectionHeading title={t(portfolio.projects.title)} />
      <div className="project-stack">
        {view.featured.map((project) => (
          <FeaturedProject
            key={project.anchor}
            project={project}
            t={t}
            onOpenMedia={onOpenMedia}
            onOpenEvidence={onOpenEvidence}
          />
        ))}
      </div>

      <div className="more-work">
        <h3>{t(portfolio.projects.moreTitle)}</h3>
        <div className="archive-grid">
          {view.more.map((project, index) => (
            <ArchiveProject
              key={project.anchor}
              project={project}
              t={t}
              onOpenMedia={onOpenMedia}
              /* An odd last card spans both columns instead of leaving half a row empty. */
              wide={index === view.more.length - 1 && index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProject({ project, t, onOpenMedia, onOpenEvidence }) {
  const primaryLinks = project.links.filter((link) => !link.doc);
  const typeItems = Array.isArray(project.type) ? project.type : [project.type];

  return (
    <motion.article {...reveal} id={project.anchor} className="project-card">
      <div className="project-main">
        <h3>
          <span className="project-purpose">{t(project.subtitle)}</span>
          {t(project.title)}
        </h3>
        <ProjectIntro project={project} t={t} />
        <details className="deep-dive">
          <summary>{t(project.detailLabel || portfolio.ui.projectDeepDive)}</summary>
          <ProjectDetails details={project.details} t={t} />
          {project.architectureInDetails !== false && project.architecture && (
            <ArchitectureDiagram architecture={project.architecture} t={t} />
          )}
          <div className="project-links">
            <button type="button" onClick={() => onOpenEvidence(project)} className="evidence-button">
              {t(project.evidenceButtonLabel || portfolio.ui.viewEvidence)}
            </button>
            <ProjectLinks links={primaryLinks} t={t} />
          </div>
        </details>
        <div className="project-meta">
          <div className="project-meta-primary">
            {typeItems.map((item) => <span key={t(item)}>{t(item)}</span>)}
          </div>
          <time>{t(project.period)}</time>
        </div>
        <TechRow tech={project.tech} t={t} />
      </div>

      <div className="project-visual">
        <div className="project-visual-sticky">
          <ProjectMedia media={project.media} t={t} onOpen={onOpenMedia} />
          {project.media.type === "poster" && <p className="poster-scope">{t(project.media.caption)}</p>}
        </div>
      </div>
    </motion.article>
  );
}

function ArchiveProject({ project, t, onOpenMedia, wide }) {
  const shot = wide && project.printShot;
  return (
    <article id={project.anchor} className={`archive-card${wide ? " archive-card-wide" : ""}${shot ? " archive-card-with-shot" : ""}`}>
      <h4>
        <span className="project-purpose">{t(project.subtitle)}</span>
        {t(project.title)}
      </h4>
      <ProjectIntro project={project} t={t} />
      {(project.links || project.media) && (
        <div className="project-links">
          {project.links && <ProjectLinks links={project.links} t={t} />}
          {project.media && (
            <button
              type="button"
              className="evidence-button"
              onClick={() => onOpenMedia({ src: project.media.src, title: t(project.media.alt) })}
            >
              {t(portfolio.projects.posterOpen)}
            </button>
          )}
        </div>
      )}
      {project.tech.length > 0 && <TechRow tech={project.tech} t={t} />}
      {shot && (
        <button
          type="button"
          className="archive-shot"
          onClick={() => onOpenMedia({ src: shot, title: t(project.printShotAlt) })}
        >
          <img src={publicAsset(shot)} alt={t(project.printShotAlt)} loading="lazy" />
        </button>
      )}
    </article>
  );
}

/* "46.7%→51.7%" has no break point of its own, which leaves wide gaps in justified text on phones. */
function breakAfterArrows(text) {
  return text.split("→").map((part, index) => (
    <Fragment key={index}>{index > 0 && <>→<wbr /></>}{part}</Fragment>
  ));
}

function ProjectIntro({ project, t }) {
  return (
    <>
      {project.background && <p className="project-background">{t(project.background)}</p>}
      <p className="project-role">
        <strong>{t(portfolio.ui.projectRole)}: </strong>{breakAfterArrows(t(project.role))}
      </p>
    </>
  );
}

function TechRow({ tech, t }) {
  return <div className="tech-row">{tech.map((name) => <span key={t(name)}>{t(name)}</span>)}</div>;
}

function ProjectLinks({ links, t }) {
  return links.map((link) => (
    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
      {t(link.label)} <span aria-hidden="true">↗</span>
    </a>
  ));
}
