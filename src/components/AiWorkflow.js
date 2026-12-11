import { portfolio } from "../portfolioData";

export default function AiWorkflow({ t }) {
  const { title, tools, note, steps } = portfolio.aiFlow;
  return (
    <section className="section-shell ai-flow" aria-labelledby="ai-flow-title">
      <div className="ai-flow-head">
        <h2 id="ai-flow-title" className="ai-flow-title">{t(title)}</h2>
        <p className="ai-flow-tools">{t(tools)}</p>
      </div>
      <p className="ai-flow-note">{t(note)}</p>
      <ol className="ai-flow-steps">
        {steps.map((step, index) => (
          <li key={step.title.ko} className={`ai-flow-step${step.mine ? " is-mine" : ""}`}>
            <p className="ai-flow-actor">
              <span className="ai-flow-n" aria-hidden="true">{index + 1}</span>
              {t(step.actor)}
            </p>
            <h3>{t(step.title)}</h3>
            <p className="ai-flow-copy">{t(step.copy)}</p>
            {step.link && (
              <a className="ai-flow-link" href={step.link.href} target="_blank" rel="noreferrer">
                {t(step.link.label)} <span aria-hidden="true">↗</span>
              </a>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
