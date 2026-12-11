import { portfolio } from "../portfolioData";
import AiDiagram from "./AiDiagram";
import AiDiagramC from "./AiDiagramC";

const DIAGRAM = new URLSearchParams(window.location.search).get("diagram");

export default function AiWorkflow({ t }) {
  const { title, note, stages, evidence } = portfolio.aiFlow;
  return (
    <section className="section-shell ai-flow" aria-labelledby="ai-flow-title">
      <h2 id="ai-flow-title" className="ai-flow-title">{t(title)}</h2>
      <p className="ai-flow-note">{t(note)}</p>
      {DIAGRAM ? (
        <div className="aid-stack">
          {DIAGRAM.includes("a") && <AiDiagram variant="a" t={t} />}
          {DIAGRAM.includes("b") && <AiDiagram variant="b" t={t} />}
          {DIAGRAM.includes("c") && <AiDiagramC t={t} />}
        </div>
      ) : (
      <ol className="ai-flow-steps">
        {stages.map((stage) => (
          <li key={t(stage.items[0].role)} className={`ai-flow-stage${stage.human ? " is-human" : ""}${stage.items.length > 1 ? " is-group" : ""}`}>
            {stage.items.map((item) => (
              <div key={t(item.role)} className="ai-flow-node">
                <p className="ai-flow-role">{t(item.role)}</p>
                <h3>{t(item.who)}</h3>
                <p className="ai-flow-job">{t(item.job)}</p>
                {item.tag && <p className="ai-flow-tag">{t(item.tag)}</p>}
                {item.why && <p className="ai-flow-why">{t(item.why)}</p>}
              </div>
            ))}
          </li>
        ))}
      </ol>
      )}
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
