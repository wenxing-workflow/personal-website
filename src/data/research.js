// Research page data — publications, honors, technical skills. Bilingual labels;
// paper titles/authors stay in English (as in both CVs).
import {
  SiPython, SiR, SiCplusplus, SiPytorch, SiHuggingface,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { Bot, Boxes, Workflow, Eye, Sigma, Activity, TreePine, Cpu } from "lucide-react";

export const paperTabs = [
  { id: "published", label: { en: "Published", zh: "已发表" } },
  { id: "review", label: { en: "Under Review", zh: "审稿中" } },
  { id: "working", label: { en: "Working Papers", zh: "工作论文" } },
  { id: "progress", label: { en: "In Progress", zh: "在研项目" } },
];

export const papers = [
  {
    id: "essay-scoring",
    cat: "published",
    image: "/assets/papers/human-ai-citation.png", // 首图 (shown at the top of the modal)
    title: "Human–AI Collaborative Essay Scoring: A Dual-Process Framework with LLMs",
    authors: "Changrong Xiao, Wenxing Ma, Qingping Song, Sean Xin Xu, Kunpeng Zhang, Yutang Wang, Qi Fu",
    venue: {
      en: "Proceedings of the 15th International Learning Analytics and Knowledge Conference (LAK '25), 293–305, ACM",
      zh: "第 15 届国际学习分析与知识会议论文集（LAK '25），293–305，ACM",
    },
    status: { en: "178 Google Scholar citations (May 2026)", zh: "Google Scholar 引用 178 次（2026 年 5 月）" },
    details: {
      en: ["Builds a human–AI essay-scoring system whose co-grading lifts novice graders to expert-level reliability; an early effort combining LLM supervised fine-tuning with human experiments within a cognitive (dual-process) framework."],
      zh: ["构建人机协同的自动作文评分系统，把新手评分者提升到专家级一致性；较早地将大模型监督微调、真实人类评分实验与认知（双过程）框架结合起来的工作。"],
    },
    links: [{ label: "arXiv:2401.06431", url: "https://arxiv.org/abs/2401.06431" }],
  },
  {
    id: "loyalty",
    cat: "review",
    title: "Evaluating Direct and Indirect Effects of Coalition Loyalty Programs",
    authors: "Xiaojing Dong, Wenxing Ma, Wayne Taylor",
    venue: { en: "Under second-round review at Journal of Retailing", zh: "Journal of Retailing 第二轮审稿中" },
    status: { en: "Under Review", zh: "审稿中" },
    details: {
      en: ["Disentangles the direct effect of a loyalty program's reward change from the indirect effect of retailer entry and exit, combining Bayesian Additive Regression Trees with a spatial CAR / Tobit-II system."],
      zh: ["把忠诚度计划奖励变化的直接效应与零售商进出网络的间接效应分离开来，用贝叶斯加性回归树（BART）结合空间 CAR / Tobit-II 联立模型。"],
    },
    links: [],
  },
  {
    id: "attention-waveform",
    cat: "working",
    jmp: true,
    image: "/assets/papers/waveform.png", // 首图
    title: "The Attention Waveform: Revealing the Capture–Depletion Duality in Content Marketing",
    authors: "Wenxing Ma, Xiaojing Dong, Chunhua Wu, Yacheng Sun",
    venue: { en: "Preparing for submission to Marketing Science", zh: "即将投稿 Marketing Science" },
    status: { en: "Job Market Paper", zh: "求职论文（Job Market Paper）" },
    details: {
      en: ["Introduces the Attention Waveform, which models consumer attention as a dynamic resource, and reveals a capture–depletion duality: content that captures the most attention also depletes it fastest. Its LLM method, Tree-Contrastive In-Context Learning (TC-ICL), narrows the model's posterior to improve labeling accuracy."],
      zh: ["提出注意力波形（Attention Waveform），把消费者注意力刻画为一种动态资源，揭示捕获–消耗二元性：最能抓住注意力的内容也最快消耗它。其大模型方法 Tree-Contrastive In-Context Learning（TC-ICL）通过收缩模型后验来提高标注准确率。"],
    },
    presented: {
      en: ["INFORMS Marketing Science Conference 2025", "Bay Area Marketing Symposium 2025", "HKU Quantitative Marketing Brownbag 2025", "APMA Annual Conference 2026"],
      zh: ["INFORMS Marketing Science Conference 2025", "Bay Area Marketing Symposium 2025", "HKU Quantitative Marketing Brownbag 2025", "APMA Annual Conference 2026"],
    },
    links: [],
  },
  {
    id: "micro-decisions",
    cat: "working",
    image: "/assets/papers/ctrip.png", // 首图
    title: "Unveiling Consumer Preference from Real-Time Micro-Decisions in the Era of Digital Privacy",
    authors: "Wenxing Ma, Xiaojing Dong, Zoey Hu",
    venue: { en: "Preparing for submission to Marketing Science", zh: "即将投稿 Marketing Science" },
    status: { en: "Working Paper", zh: "工作论文" },
    details: {
      en: ["Under data-privacy constraints with no historical or cross-session data, uses a new identification signal from consumers' real-time micro-decisions to infer their price–quality preferences within a single session; develops a dynamic Bayesian structural model."],
      zh: ["在数据隐私约束、没有任何历史或跨会话数据的情况下，利用消费者实时微决策中的一种新的识别信号，在单次会话内推断其价格–质量偏好；构建动态贝叶斯结构模型。"],
    },
    presented: { en: ["INFORMS Marketing Science Conference 2026"], zh: ["INFORMS Marketing Science Conference 2026"] },
    links: [],
  },
  {
    id: "writing-like-machine",
    cat: "progress",
    title: "Writing Like a Machine: The Quiet Advantage of Natural Stylistic Alignment on Career Success and Impact",
    authors: "with Yacheng Sun and Luyang Song",
    venue: { en: "Selected work in progress", zh: "在研项目" },
    status: { en: "In Progress", zh: "在研" },
    details: { en: [], zh: [] },
    links: [],
  },
  {
    id: "moral-sycophancy",
    cat: "progress",
    title: "Moral Sycophancy at Scale: How LLMs Hedge, Absolve, and Distribute Blame in Real-World Dilemmas",
    authors: "with Chunhua Wu, Deepak Sirwani, and Wenjia Ba",
    venue: { en: "Selected work in progress", zh: "在研项目" },
    status: { en: "In Progress", zh: "在研" },
    details: { en: [], zh: [] },
    links: [],
  },
  {
    id: "visual-causal-flow",
    cat: "progress",
    title: "Visual Causal Flow of Brand Attention across Platforms",
    authors: "",
    venue: { en: "Selected work in progress", zh: "在研项目" },
    status: { en: "In Progress", zh: "在研" },
    details: { en: [], zh: [] },
    links: [],
  },
];

export const awards = [
  { emoji: "🎓", title: { en: "ISMS Doctoral Consortium Fellow", zh: "ISMS 博士生论坛 Fellow" }, year: "2026" },
  { emoji: "🏅", title: { en: "Tsinghua Comprehensive Scholarship", zh: "清华综合奖学金" }, year: "2024" },
  { emoji: "🏅", title: { en: "Tsinghua Comprehensive Scholarship", zh: "清华综合奖学金" }, year: "2023" },
  { emoji: "🏆", title: { en: "BMW × Tsinghua “Embrace AI, Foresee the Future” Joint Innovation Challenge Award", zh: "宝马 × 清华《拥抱 AI、预见未来》联合创新挑战赛获奖" }, year: "2023" },
  { emoji: "🥇", title: { en: "Outstanding Volunteer, Beijing 2022 Winter Olympics Opening Ceremony", zh: "北京 2022 冬奥会开幕式优秀志愿者" }, year: "2022" },
  { emoji: "🏅", title: { en: "Tsinghua Friends–Li Jie Scholarship", zh: "清华之友–李捷奖学金" }, year: "2020" },
  { emoji: "🏅", title: { en: "Tsinghua Freshman Scholarship", zh: "清华新生奖学金" }, year: "2017" },
];

// Technical skills (marquee). Brand logos where available; generic glyphs otherwise.
export const skillsTop = [
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "R", Icon: SiR, color: "#276DC3" },
  { name: "C++", Icon: SiCplusplus, color: "#00599C" },
  { name: "SQL", Icon: TbSql, color: "#00618A" },
  { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
  { name: "Hugging Face", Icon: SiHuggingface, color: "#FFD21E" },
  { name: "AI Agent", Icon: Bot, color: "#426bc2" },
];

export const skillsBottom = [
  { name: "LoRA / PEFT", Icon: Boxes, color: "#426bc2" },
  { name: "RAG & Agents", Icon: Workflow, color: "#426bc2" },
  { name: "Vision-Language Models", Icon: Eye, color: "#426bc2" },
  { name: "Stan", Icon: Sigma, color: "#B2001D" },
  { name: "NumPyro", Icon: Sigma, color: "#0288D1" },
  { name: "MCMC / VI", Icon: Activity, color: "#426bc2" },
  { name: "BART", Icon: TreePine, color: "#2E7D32" },
  { name: "GPU & Distributed", Icon: Cpu, color: "#76B900" },
];
