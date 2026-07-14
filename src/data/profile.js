// Central bilingual profile content. Every string is { en, zh }.
// Sourced from Cv/CV_EN.pdf and Cv/CV_ZH.pdf.

export const profile = {
  name: { en: "Wenxing Ma", zh: "马文星" },

  // Typed hero greeting — split into a normal prefix + a bold name.
  greetingPrefix: { en: "Hello, I'm ", zh: "你好，我是 " },
  greetingName: { en: "Wenxing Ma 马文星", zh: "马文星 Wenxing Ma" },

  role: { en: "PhD Candidate in Marketing", zh: "市场营销博士候选人" },
  jobMarket: { en: "On the 2026–2027 academic job market", zh: "2026–2027 学术求职季" },

  // 2–3 sentence research statement, condensed from the CV's research interests.
  intro: {
    en: "I am a Ph.D. candidate in Quantitative Marketing. I study consumers in digital and AI-enabled markets. I combine Bayesian and structural modeling with machine learning and LLM-based methods to understand how consumers allocate attention, reveal preferences through search, respond to marketing incentives, and interact with AI systems.",
    zh: "我是定量营销方向的博士候选人，研究数字市场与 AI 环境中的消费者。我结合贝叶斯模型、结构模型、机器学习与大模型方法，理解消费者如何分配注意力、通过搜索表达偏好、回应营销激励，以及与 AI 系统互动。",
  },

  // Curved hero word + corner labels
  heroWord: "RESEARCH",
  heroName: { en: ["Wenxing", "Ma"], zh: ["马文星"] },
  heroSchool: { en: "Tsinghua University", zh: "清华大学" },
  heroField: { en: "Marketing", zh: "市场营销" },
  heroYear: "'26",
  heroImage: "/assets/she-ulqQI8fR.png", // placeholder — swap for your photo

  cvUrl: "/cv.pdf",
  researchStatementUrl: "/materials/research-statement.pdf",
  teachingStatementUrl: "/materials/teaching-statement.pdf",
};

// Research interests block (About page)
export const researchInterests = [
  {
    key: { en: "Methodological", zh: "方法" },
    val: {
      en: "Large language models (fine-tuning, in-context learning, and large-scale labeling); multimodal architectures; Bayesian models; structural modeling; machine learning; causal inference.",
      zh: "大语言模型（微调、上下文学习与大规模标注）；多模态架构；贝叶斯模型；结构化建模；机器学习；因果推断。",
    },
  },
  {
    key: { en: "Topics", zh: "研究主题" },
    val: {
      en: "Digital marketing, content and social media marketing, consumer attention, consumer search, loyalty programs, generative AI and human behavior.",
      zh: "数字营销、内容与社交媒体营销、消费者注意力、消费者搜索、忠诚度计划、生成式 AI 与人类行为。",
    },
  },
];

export const socials = [
  { type: "scholar", label: "Google Scholar", url: "https://scholar.google.com/scholar?q=%22Wenxing+Ma%22+marketing" },
  { type: "email", label: "Email", url: "mailto:mawx21@mails.tsinghua.edu.cn" },
];

// Google Scholar citation highlight (Research page)
export const scholar = {
  count: 195,
  label: { en: "Google Scholar citations", zh: "Google Scholar 引用" },
  sub: {
    en: "Driven mainly by the LAK '25 human–AI essay-scoring paper (May 2026).",
    zh: "主要来自 LAK '25 人机协同作文评分论文（2026 年 5 月）。",
  },
  url: "https://scholar.google.com/scholar?q=%22Wenxing+Ma%22+marketing",
};
