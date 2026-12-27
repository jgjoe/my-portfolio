import { useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import { portfolio, pick } from "./portfolioData";
import FloatingNav from "./components/FloatingNav";
import AccessibleModal from "./components/AccessibleModal";
import EvidenceModal from "./components/EvidenceModal";
import ModalGallery from "./components/ModalGallery";
import HeroSection from "./sections/HeroSection";
import ProofSection from "./sections/ProofSection";
import AiWorkflow from "./components/AiWorkflow";
import ProjectsSection from "./sections/ProjectsSection";
import OpenSourceSection from "./sections/OpenSourceSection";
import CredentialsSection from "./sections/CredentialsSection";
import ContactSection from "./sections/ContactSection";
import PrintDocument from "./print/PrintDocument";
import { publicAsset } from "./publicAsset";
import { buildPortfolioView, resolveTrack } from "./portfolioView";

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("portfolio-demo-lang") || "ko");
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("portfolio-demo-theme");
    if (saved) return saved;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [modalMedia, setModalMedia] = useState(null);
  const [evidenceProject, setEvidenceProject] = useState(null);
  const [view] = useState(() => buildPortfolioView(portfolio, resolveTrack(window.location.search)));
  /* keep-all still lets a line end between ")" and a Korean particle, so a word joiner holds them together. */
  const t = useMemo(() => (value) => {
    const text = pick(value, lang);
    return typeof text === "string" ? text.replace(/\)(?=[가-힣])/g, ")\u2060") : text;
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t(portfolio.siteTitle);
    document.querySelector('meta[property="og:title"]').content = t(portfolio.siteTitle);
    document.querySelector('meta[name="description"]').content = t(portfolio.description);
    document.querySelector('meta[property="og:description"]').content = t(portfolio.description);
    localStorage.setItem("portfolio-demo-lang", lang);
  }, [lang, t]);

  /* The browser looks for the hash target before React has rendered it, so a shared
     link such as ?track=ai#project-movie-diary is scrolled to here. */
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return undefined;
    const scroll = () => target.scrollIntoView({ behavior: "instant" });
    scroll();
    if (document.readyState === "complete") return undefined;
    window.addEventListener("load", scroll, { once: true });
    return () => window.removeEventListener("load", scroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("portfolio-demo-theme", theme);
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-app">
        <a className="skip-link" href="#main-content">{t(portfolio.ui.skipToContent)}</a>
        <FloatingNav
          lang={lang}
          theme={theme}
          setLang={setLang}
          setTheme={setTheme}
          t={t}
        />

        <main id="main-content">
          <HeroSection t={t} view={view} />
          <ProofSection t={t} view={view} />
          <ProjectsSection
            t={t}
            view={view}
            onOpenMedia={setModalMedia}
            onOpenEvidence={setEvidenceProject}
          />
          <OpenSourceSection t={t} />
          <AiWorkflow t={t} />
          <CredentialsSection t={t} />
          <ContactSection t={t} />
        </main>

        <footer className="site-footer">
          <div className="section-shell footer-inner">
            <span>© 2026 {t(portfolio.name)}</span>
          </div>
        </footer>

        <AccessibleModal
          open={Boolean(modalMedia)}
          onClose={() => setModalMedia(null)}
          title={modalMedia?.title || ""}
          closeLabel={t(portfolio.ui.closeDialog)}
        >
          {modalMedia?.gallery && <ModalGallery images={modalMedia.gallery} startIndex={modalMedia.index} />}
          {modalMedia?.src && (
            <img
              src={publicAsset(modalMedia.src)}
              alt={modalMedia.title}
              className="modal-image"
            />
          )}
        </AccessibleModal>

        <EvidenceModal
          project={evidenceProject}
          t={t}
          onClose={() => setEvidenceProject(null)}
        />

        <PrintDocument t={t} view={view} />
      </div>
    </MotionConfig>
  );
}

export default App;
