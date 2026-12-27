import { portfolio } from "../portfolioData";
import SectionHeading from "./SectionHeading";

const STEPS = ["problem", "check", "decision"];

export default function AiWorkflow({ t }) {
  const { title, intro, labels, projectLink, cases } = portfolio.aiPractice;
  return (
    <section id="ai-practice" className="section-shell section-gap">
      <SectionHeading title={t(title)} copy={t(intro)} />
      <div className="ai-cases">
        {cases.map((item) => (
          <article key={item.target} className="ai-case">
            <h3>
              <span className="project-purpose">{t(item.project)}</span>
              {t(item.title)}
            </h3>
            <dl className="ai-case-steps">
              {STEPS.map((step) => (
                <div key={step}>
                  <dt>{t(labels[step])}</dt>
                  <dd>{t(item[step])}</dd>
                </div>
              ))}
            </dl>
            <a href={`#${item.target}`}>{t(projectLink)}<span aria-hidden="true">↑</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
