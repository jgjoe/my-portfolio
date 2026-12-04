import { portfolio } from "../portfolioData";

export default function OpenSourceCase({ t, print = false }) {
  const contribution = portfolio.openSource;
  return (
    <section className="open-source-case" id={print ? undefined : contribution.anchor}>
      <h3>{t(contribution.title)}</h3>
      <p>{t(contribution.problem)}</p>
      <p>{t(contribution.change)}</p>
      <pre><code>{contribution.code}</code></pre>
      <ul>
        {contribution.checks.map((check) => <li key={t(check)}>{t(check)}</li>)}
      </ul>
      <p>{t(contribution.merge)}</p>
      <div className="inline-sources">
        {contribution.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{t(link.label)}</a>
        ))}
      </div>
      <p className="related-contribution">
        <a href={contribution.related.href} target="_blank" rel="noreferrer">{t(contribution.related.label)}</a>
      </p>
    </section>
  );
}
