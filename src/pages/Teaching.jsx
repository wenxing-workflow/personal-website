import { ArrowUpRight, BookOpen, GraduationCap, PlayCircle, Users } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../i18n.jsx";
import { teachingPhilosophy, teachingModules, teachingAssistant, invitedTalks, service } from "../data/teaching.js";
import { profile } from "../data/profile.js";

const paths = [
  { id: "A", title: { en: "Marketing Core", zh: "营销核心" }, subtitle: { en: "Managerial foundations and digital markets", zh: "管理基础与数字市场" }, modules: [0, 2] },
  { id: "B", title: { en: "Analytics & Methods", zh: "分析与研究方法" }, subtitle: { en: "Evidence, models, and research design", zh: "证据、模型与研究设计" }, modules: [1, 5] },
  { id: "C", title: { en: "AI for Business", zh: "商业人工智能" }, subtitle: { en: "Applications, systems, and responsible use", zh: "应用、系统与负责任使用" }, modules: [3, 4] },
];

export default function Teaching() {
  const { t } = useLang();
  return <div className="course-page">
    <section className="course-hero">
      <div className="container course-hero-inner">
        <div>
          <div className="eyebrow"><span /> {t({ en: "TEACHING PORTFOLIO", zh: "教学课程" })}</div>
          <h1>{t({ en: "Marketing, analytics, and AI for decision makers", zh: "面向决策者的营销、分析与人工智能课程" })}</h1>
          <p>{t(teachingPhilosophy)}</p>
          <a className="btn-tech-primary" href={profile.teachingStatementUrl} target="_blank" rel="noreferrer"><BookOpen size={17} />{t({ en: "Teaching statement", zh: "教学陈述" })}</a>
        </div>
        <div className="course-hero-meta">
          <div><strong>3</strong><span>{t({ en: "learning paths", zh: "学习路径" })}</span></div>
          <div><strong>6</strong><span>{t({ en: "course modules", zh: "课程模块" })}</span></div>
          <div><strong>UG–PhD</strong><span>{t({ en: "audience range", zh: "授课层次" })}</span></div>
        </div>
      </div>
    </section>

    <main className="container course-main">
      <header className="catalog-header">
        <div className="section-kicker">01 · {t({ en: "COURSE CATALOG", zh: "课程目录" })}</div>
        <h2>{t({ en: "Choose a learning path", zh: "选择学习路径" })}</h2>
        <p>{t({ en: "Modules can be assembled into undergraduate, MBA, master's, doctoral, or executive courses.", zh: "这些模块可以组合为本科、MBA、硕士、博士或高管课程。" })}</p>
      </header>

      <div className="learning-paths">
        {paths.map((path, pathIndex) => <section className="learning-path" key={path.id}>
          <Reveal className="path-heading">
            <span>{path.id}</span>
            <div><div className="path-overline">{t({ en: `PATH ${pathIndex + 1}`, zh: `路径 ${pathIndex + 1}` })}</div><h2>{t(path.title)}</h2><p>{t(path.subtitle)}</p></div>
          </Reveal>
          <div className="course-list">
            {path.modules.map((moduleIndex, index) => {
              const module = teachingModules[moduleIndex];
              return <Reveal className="course-row" key={moduleIndex}>
                <div className="course-code">{path.id}{String(index + 1).padStart(2, "0")}</div>
                <div className="course-info"><h3>{t(module.title)}</h3><div className="course-audience"><Users size={14} />{t(module.audience)}</div><p>{t(module.body)}</p></div>
                <div className="course-entry"><PlayCircle size={24} /><span>{t({ en: "Module", zh: "模块" })}</span></div>
              </Reveal>;
            })}
          </div>
        </section>)}
      </div>

      <section className="teaching-record">
        <header className="catalog-header">
          <div className="section-kicker">02 · {t({ en: "TEACHING ASSISTANT EXPERIENCE", zh: "助教经历" })}</div>
          <h2>{t({ en: "Teaching assistant roles across undergraduate, master's, MBA, and Ph.D. programs", zh: "本科、硕士、MBA 与博士项目的助教经历" })}</h2>
        </header>
        <div className="record-list">
          {teachingAssistant.map((row, i) => <Reveal className="record-row" key={i}><span>{String(i + 1).padStart(2, "0")}</span><GraduationCap size={19} /><div><h3>{t(row.course)}</h3><p>{t(row.when)}</p></div></Reveal>)}
        </div>
      </section>

      <section className="talks-service">
        <div><div className="section-kicker">03 · {t({ en: "INVITED TALKS", zh: "受邀演讲" })}</div>{invitedTalks.map((talk) => <Reveal className="talk-row" key={t(talk.title)}><div><h3>{t(talk.title)}</h3><span>{talk.when}</span></div><ArrowUpRight size={18} /></Reveal>)}</div>
        <div><div className="section-kicker">04 · {t({ en: "SERVICE", zh: "服务" })}</div>{service.map((item) => <Reveal className="talk-row" key={t(item.role)}><div><h3>{t(item.role)}</h3><span>{t(item.when)}</span></div></Reveal>)}</div>
      </section>
    </main>
  </div>;
}
