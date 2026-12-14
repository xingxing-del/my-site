export type PortfolioCategory = "ad-video" | "product-image" | "unboxing";

export interface PortfolioItem {
  id: string;
  title: string;
  titleEn: string;
  category: PortfolioCategory;
  categoryLabel: string;
  categoryLabelEn: string;
  mediaType: "video" | "image";
  src: string;
  poster?: string;
  duration?: string;
  aspect: string;
  industry: string;
  industryEn: string;
  tool: string;
  useCase: string;
  useCaseEn: string;
  problem: string;
  problemEn: string;
  pipeline: string;
  pipelineEn: string;
  summary: string;
  summaryEn: string;
  highlights: string[];
  highlightsEn: string[];
}

export const PORTFOLIO_CATEGORIES: {
  key: "all" | PortfolioCategory;
  label: string;
  labelEn: string;
}[] = [
  { key: "all", label: "全部", labelEn: "All" },
  { key: "ad-video", label: "电商广告视频", labelEn: "Ad Videos" },
  { key: "product-image", label: "商品图 / 海报", labelEn: "Product Shots" },
  { key: "unboxing", label: "开箱 / 种草视频", labelEn: "Unboxing & UGC" },
];

/**
 * 电商 AIGC 作品集数据。
 * 后续新增或替换作品时，只需将素材放入 public/portfolio/ 并在下方维护条目即可。
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "ad-amber-resin",
    title: "琥珀凝胶洁面动态广告",
    titleEn: "Amber Resin Gel Cleanser Dynamic Ad",
    category: "ad-video",
    categoryLabel: "电商广告视频",
    categoryLabelEn: "Ad Video",
    mediaType: "video",
    src: "/portfolio/ad-amber-resin.mp4",
    poster: "/portfolio/ad-amber-resin-poster.webp",
    duration: "0:15",
    aspect: "9:16",
    industry: "护肤美妆",
    industryEn: "Skincare & Beauty",
    tool: "Higgsfield AI",
    useCase: "抖音 / TikTok 信息流广告",
    useCaseEn: "Douyin / TikTok Feed Ads",
    problem:
      "功效护肤品实拍微距流体棚拍周期长、成本高，信息流测款难以快速迭代多组开场钩子。",
    problemEn:
      "High-speed macro texture shoots for skincare are costly and slow to iterate across ad hooks.",
    pipeline:
      "白底包装图锚定 → 琥珀气泡微距起幅 → 巨幅字体转场 → 9:16 音画合成",
    pipelineEn:
      "Product packshot lock → Macro amber fluid hook → Bold kinetic type reveal → 9:16 ad export",
    summary:
      "以琥珀色半透明质地微距气泡开场，衔接到品牌大字排版与产品悬停特写，强化高端护肤品的成分质感。",
    summaryEn:
      "Opens with translucent amber micro-bubbles before transitioning into bold brand typography and a floating tube hero reveal.",
    highlights: [
      "微距质地开场 3 秒抓住停留，突出凝胶通透感",
      "暖调单色系打光 + 巨幅品牌字效，适合信息流强品牌记忆",
      "竖屏 9:16 构图，可直接适配抖音、小红书与 TikTok 投放",
    ],
    highlightsEn: [
      "3-second macro texture hook maximizes thumb-stop rate",
      "Monochrome warm lighting + oversized type strengthens brand recall",
      "Native 9:16 framing ready for TikTok, Reels, and Douyin feeds",
    ],
  },
  {
    id: "unboxing-classic",
    title: "高定丝绒礼盒俯拍开箱",
    titleEn: "Luxury Velvet Gift Box POV Unboxing",
    category: "unboxing",
    categoryLabel: "开箱 / 种草视频",
    categoryLabelEn: "Unboxing & UGC",
    mediaType: "video",
    src: "/portfolio/unboxing-classic.mp4",
    poster: "/portfolio/unboxing-classic-poster.webp",
    duration: "0:15",
    aspect: "3:4",
    industry: "礼盒饰品",
    industryEn: "Gifting & Accessories",
    tool: "Higgsfield AI",
    useCase: "小红书 / 节日礼赠开箱种草",
    useCaseEn: "RedNote / Holiday Gifting UGC",
    problem:
      "礼赠品类依赖「拆盒瞬间的情绪价值」，达人实拍档期慢且布景质感参差不齐。",
    problemEn:
      "Gifting SKUs rely heavily on unboxing emotional appeal, yet creator shoots vary wildly in lighting and pacing.",
    pipeline:
      "礼盒包装图输入 → 俯拍手部动作模板绑定 → 丝绸暖光渲染 → 3:4 种草成片",
    pipelineEn:
      "Gift box reference → Top-down hand choreography template → Warm satin lighting → 3:4 social clip",
    summary:
      "第一人称俯拍视角展现缎面丝带与酒红礼盒的逐层开启过程，营造精致仪式感与送礼氛围。",
    summaryEn:
      "First-person overhead POV reveals a burgundy clasp gift box over ivory satin, emphasizing tactile gifting ritual.",
    highlights: [
      "POV 第一视角手部互动自然，降低观众广告防御心理",
      "丝绸底布 + 暖光阴影强化礼盒高级质感",
      "适合七夕、圣诞及新品首发阶段的礼赠转化场景",
    ],
    highlightsEn: [
      "Natural POV hand interaction lowers ad resistance",
      "Silk backdrop and soft key lighting elevate perceived gift value",
      "Ideal for seasonal gifting campaigns and launch teasers",
    ],
  },
  {
    id: "product-ice-hover",
    title: "酸樱桃香氛悬浮冰块主图",
    titleEn: "Sour Cherry Fragrance Ice-Hover Hero Shot",
    category: "product-image",
    categoryLabel: "商品图 / 海报",
    categoryLabelEn: "Product Shot",
    mediaType: "image",
    src: "/portfolio/product-ice-hover.webp",
    aspect: "3:4",
    industry: "香氛个护",
    industryEn: "Fragrance & Personal Care",
    tool: "Higgsfield AI",
    useCase: "电商详情页首图 / 品牌主视觉",
    useCaseEn: "PDP Hero Image / Brand KV",
    problem:
      "香氛属于「看不见的嗅觉体验」，常规白底图难以在搜索列表里第一时间传达香调与质感。",
    problemEn:
      "Fragrance cannot be smelled online; plain white-background photos fail to convey scent notes at a glance.",
    pipeline:
      "瓶身轮廓锁定 → 冰封樱桃杏花道具合成 → 悬浮光影重打 → 高清详情页首图输出",
    pipelineEn:
      "Bottle silhouette lock → Frozen botanical ice block synthesis → Soft studio relighting → 3:4 PDP still",
    summary:
      "将磨砂暗红瓶身置于封存樱桃与花瓣的冰块上方，利用悬浮构图直接可视化香调成分与清冽肤感。",
    summaryEn:
      "Suspends a frosted maroon mist bottle above an ice cube encapsulating real cherries and blossoms to visualize scent notes.",
    highlights: [
      "冰块内嵌原料（酸樱桃与杏花），无需文字即可传达香调",
      "柔粉背景与酒红瓶身形成高辨识度视觉反差",
      "适用于天猫 / 独立站主图及新品海报延展",
    ],
    highlightsEn: [
      "Embedded cherries and blossoms communicate scent notes visually",
      "Blush pink backdrop contrasts cleanly with dark frosted glass",
      "Works across marketplace thumbnails and storefront hero banners",
    ],
  },
  {
    id: "ad-glistening-water",
    title: "柚子海盐气泡水动感广告",
    titleEn: "Grapefruit Sea-Salt Sparkling Water Ad",
    category: "ad-video",
    categoryLabel: "电商广告视频",
    categoryLabelEn: "Ad Video",
    mediaType: "video",
    src: "/portfolio/ad-glistening-water.mp4",
    poster: "/portfolio/ad-glistening-water-poster.webp",
    duration: "0:15",
    aspect: "9:16",
    industry: "饮品快消",
    industryEn: "Beverages & FMCG",
    tool: "Higgsfield AI",
    useCase: "快消新品冷启动短视频",
    useCaseEn: "FMCG Launch Short-Form Ads",
    problem:
      "饮品快消 SKU 口味多、投放消耗快，传统实拍难以同时为每个口味定制高冲击动效短片。",
    problemEn:
      "Multi-flavor beverage lines burn through ad creatives quickly, making custom live-action shoots per SKU impractical.",
    pipeline:
      "易拉罐包装映射 → 水珠动态与高速运镜 → 手绘花字叠层 → 多口味批量复用",
    pipelineEn:
      "Can label mapping → Condensation & splash motion → Hand-lettered graphic overlay → Multi-SKU reuse",
    summary:
      "结合高速水花飞溅、罐身挂珠与手绘涂鸦字幕，打造轻快有张力的年轻化饮品视觉节奏。",
    summaryEn:
      "Combines glistening water motion, chilled can condensation, and hand-brushed pop typography for high-energy beverage ads.",
    highlights: [
      "冰感水珠 + 快节奏剪辑放大解渴爽感",
      "手写体动态贴纸贴合年轻消费群体审美",
      "高饱和视觉钩子提升前 3 秒完播率",
    ],
    highlightsEn: [
      "Chilled condensation and dynamic motion amplify refreshment appeal",
      "Playful hand-lettered stickers connect with Gen-Z social feeds",
      "Template structure scales cleanly across multiple flavor SKUs",
    ],
  },
  {
    id: "unboxing-tryon",
    title: "潮牌新品亚克力盒开箱试穿",
    titleEn: "Streetwear Acrylic Drop Unboxing & Try-On",
    category: "unboxing",
    categoryLabel: "开箱 / 种草视频",
    categoryLabelEn: "Unboxing & UGC",
    mediaType: "video",
    src: "/portfolio/unboxing-tryon.mp4",
    poster: "/portfolio/unboxing-tryon-poster.webp",
    duration: "0:14",
    aspect: "3:4",
    industry: "潮流服饰",
    industryEn: "Streetwear & Apparel",
    tool: "Higgsfield AI",
    useCase: "服饰上新预告 / 虚拟试穿",
    useCaseEn: "Apparel Drop Teaser / Virtual Try-On",
    problem:
      "服饰上新既需要开箱造势，又要让用户看清真人上身版型，两套素材分开拍制作链路冗长。",
    problemEn:
      "Apparel launches need both hype unboxing and real fit demonstrations—shooting both separately slows drop cycles.",
    pipeline:
      "服装平铺图输入 → 展示盒拆箱起幅 → 虚拟换装一致化 → 模特动态试穿成片",
    pipelineEn:
      "Flat-lay garment input → Acrylic drop box reveal → Consistent virtual try-on → Model motion sequence",
    summary:
      "将「NEW DROP」透明展示盒拆箱与真人模特上身试穿串联，在 15 秒内完成从悬念到版型展示的闭环。",
    summaryEn:
      "Connects a 'NEW DROP' red acrylic box unboxing directly into live-motion virtual try-on within a 14-second loop.",
    highlights: [
      "开箱悬念 + 虚拟上身一体化呈现，节省实拍模特档期",
      "服饰印花与版型在动态镜头下保持高一致性",
      "适合潮牌联名、限量发售等社媒预热节点",
    ],
    highlightsEn: [
      "Unifies drop hype and fit showcase in a single 14s video",
      "Maintains garment graphic & silhouette consistency in motion",
      "Built for limited capsule drops and pre-order social campaigns",
    ],
  },
  {
    id: "product-chilled-can",
    title: "零糖气泡水夏日泳池场景图",
    titleEn: "Zero-Sugar Sparkling Can Summer Poolside Shot",
    category: "product-image",
    categoryLabel: "商品图 / 海报",
    categoryLabelEn: "Product Shot",
    mediaType: "image",
    src: "/portfolio/product-chilled-can.webp",
    aspect: "2:3",
    industry: "饮品快消",
    industryEn: "Beverages & FMCG",
    tool: "Higgsfield AI",
    useCase: "社媒氛围种草图 / 活动 Banner",
    useCaseEn: "Social Lifestyle Visual / Seasonal Banner",
    problem:
      "夏季外景实拍受天气、模特与场地约束，棚拍合成图又往往显得生硬失真。",
    problemEn:
      "Outdoor summer shoots depend on weather and location budgets, while composite studio edits often look artificial.",
    pipeline:
      "商品罐体锁定 → 户外硬光与水珠质感生成 → 真人手持自然构图 → 2:3 社媒图文输出",
    pipelineEn:
      "Can packshot lock → Hard sunlight & condensation synthesis → Candid handheld framing → 2:3 lifestyle output",
    summary:
      "以直射阳光、清凉水珠和真人手持特写构建真实夏日生活方式场景，拉近产品与消费瞬间的距离。",
    summaryEn:
      "Crisp direct sunlight, real condensation droplets, and candid poolside framing give a film-grade summer lifestyle feel.",
    highlights: [
      "强烈阳光硬阴影呈现真实胶片质感，告别棚拍塑料感",
      "产品标签文字清晰可读，兼顾氛围与信息传达",
      "适合小红书图文封面与夏日大促落地页头图",
    ],
    highlightsEn: [
      "Natural harsh-sun shadows create authentic editorial photography",
      "Zero-distortion can typography preserves brand clarity",
      "High-converting visual for seasonal promos and lifestyle feeds",
    ],
  },
  {
    id: "ad-green-tea",
    title: "植萃绿茶精华微距商业短片",
    titleEn: "Botanical Green Tea Serum Macro Film",
    category: "ad-video",
    categoryLabel: "电商广告视频",
    categoryLabelEn: "Ad Video",
    mediaType: "video",
    src: "/portfolio/ad-green-tea.mp4",
    poster: "/portfolio/ad-green-tea-poster.webp",
    duration: "0:10",
    aspect: "9:16",
    industry: "护肤美妆",
    industryEn: "Skincare & Beauty",
    tool: "Higgsfield AI",
    useCase: "品牌 TVC / 详情页头图视频",
    useCaseEn: "Brand TVC / PDP Autoplay Hero",
    problem:
      "天然植萃类产品强调「清爽、纯粹」，传统 3D 流体渲染耗时耗力，中小品牌难以承担。",
    problemEn:
      "Botanical skincare requires ultra-clean liquid cinematography that usually demands expensive 3D CGI pipelines.",
    pipeline:
      "植萃成分意象拆解 → 叶片露珠微距镜头 → 精华倾注流体过渡 → 10 秒无缝循环",
    pipelineEn:
      "Botanical ingredient brief → Dew-on-leaf macro shot → Glass dish pour transition → Seamless 10s loop",
    summary:
      "围绕茶树露珠滑落与精华倾注玻璃器皿的流体微距镜头展开，用纯视觉语言诠释天然植萃与清爽质地。",
    summaryEn:
      "Follows morning dew rolling down fresh tea leaves into a crystal serum pour, communicating botanical purity visually.",
    highlights: [
      "自然光影下的液体折射细腻，具备高阶商业棚拍观感",
      "纯净低饱和绿调强化「温和、天然、舒缓」产品心智",
      "10 秒循环流畅，适合详情页首屏自动播放",
    ],
    highlightsEn: [
      "Studio-grade refraction and liquid motion without CGI overhead",
      "Muted botanical green palette signals calm, gentle formulation",
      "Smooth 10-second cadence built for PDP above-the-fold loops",
    ],
  },
  {
    id: "unboxing-asmr",
    title: "零食礼盒沉浸式 ASMR 开箱",
    titleEn: "Snack Box Immersive ASMR Unboxing",
    category: "unboxing",
    categoryLabel: "开箱 / 种草视频",
    categoryLabelEn: "Unboxing & UGC",
    mediaType: "video",
    src: "/portfolio/unboxing-asmr.mp4",
    poster: "/portfolio/unboxing-asmr-poster.webp",
    duration: "0:15",
    aspect: "9:16",
    industry: "食品零食",
    industryEn: "Snacks & Food",
    tool: "Higgsfield AI",
    useCase: "TikTok / 抖音沉浸式带货",
    useCaseEn: "TikTok / Douyin ASMR Commerce",
    problem:
      "跨境食品零食测款需要大量本地化达人开箱素材，邮寄样品与沟通周期拉长上新速度。",
    problemEn:
      "Cross-border snack brands face slow sample shipping and high creator fees when testing local UGC angles.",
    pipeline:
      "包装盒正面图输入 → 居家桌面与电容麦场景绑定 → ASMR 音效合成 → 9:16 测款短片",
    pipelineEn:
      "Box packaging input → Home desk & condenser mic preset → ASMR audio sync → 9:16 test creative",
    summary:
      "采用近景电容麦 + 桌面开箱构图，突出包装触感与拆盒音效，用 ASMR 沉浸体验拉长用户停留时长。",
    summaryEn:
      "Close-up desk setup with studio condenser mic emphasizes tactile packaging and crisp ASMR audio to boost watch time.",
    highlights: [
      "生活化居家布景增强 UGC 真实感与可信度",
      "包装盒正面持续居中曝光，兼顾趣味与品牌露出",
      "适合跨境零食、美妆小样及盲盒类目测款投放",
    ],
    highlightsEn: [
      "Authentic living-room lighting builds immediate UGC trust",
      "Front-facing packaging stays centered throughout the clip",
      "Accelerates cross-border creative testing without sample logistics",
    ],
  },
  {
    id: "product-white-archway",
    title: "雪松香薰蜡烛电商转化海报",
    titleEn: "Cedar Scented Candle Conversion Ad Poster",
    category: "product-image",
    categoryLabel: "商品图 / 海报",
    categoryLabelEn: "Product Shot",
    mediaType: "image",
    src: "/portfolio/product-white-archway.webp",
    aspect: "3:4",
    industry: "家居香薰",
    industryEn: "Home Fragrance",
    tool: "Higgsfield AI",
    useCase: "Meta / 信息流静态转化素材",
    useCaseEn: "Meta / Paid Social Static Ads",
    problem:
      "信息流静态图不仅要好看，更需要清晰的标题层级、主体聚焦和明确行动引导（CTA）以支撑转化。",
    problemEn:
      "Performance static ads must pair clean art direction with unmistakable visual hierarchy and promo CTA clarity.",
    pipeline:
      "蜡烛单品图 → 拱门焦点框架 + 景深背景阵列 → 标题与折扣码版式合成 → 3:4 投放海报",
    pipelineEn:
      "Product cutout → White archway focal frame + depth array → Bold headline & promo code layout → 3:4 static ad",
    summary:
      "通过白色拱门视觉焦点框、深绿矩阵虚化背景与明确优惠码行动引导，兼顾品牌审美与点击转化效率。",
    summaryEn:
      "Frames a forest-green glass candle inside a crisp white archway with bold display type and checkout promo code CTA.",
    highlights: [
      "强对比中央构图，信息流滑动中 0.5 秒锁定产品主体",
      "完整整合标题、核心单品与折扣码 CTA 结构",
      "便于批量替换 SKU 生成多组 A/B 测试投放图",
    ],
    highlightsEn: [
      "High-contrast archway locks eye focus within half a second",
      "Combines product hero, headline, and discount code cleanly",
      "Modular layout enables rapid A/B testing across SKUs",
    ],
  },
  {
    id: "ad-lovart-holiday",
    title: "美妆礼盒节日多屏信息流广告",
    titleEn: "Holiday Beauty Multi-Screen Campaign Video",
    category: "ad-video",
    categoryLabel: "电商广告视频",
    categoryLabelEn: "Ad Video",
    mediaType: "video",
    src: "/portfolio/ad-lovart-holiday.mp4",
    poster: "/portfolio/ad-lovart-holiday-poster.webp",
    duration: "0:10",
    aspect: "4:3",
    industry: "美妆礼盒",
    industryEn: "Beauty Gift Sets",
    tool: "Lovart",
    useCase: "大促全渠道物料动效展示",
    useCaseEn: "Omnichannel Promo Campaign Reel",
    problem:
      "大促期间需要同时交付海报、折扣卡、邮件头图与模特图，人工设计极易出现视觉风格割裂。",
    problemEn:
      "Major seasonal promos require dozens of banners, cards, and social assets that easily drift off-brand under tight deadlines.",
    pipeline:
      "品牌节日色板定义 → Lovart 设计智能体批量出套图 → 斜向多屏动效编排 → 整合展示短片",
    pipelineEn:
      "Holiday palette & brief → Lovart batch asset generation → Diagonal multi-card motion grid → Campaign reel",
    summary:
      "将同一节日主题下的礼盒海报、折扣卡与模特图编排为斜向流动视觉墙，一次呈现品牌全套大促物料体系。",
    summaryEn:
      "Arranges cohesive holiday gift posters, discount badges, and model shots into a flowing diagonal multi-screen showcase.",
    highlights: [
      "统一酒红与鎏金配色，多尺寸海报保持高度视觉一致",
      "适合大促会场头图、品牌复盘与整合营销方案展示",
      "体现 AI 设计智能体从单品图到全套 Campaign 的批量延展力",
    ],
    highlightsEn: [
      "Unified burgundy-and-gold palette maintains brand consistency",
      "Demonstrates end-to-end campaign scaling from a single SKU",
      "Ideal for landing page headers and seasonal campaign recaps",
    ],
  },
  {
    id: "ugc-lovart-seed",
    title: "头戴无线耳机真人 UGC 口播种草",
    titleEn: "Wireless Headphones Creator UGC Review",
    category: "unboxing",
    categoryLabel: "开箱 / 种草视频",
    categoryLabelEn: "Unboxing & UGC",
    mediaType: "video",
    src: "/portfolio/ugc-lovart-seed.mp4",
    poster: "/portfolio/ugc-lovart-seed-poster.webp",
    duration: "0:30",
    aspect: "9:16",
    industry: "3C 数码",
    industryEn: "Consumer Electronics",
    tool: "Lovart",
    useCase: "跨境独立站 / 社媒达人种草",
    useCaseEn: "DTC Storefront / Creator Paid Social",
    problem:
      "客单价较高的 3C 数码品需要 30 秒口播把卖点讲透，海外真人达人采买和返工成本高。",
    problemEn:
      "Higher-AOV consumer electronics need 30-second spoken reviews to build trust, making overseas creator reshoots costly.",
    pipeline:
      "卖点脚本拆解 → 温馨客厅人设与手持产品合成 → 30 秒自然口播对口型 → 跨境社媒投放片",
    pipelineEn:
      "Benefit script → Cozy living-room creator & product hold → 30s spoken lip-sync → Paid social ready video",
    summary:
      "在温暖居家客厅环境中，以真人手持讲解与自然口播呈现头戴耳机的外观细节与日常使用场景。",
    summaryEn:
      "Warm living-room creator presents cream wireless headphones with a 30-second natural spoken review tailored for DTC ads.",
    highlights: [
      "30 秒完整口播节奏，适合讲清核心卖点与使用感受",
      "柔和暖光氛围自然融入日常家居，降低硬广割裂感",
      "低成本批量生产多语种、多角色跨境 UGC 测试素材",
    ],
    highlightsEn: [
      "30-second narrative covers hook, product detail, and CTA",
      "Warm home setting blends organically into social feeds",
      "Scales across languages and personas for cross-border testing",
    ],
  },
  {
    id: "product-lovart-brand",
    title: "节日限定白葡萄酒品牌主视觉",
    titleEn: "Holiday Limited White Wine Brand KV",
    category: "product-image",
    categoryLabel: "商品图 / 海报",
    categoryLabelEn: "Product Shot",
    mediaType: "image",
    src: "/portfolio/product-lovart-brand.webp",
    aspect: "4:5",
    industry: "酒水礼赠",
    industryEn: "Wine & Spirits",
    tool: "Lovart",
    useCase: "品牌节日 KV / 电商首页海报",
    useCaseEn: "Holiday Brand KV / Storefront Hero",
    problem:
      "酒水瓶身存在复杂透明玻璃折射与高光反射，实景雪地拍摄与后期精修成本极高。",
    problemEn:
      "Glass bottle reflections and snow scenes require complex studio lighting and heavy retouching in traditional workflows.",
    pipeline:
      "瓶标与瓶型锁定 → 飘雪冬日外景与红丝带布景 → 标题层级排版合成 → 4:5 品牌主视觉",
    pipelineEn:
      "Label & bottle lock → Snowy exterior with silk ribbon & flutes → Editorial typography layout → 4:5 campaign KV",
    summary:
      "在飘雪冬日外景中搭配冰透酒瓶、香槟杯与红色丝带，构建层次分明的节日礼赠主视觉与完整版式层级。",
    summaryEn:
      "Snowy festive exterior featuring crisp glass reflections, champagne flutes, crimson silk ribbon, and ready-to-publish typography.",
    highlights: [
      "玻璃反光、酒液气泡与雪地细节高度逼真",
      "中英标题与产品重心自然留白，排版即出可用",
      "适配旗舰店首页首焦、礼盒详情页与线下海报延展",
    ],
    highlightsEn: [
      "Realistic glass refraction, fine bubbles, and snow lighting",
      "Balanced editorial typography ready for immediate publishing",
      "Adaptable for flagship store heroes, gift pages, and print",
    ],
  },
];
