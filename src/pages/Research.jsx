import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { SiGooglescholar } from "react-icons/si";
import Reveal from "../components/Reveal.jsx";
import Modal from "../components/Modal.jsx";
import LogoLoop from "../components/LogoLoop.jsx";
import { useLang } from "../i18n.jsx";
import { papers, paperTabs, awards, skillsTop, skillsBottom } from "../data/research.js";
import { scholar } from "../data/profile.js";

export default function Research() {
  const { t } = useLang();
  const [tab, setTab] = useState(paperTabs[0].id);
  const [active, setActive] = useState(null);
  const shown = papers.filter((p) => p.cat === tab);

  return (
    <div className="projects-page container">
      {/* HONORS & AWARDS */}
      <section>
        <h2 className="section-title-projects">
          <strong>{t({ en: "Honors & Awards", zh: "荣誉与奖励" })}</strong>
        </h2>
        <div className="competitions-grid">
          {awards.map((a, i) => (
            <Reveal className="competition-card" key={i}>
              <div className="comp-icon">{a.emoji}</div>
              <h3 className="comp-title">{t(a.title)}</h3>
              <div className="comp-date">{a.year}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section style={{ marginTop: "5rem" }}>
        <h2 className="section-title-projects">
          <strong>{t({ en: "Publications & Papers", zh: "研究成果" })}</strong>
        </h2>
        <div className="projects-tabs">
          {paperTabs.map((tb) => (
            <button key={tb.id} className={`tab-button${tab === tb.id ? " active" : ""}`} onClick={() => setTab(tb.id)}>
              {t(tb.label)}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {shown.map((p) => (
            <Reveal className={`project-card${p.jmp ? " jmp" : ""}`} key={p.id}>
              <div onClick={() => setActive(p)} style={{ cursor: "pointer", height: "100%" }}>
                <div className="project-content">
                  {p.jmp && <div className="jmp-badge">{t({ en: "Job Market Paper", zh: "求职论文" })}</div>}
                  <div className="project-title">{p.title}</div>
                  {p.authors && <div className="paper-authors">{p.authors}</div>}
                  <div className="paper-venue">{t(p.venue)}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GOOGLE SCHOLAR CITATIONS */}
      <section style={{ marginTop: "5rem" }}>
        <h2 className="section-title-projects">
          <strong>{t({ en: "Citations", zh: "引用" })}</strong>
        </h2>
        <Reveal style={{ display: "flex", justifyContent: "center" }}>
          <div className="scholar-highlight">
            <div className="scholar-number">{scholar.count}+</div>
            <div className="scholar-label">{t(scholar.label)}</div>
            <div className="scholar-sub">{t(scholar.sub)}</div>
            <a className="scholar-link" href={scholar.url} target="_blank" rel="noopener noreferrer">
              <SiGooglescholar /> {t({ en: "View Google Scholar profile", zh: "查看 Google Scholar 主页" })}
              <ExternalLink size={14} />
            </a>
          </div>
        </Reveal>
      </section>

      {/* TECHNICAL SKILLS */}
      <section style={{ marginTop: "5rem" }}>
        <h2 className="section-title-projects">
          <strong>{t({ en: "Technical Skills", zh: "技术能力" })}</strong>
        </h2>
        <div className="skills-grid">
          <div style={{ marginBottom: "1.5rem" }}>
            <LogoLoop logos={skillsTop} direction="left" speed={55} ariaLabel="Technical skills top" />
          </div>
          <div>
            <LogoLoop logos={skillsBottom} direction="right" speed={55} ariaLabel="Technical skills bottom" />
          </div>
        </div>
      </section>

      <Modal paper={active} onClose={() => setActive(null)} />
    </div>
  );
}
