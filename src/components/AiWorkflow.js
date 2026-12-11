import { portfolio } from "../portfolioData";
import AiDiagram from "./AiDiagram";

export default function AiWorkflow({ t }) {
  const { title, note, evidence } = portfolio.aiFlow;
  return (
    <section className="section-shell ai-flow" aria-labelledby="ai-flow-title">
      <h2 id="ai-flow-title" className="ai-flow-title">{t(title)}</h2>
      <p className="ai-flow-note">{t(note)}</p>
      <AiDiagram t={t} />
      <p className="ai-flow-evidence">
        {t(evidence.label)}{" "}
        {evidence.links.map((link, index) => (
          <span key={link.href}>
            {index > 0 && " · "}
            <a href={link.href} target="_blank" rel="noreferrer">{t(link.label)} <span aria-hidden="true">↗</span></a>
          </span>
        ))}
      </p>
    </section>
  );
}
