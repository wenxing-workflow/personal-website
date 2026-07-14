import Reveal from "../components/Reveal.jsx";
import { useLang } from "../i18n.jsx";
import { awards, talksAndPresentations } from "../data/research.js";

export default function Honors() {
  const { t } = useLang();
  const groupByYear = (items) => items.reduce((groups, item) => {
    if (!groups[item.year]) groups[item.year] = [];
    groups[item.year].push(item);
    return groups;
  }, {});
  const byYearDescending = ([yearA], [yearB]) => Number(yearB) - Number(yearA);
  const awardGroups = Object.entries(groupByYear(awards)).sort(byYearDescending);
  const presentationGroups = Object.entries(groupByYear(talksAndPresentations)).sort(byYearDescending);

  return <div className="honors-page container">
    <header className="honors-header">
      <div className="section-kicker">{t({ en: "ACADEMIC PROFILE", zh: "学术经历" })}</div>
      <h1>{t({ en: "Honors, Awards & Talks", zh: "荣誉、奖励与报告" })}</h1>
      <p>{t({ en: "Academic honors, research presentations, invited talks, and workshops.", zh: "学术荣誉、研究报告、受邀演讲与工作坊。" })}</p>
    </header>
    <main>
      <section className="honors-section">
        <div className="honors-section-head"><h2>{t({ en: "Honors & Awards", zh: "荣誉与奖励" })}</h2><small>{t({ en: `${awards.length} distinctions`, zh: `${awards.length} 项` })}</small></div>
        <div className="honors-list">
          {awardGroups.map(([year, yearAwards]) => <Reveal className="honor-year-group" key={year}>
            <time>{year}</time>
            <div>{yearAwards.map((award) => <div className="honor-item" key={t(award.title)}><h3>{t(award.title)}</h3></div>)}</div>
          </Reveal>)}
        </div>
      </section>

      <section className="honors-section talks-section">
        <div className="honors-section-head"><h2>{t({ en: "Talks & Presentations", zh: "演讲与研究报告" })}</h2><small>{t({ en: `${talksAndPresentations.length} presentations`, zh: `${talksAndPresentations.length} 场` })}</small></div>
        <div className="presentation-list">
          {presentationGroups.map(([year, yearPresentations]) => <Reveal className="presentation-year-group" key={year}>
            <time>{year}</time>
            <div>{yearPresentations.map((item) => <div className="presentation-item" key={`${t(item.venue)}-${item.title}`}>
              <div className="presentation-meta"><b>{t(item.type)}</b><strong>{t(item.venue)}</strong></div>
              <h3>{item.title}</h3>
            </div>)}</div>
          </Reveal>)}
        </div>
      </section>
    </main>
  </div>;
}
