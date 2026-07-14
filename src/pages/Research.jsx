import { ArrowUpRight, FileText } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../i18n.jsx";
import { papers } from "../data/research.js";
import { profile, scholar } from "../data/profile.js";

const streams = [
  {
    id: "attention-waveform",
    stream: { en: "STREAM 01 · CONSUMER ATTENTION", zh: "主线 01 · 消费者注意力" },
    question: { en: "How does commercial content capture attention now while changing the attention available later?", zh: "商业内容如何获得当下的注意力，同时改变消费者随后可用的注意力？" },
    stages: [
      { label: { en: "Behavioral setting", zh: "行为场景" }, value: { en: "1.54M second-level observations · 363 consumers · 7 mobile platforms · 3 months", zh: "154 万条秒级观测 · 363 名消费者 · 7 个移动平台 · 连续三个月" } },
      { label: { en: "Measurement", zh: "测量" }, value: { en: "TC-ICL labels commercial content by source and disclosure at roughly 95% accuracy for under $200.", zh: "TC-ICL 按来源与披露方式标注商业内容，准确率约 95%，全部数据标注成本低于 200 美元。" } },
      { label: { en: "Model", zh: "模型" }, value: { en: "A hierarchical Bayesian dual-layer model links per-item dwell time with per-activity session continuation.", zh: "层级贝叶斯双层模型同时估计单条内容停留时间与活动后继续会话的概率。" } },
      { label: { en: "Finding", zh: "发现" }, value: { en: "Influencer–Implicit content raises dwell time by 2.8% yet raises exit probability by 42.6%. Disclosure protects session inventory.", zh: "网红隐性内容使停留时间增加 2.8%，同时使退出概率增加 42.6%。明确披露能够保护会话存量。" } },
      { label: { en: "Managerial implication", zh: "管理启示" }, value: { en: "Platforms should optimize session-level attention together with per-impression engagement.", zh: "平台应当同时优化会话层面的注意力与单次曝光互动指标。" } },
    ],
  },
  {
    id: "micro-decisions",
    stream: { en: "STREAM 02 · PRIVACY-ERA PERSONALIZATION", zh: "主线 02 · 隐私时代的个性化" },
    question: { en: "Can a platform infer preference within one anonymous session, before any purchase or history exists?", zh: "平台能否在没有购买、历史记录和用户身份时，从一次匿名会话中推断偏好？" },
    stages: [
      { label: { en: "Identification signal", zh: "识别信号" }, value: { en: "Real-time price-filter adjustments reveal the price–quality trade-off that clicks alone leave ambiguous.", zh: "实时价格筛选调整能够识别仅凭点击无法确定的价格–质量权衡。" } },
      { label: { en: "Behavioral mechanism", zh: "行为机制" }, value: { en: "Each returned option list updates the consumer's market belief and implicit target price before the next adjustment.", zh: "每次返回的商品列表都会更新消费者对市场的认识和隐含目标价格，进而影响下一次调整。" } },
      { label: { en: "Model", zh: "模型" }, value: { en: "TRASE is a dynamic Bayesian model with a single preference parameter and a closed-form posterior for real-time updating.", zh: "TRASE 是包含单一偏好参数的动态贝叶斯模型，其闭式后验可以实时更新。" } },
      { label: { en: "Validation", zh: "验证" }, value: { en: "Hotel-search data from a major Chinese travel platform, where more than half of sessions are anonymous.", zh: "使用中国大型旅行平台的酒店搜索数据，其中超过一半的会话为匿名会话。" } },
      { label: { en: "Finding", zh: "发现" }, value: { en: "TRASE predicts the next adjustment 2–9× more accurately and classifies preference segments with 77% accuracy by the third adjustment.", zh: "TRASE 对下一次调整的预测准确度提高 2–9 倍，并在第三次调整时以 77% 的准确率识别偏好群体。" } },
    ],
  },
  {
    id: "loyalty",
    stream: { en: "STREAM 03 · INCENTIVES AND NETWORKS", zh: "主线 03 · 激励与网络" },
    question: { en: "When rewards and retailer networks change together, which mechanism changes customer spending?", zh: "当奖励规则和零售商网络同时变化时，哪种机制真正改变了顾客消费？" },
    stages: [
      { label: { en: "Empirical setting", zh: "实证场景" }, value: { en: "A large European coalition loyalty program with an exogenous reward-schedule change and an evolving retailer network.", zh: "欧洲大型联盟忠诚度计划，同时经历外生奖励规则变化和持续变化的合作零售商网络。" } },
      { label: { en: "Decomposition", zh: "效应分解" }, value: { en: "Direct reward effects are separated from indirect effects caused by retailer entry, exit, and local network composition.", zh: "将奖励变化的直接效应与零售商进入、退出及本地网络构成产生的间接效应分开。" } },
      { label: { en: "Model", zh: "模型" }, value: { en: "Bayesian additive regression trees augment a spatial model to represent heterogeneity and nonlinear interactions.", zh: "贝叶斯加性回归树扩展空间模型，以表示个体差异和非线性交互。" } },
      { label: { en: "Finding", zh: "发现" }, value: { en: "The retailer network accounts for about two-thirds of observed spending changes; the reward change accounts for the remainder.", zh: "约三分之二的消费变化来自零售商网络变化，奖励规则变化解释其余部分。" } },
      { label: { en: "Status", zh: "状态" }, value: { en: "Under third-round review at Journal of Retailing.", zh: "Journal of Retailing 第三轮审稿中。" } },
    ],
  },
];

const future = ["writing-like-machine", "moral-sycophancy", "visual-causal-flow", "essay-scoring"];

const abstracts = {
  "essay-scoring": `Receiving timely and personalized feedback is essential for second-language learners, especially when human instructors are unavailable. This study explores the effectiveness of Large Language Models (LLMs), including both proprietary and open-source models, for Automated Essay Scoring (AES). Through extensive experiments with public and private datasets, we find that while LLMs do not surpass conventional state-of-the-art (SOTA) grading models in performance, they exhibit notable consistency, generalizability, and explainability. We propose an open-source LLM-based AES system, inspired by the dual-process theory. Our system offers accurate grading and high-quality feedback, at least comparable to that of fine-tuned proprietary LLMs, in addition to its ability to alleviate misgrading. Furthermore, we conduct human–AI co-grading experiments with both novice and expert graders. We find that our system not only automates the grading process but also enhances the performance and efficiency of human graders, particularly for essays where the model has lower confidence. These results highlight the potential of LLMs to facilitate effective human–AI collaboration in the educational context, potentially transforming learning experiences through AI-generated feedback.`,
  "attention-waveform": `Content marketing places commercial and organic content in direct competition for finite consumer attention, a resource that is more appropriately modeled as a trajectory than as a fixed stock. To capture this dynamic nature, we introduce the Attention Waveform, which describes how attention evolves through three key components: within-session depletion, between-session restoration, and cross-session fatigue accumulation. We estimate it on a 1.54-million second-level observation panel tracking 363 consumers over three months across seven major Chinese mobile platforms. A joint hierarchical Bayesian dual-layer model links per-item dwell time and per-activity session continuation. On this baseline, we overlay a four-cell decomposition of commercial content along source (brand vs. influencer) and disclosure (explicit vs. implicit). Labels are produced by Tree-Contrastive In-Context Learning (TC-ICL), a novel LLM-based approach we develop, which yields high accuracy and low cost for the hierarchical, inference-heavy labeling of unstructured text. The four cells recover a Capture–Depletion Trade-off: the format with the highest per-impression attention capture (Influencer–Implicit, +2.8% dwell) is also a major session-level loser (+42.6% per-activity exit probability). Therefore, within a source, per-impression evaluation that favors depletive formats shortens session length by three to four minutes per ten commercial items. In contrast, explicit disclosure protects the session inventory it is often assumed to threaten.`,
  "micro-decisions": `Inferring consumer preferences from historical data underpins user profiling and personalized recommendation, a major source of platform profitability. In the era of data privacy, however, regulation, vanishing third-party tracking, and anonymous browsing make these inputs scarce, and personalization must happen within the session. Clicks seem a natural substitute for historical profiles, yet a click does not reveal the preference behind it: a truly price-sensitive consumer and one who values quality but is exploring the market may click the same low-priced products and book at different prices. We recover the preference behind the click by modeling the search process, using an identification signal prior research has rarely used: the micro search decisions a consumer makes when adjusting the price filter. In our dynamic Bayesian model, TRASE, after each price-filter adjustment, the consumer learns the market's price-quality structure from the returned list, weighs it against her own tradeoff, and forms an implicit target price that sets her next adjustment. A single-parameter utility and the target price rule yield a closed-form posterior that updates in real time without purchases, history, or identity. We validate the model on simulated data and hotel searches from one of China's largest travel platforms, where over half of sessions are anonymous. The model predicts the next adjustment two to nine times more accurately than an alternative model using only the last adjustment and classifies consumers into segments with 77% accuracy by the third adjustment. The inferred preference correlates with the booking price (Spearman 0.187), though bookings never enter the estimation. How a consumer uses the filter thus reveals what her clicks leave ambiguous, allowing personalization to begin before any history accumulates.`,
  loyalty: `This paper investigates the independent effects of reward schedule changes (direct effects) and retailer network evolution (indirect effects) on cardmember spending within coalition loyalty programs (CLPs). Despite their growing popularity, CLPs have received limited research attention, particularly regarding the distinct impact of these two critical managerial levers. We add to this literature by analyzing a unique dataset that includes an exogenous policy change to a CLP's rewards schedule alongside a continuously evolving network of participating retailers. To disentangle these complex influences, we augment a traditional spatial model with a Bayesian additive regression tree (BART). This allows us to account for unobserved regional differences and observed but potentially complex interactions among individual customers and retailers. Our findings reveal that approximately two-thirds of the observed changes in cardmember spending are attributable to variations in the coalition network (indirect effect), highlighting the significance of participating retailers in the coalition network. Efforts by the CLP to reduce retailer liabilities (via redemption rates) were insufficient to increase in-network purchases. Our findings suggest that the network of partner retailers can play an equally important role as the rewards structure in the success of a CLP.`,
};

const orderedResearch = [
  { id: "attention-waveform", label: { en: "JOB MARKET PAPER", zh: "求职论文" }, index: "01" },
  { id: "essay-scoring", label: { en: "PUBLISHED", zh: "已发表" }, index: "02" },
  { id: "loyalty", label: { en: "UNDER REVIEW", zh: "审稿中" }, index: "03" },
  { id: "micro-decisions", label: { en: "WORKING PAPER · PREPARING FOR SUBMISSION", zh: "工作论文 · 准备投稿" }, index: "04" },
];

const pipelineSummary = [
  {
    index: "01", label: { en: "Work in Progress", zh: "在研项目" }, count: { en: "3 projects", zh: "3 项" },
    projects: [
      { id: "writing-like-machine", short: "WLM", name: { en: "Stylistic alignment", zh: "风格匹配" } },
      { id: "moral-sycophancy", short: "MORAL AI", name: { en: "LLM judgment", zh: "大模型判断" } },
      { id: "visual-causal-flow", short: "VCF", name: { en: "Visual attention", zh: "视觉注意力" } },
    ],
  },
  {
    index: "02", label: { en: "Preparing Submission", zh: "准备投稿" }, count: { en: "2 projects · includes JMP", zh: "2 项 · 包含 JMP" },
    projects: [
      { id: "attention-waveform", short: "AW · JMP", name: { en: "Attention Waveform", zh: "注意力波形" } },
      { id: "micro-decisions", short: "TRASE", name: { en: "Micro-decisions", zh: "实时微决策" } },
    ],
  },
  {
    index: "03", label: { en: "Under Review", zh: "审稿中" }, count: { en: "1 project", zh: "1 项" },
    projects: [{ id: "loyalty", short: "CLP", name: { en: "Coalition loyalty", zh: "联盟忠诚计划" } }],
  },
  {
    index: "04", label: { en: "Published", zh: "已发表" }, count: { en: "1 project", zh: "1 项" },
    projects: [{ id: "essay-scoring", short: "AES", name: { en: "Human–AI scoring", zh: "人机协同评分" } }],
  },
];

function PaperLinks({ paper, t }) {
  return <div className="pipeline-links">{paper.links?.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noreferrer"><FileText size={15} />{link.label}<ArrowUpRight size={14} /></a>)}</div>;
}

function AuthorLine({ authors }) {
  if (!authors || /^with\b/i.test(authors)) return authors;
  const parts = authors.split("Wenxing Ma");
  return parts.map((part, i) => <span key={`${part}-${i}`}>{part}{i < parts.length - 1 && <strong className="author-self">Wenxing Ma</strong>}</span>);
}

export default function Research() {
  const { t } = useLang();
  return (
    <div className="research-pipeline-page">
      <section className="research-pipeline-hero">
        <div className="container">
          <div className="eyebrow"><span /> {t({ en: "RESEARCH PROGRAM", zh: "研究计划" })}</div>
          <h1>{t({ en: "Research pipeline", zh: "研究进展" })}</h1>
          <p>{t({ en: "Current papers organized by research stage, from the job market paper and published work to projects in development.", zh: "按照研究成熟度排列当前论文，从求职论文和已发表成果延伸至正在推进的项目。" })}</p>
          <div className="hero-citation"><strong>{scholar.count}</strong><span>{t(scholar.label)}</span></div>
          <div className="pipeline-overview" aria-label={t({ en: "Research maturity pipeline", zh: "研究成熟度管道" })}>
            {pipelineSummary.map((step) => <div className="pipeline-overview-stage" key={step.index}>
              <div className="pipeline-stage-header"><span>{step.index}</span><strong>{t(step.label)}</strong><small>{t(step.count)}</small></div>
              <div className="pipeline-project-chips">
                {step.projects.map((project) => <a href={`#${project.id}`} key={project.id} title={t({ en: `View ${project.name.en}`, zh: `查看${project.name.zh}` })}>
                  <b>{project.short}</b><span>{t(project.name)}</span><ArrowUpRight size={13} />
                </a>)}
              </div>
            </div>)}
          </div>
        </div>
      </section>

      <main className="container pipeline-main">
        <div className="pipeline-spine" aria-hidden="true" />
        {orderedResearch.map((entry) => {
          const paper = papers.find((p) => p.id === entry.id);
          return <section className="pipeline-project" id={entry.id} key={entry.id}>
            <div className="pipeline-marker"><span>{entry.index}</span></div>
            <Reveal className="pipeline-project-head">
              <div className="pipeline-stream">{t(entry.label)}</div>
              <h2>{paper.title}</h2>
              <p className="pipeline-authors"><AuthorLine authors={paper.authors} /></p>
              {paper.id === "essay-scoring" && <p className="pipeline-venue">{t(paper.venue)}</p>}
              {paper.id === "essay-scoring" && <a className="paper-citation-link" href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=QtsbvkUAAAAJ&citation_for_view=QtsbvkUAAAAJ:9yKSN-GCB0IC" target="_blank" rel="noreferrer"><strong>195</strong> {t({ en: "Google Scholar citations", zh: "Google Scholar 引用" })}<ArrowUpRight size={14} /></a>}
              {paper.id === "loyalty" && <p className="pipeline-venue">{t(paper.venue)}</p>}
              {paper.id === "micro-decisions" && <p className="pipeline-venue">{t({ en: "Preparing for submission", zh: "准备投稿" })}</p>}
              <PaperLinks paper={paper} t={t} />
            </Reveal>
            <Reveal className={`paper-display${paper.image ? " has-image" : ""}`}>
              {paper.image && <figure><img src={paper.image} alt={`${paper.title} research figure`} />{paper.imageCaption && <figcaption>{t(paper.imageCaption)}</figcaption>}</figure>}
              <div className="paper-abstract"><h3>Abstract</h3><p>{abstracts[paper.id]}</p></div>
            </Reveal>
            {paper.presented && <Reveal className="pipeline-presented"><strong>{t({ en: "Presented at", zh: "报告经历" })}</strong><div>{t(paper.presented).map((venue) => <span key={venue}>{venue}</span>)}</div></Reveal>}
          </section>;
        })}

        <section className="pipeline-future">
          <div className="pipeline-marker"><span>05</span></div>
          <Reveal className="pipeline-project-head">
            <div className="pipeline-stream">{t({ en: "WORK IN PROGRESS", zh: "在研项目" })}</div>
            <h2>{t({ en: "Projects in development", zh: "正在推进的项目" })}</h2>
          </Reveal>
          <div className="future-list">{future.filter((id) => id !== "essay-scoring").map((id, i) => { const paper = papers.find((p) => p.id === id); return <Reveal className="future-item" id={id} key={id}><span>05.{i + 1}</span><div><h3>{paper.title}</h3><p><AuthorLine authors={paper.authors} /></p><small>{t(paper.venue)}</small></div><PaperLinks paper={paper} t={t} /></Reveal>; })}</div>
        </section>
      </main>

      <section className="research-foot">
        <div className="container research-statement-foot">
          <div><h2>{t({ en: "Full research program", zh: "完整研究计划" })}</h2><p>{t({ en: "The research statement connects these projects and describes the next stage of the agenda.", zh: "研究陈述说明这些项目之间的联系，并介绍下一阶段研究计划。" })}</p></div>
          <a className="btn-tech-primary" href={profile.researchStatementUrl} target="_blank" rel="noreferrer">{t({ en: "Research statement", zh: "研究陈述" })}<ArrowUpRight size={15} /></a>
        </div>
      </section>
    </div>
  );
}
