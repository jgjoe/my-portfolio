import { portfolio } from "../portfolioData";

export default function ProjectDetails({ details, t }) {
  return (
    <dl className="project-details">
      {details.map((detail) => (
        <div key={detail.label}>
          <dt>{t(portfolio.ui[detail.label])}</dt>
          <dd>
            {detail.title && <strong className="detail-title">{t(detail.title)}</strong>}
            {detail.copy && <p>{t(detail.copy)}</p>}
            {detail.steps && (
              <ol>
                {detail.steps.map((step) => <li key={t(step)}>{t(step)}</li>)}
              </ol>
            )}
            {detail.comparison && (
              <div className="query-comparison">
                {detail.comparison.map((version) => (
                  <div key={version.code}>
                    <strong>{t(version.label)}</strong>
                    <pre><code>{version.code}</code></pre>
                    <pre><code>{version.plan}</code></pre>
                    <p>{t(version.copy)}</p>
                    <Sources links={version.links} t={t} />
                  </div>
                ))}
              </div>
            )}
            {detail.confirmation && <p>{t(detail.confirmation)}</p>}
            {detail.links && <Sources links={detail.links} t={t} />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Sources({ links, t }) {
  return (
    <div className="inline-sources">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{t(link.label)}</a>
      ))}
    </div>
  );
}
