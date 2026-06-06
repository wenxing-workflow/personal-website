import Reveal from "../components/Reveal.jsx";
import { useLang } from "../i18n.jsx";
import {
  teachingInterests,
  teachingAssistant,
  invitedTalks,
  service,
  teachingHeadings as H,
} from "../data/teaching.js";

export default function Teaching() {
  const { t } = useLang();

  return (
    <div className="others-page container">
      <h1 className="section-title" style={{ marginBottom: "3rem" }}>
        <strong>{t(H.pageTitle)}</strong>
      </h1>

      {/* TEACHING INTERESTS */}
      <section style={{ marginBottom: "3.5rem" }}>
        <h2 className="subsection-title" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          {t(H.interests)}
        </h2>
        <Reveal style={{ display: "flex", justifyContent: "center" }}>
          <div className="interest-pills" style={{ justifyContent: "center", maxWidth: 780 }}>
            {teachingInterests.map((it, i) => (
              <span className="interest-pill" key={i}>{t(it)}</span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* TEACHING ASSISTANT */}
      <section style={{ marginBottom: "3.5rem" }}>
        <h2 className="subsection-title" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          {t(H.ta)}
        </h2>
        <Reveal className="teach-block">
          {teachingAssistant.map((row, i) => (
            <div className="teach-row" key={i}>
              <span>{t(row.course)}</span>
              <span className="teach-when">{t(row.when)}</span>
            </div>
          ))}
        </Reveal>
      </section>

      {/* INVITED TALKS */}
      <section style={{ marginBottom: "3.5rem" }}>
        <h2 className="subsection-title" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          {t(H.talks)}
        </h2>
        <Reveal className="teach-block">
          {invitedTalks.map((row, i) => (
            <div className="teach-row" key={i}>
              <span>{t(row.title)}</span>
              <span className="teach-when">{row.when}</span>
            </div>
          ))}
        </Reveal>
      </section>

      {/* SERVICE */}
      <section>
        <h2 className="subsection-title" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          {t(H.service)}
        </h2>
        <Reveal className="teach-block">
          {service.map((row, i) => (
            <div className="teach-row" key={i}>
              <span>{t(row.role)}</span>
              <span className="teach-when">{t(row.when)}</span>
            </div>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
