import { portfolio } from "../portfolioData";

export default function ProofSection({ t }) {
  return (
    <nav className="section-shell proof-section" aria-label={t(portfolio.proof.title)}>
      <ul className="proof-links">
        {portfolio.proof.items.map((item) => (
          <li key={item.target}>
            <a href={`#${item.target}`}>{t(item.label)}<span aria-hidden="true">↓</span></a>
          </li>
        ))}
      </ul>
    </nav>
  );
}