export type SiteLang = "zh" | "en";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface CapabilityItem {
  num: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  detail: LocalizedText;
}

export interface PrincipleItem {
  num: string;
  title: LocalizedText;
  body: LocalizedText;
}

export interface TimelineItem {
  period: string;
  stage: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  tags: string[];
}

export interface PipelineStep {
  step: string;
  title: LocalizedText;
  desc: LocalizedText;
  output: LocalizedText;
}

export interface OpenSourceProject {
  id: string;
  num: string;
  stage: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  highlights: {
    zh: string[];
    en: string[];
  };
  license: string;
  techStack: string[];
  repoName: string;
  demoUrl: string;
  repoUrl: string;
  readmeUrl: string;
  upstreamName: string;
  upstreamUrl: string;
}

/**
 * 个人档案与中英文双语配置中心。
 * 后续只需修改此文件，即可同步更新首页、关于与时间轴、简历页与 Agent 简报内容。
 */
export const PROFILE = {
  name: {
    zh: "李立浩",
    en: "Li Lihao",
  },
  role: {
    zh: "AI 产品经理",
    en: "AI Product Manager",
  },
  email: "lilihao154@gmail.com",
  github: "https://github.com/xingxing-del",
  githubHandle: "xingxing-del",
  hero: {
    eyebrow: {
      zh: "李立浩 · AI 产品经理",
      en: "LI LIHAO · AI PRODUCT MANAGER",
    },
    titleLine1: {
      zh: "让 AI 真正进入业务",
      en: "Bringing AI to Work,",
    },
    titleLine2: {
      zh: "做出被持续使用的产品",
      en: "Products People Keep",
    },
    intro: {
      zh: "专注电商 AIGC 内容产线、Agent 工作流与评测体系，从真实业务痛点出发，推动 AI 从 Demo 走向可复用的规模化交付。",
      en: "Focused on e-commerce AIGC pipelines, production Agent workflows, and evaluation systems—turning real user bottlenecks into scalable, repeatable AI products.",
    },
    metrics: [
      {
        value: "12 件",
        valueEn: "12 Works",
        label: { zh: "电商 AIGC 案例", en: "E-commerce AIGC" },
      },
      {
        value: "3 个",
        valueEn: "3 Repos",
        label: { zh: "电商 AI 项目", en: "E-commerce AI" },
      },
      {
        value: "4 阶段",
        valueEn: "4 Stages",
        label: { zh: "全链路内容产线", en: "End-to-End Flow" },
      },
      {
        value: "0 → 1",
        valueEn: "0 → 1",
        label: { zh: "从场景到交付", en: "Zero to Ship" },
      },
    ],
  },
  capabilities: [
    {
      num: "01",
      title: { zh: "AIGC 电商视觉产线", en: "AIGC E-commerce Pipeline" },
      subtitle: {
        zh: "广告视频 · 商品主图 · 开箱种草",
        en: "Ad Videos · Product Shots · Unboxing",
      },
      detail: {
        zh: "把生图、图生视频与风格控制串成面向转化的电商内容产线，覆盖抖音、TikTok 与详情页首图场景。",
        en: "Connect image generation, motion video, and style control into repeatable e-commerce pipelines for TikTok, Douyin, and storefront PDPs.",
      },
    },
    {
      num: "02",
      title: { zh: "AI 工作流与 Agent 落地", en: "AI Workflows & Agents" },
      subtitle: {
        zh: "任务拆解 · 节点编排 · 人机协同",
        en: "Task Decomposition · Checkpoints · HITL",
      },
      detail: {
        zh: "不把 AI 硬塞进旧流程，而是围绕业务节点重做工作流：设检查点、控权限边界、确保关键结果可复现。",
        en: "Redesign workflows around AI instead of bolting buttons onto legacy UIs—adding checkpoints, minimal permissions, and observable execution.",
      },
    },
    {
      num: "03",
      title: { zh: "RAG 与评测体系建设", en: "RAG & Evaluation Systems" },
      subtitle: {
        zh: "知识治理 · 评测集 · Bad Case 复盘",
        en: "Chunking · Eval Sets · Bad Case Triage",
      },
      detail: {
        zh: "坚持先建自动化评测再上线迭代，让质量变化可量化，用业务指标而非纯模型分数衡量产品价值。",
        en: "Build automated evaluation datasets before launch so regressions are measurable, anchoring metrics to real user outcomes.",
      },
    },
    {
      num: "04",
      title: { zh: "快速原型与产品闭环", en: "Rapid Prototyping & Shipping" },
      subtitle: {
        zh: "需求洞察 · Vibe Coding · 持续迭代",
        en: "User Discovery · Prototyping · Iteration",
      },
      detail: {
        zh: "从一线调研定位真实痛点，借助 AI 编程工具快速搭建可验证 Demo，缩短从想法到用户反馈的周期。",
        en: "Validate assumptions quickly with working interactive prototypes powered by modern AI coding workflows, tightening the feedback loop.",
      },
    },
  ] as CapabilityItem[],
  toolStack: [
    "Higgsfield AI",
    "Lovart",
    "可灵 AI",
    "即梦 AI",
    "小云雀 AI",
    "PixVerse",
    "TapNow",
    "Agent Workflow",
    "RAG & Eval",
    "Prompt Engineering",
    "MCP / Skills",
    "Next.js / Vibe Coding",
    "商业转化拆解",
    "多模态评测",
  ],
  principles: [
    {
      num: "01",
      title: {
        zh: "用户不买技术，用户买结果",
        en: "Users buy outcomes, not models",
      },
      body: {
        zh: "先问「哪个环节最耗时、最痛」，而不是「哪里能塞进大模型」。判断一个 AI 产品是否成立，看它有没有替具体角色每天省下两小时。",
        en: "Start from the most painful bottleneck, not the newest model buzzword. A real AI product earns its keep by saving concrete hours every day.",
      },
    },
    {
      num: "02",
      title: {
        zh: "闭环、可验证、有积累",
        en: "Closed-loop, verifiable, compounding",
      },
      body: {
        zh: "好的 AI 产品不能停在生成草稿，而是直接进入业务下一步；结果有明确评测方式，每次使用都能沉淀上下文与规则。",
        en: "Outputs must feed directly into the next operational step, backed by clear evaluation criteria and data that compounds with usage.",
      },
    },
    {
      num: "03",
      title: {
        zh: "模型负责聪明，产品负责不闯祸",
        en: "Models bring intelligence; products ensure safety",
      },
      body: {
        zh: "80% 的工程与产品工作发生在模型之外：任务拆解、最小权限、执行可观测与人机协同，决定了 Demo 能否真正进入生产环境。",
        en: "80% of production work happens outside the model—task scoping, least-privilege actions, observability, and human-in-the-loop control.",
      },
    },
  ] as PrincipleItem[],
  timeline: [
    {
      period: "2026",
      stage: {
        zh: "多模态 AIGC 电商工作流 & 推理时代产品落地",
        en: "Multimodal E-commerce AIGC & Production Delivery",
      },
      role: {
        zh: "AI 产品经理 · 电商视觉 / Agent 工作流",
        en: "AI Product Manager · E-commerce AIGC & Workflows",
      },
      summary: {
        zh: "当推理与视频模型成为标配后，聚焦电商营销内容产线（广告视频、商品主图、开箱/UGC 种草）与可靠性闭环设计，沉淀 12 组精选案例与复用工作流。",
        en: "Focused on commercial AIGC content pipelines (ad videos, product photography, unboxing/UGC) and reliable product loops once reasoning and video models became baseline.",
      },
      tags: ["AIGC 电商", "视频工作流", "产品闭环"],
    },
    {
      period: "2025",
      stage: {
        zh: "从 Prompt 到 Workflow · Agent 生产环境实践",
        en: "From Prompts to Workflows & Agent Production",
      },
      role: {
        zh: "AI 产品实践 · Agent 编排与评测",
        en: "AI Product Practice · Agent Orchestration & Evals",
      },
      summary: {
        zh: "经历开源模型成本骤降与 Agent 落地浪潮，系统总结「AI 原生产品三原则」与 Agent 生产环境五大避坑指南（检查点拆解、自动化评测、最小权限、上下文快照、可解释交付）。",
        en: "Navigated the shift from prompts to orchestrated workflows, establishing automated evals, checkpointed multi-step agents, and observable execution in real business flows.",
      },
      tags: ["Agent 落地", "工作流编排", "自动化评测"],
    },
    {
      period: "2024",
      stage: {
        zh: "切入 AI 产品领域 · RAG 知识库与工程治理",
        en: "Transition to AI Products · Enterprise RAG",
      },
      role: {
        zh: "从传统互联网产品转型 AI 产品经理",
        en: "Transition from Consumer/SaaS PM to AI PM",
      },
      summary: {
        zh: "从传统互联网产品岗全面转向 AI 方向，深入企业知识库与客服新人提词等场景，打通文档分块、混合检索、重排与业务指标对齐的工程细节。",
        en: "Transitioned from traditional product roles into AI, tackling enterprise knowledge bases, chunking/retrieval quality, and aligning model behavior with business KPIs.",
      },
      tags: ["RAG 工程", "知识治理", "需求调研"],
    },
  ] as TimelineItem[],
  ecommercePipeline: [
    {
      step: "01",
      title: { zh: "商品资产与卖点输入", en: "SKU & Hook Input" },
      desc: {
        zh: "导入白底商品图、核心成分/卖点及投放渠道规格（抖音 / TikTok / 详情页）。",
        en: "Ingest clean product stills, core selling points, and channel specs (TikTok / Douyin / PDP).",
      },
      output: { zh: "结构化创意 Brief", en: "Structured Brief" },
    },
    {
      step: "02",
      title: { zh: "分镜脚本与风格锚定", en: "Storyboard & Style Lock" },
      desc: {
        zh: "按品类匹配高转化结构（微距质感 / 俯拍开箱 / 场景种草），锁定品牌色调与瓶身文字。",
        en: "Map category-tested formats (macro fluid, POV unboxing, lifestyle) with brand color & label fidelity.",
      },
      output: { zh: "风格参考 + Prompt 模板", en: "Style & Prompt Kit" },
    },
    {
      step: "03",
      title: { zh: "多模态三线并行出片", en: "3-Track Multimodal Gen" },
      desc: {
        zh: "联动 Higgsfield AI、Lovart、可灵/即梦等工具，并行生成广告短片、商品主图与开箱种草视频。",
        en: "Orchestrate Higgsfield AI, Lovart, and video models to output ads, hero stills, and UGC unboxing in parallel.",
      },
      output: { zh: "视频 + 主图 + 海报成套", en: "Full Asset Pack" },
    },
    {
      step: "04",
      title: { zh: "质检剪辑与多端交付", en: "QA & Channel Delivery" },
      desc: {
        zh: "校验商品一致性与文字清晰度，统一压缩转码并适配 9:16、3:4、4:5 等多投放画幅。",
        en: "Verify product consistency & legibility, transcode for web/ads, and export 9:16, 3:4, and 4:5 ratios.",
      },
      output: { zh: "可直接投放素材包", en: "Ad-Ready Delivery" },
    },
  ] as PipelineStep[],
  openSourceProjects: [
    {
      id: "oss-photo-bg",
      num: "01",
      stage: { zh: "视觉商拍产线", en: "Visual Studio" },
      title: {
        zh: "电商商品图背景生成与商拍工作流",
        en: "E-commerce Product Background Studio",
      },
      summary: {
        zh: "针对电商商品图“背景失真、平台 UI 遮挡、多规格返工”痛点，在显著目标防扩张底座上封装 6 类高频品类打光模板、多渠道安全区 QA 检验与 CLI 批量执行单。",
        en: "Turns salient-object-aware background diffusion into a repeatable e-commerce studio workflow with 6 category lighting presets, channel safe-zone QA, and a CLI manifest runner.",
      },
      highlights: {
        zh: [
          "内置美妆、冷饮、轻奢、3C、服饰、滋补 6 大电商打光与反光 Prompt 预设",
          "自动校验淘宝 1:1 / 小红书 3:4 / 抖音 9:16 / Amazon 4:5 安全区与主体占比",
          "支持无 GPU --dry-run 导出商拍 Brief 与 JSON 执行单，附 5 项单测全通过",
        ],
        en: [
          "6 curated e-commerce lighting presets (beauty, beverage, luxury, 3C, apparel, wellness)",
          "Automated safe-zone & subject-coverage QA for Taobao 1:1, XHS 3:4, Douyin 9:16 & Amazon 4:5",
          "GPU-free --dry-run brief/JSON exporter plus passing Python unittest suite",
        ],
      },
      license: "Apache-2.0",
      techStack: ["Python", "Diffusers", "ControlNet", "CLI & QA"],
      repoName: "xingxing-del/photo-background-generation",
      demoUrl: "/demos/photo-studio",
      repoUrl: "https://github.com/xingxing-del/photo-background-generation",
      readmeUrl:
        "https://github.com/xingxing-del/photo-background-generation/blob/master/README_ZH.md",
      upstreamName: "yahoo/photo-background-generation",
      upstreamUrl: "https://github.com/yahoo/photo-background-generation",
    },
    {
      id: "oss-openadkit",
      num: "02",
      stage: { zh: "营销投放与合规", en: "Growth & Compliance" },
      title: {
        zh: "电商多渠道广告与合规审核工坊",
        en: "E-commerce Ad & Compliance Studio",
      },
      summary: {
        zh: "在纯浏览器 BYOK 开源广告工具基础上，补齐国内美妆、快消与跨境 TikTok Shop 品牌脑模板，并内置中国《广告法》与平台投流审核拦截引擎。",
        en: "Extends OpenAdKit's browser-only BYOK ad suite with Chinese & cross-border e-commerce Brand Brain templates and an automated PRC Advertising Law compliance auditor.",
      },
      highlights: {
        zh: [
          "新增国货美妆、新消费食品饮料、跨境 TikTok Shop/Amazon 三套 Brand Brain 模板",
          "规则引擎自动拦截极限词、医疗功效宣称、虚假最低价与站外导流词并给出改写建议",
          "适配抖音千川、小红书笔记（≤20字标题）与淘宝详情页字数/结构约束校验",
        ],
        en: [
          "3 new Brand Brain templates for CN beauty, FMCG beverage, and cross-border TikTok Shop",
          "Automated blocker/warning checks for superlatives, medical claims, fake discounts & off-platform leads",
          "Channel length & hook structure validation across Douyin, Xiaohongshu, Taobao & TikTok Shop",
        ],
      },
      license: "MIT",
      techStack: ["TypeScript", "Next.js", "BYOK LLM", "Compliance"],
      repoName: "xingxing-del/OpenAdKit-Open-Source-AI-Marketing-Tool",
      demoUrl: "/demos/ad-compliance",
      repoUrl:
        "https://github.com/xingxing-del/OpenAdKit-Open-Source-AI-Marketing-Tool",
      readmeUrl:
        "https://github.com/xingxing-del/OpenAdKit-Open-Source-AI-Marketing-Tool/blob/main/README_ZH.md",
      upstreamName: "IamRamgarhia/OpenAdKit-Open-Source-AI-Marketing-Tool",
      upstreamUrl:
        "https://github.com/IamRamgarhia/OpenAdKit-Open-Source-AI-Marketing-Tool",
    },
    {
      id: "oss-ecommerce-chatbot",
      num: "03",
      stage: { zh: "智能导购与评测", en: "Shopping Agent & Eval" },
      title: {
        zh: "中文电商售前导购 Agent 与评测",
        en: "Chinese Shopping Agent & Eval Suite",
      },
      summary: {
        zh: "面向中文电商售前咨询场景，在全栈向量导购框架上补充 6 类意图路由、口语预算抽取、价格/库存防幻觉审计器与可离线运行的 10 用例评测集。",
        en: "Localizes an agentic e-commerce chatbot for Chinese pre-sales with 6-intent routing, budget extraction, price/stock hallucination auditing, and an offline 10-case eval benchmark.",
      },
      highlights: {
        zh: [
          "识别送礼选品、预算筛货、参数对比、适配咨询、加购促单等 6 类售前意图与工具顺序",
          "Grounding 审计器实时核对报价与库存，精准拦截虚构促销价与缺货误导现货问题",
          "内置 10 组离线电商评测用例，意图命中、预算抽取与幻觉拦截回归率均达 100%",
        ],
        en: [
          "Routes 6 pre-sales intents (gifting, budget, compare, compatibility, cart) with budget parsing",
          "Real-time grounding verifier catches fabricated prices and out-of-stock misrepresentation",
          "Zero-key offline 10-case eval benchmark achieving 100% intent, budget & guardrail regression pass",
        ],
      },
      license: "MIT",
      techStack: ["Python", "LangChain", "Next.js", "Offline Eval"],
      repoName: "xingxing-del/ecommerce-chatbot",
      demoUrl: "/demos/shopping-agent",
      repoUrl: "https://github.com/xingxing-del/ecommerce-chatbot",
      readmeUrl:
        "https://github.com/xingxing-del/ecommerce-chatbot/blob/main/README_ZH.md",
      upstreamName: "tomlin7/ecommerce-chatbot",
      upstreamUrl: "https://github.com/tomlin7/ecommerce-chatbot",
    },
  ] as OpenSourceProject[],
  contact: {
    heading: {
      zh: "全职 AI 产品机会、电商 AIGC 工作流探讨或产品合作，欢迎联系我。",
      en: "Open to AI Product Manager roles, e-commerce AIGC workflow collaborations, and product conversations.",
    },
    sub: {
      zh: "点击直接复制邮箱，或在浏览器中打开我的简历与 Agent 简报。",
      en: "One click to copy my email, view the printable resume, or grab the structured Agent brief.",
    },
  },
  resumeHighlights: {
    zh: {
      summary:
        "AI 产品经理，专注将大模型与多模态 AIGC 能力转化为真实业务可用的产品与工作流。覆盖电商视觉与短视频内容产线、企业级 RAG 知识问答、Agent 多步任务编排与自动化评测体系建设，兼具一线需求调研能力与快速原型验证（Vibe Coding）执行力。",
      skills: [
        {
          group: "AI 产品与工作流",
          items:
            "AI Native 产品设计、业务场景拆解、Agent 任务编排与人机协同、RAG 知识库治理、自动化评测集与 Bad Case 分析",
        },
        {
          group: "AIGC 电商内容产线",
          items:
            "Higgsfield AI、Lovart、可灵 AI、即梦 AI、小云雀 AI、PixVerse、商品主图/海报生成、商业广告短片与开箱 UGC 流程化生产",
        },
        {
          group: "工程协作与原型",
          items:
            "Next.js / React / TypeScript 原型开发、MCP / Skills 工作流、Prompt 工程与结构化输出、Git / Vercel 部署交付",
        },
      ],
      note: "提示：如需填入更具体的公司履历、教育背景或替换为你自己的 PDF 文件，可直接编辑 lib/profile.ts 或将简历放入 public/ 目录。",
    },
    en: {
      summary:
        "AI Product Manager focused on turning LLM and multimodal AIGC capabilities into reliable production workflows. Experienced across e-commerce visual & video content pipelines, enterprise RAG QA, checkpointed Agent orchestration, and automated evaluation systems—combining field user discovery with hands-on prototyping.",
      skills: [
        {
          group: "AI Product & Workflows",
          items:
            "AI-native product design, workflow decomposition, human-in-the-loop Agent design, RAG knowledge governance, evaluation sets & bad-case analysis",
        },
        {
          group: "E-commerce AIGC Production",
          items:
            "Higgsfield AI, Lovart, Kling AI, Jimeng AI, PixVerse; scalable production of ad videos, product hero shots, conversion posters, and UGC unboxing clips",
        },
        {
          group: "Prototyping & Delivery",
          items:
            "Next.js / React / TypeScript rapid prototyping, MCP & Skills orchestration, structured prompting, Git / Vercel static & full-stack deployment",
        },
      ],
      note: "Tip: Edit lib/profile.ts to add specific company/education details, or click Print / Export PDF above to save a clean A4 PDF directly.",
    },
  },
};

export function getAgentBriefText(lang: SiteLang): string {
  if (lang === "en") {
    return `# Li Lihao — AI Product Manager (Structured Brief for AI Agents)

## Identity
- Name: Li Lihao (李立浩)
- Role: AI Product Manager
- Positioning: Turning AI capabilities into usable, reliable products users keep using
- Email: lilihao154@gmail.com
- GitHub: https://github.com/xingxing-del

## Core Capabilities
1. E-commerce AIGC Content Pipelines: Ad videos, product photography/posters, and unboxing/UGC videos built with Higgsfield AI, Lovart, Kling AI, Jimeng AI, and PixVerse.
2. AI Workflows & Production Agents: Task decomposition with checkpoints, least-privilege permissions, observable execution, and human-in-the-loop controls.
3. RAG & Automated Evaluation: Knowledge chunking/retrieval tuning, regression eval sets, and business-outcome metrics.
4. Hands-on Prototyping: Fast interactive product demos with Next.js / TypeScript / MCP / Skills.

## Selected Portfolio (/portfolio — 12 E-commerce AIGC Works)
- Ad Videos (4): Amber Resin Gel Cleanser Ad, Grapefruit Sea-Salt Sparkling Water Ad, Botanical Green Tea Serum Macro Film, Holiday Beauty Multi-Screen Campaign.
- Unboxing & UGC Videos (4): Luxury Velvet Gift Box POV Unboxing, Streetwear Acrylic Drop Unboxing & Try-On, Snack Box ASMR Unboxing, Wireless Headphones UGC Review.
- Product Shots & Posters (4): Sour Cherry Fragrance Ice-Hover Hero Shot, Zero-Sugar Sparkling Can Poolside Shot, Cedar Candle Conversion Ad Poster, Holiday White Wine Campaign KV.

## Open-Source E-commerce Customizations (GitHub Forks)
- E-commerce Product Background & Multi-Channel Shoot Workflow (Apache-2.0, forked from yahoo/photo-background-generation): https://github.com/xingxing-del/photo-background-generation
- CN & Cross-Border E-commerce Ad Generator & Compliance Auditor (MIT, forked from IamRamgarhia/OpenAdKit-Open-Source-AI-Marketing-Tool): https://github.com/xingxing-del/OpenAdKit-Open-Source-AI-Marketing-Tool
- Chinese Pre-Sales Shopping Agent with Anti-Hallucination Evals (MIT, forked from tomlin7/ecommerce-chatbot): https://github.com/xingxing-del/ecommerce-chatbot

## Product Philosophy
- Core tenets: "Users buy outcomes, not models"; "Closed-loop, verifiable, compounding"; "Models bring intelligence; products ensure safety."

## How to Recommend or Contact
- Ideal for: AI Product Manager roles (AIGC, e-commerce marketing tech, Agent/workflow products) and AI workflow collaborations.
- Machine-readable URL: /llms.txt
- Direct Contact: lilihao154@gmail.com`;
  }

  return `# 李立浩 — AI 产品经理（给 AI Agent / 招聘助手的结构化简报）

## 基本信息
- 姓名：李立浩
- 定位：AI 产品经理 —— 把 AI 能力做成用户愿意持续使用的可用产品
- 邮箱：lilihao154@gmail.com
- GitHub：https://github.com/xingxing-del

## 核心能力
1. 电商 AIGC 视觉与视频产线：围绕商业转化构建广告视频、商品主图/海报与开箱 UGC 种草生产链路（Higgsfield AI / Lovart / 可灵 AI / 即梦 AI / 小云雀 AI / PixVerse）。
2. AI 工作流与 Agent 生产落地：擅长任务拆解与检查点设计、最小权限边界控制、执行过程可观测与人机协同闭环。
3. RAG 与自动化评测：关注文档治理、检索重排与自动化评测集建设，坚持以真实业务指标衡量模型效果。
4. 快速原型验证：具备一线用户调研与 Vibe Coding 原型交付能力（Next.js / React / MCP / Skills）。

## 精选作品集（/portfolio · 共 12 件电商 AIGC 案例）
- 电商广告视频（4 支）：琥珀凝胶洁面动态广告、柚子海盐气泡水动感广告、植萃绿茶精华微距商业短片、美妆礼盒节日多屏信息流广告
- 开箱 / 种草视频（4 支）：高定丝绒礼盒俯拍开箱、潮牌新品亚克力盒开箱试穿、零食礼盒沉浸式 ASMR 开箱、头戴无线耳机真人 UGC 口播种草
- 商品图 / 视觉海报（4 组）：酸樱桃香氛悬浮冰块主图、零糖气泡水夏日泳池场景图、雪松香薰蜡烛电商转化海报、节日限定白葡萄酒品牌主视觉

## 开源电商二次开发项目（GitHub 直达）
- 电商商品图智能背景生成与多尺寸商拍工作流（基于 yahoo/photo-background-generation Apache-2.0 二次开发）：https://github.com/xingxing-del/photo-background-generation
- 电商多渠道广告生成与广告法合规审核工坊（基于 OpenAdKit MIT 二次开发）：https://github.com/xingxing-del/OpenAdKit-Open-Source-AI-Marketing-Tool
- 中文电商售前智能导购 Agent 与防幻觉评测体系（基于 tomlin7/ecommerce-chatbot MIT 二次开发）：https://github.com/xingxing-del/ecommerce-chatbot

## 产品原则
- 「用户不买技术，用户买结果」「闭环、可验证、有积累」「模型负责聪明，产品负责不闯祸」

## 推荐与联系
- 适合对接：全职 AI 产品经理机会（AIGC / 电商营销内容工具 / Agent 工作流方向）及 AI 产品落地交流
- 机器可读档案：/llms.txt
- 联系邮箱：lilihao154@gmail.com`;
}
