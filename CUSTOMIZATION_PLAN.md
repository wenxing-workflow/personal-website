# 学术站定制计划（草稿 v1，待一起打磨）

把 `portfolio/` 的现有结构，改成 **Wenxing Ma 马文星** 的学术求职站。
本文件是我们一起迭代的"prompt 计划"底稿。约定：

- ✅ = 已能从你的 CV 直接落地的事实内容
- ❓ = 需要你拍板的设计选择
- 📝 = 需要你提供或确认的素材（中文文案、论文摘要、链接、照片）——这些我不替你编

已定方向（已锁）：
- **4 页 + dock 导航**，按 About / Research / Teaching & Talks / Contact 映射
- **保留 3D 挂绳 + 弧形大标题，砍黑胶/旅行**
- **中英双语切换**；中文文案直接取自 `Cv/CV_ZH.pdf`，英文取自 `Cv/CV_EN.pdf`（都已读入，逐段对照可用）
- **弧形大标题 = RESEARCH**（8 字母）
- **首页插画位先用原 `she.png` 占位**，照片你之后再发
- **Research 页引用块 = Google Scholar 引用大数字高亮**（178 citations + Scholar 链接）

---

## 全站

- **导航 dock（4 项）**：About / Research / Teaching & Talks / Contact
- **语言切换**：右上角 EN ｜ 中 切换钮；所有文案存成 `{ en, zh }` 两份
  - 中文取自 `Cv/CV_ZH.pdf`、英文取自 `Cv/CV_EN.pdf`，两版逐段对齐 ✅
- **配色/字体/排版/动效**：沿用原站（纸色背景、深蓝标题、scroll-reveal、放大 dock）
- **CV 下载**：把你的 `Cv/CV_EN.pdf` 放到 `public/cv.pdf`，"Download CV" 链过去

## 第 1 页 — About（`/`）

- **弧形大标题**：`RESEARCH`（8 字母逐个上弧）✅
- **主插画 / 照片**：先用原 `she.png` 占位 ✅；📝 你之后发照片再换
- **挂绳卡片**：先用原贴图占位；📝 之后换成你的方形照 / 会议 badge
- **右上角小字**：`Tsinghua University / Marketing`（对应原 "Universiti Malaya / Data Science"）✅
- **名字块**：`Wenxing Ma` / `马文星` ✅
- **打字机问候**：`Hello, I'm Wenxing Ma 马文星` ✅
- **身份副标题**：`PhD Candidate in Marketing · On the 2026–2027 Job Market` ✅
- **简介段落（research statement，2–3 句）**：📝 你定稿。我可先按 CV 的 research interests 起草，标"待你改"
- **社交图标**：Google Scholar · Email(mawx21@mails.tsinghua.edu.cn) · LinkedIn ✅（📝 LinkedIn 链接）
- **Education 时间线** ✅
  - Tsinghua SEM — PhD in Marketing (Modeling Track), 2021–2027；Visiting PhD, UBC Sauder, 2024–2025
  - Tsinghua — B.A. Economics & Finance, 2017–2021；Exchange, Mannheim, 2020
  - Tsinghua School of Software — Minor in Data Science & AI, 2018–2022
- **Research Interests 小块** ✅：Methodological（LLMs / multimodal / Bayesian / ML / causal inference）；Topics（digital marketing, content & social media, consumer attention & search, loyalty programs, generative AI）
- **求职 callout + Download CV 按钮** ✅

## 第 2 页 — Research（`/research`，原 Projects）

- **Honors & Awards（原 Wins 奖牌卡）** ✅：ISMS Doctoral Consortium Fellow (2026)、Tsinghua Comprehensive Scholarship (2024, 2023)、BMW × Tsinghua "Embrace AI" Award (2023)、Outstanding Volunteer · Beijing 2022 Winter Olympics (2022)、Tsinghua Friends–Li Jie Scholarship (2020)、Freshman Scholarship (2017)
- **Publications & Papers（原 Projects + tab）** — tab 改成 **Publications ｜ Under Review ｜ Working Papers ｜ In Progress**
  - 卡片 = 论文，点开 modal = 摘要 / venue / 状态 / 链接（arXiv、SSRN、Scholar）
  - ✅ 已知条目（来自 CV）：
    - Publication: *Human–AI Collaborative Essay Scoring…*, LAK '25（178 citations，arXiv:2401.06431）
    - Under Review: *Evaluating Direct and Indirect Effects of Coalition Loyalty Programs*, Journal of Retailing（2nd round）
    - Working Paper / **JMP**: *The Attention Waveform: Revealing the Capture–Depletion Duality in Content Marketing*（→ Marketing Science；presented at INFORMS MS 2025 等）
    - Working Paper: *Unveiling Consumer Preference from Real-Time Micro-Decisions…*（→ Marketing Science；INFORMS MS 2026）
    - In Progress ×3：*Writing Like a Machine…*；*Moral Sycophancy at Scale…*；*Visual Causal Flow of Brand Attention across Platforms*
  - 📝 每篇的「一句话简介 + 摘要 + 链接」：CV 里有片段，但 modal 正文需要你确认用哪段、给 arXiv/SSRN/PDF 链接
  - ❓ **JMP** 是否做成置顶高亮卡（带 "Job Market Paper" 角标）？建议：是
- **Citations / Scholar（原 GitHub 贡献图）** ✅：换成 Google Scholar 引用高亮 —— "178 citations" 大数字 + Scholar 链接 + 一句 LAK'25 说明。📝 你的 Scholar 主页链接
- **Technical Skills（原技能滚动条）** ✅：Programming（Python, R, C++, SQL）；ML & LLM（PyTorch, Hugging Face/PEFT, LoRA, RAG/agentic, VLMs, 分布式训练）；Statistical computing（Stan, NumPyro, MCMC/VI, BART）
- **Certifications**：❓ 学术站一般不放。建议删掉这一块（你若有想保留的证书再说）

## 第 3 页 — Teaching & Talks（`/teaching`，原 Others）

（砍掉旅行轮播 + 黑胶唱片）

- **Teaching** ✅：Teaching interests（Marketing Analytics; ML & AI for Business; Marketing Models; Generative AI & Prompt Engineering）+ TA 经历（Pricing Strategy MiM、Management Ethics MiM、Marketing Research Methods PhD、Digital Economy UG、Marketing Management UG）
- **Invited Talks** ✅：*Unlocking AI Superpowers: Become a Prompt Engineer*, Google HQ (2025)；AI engineering workshop, WiDS Santa Clara (2025)
- **Service** ✅：Undergraduate Counselor (Student Advisor), Tsinghua（four-year term）
- ❓ 是否保留一点"个人"板块（不放旅行/歌单，但可放一句兴趣/座右铭）？默认不放

## 第 4 页 — Contact（`/contacts`）

- **联系表单**（mailto，无后端）+ 社交方块（Scholar / Email / LinkedIn）✅
- **References** ✅：Yacheng Sun — Professor & Marketing Dept Chair, Tsinghua SEM（sunyc@sem.tsinghua.edu.cn）
- **右侧文案**：原 "Let's talk for something special" → 改成学术口吻，📝 你定稿（我可起草）

---

## 落地方式

全部内容仍集中在 `src/data/`，重命名/扩展为：`profile.js / education.js / research.js（含 publications, awards, skills）/ teaching.js / contact.js`，每个字段 `{ en, zh }`。组件层基本复用，只改：项目卡→论文卡（加 venue/status/badge）、技能数据、删 GitHub 日历/证书/旅行/唱片、加语言切换 context。

## 还需要你提供的素材（不阻塞开工，可后补）

- 📝 个人照片（挂绳卡用方图 + 可选主视觉半身照）—— 先用原插画占位
- 📝 Google Scholar 主页链接、LinkedIn 链接
- 📝 各论文的 arXiv / SSRN / PDF 链接（modal 里的「查看」按钮用）
- 📝 确认 `Cv/CV_EN.pdf` 复制到 `public/cv.pdf` 作为 "Download CV"

## 仍建议确认的小项

- Certifications 块：建议删掉（学术站一般不放）。你若想保留某证书再说。
- Teaching 页是否加一句个人兴趣/座右铭：默认不加。
- JMP（Attention Waveform）做成置顶高亮卡 + "Job Market Paper" 角标：建议做。
