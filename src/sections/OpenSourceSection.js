import { portfolio } from "../portfolioData";
import SectionHeading from "../components/SectionHeading";
import OpenSourceCase from "../components/OpenSourceCase";

export default function OpenSourceSection({ t }) {
  return (
    <section id="open-source" className="section-shell section-gap">
      <SectionHeading title={t(portfolio.openSource.sectionTitle)} />
      <OpenSourceCase t={t} />
    </section>
  );
}
