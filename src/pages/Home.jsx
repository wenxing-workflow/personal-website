import { ArrowUpRight, FileText, Mail, MapPin, Network, Orbit, ScanSearch } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../i18n.jsx";
import { profile, researchInterests } from "../data/profile.js";
import { education } from "../data/education.js";

const agenda = [
  { icon: Orbit, title: { en: "Consumer dynamics", zh: "消费者动态" }, text: { en: "Recovering latent consumer states from search, attention, and behavioral trajectories.", zh: "从搜索、注意力与行为轨迹中推断潜在消费者状态。" } },
  { icon: Network, title: { en: "Bayesian & structural modeling", zh: "贝叶斯与结构建模" }, text: { en: "Modeling dynamic consumer decisions, preferences, incentives, and network effects.", zh: "刻画动态消费者决策、偏好、激励响应与网络效应。" } },
  { icon: ScanSearch, title: { en: "AI methods & systems", zh: "AI 方法与系统" }, text: { en: "Using LLMs for measurement and studying human–AI decision making.", zh: "运用大模型进行测量，并研究人机协同决策。" } },
];

const profileHighlights = [
  {
    title: { en: "Rich behavioral data", zh: "多源行为数据" },
    text: {
      en: "Fine-grained cross-platform consumer activity data, online travel agency hotel-search data, coalition loyalty program data, and human–AI experimental data.",
      zh: "涵盖跨平台消费者活动数据、在线旅行平台酒店搜索数据、联盟忠诚计划数据与人机协同实验数据。",
    },
  },
  {
    title: { en: "Active research pipeline", zh: "持续推进的研究管道" },
    text: {
      en: "Published work, a third-round review, two papers preparing for submission, and three projects in development.",
      zh: "包括已发表论文、第三轮审稿论文、两篇准备投稿论文及三项在研项目。",
    },
  },
  {
    title: { en: "Integrated methods", zh: "综合研究方法" },
    text: {
      en: "Bayesian and structural models, machine learning, LLM methods, spatial models, and human experiments.",
      zh: "结合贝叶斯与结构模型、机器学习、大模型方法、空间模型和人类实验。",
    },
  },
  {
    title: { en: "Teaching breadth", zh: "广泛的教学方向" },
    text: {
      en: "Marketing management, analytics, digital marketing, AI applications, and data visualization.",
      zh: "覆盖营销管理、营销分析、数字营销、AI 应用与数据可视化。",
    },
  },
];

export default function Home() {
  const { t, lang } = useLang();
  return (
    <div className="academic-home">
      <section className="academic-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="container academic-hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span /> {t({ en: "Quantitative Marketing · 2026–27 Job Market", zh: "定量营销 · 2026–27 学术求职季" })}</div>
            <h1>{lang === "en" ? "Wenxing Ma" : "马文星"}</h1>
            <p className="hero-role">{t({ en: "Ph.D. Candidate, Tsinghua University", zh: "清华大学市场营销博士候选人" })}</p>
            <p className="hero-statement">{t(profile.intro)}</p>
            <div className="academic-actions">
              <a className="btn-tech-primary" href="/research">{t({ en: "Explore research", zh: "查看研究" })}<ArrowUpRight size={17} /></a>
              <a className="btn-tech-secondary" href={profile.cvUrl} target="_blank" rel="noreferrer"><FileText size={17} />{t({ en: "Curriculum vitae", zh: "个人简历" })}</a>
              <a className="text-action" href="mailto:mawx21@mails.tsinghua.edu.cn"><Mail size={16} />Email me: mawx21@mails.tsinghua.edu.cn</a>
            </div>
          </div>
          <div className="research-system" aria-label={t({ en: "Quantitative marketing methods", zh: "定量营销方法" })}>
            <div className="system-orbit orbit-one" aria-hidden="true" />
            <div className="system-orbit orbit-two" aria-hidden="true" />
            <div className="system-core"><small>QUANT</small><strong>MKT</strong></div>
            <div className="system-node node-1"><Orbit size={17} /><span>{t({ en: "Consumer decisions", zh: "消费者决策" })}</span></div>
            <div className="system-node node-2"><Network size={17} /><span>{t({ en: "Quant models", zh: "量化模型" })}</span></div>
            <div className="system-node node-3"><ScanSearch size={17} /><span>{t({ en: "AI systems", zh: "AI 系统" })}</span></div>
            <svg viewBox="0 0 500 430" aria-hidden="true">
              <path d="M250 208 L250 78 M250 208 L108 326 M250 208 L392 326" />
              <circle cx="250" cy="208" r="4" />
            </svg>
          </div>
        </div>
      </section>

      <main className="container academic-main">
        <section className="profile-at-glance">
          <div className="profile-at-glance-head">
            <div className="section-kicker">{t({ en: "RESEARCH & TEACHING PROFILE", zh: "研究与教学概览" })}</div>
            <h2>{t({ en: "A quantitative profile built across data, methods, research, and teaching.", zh: "贯通数据、方法、研究与教学的量化营销训练。" })}</h2>
          </div>
          <div className="profile-highlight-grid">
            {profileHighlights.map((item, i) => <Reveal className="profile-highlight" key={t(item.title)}>
              <span>0{i + 1}</span><h3>{t(item.title)}</h3><p>{t(item.text)}</p>
            </Reveal>)}
          </div>
        </section>

        <section className="academic-section research-agenda-section">
          <Reveal className="section-kicker">01 · {t({ en: "Research agenda", zh: "研究主线" })}</Reveal>
          <div className="section-heading-row">
            <h2>{t({ en: "Modeling Consumer Decisions in Digital and AI-Enabled Markets", zh: "数字及 AI 赋能市场中的消费者决策建模" })}</h2>
            <a href="/research">{t({ en: "All research", zh: "全部研究" })}<ArrowUpRight size={16} /></a>
          </div>
          <div className="agenda-grid">
            {agenda.map(({ icon: Icon, title, text }, i) => <Reveal className="agenda-card" key={i}><div className="agenda-icon"><Icon /></div><span>0{i + 1}</span><h3>{t(title)}</h3><p>{t(text)}</p></Reveal>)}
          </div>
        </section>

        <section className="academic-section profile-section">
          <Reveal className="section-kicker">02 · {t({ en: "Academic profile", zh: "学术经历" })}</Reveal>
          <div className="profile-grid">
            <div>
              <h2>{t({ en: "Training across marketing and computer science", zh: "营销科学与计算机科学的交叉训练" })}</h2>
              <div className="interest-list">{researchInterests.map((ri) => <div key={t(ri.key)}><strong>{t(ri.key)}</strong><p>{t(ri.val)}</p></div>)}</div>
            </div>
            <div className="academic-journey" aria-label={t({ en: "Academic journey", zh: "学术经历地图" })}>
              <div className="journey-timeline">
                <div className="journey-route" aria-hidden="true"><span /><span /><span /><span /><span /></div>
                <div className="journey-map-labels" aria-hidden="true">
                  <span className="map-label beijing">BEIJING</span>
                  <span className="map-label mannheim">MANNHEIM</span>
                  <span className="map-label vancouver">VANCOUVER</span>
                </div>
                {education.map((item) => (
                  <Reveal className={`journey-stop ${item.side}`} key={`${t(item.year)}-${t(item.title)}`}>
                    <div className={`institution-mark ${item.tone}`}>{item.mark}</div>
                    <div className="journey-copy">
                      <strong>{t(item.school)}</strong>
                      <h3>{t(item.title)}</h3>
                      <time>{t(item.year)}</time>
                      <p><MapPin size={13} />{t(item.place)}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
