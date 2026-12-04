import profileImage from "../assets/profile.jpg";
import { portfolio } from "../portfolioData";

export default function HeroSection({ t }) {
  return (
    <section id="top" className="section-shell hero-section">
      <div className="profile-top">
        <img src={profileImage} alt={t(portfolio.hero.photoAlt)} />
        <div>
          <p className="profile-name">{t(portfolio.name)}</p>
          <p className="profile-role">{t(portfolio.hero.profileRole)}</p>
        </div>
      </div>
      <div className="hero-copy">
        <h1>{t(portfolio.hero.title)}</h1>
        <p className="hero-summary">{t(portfolio.hero.summary)}</p>
        <div className="hero-actions">
          <a href="#projects" className="button button-primary">{t(portfolio.ui.viewWork)}</a>
          <a href={portfolio.contact.github} target="_blank" rel="noreferrer" className="button button-secondary">
            GitHub ↗
          </a>
          <button type="button" className="button button-ghost" onClick={() => window.print()}>
            {t(portfolio.ui.resume)}
          </button>
          <a className="hero-source" href={`#${portfolio.openSource.anchor}`}>{t(portfolio.hero.openSource)}</a>
        </div>
      </div>
    </section>
  );
}
