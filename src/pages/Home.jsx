import { motion } from "framer-motion";
import TextType from "../components/TextType.jsx";
import Lanyard from "../components/Lanyard.jsx";
import ErrorBoundary from "../components/ErrorBoundary.jsx";
import SocialIcons from "../components/SocialIcons.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../i18n.jsx";
import { profile, socials, researchInterests } from "../data/profile.js";
import { education } from "../data/education.js";

// Curved "RESEARCH" — each glyph absolutely placed, gently floating.
const LETTERS = [
  { ch: "R", top: "15%", left: "8%", size: "17vw", z: 1, rot: 2 },
  { ch: "E", top: "28%", left: "21%", size: "13vw", z: 0, rot: -9 },
  { ch: "S", top: "2%", left: "31%", size: "15vw", z: 2, rot: -4 },
  { ch: "E", top: "-12%", left: "44%", size: "17vw", z: -1, rot: 0 },
  { ch: "A", top: "6%", left: "56%", size: "14vw", z: 2, rot: 11 },
  { ch: "R", top: "22%", left: "65%", size: "13vw", z: 1, rot: 1 },
  { ch: "C", top: "12%", left: "77%", size: "15vw", z: 2, rot: -5 },
  { ch: "H", top: "33%", left: "88%", size: "12vw", z: 0, rot: 9 },
];

function CurvedTitle() {
  const { t } = useLang();
  return (
    <div className="portfolio-text-bg">
      {LETTERS.map((l, i) => (
        <motion.span
          key={i}
          className="floating-letter"
          style={{ position: "absolute", top: l.top, left: l.left, fontSize: l.size, color: "#000", zIndex: l.z, fontWeight: 900, transformOrigin: "center center" }}
          animate={{ y: [0, -10, 0], rotate: [l.rot, l.rot + 3, l.rot] }}
          transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
        >
          {l.ch}
        </motion.span>
      ))}
      <span className="floating-letter" style={{ position: "absolute", top: "8%", left: "70%", fontSize: "5vw", color: "var(--accent-color)", zIndex: 3, fontWeight: 900 }}>
        {profile.heroYear}
      </span>

      {t(profile.heroName).map((line, i) => (
        <div key={i} style={{ position: "absolute", top: `${65 + i * 7}%`, left: "8%", color: "var(--accent-color)", fontWeight: 900, fontSize: "2.5vw", lineHeight: 1.2, fontFamily: "Inter, sans-serif" }}>
          {line}
        </div>
      ))}
      <div style={{ position: "absolute", top: "0%", right: "5%", fontSize: "0.9vw", color: "var(--text-secondary)", textAlign: "right", fontWeight: 600 }}>
        {t(profile.heroSchool)}
        <br />
        {t(profile.heroField)}
      </div>
    </div>
  );
}

function Timeline({ items }) {
  const { t } = useLang();
  return (
    <div className="timeline-container">
      {items.map((it, i) => (
        <Reveal className="timeline-item" key={i}>
          <div className="timeline-dot" />
          <div className="timeline-content">
            <h3 className="timeline-title">{t(it.title)}</h3>
            {it.place && <p className="timeline-subtitle">{t(it.place)}</p>}
            <div className="timeline-description">
              {it.lines.map((ln, j) => (
                <span key={j} style={{ display: "block" }}>{t(ln)}</span>
              ))}
            </div>
          </div>
          <div className="timeline-year">
            {t(it.year)}
            {it.yearSub && <div style={{ fontStyle: "italic", opacity: 0.8 }}>{t(it.yearSub)}</div>}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Home() {
  const { t, lang } = useLang();

  return (
    <div className="about-page container">
      {/* HERO */}
      <section className="hero-section">
        <CurvedTitle />
        <div className="hero-image-container">
          <img className="hero-img" src={profile.heroImage} alt={t(profile.name)} />
        </div>
      </section>

      {/* INTRO + LANYARD */}
      <section className="intro-section">
        <div className="intro-content" style={{ position: "relative", zIndex: 8 }}>
          <h1 className="intro-heading" key={lang}>
            <TextType text={[t(profile.greetingPrefix)]} showCursor={false} typingSpeed={55} />
            <strong>
              <TextType text={[t(profile.greetingName)]} typingSpeed={55} />
            </strong>
          </h1>
          <h1 className="intro">
            <strong style={{ color: "var(--accent-color)" }}>{t(profile.role)}</strong>
          </h1>
          <p className="intro-text">{t(profile.intro)}</p>
          <SocialIcons links={socials} />
        </div>
        <div />
        <div className="intro-image">
          <ErrorBoundary fallback={<div style={{ minHeight: 320 }} />}>
            <Lanyard />
          </ErrorBoundary>
        </div>
      </section>

      {/* RESEARCH INTERESTS */}
      <section style={{ marginTop: "2rem" }}>
        <h2 className="section-title">
          <strong>{t({ en: "Research Interests", zh: "研究兴趣" })}</strong>
        </h2>
        <Reveal className="interests-block">
          {researchInterests.map((ri, i) => (
            <div key={i} style={{ display: "contents" }}>
              <div className="interests-key">{t(ri.key)}</div>
              <div className="interests-val">{t(ri.val)}</div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* EDUCATION */}
      <section className="timeline-section-wrapper" style={{ marginTop: "4rem" }}>
        <h2 className="section-title">
          <strong>{t({ en: "Education", zh: "教育经历" })}</strong>
        </h2>
        <Timeline items={education} />
        <Reveal style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <p style={{ marginBottom: "1rem" }}>🎓 {t(profile.jobMarket)}</p>
          <a className="btn-primary" href={profile.cvUrl} target="_blank" rel="noopener noreferrer">
            {t({ en: "Download CV", zh: "下载简历" })}
          </a>
        </Reveal>
      </section>
    </div>
  );
}
