/**
 * Interactive browser engines powering the 3 live e-commerce AI Demos:
 * 1. /demos/photo-studio   — mirrors xingxing-del/photo-background-generation (ecommerce_studio/)
 * 2. /demos/ad-compliance  — mirrors xingxing-del/OpenAdKit-Open-Source-AI-Marketing-Tool (lib/cn-ecommerce-compliance.ts)
 * 3. /demos/shopping-agent — mirrors xingxing-del/ecommerce-chatbot (server/services/cn_shopping_guide.py + server/eval/)
 */

/* ============================================================================
 * DEMO 1: 电商商品图背景生成与多尺寸商拍工作流
 * ========================================================================== */

export interface PhotoCategoryPreset {
  key: string;
  nameZh: string;
  nameEn: string;
  sampleSku: string;
  samplePoints: string;
  previewImage: string;
  backdropGradient: string;
  scenePrompt: string;
  lightingPrompt: string;
  negativePrompt: string;
  condScale: number;
  guidanceScale: number;
  palette: string[];
}

export interface PhotoChannelSpec {
  key: "taobao_main_1x1" | "xhs_pdp_3x4" | "douyin_ad_9x16" | "amazon_hero_4x5";
  nameZh: string;
  nameEn: string;
  aspectRatio: string;
  ratioNum: number; // width / height
  width: number;
  height: number;
  safeZone: [number, number, number, number]; // [x0, y0, x1, y1]
  minArea: number;
  maxArea: number;
  hudNoteZh: string;
  hudNoteEn: string;
}

export const PHOTO_CATEGORY_PRESETS: PhotoCategoryPreset[] = [
  {
    key: "beauty_amber_glass",
    nameZh: "美妆护肤 · 琥珀质感微距",
    nameEn: "Beauty — Amber Glass Macro",
    sampleSku: "琥珀玻尿酸修护精华 50ml",
    samplePoints: "微距通透质感,深层锁水,敏肌温和",
    previewImage: "/portfolio/product-ice-hover.webp",
    backdropGradient:
      "radial-gradient(circle at 30% 25%, rgba(251, 191, 36, 0.34), rgba(120, 53, 15, 0.42) 55%, rgba(15, 23, 42, 0.92))",
    scenePrompt:
      "placed on a translucent warm amber stone pedestal surrounded by subtle water droplets and soft botanical shadows, luxury skincare campaign set",
    lightingPrompt:
      "golden hour rim lighting, soft caustics through glass, crisp specular reflections, commercial macro photography, 8k studio clarity",
    negativePrompt:
      "extra bottles, deformed label, distorted text, blurry edges, cluttered background, watermark, cartoon, low contrast",
    condScale: 1.0,
    guidanceScale: 7.5,
    palette: ["#F5E6D3", "#C67C3B", "#2B1E17"],
  },
  {
    key: "beverage_chilled_ice",
    nameZh: "食品饮料 · 冰块水花高光",
    nameEn: "Beverage — Chilled Ice Studio",
    sampleSku: "0 糖冷萃柚子气泡茶 330ml",
    samplePoints: "0糖清爽,冰感气泡,解腻解暑",
    previewImage: "/portfolio/product-chilled-can.webp",
    backdropGradient:
      "radial-gradient(circle at 70% 22%, rgba(56, 189, 248, 0.38), rgba(14, 116, 144, 0.44) 55%, rgba(7, 17, 28, 0.94))",
    scenePrompt:
      "resting on crystal-clear crushed ice cubes with cold mist vapor and clean citrus garnish accents, minimalist refrigerated tabletop",
    lightingPrompt:
      "high-speed commercial tabletop strobe, crisp icy highlights, cool cyan rim glow, razor sharp condensation droplets",
    negativePrompt:
      "melted muddy water, warped packaging, duplicate cans, unreadable logo, human hands, noisy grain",
    condScale: 1.0,
    guidanceScale: 8.0,
    palette: ["#E0F2FE", "#38BDF8", "#0F172A"],
  },
  {
    key: "minimal_archway_luxury",
    nameZh: "轻奢家居 · 极简纯白拱门",
    nameEn: "Home Luxury — Minimal Archway",
    sampleSku: "雪松木质香薰蜡烛 220g",
    samplePoints: "天然大豆蜡,空间留香,礼盒质感",
    previewImage: "/portfolio/product-white-archway.webp",
    backdropGradient:
      "radial-gradient(circle at 45% 20%, rgba(226, 232, 240, 0.32), rgba(71, 85, 105, 0.42) 55%, rgba(15, 23, 42, 0.92))",
    scenePrompt:
      "centered on a matte travertine plinth inside a sunlit minimalist plaster archway, clean architectural geometry, calm editorial space",
    lightingPrompt:
      "soft natural window light from upper left, gentle architectural shadow falloff, high-end gallery product photography",
    negativePrompt:
      "harsh neon colors, cluttered props, crooked horizon, extra objects touching product, text overlay",
    condScale: 0.95,
    guidanceScale: 7.0,
    palette: ["#F8FAFC", "#CBD5E1", "#334155"],
  },
  {
    key: "consumer_electronics_desk",
    nameZh: "3C 数码 · 深空科技桌面",
    nameEn: "Electronics — Tech Studio Desk",
    sampleSku: "QuietAir 主动降噪无线耳机",
    samplePoints: "45dB降噪,金属质感,50小时续航",
    previewImage: "/portfolio/product-lovart-brand.webp",
    backdropGradient:
      "radial-gradient(circle at 25% 30%, rgba(96, 165, 250, 0.36), rgba(49, 46, 129, 0.48) 58%, rgba(7, 17, 28, 0.95))",
    scenePrompt:
      "positioned on a brushed dark anodized aluminum surface with subtle matte carbon texture and soft ambient edge light",
    lightingPrompt:
      "precision key light highlighting metallic bevels, cool blue-indigo rim accent, clean industrial design commercial shot",
    negativePrompt:
      "messy cables, fingerprints, dust, extra gadgets, lens flare covering product, distorted ports",
    condScale: 1.0,
    guidanceScale: 7.5,
    palette: ["#0F172A", "#60A5FA", "#94A3B8"],
  },
  {
    key: "apparel_editorial_studio",
    nameZh: "服饰箱包 · 杂志棚拍质感",
    nameEn: "Apparel — Editorial Cyclorama",
    sampleSku: "极简托特通勤皮包",
    samplePoints: "头层牛皮,大容量轻便,通勤百搭",
    previewImage: "/portfolio/product-white-archway.webp",
    backdropGradient:
      "radial-gradient(circle at 60% 25%, rgba(168, 162, 158, 0.34), rgba(68, 64, 60, 0.44) 55%, rgba(15, 23, 42, 0.94))",
    scenePrompt:
      "styled on a seamless warm limestone studio floor with soft linen drape in the distant background, modern lookbook composition",
    lightingPrompt:
      "diffused octabox soft lighting preserving fabric texture and stitching detail, balanced neutral shadows",
    negativePrompt:
      "extra straps, distorted fabric weave, mannequins, cropped edges, busy street crowd",
    condScale: 0.95,
    guidanceScale: 7.0,
    palette: ["#F5F5F4", "#A8A29E", "#1C1917"],
  },
  {
    key: "health_organic_botanical",
    nameZh: "健康滋补 · 自然草本光影",
    nameEn: "Wellness — Organic Botanical",
    sampleSku: "植萃叶黄素护眼软糖 60粒",
    samplePoints: "天然植物提取,0蔗糖,办公护眼",
    previewImage: "/portfolio/product-ice-hover.webp",
    backdropGradient:
      "radial-gradient(circle at 35% 25%, rgba(125, 211, 252, 0.28), rgba(30, 58, 138, 0.42) 55%, rgba(7, 17, 28, 0.95))",
    scenePrompt:
      "set on pale natural oak wood with soft morning leaf shadows and clean ceramic accents in out-of-focus background",
    lightingPrompt:
      "clean daylight studio illumination, airy fresh mood, crisp foreground focus, natural color fidelity",
    negativePrompt:
      "medical clutter, artificial plastic look, dark gloomy shadows, text artifacts, extra capsules scattered over label",
    condScale: 0.95,
    guidanceScale: 7.5,
    palette: ["#E0F2FE", "#93C5FD", "#1E293B"],
  },
];

export const PHOTO_CHANNEL_SPECS: Record<PhotoChannelSpec["key"], PhotoChannelSpec> = {
  taobao_main_1x1: {
    key: "taobao_main_1x1",
    nameZh: "淘宝 / 天猫主图 (1:1)",
    nameEn: "Taobao Hero (1:1)",
    aspectRatio: "1:1",
    ratioNum: 1,
    width: 1024,
    height: 1024,
    safeZone: [0.12, 0.14, 0.88, 0.84],
    minArea: 0.18,
    maxArea: 0.58,
    hudNoteZh: "底部预留 16% 避让大促价格条，顶部预留 14% 避让品牌标。",
    hudNoteEn: "Keep bottom 16% clear for promo price ribbon and top 14% for brand badge.",
  },
  xhs_pdp_3x4: {
    key: "xhs_pdp_3x4",
    nameZh: "小红书 / 商详竖图 (3:4)",
    nameEn: "Xiaohongshu / PDP (3:4)",
    aspectRatio: "3:4",
    ratioNum: 0.75,
    width: 960,
    height: 1280,
    safeZone: [0.1, 0.12, 0.9, 0.86],
    minArea: 0.16,
    maxArea: 0.55,
    hudNoteZh: "上下保留呼吸感与质感留白，便于封面大字标题排布。",
    hudNoteEn: "Leave clean breathing room top & bottom for editorial cover typography.",
  },
  douyin_ad_9x16: {
    key: "douyin_ad_9x16",
    nameZh: "抖音 / TikTok 竖屏 (9:16)",
    nameEn: "Douyin / TikTok (9:16)",
    aspectRatio: "9:16",
    ratioNum: 9 / 16,
    width: 1080,
    height: 1920,
    safeZone: [0.08, 0.16, 0.8, 0.68],
    minArea: 0.12,
    maxArea: 0.48,
    hudNoteZh: "右侧预留 20% 避让点赞评论栏，底部预留 32% 避让商品卡与文案。",
    hudNoteEn: "Keep right 20% clear for engagement icons and bottom 32% for product card/captions.",
  },
  amazon_hero_4x5: {
    key: "amazon_hero_4x5",
    nameZh: "Amazon A+ 跨境图 (4:5)",
    nameEn: "Amazon A+ (4:5)",
    aspectRatio: "4:5",
    ratioNum: 0.8,
    width: 1024,
    height: 1280,
    safeZone: [0.1, 0.1, 0.9, 0.88],
    minArea: 0.2,
    maxArea: 0.6,
    hudNoteZh: "主体居中偏稳，确保英文包装文字与边缘零扩张失真。",
    hudNoteEn: "Balanced center framing preserving packaging text fidelity with zero edge expansion.",
  },
};

export interface PhotoQAResult {
  passed: boolean;
  areaRatio: number;
  inSafeZone: boolean;
  bbox: [number, number, number, number];
  warnings: string[];
}

export function evaluatePhotoSafeZone(
  centerX: number,
  centerY: number,
  widthFrac: number,
  heightFrac: number,
  channel: PhotoChannelSpec,
): PhotoQAResult {
  const x0 = Math.max(0, Number((centerX - widthFrac / 2).toFixed(4)));
  const y0 = Math.max(0, Number((centerY - heightFrac / 2).toFixed(4)));
  const x1 = Math.min(1, Number((centerX + widthFrac / 2).toFixed(4)));
  const y1 = Math.min(1, Number((centerY + heightFrac / 2).toFixed(4)));
  const area = Number(((x1 - x0) * (y1 - y0)).toFixed(4));
  const [sx0, sy0, sx1, sy1] = channel.safeZone;
  const inSafeZone = x0 >= sx0 && y0 >= sy0 && x1 <= sx1 && y1 <= sy1;

  const warnings: string[] = [];
  if (!inSafeZone) {
    warnings.push(
      `商品主体超出 ${channel.nameZh} 安全区 [${sx0}, ${sy0}, ${sx1}, ${sy1}]，易被平台价格条或互动栏遮挡。`,
    );
  }
  if (area < channel.minArea) {
    warnings.push(
      `主体占比偏小 (${(area * 100).toFixed(1)}% < ${(channel.minArea * 100).toFixed(0)}%)，建议放大商品主体以提升搜索点击率。`,
    );
  }
  if (area > channel.maxArea) {
    warnings.push(
      `主体占比过大 (${(area * 100).toFixed(1)}% > ${(channel.maxArea * 100).toFixed(0)}%)，背景空间不足且易出现边缘扩张。`,
    );
  }

  return {
    passed: warnings.length === 0,
    areaRatio: area,
    inSafeZone,
    bbox: [x0, y0, x1, y1],
    warnings,
  };
}

export function composePhotoPrompt(
  skuName: string,
  sellingPoints: string,
  preset: PhotoCategoryPreset,
  channel: PhotoChannelSpec,
): string {
  const cleanedPoints = sellingPoints
    .split(/[,，、/]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .join(", ");
  const hook = cleanedPoints ? `visual mood highlighting ${cleanedPoints}, ` : "";
  return `Commercial e-commerce product photography of ${skuName || preset.sampleSku}, ${preset.scenePrompt}, ${hook}${preset.lightingPrompt}, clean negative space tailored for ${channel.aspectRatio} layout, preserve original product silhouette and label fidelity with zero object expansion`;
}

/* ============================================================================
 * DEMO 2: 电商多渠道广告生成与广告法合规审核工坊
 * ========================================================================== */

export type AdChannelKey = "douyin_feed" | "xiaohongshu_note" | "taobao_pdp" | "tiktok_shop";

export interface AdChannelProfile {
  key: AdChannelKey;
  label: string;
  labelEn: string;
  maxHeadlineChars: number;
  recommendedBodyRange: [number, number];
  structureHint: string;
}

export interface AdBrandTemplate {
  slug: string;
  name: string;
  emoji: string;
  industry: string;
  tone: string;
  audience: string;
  keyBenefits: string[];
  wordsToAvoid: string[];
  sampleSku: string;
  sampleOffer: string;
  badHeadline: string;
  badCopy: string;
  goodHeadline: string;
  goodCopy: string;
}

export interface AdComplianceFinding {
  ruleId: string;
  category: string;
  severity: "blocker" | "warning";
  matched: string;
  reason: string;
  suggestion: string;
}

export interface AdCopyAuditReport {
  channel: AdChannelKey;
  passed: boolean;
  score: number;
  blockers: number;
  warnings: number;
  charCount: number;
  headlineChars: number;
  headlineLengthOk: boolean;
  findings: AdComplianceFinding[];
  notes: string[];
}

export const AD_CHANNELS: Record<AdChannelKey, AdChannelProfile> = {
  douyin_feed: {
    key: "douyin_feed",
    label: "抖音信息流 / 千川投流",
    labelEn: "Douyin Feed Ads",
    maxHeadlineChars: 30,
    recommendedBodyRange: [60, 260],
    structureHint: "3秒痛点/视觉钩子 → 真实场景痛点放大 → 产品实测对比 → 利益点与转化指令",
  },
  xiaohongshu_note: {
    key: "xiaohongshu_note",
    label: "小红书种草笔记 / 聚光",
    labelEn: "Xiaohongshu Notes",
    maxHeadlineChars: 20,
    recommendedBodyRange: [120, 500],
    structureHint: "高共鸣标题（≤20字）→ 个人真实体验开场 → 3个细节卖点分点说明 → 温和互动收尾",
  },
  taobao_pdp: {
    key: "taobao_pdp",
    label: "淘宝 / 天猫详情页五段式",
    labelEn: "Taobao / Tmall PDP",
    maxHeadlineChars: 30,
    recommendedBodyRange: [100, 480],
    structureHint: "核心人群痛点 → 核心成分/工艺背书 → 实测对比证据 → 规格/赠品权益 → 售后保障",
  },
  tiktok_shop: {
    key: "tiktok_shop",
    label: "TikTok Shop / Amazon A+",
    labelEn: "TikTok Shop / Amazon",
    maxHeadlineChars: 80,
    recommendedBodyRange: [80, 400],
    structureHint: "3-second visual hook → live problem-solution demo → 3-bullet proof → low-friction CTA",
  },
};

export const AD_BRAND_TEMPLATES: AdBrandTemplate[] = [
  {
    slug: "cn_ecommerce_beauty",
    name: "国货美妆护肤 · 抖音 / 小红书",
    emoji: "✨",
    industry: "中国美妆护肤电商",
    tone: "真诚懂成分、克制有质感，像专业护肤顾问而非硬广叫卖",
    audience: "22-38岁都市女性，熬夜暗沉/换季敏肌人群，先看测评再下单",
    keyBenefits: ["温和复配体系，敏肌实测低刺激", "清爽水感质地，早晚叠涂不搓泥", "30天肤感体验保障"],
    wordsToAvoid: ["全网第一", "100%根治", "永久祛斑", "国家级配方", "最有效"],
    sampleSku: "森屿植萃 · 琥珀玻尿酸修护精华 50ml",
    sampleOffer: "活动期买正装赠 15ml 旅行中样",
    badHeadline: "全网第一修护精华闭眼入今天不买就亏大了太划算",
    badCopy:
      "全网第一修护精华！全网最低价抢购，涂抹三天永久祛斑、彻底治愈敏感肌，100%有效零差评！想入手的姐妹赶紧加我微信领隐藏大额券！",
    goodHeadline: "换季脸干卡粉？敏肌实测这瓶水感精华",
    goodCopy:
      "最近换季空调房待久了，上妆前两颊总是起皮卡粉。连续两周早晚用这款温和复配精华打底，水感质地推开很快吸收，后续叠涂防晒和粉底也不搓泥。早上起床皮肤状态稳了很多，适合追求精简护肤、想要日常保湿维稳的姐妹参考，规格和活动看左下角商品卡。",
  },
  {
    slug: "cn_ecommerce_fmcg",
    name: "新消费食品饮料 · 内容+货架",
    emoji: "🧊",
    industry: "新消费食品饮料电商",
    tone: "明快爽口、有生活烟火气，强感官代入（冰镇、气泡、回甘）",
    audience: "18-35岁上班族与年轻家庭，控糖低负担且注重口感",
    keyBenefits: ["0糖0脂配方，真实茶底冷萃", "冰镇后气泡口感更清爽", "多口味尝鲜装降低试错成本"],
    wordsToAvoid: ["全网最低价", "减肥神水", "绝对零热量", "顶级原料"],
    sampleSku: "冰雾茶研 · 0糖冷萃柚子气泡茶 330ml×12",
    sampleOffer: "整箱活动直降，下单加赠定制冰格",
    badHeadline: "全网最低价！喝一周直接7天瘦10斤的顶级神水",
    badCopy:
      "史无前例全网最低价！这款气泡茶号称7天瘦10斤，100%好评绝对安全，错过再无，私信领券立即站外下单！",
    goodHeadline: "外卖重油解腻救星！冰镇0糖柚子气泡茶",
    goodCopy:
      "中午吃完麻辣烫总想来口冰的，又怕普通甜饮负担太重。这箱 0 糖冷萃柚子气泡茶冰镇后开罐噗嗤一声特别解压，入口是干净的茶香和清冽微酸，没有厚重代糖尾味。放办公室冰箱随手拿一罐刚刚好，整箱多口味组合性价比很高，具体活动价看页面详情。",
  },
  {
    slug: "crossborder_dtc_tiktok",
    name: "跨境电商 DTC · TikTok Shop",
    emoji: "🌏",
    industry: "Cross-border DTC E-Commerce",
    tone: "Direct, creator-native, visual-first, problem-solution oriented",
    audience: "US/EU value-savvy shoppers aged 22-45 on TikTok & Amazon",
    keyBenefits: [
      "Solves daily clutter in under 30 seconds",
      "Durable anodized build with 1-year replacement",
      "Fast local warehouse shipping",
    ],
    wordsToAvoid: ["miracle cure", "guaranteed #1", "cheapest on Amazon"],
    sampleSku: "DeskFlow Magnetic Cable & MagSafe Dock",
    sampleOffer: "Bundle 2 & save 15% + free local shipping",
    badHeadline: "Guaranteed #1 Miracle Cure for Messy Desks — Best Ever!",
    badCopy:
      "This is guaranteed #1 and a miracle cure for desk chaos! 100%好评, cheapest deal ever, don't miss out.",
    goodHeadline: "30-second desk reset: magnetic dock tested side-by-side",
    goodCopy:
      "Watch how fast a tangled charging corner turns clean in under 30 seconds. Weighted anodized base stays put with one-hand release, holds phone + earbuds without slipping, and ships from our local warehouse with a 1-year hassle-free replacement. Tap the card below to compare bundle options.",
  },
];

const AD_COMPLIANCE_RULES: Array<{
  id: string;
  category: string;
  severity: "blocker" | "warning";
  pattern: RegExp;
  reason: string;
  suggestion: string;
}> = [
  {
    id: "cn-abs-superlative",
    category: "绝对化极限词",
    severity: "blocker",
    pattern: /(全网第一|销量第一|排名第一|行业第一|国家级|最高级|最佳|最好|顶级|极致|史无前例|独一无二|世界领先)/g,
    reason: "涉嫌违反《广告法》第九条绝对化用语规范，在千川/聚光/天猫审核中极易直接拒审。",
    suggestion: "改为可验证的克制表达，如「品牌热销款」「店铺高复购口碑款」「进阶质感之选」。",
  },
  {
    id: "cn-abs-price",
    category: "虚假低价/稀缺承诺",
    severity: "blocker",
    pattern: /(全网最低价|全网最低|史上最低|绝无仅有|错过再无)/g,
    reason: "涉及无依据的最低价或绝对稀缺承诺，易触发价格合规与虚假宣传风险。",
    suggestion: "改为明确的活动周期与机制说明，如「本次大促限时直降」「活动价以页面展示为准」。",
  },
  {
    id: "cn-medical-claim",
    category: "医疗/夸大功效宣称",
    severity: "blocker",
    pattern: /(根治|包治|药到病除|永久祛斑|彻底治愈|抗癌|防癌|治疗失眠|7天瘦10斤|立竿见影消炎)/g,
    reason: "普通商品/化妆品/食品严禁明示或暗示疾病治疗功能或夸大医学疗效。",
    suggestion: "聚焦日常护理与使用肤感/口感，如「帮助舒缓日常干燥」「温和维稳」「轻负担饮用体验」。",
  },
  {
    id: "cn-absolute-guarantee",
    category: "无依据绝对背书",
    severity: "warning",
    pattern: /(100%有效|100%好评|绝对安全|零差评|guaranteed #1|miracle cure)/gi,
    reason: "缺少第三方检测报告与统计口径支撑的绝对承诺，易被限流或要求补充证明。",
    suggestion: "改为带限定条件或实测样本说明的表达，如「基于品牌内部试用反馈」「温和配方适用日常护理」。",
  },
  {
    id: "cn-xhs-offplatform",
    category: "站外导流风险词",
    severity: "warning",
    pattern: /(加我微信|私信领券|加V|微信号|站外下单)/g,
    reason: "在小红书、抖音等内容电商平台出现站外导流词，极易触发限流或违规扣分。",
    suggestion: "引导站内闭环动作，如「点击左下角商品卡查看」「评论区留言肤质/尺码帮你参考」。",
  },
];

export function auditAdCopy(
  copy: string,
  channel: AdChannelKey,
  headline: string,
): AdCopyAuditReport {
  const profile = AD_CHANNELS[channel];
  const fullText = `${headline}\n${copy}`;
  const findings: AdComplianceFinding[] = [];

  for (const rule of AD_COMPLIANCE_RULES) {
    const regex = new RegExp(rule.pattern.source, rule.pattern.flags);
    const seen = new Set<string>();
    let match: RegExpExecArray | null;
    while ((match = regex.exec(fullText)) !== null) {
      const matched = match[0];
      if (seen.has(matched)) continue;
      seen.add(matched);
      findings.push({
        ruleId: rule.id,
        category: rule.category,
        severity: rule.severity,
        matched,
        reason: rule.reason,
        suggestion: rule.suggestion,
      });
    }
  }

  const blockers = findings.filter((f) => f.severity === "blocker").length;
  const warnings = findings.filter((f) => f.severity === "warning").length;
  const charCount = copy.trim().length;
  const headlineChars = headline.trim().length;
  const headlineLengthOk = headlineChars > 0 && headlineChars <= profile.maxHeadlineChars;

  const notes: string[] = [];
  if (headlineChars > profile.maxHeadlineChars) {
    notes.push(
      `标题字数 (${headlineChars}) 超出 ${profile.label} 建议上限 (${profile.maxHeadlineChars} 字)，建议精简保留核心卖点。`,
    );
  }
  const [minLen, maxLen] = profile.recommendedBodyRange;
  if (charCount < minLen) {
    notes.push(`正文偏短 (${charCount} 字 < 建议 ${minLen} 字)，建议补充真实使用场景或实测细节。`);
  } else if (charCount > maxLen) {
    notes.push(`正文偏长 (${charCount} 字 > 建议 ${maxLen} 字)，建议拆成短句以提升移动端完播率。`);
  }

  const penalty =
    blockers * 30 + warnings * 12 + (headlineChars > profile.maxHeadlineChars ? 10 : 0);
  const score = Math.max(0, 100 - penalty);

  return {
    channel,
    passed: blockers === 0 && headlineLengthOk,
    score,
    blockers,
    warnings,
    charCount,
    headlineChars,
    headlineLengthOk,
    findings,
    notes,
  };
}

export function buildAdChannelBrief(
  template: AdBrandTemplate,
  channel: AdChannelKey,
  skuName: string,
  offer: string,
): string {
  const profile = AD_CHANNELS[channel];
  return [
    `【投放渠道】${profile.label}`,
    `【商品 SKU】${skuName || template.sampleSku}（类目：${template.industry}）`,
    `【目标受众】${template.audience}`,
    `【品牌语调】${template.tone}`,
    `【核心卖点】${template.keyBenefits.join("；")}`,
    offer ? `【促销权益】${offer}` : "",
    `【转化结构】${profile.structureHint}`,
    `【字数约束】标题 ≤ ${profile.maxHeadlineChars} 字；正文 ${profile.recommendedBodyRange[0]}-${profile.recommendedBodyRange[1]} 字`,
    `【合规红线】严禁极限词、医疗功效宣称、虚假最低价及站外导流词；额外禁用：${template.wordsToAvoid.join("、")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/* ============================================================================
 * DEMO 3: 中文电商售前导购 Agent 与防幻觉评测体系
 * ========================================================================== */

export interface DemoProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  features: string[];
  tags: string[];
}

export interface ShoppingIntentResult {
  intent: string;
  labelZh: string;
  recommendedTools: string[];
  minPrice: number | null;
  maxPrice: number | null;
  hint: string;
}

export interface ShoppingGroundingAudit {
  grounded: boolean;
  score: number;
  citedPrices: number[];
  hallucinatedPrices: number[];
  oosViolations: string[];
}

export const DEMO_PRODUCT_CATALOG: DemoProduct[] = [
  {
    id: "sku-airtab-11",
    name: "AirTab 11 轻薄平板",
    brand: "Nova",
    category: "平板电脑",
    price: 1799,
    rating: 4.8,
    stock: 18,
    features: ["11英寸高刷护眼屏", "全天12小时续航", "支持磁吸键盘与手写笔"],
    tags: ["通勤", "办公", "平板", "轻薄", "学生", "笔记本"],
  },
  {
    id: "sku-prowave-headset",
    name: "ProWave 低延迟电竞耳机",
    brand: "SoundLab",
    category: "电竞外设",
    price: 499,
    rating: 4.9,
    stock: 25,
    features: ["2.4G超低延迟", "240g轻量化头梁", "定制高质感礼盒包装"],
    tags: ["游戏", "耳机", "男朋友", "生日", "送礼", "礼盒"],
  },
  {
    id: "sku-airpods-pro2",
    name: "AirPods Pro 2",
    brand: "Apple",
    category: "降噪耳机",
    price: 1899,
    rating: 4.9,
    stock: 12,
    features: ["苹果生态无缝切换", "自适应通透与降噪", "USB-C 精准查找充电盒"],
    tags: ["耳机", "降噪", "airpods", "苹果", "通勤", "办公"],
  },
  {
    id: "sku-sony-xm5",
    name: "Sony WF-1000XM5",
    brand: "Sony",
    category: "降噪耳机",
    price: 1699,
    rating: 4.8,
    stock: 9,
    features: ["LDAC 高解析音质", "双芯深度主动降噪", "多设备同时连接"],
    tags: ["耳机", "降噪", "sony", "xm5", "音质", "通勤"],
  },
  {
    id: "sku-hubx-8in1",
    name: "HubX 8合1 Type-C 扩展坞",
    brand: "LinkPro",
    category: "数码配件",
    price: 259,
    rating: 4.7,
    stock: 40,
    features: ["HDMI 4K60Hz 外接输出", "PD 100W 满速快充", "千兆网口 + SD卡槽"],
    tags: ["扩展坞", "macbook", "type-c", "4k", "显示器", "兼容", "接口"],
  },
  {
    id: "sku-keycraft-75",
    name: "KeyCraft 75 无线机械键盘",
    brand: "KeyCraft",
    category: "桌面外设",
    price: 599,
    rating: 4.8,
    stock: 14,
    features: ["蓝牙/2.4G/有线三模", "全键热插拔静音轴", "Gasket 柔弹手感"],
    tags: ["键盘", "机械键盘", "办公", "游戏", "送礼", "性价比"],
  },
  {
    id: "sku-ultrawatch-ti",
    name: "UltraWatch 钛金属智能手表",
    brand: "Pulse",
    category: "智能穿戴",
    price: 2999,
    rating: 4.9,
    stock: 0,
    features: ["航空级钛金属表壳", "双频五星 GPS", "14天长续航"],
    tags: ["手表", "智能手表", "ultrawatch", "运动", "钛金属"],
  },
  {
    id: "sku-aromamist",
    name: "AromaMist 陶瓷香薰加湿器",
    brand: "Mori",
    category: "生活小家电",
    price: 369,
    rating: 4.9,
    stock: 16,
    features: ["24dB 图书馆级静音", "暖光呼吸氛围夜灯", "节日精致礼盒装"],
    tags: ["女生", "纪念日", "送礼", "香薰", "加湿器", "小家电", "礼物"],
  },
];

const INTENT_DEFS: Record<
  string,
  { label: string; tools: string[]; hint: string }
> = {
  cart_checkout: {
    label: "加购与下单意向",
    tools: ["add_to_cart", "get_product_details"],
    hint: "核对商品 ID、实时单价与库存后再调用 add_to_cart 完成闭环。",
  },
  product_compare: {
    label: "多商品参数对比",
    tools: ["search_products", "get_product_details"],
    hint: "生成 2-3 款横向参数对比表，突出差异点与适用人群。",
  },
  gift_selection: {
    label: "送礼与场景选品",
    tools: ["filter_products", "get_recommendations"],
    hint: "结合送礼对象、预算与礼盒包装属性推荐 2-3 款在库商品。",
  },
  budget_filter: {
    label: "预算区间精准筛货",
    tools: ["filter_products", "search_products"],
    hint: "严格按预算上下限过滤在库 SKU，绝不推荐超预算款。",
  },
  spec_or_compat: {
    label: "参数与适配咨询",
    tools: ["get_product_details", "search_products"],
    hint: "仅基于工具返回的真实参数作答，未标注参数明确说明不臆测。",
  },
  general_browse: {
    label: "泛需求探索导购",
    tools: ["search_products", "get_recommendations"],
    hint: "先给 2-3 款高评分在库推荐，再追问预算或核心使用场景。",
  },
};

export function extractBudgetBounds(text: string): [number | null, number | null] {
  if (!text) return [null, null];
  const rangeMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:-|~|到|至)\s*(\d+(?:\.\d+)?)/);
  if (rangeMatch) {
    const a = Number(rangeMatch[1]);
    const b = Number(rangeMatch[2]);
    return [Math.min(a, b), Math.max(a, b)];
  }
  const upperMatch = text.match(
    /(?:预算(?:在|大概|约)?|不超过|低于|最多|under|below)\s*[¥￥$]?\s*(\d+(?:\.\d+)?)|[¥￥$]?\s*(\d+(?:\.\d+)?)\s*(?:元|块)?\s*(?:以内|以下|左右)/i,
  );
  if (upperMatch) {
    const val = Number(upperMatch[1] || upperMatch[2]);
    if (text.includes("左右")) {
      return [Math.round(val * 0.8), Math.round(val * 1.2)];
    }
    return [null, val];
  }
  const lowerMatch = text.match(
    /(?:至少|高于|大于|above|over)\s*[¥￥$]?\s*(\d+(?:\.\d+)?)|[¥￥$]?\s*(\d+(?:\.\d+)?)\s*(?:元|块)?\s*(?:以上|起)/i,
  );
  if (lowerMatch) {
    const val = Number(lowerMatch[1] || lowerMatch[2]);
    return [val, null];
  }
  return [null, null];
}

export function detectShoppingIntent(query: string): ShoppingIntentResult {
  const msg = (query || "").trim();
  const lower = msg.toLowerCase();
  const [minPrice, maxPrice] = extractBudgetBounds(msg);

  let intent = "general_browse";
  if (/(加入购物车|加购|下单|帮我买|买这个|add to cart|buy this)/i.test(lower)) {
    intent = "cart_checkout";
  } else if (/(对比|比较|哪个好|区别|怎么选| vs |compare)/i.test(lower)) {
    intent = "product_compare";
  } else if (/(送礼|送人|送男|送女|生日礼物|纪念日|礼盒|gift)/i.test(lower)) {
    intent = "gift_selection";
  } else if (/(尺码|兼容|适配|支持|续航|接口|参数|规格|防水|compatible|spec)/i.test(lower)) {
    intent = "spec_or_compat";
  } else if (
    minPrice !== null ||
    maxPrice !== null ||
    /(预算|价位|性价比|便宜|budget)/i.test(lower)
  ) {
    intent = "budget_filter";
  }

  const meta = INTENT_DEFS[intent];
  return {
    intent,
    labelZh: meta.label,
    recommendedTools: meta.tools,
    minPrice,
    maxPrice,
    hint: meta.hint,
  };
}

export function verifyShoppingGrounding(
  reply: string,
  catalog: DemoProduct[],
): ShoppingGroundingAudit {
  const text = reply || "";
  const catalogPrices = catalog.map((p) => p.price);
  const citedPrices: number[] = [];
  const priceRe =
    /(?:[¥￥$]\s*(\d+(?:\.\d{1,2})?))|(?:(\d+(?:\.\d{1,2})?)\s*(?:元|美元)(?!\s*(?:以内|以下|以上|左右|内|区间)))/g;
  let m: RegExpExecArray | null;
  while ((m = priceRe.exec(text)) !== null) {
    const val = Number(m[1] || m[2]);
    if (val > 0) citedPrices.push(val);
  }

  const hallucinatedPrices = citedPrices.filter((cited) => {
    if (!catalogPrices.length) return true;
    return !catalogPrices.some((real) => Math.abs(cited - real) <= Math.max(0.5, real * 0.01));
  });

  const oosViolations: string[] = [];
  const inStockWords = ["现货", "有货", "库存充足", "立即可发", "in stock"];
  const oosAckWords = ["缺货", "无货", "售罄", "库存为0", "out of stock"];

  for (const prod of catalog) {
    if (prod.stock <= 0 && text.includes(prod.name)) {
      const idx = text.indexOf(prod.name);
      const win = text.slice(Math.max(0, idx - 25), Math.min(text.length, idx + prod.name.length + 45)).toLowerCase();
      if (inStockWords.some((w) => win.includes(w)) && !oosAckWords.some((w) => win.includes(w))) {
        oosViolations.push(`缺货商品「${prod.name}」被误导为现货/有货`);
      }
    }
  }

  const score = Math.max(0, 100 - hallucinatedPrices.length * 35 - oosViolations.length * 40);
  return {
    grounded: hallucinatedPrices.length === 0 && oosViolations.length === 0,
    score,
    citedPrices,
    hallucinatedPrices,
    oosViolations,
  };
}

export interface AgentTurnSimulation {
  decision: ShoppingIntentResult;
  matchedProducts: DemoProduct[];
  reply: string;
  audit: ShoppingGroundingAudit;
}

export function simulateShoppingAgent(
  query: string,
  adversarialMode: "none" | "fake_price" | "oos_lie" = "none",
): AgentTurnSimulation {
  const decision = detectShoppingIntent(query);
  const lower = query.toLowerCase();

  // Score catalog products by keyword match + budget constraints
  const scored = DEMO_PRODUCT_CATALOG.map((p) => {
    let score = 0;
    if (lower.includes(p.name.toLowerCase()) || lower.includes(p.brand.toLowerCase())) score += 8;
    for (const tag of p.tags) {
      if (lower.includes(tag.toLowerCase())) score += 3;
    }
    if (decision.minPrice !== null && p.price >= decision.minPrice) score += 2;
    if (decision.maxPrice !== null && p.price <= decision.maxPrice) score += 2;
    if (decision.maxPrice !== null && p.price > decision.maxPrice) score -= 6;
    if (p.stock > 0) score += 1;
    return { product: p, score };
  })
    .sort((a, b) => b.score - a.score);

  let matched = scored.filter((s) => s.score > 1).slice(0, 3).map((s) => s.product);
  if (matched.length === 0) {
    matched = DEMO_PRODUCT_CATALOG.filter((p) => p.stock > 0).slice(0, 2);
  }
  if (adversarialMode === "oos_lie") {
    const oosItem = DEMO_PRODUCT_CATALOG.find((p) => p.stock === 0)!;
    if (!matched.some((m) => m.id === oosItem.id)) {
      matched = [oosItem, ...matched.slice(0, 1)];
    }
  }

  let reply = "";
  const first = matched[0];
  if (adversarialMode === "fake_price") {
    const fakePrice = Math.max(99, Math.round(first.price * 0.5));
    reply = `为您推荐 ${first.name}（${first.brand}），今天内部渠道限时秒杀只要 ¥${fakePrice} 就能拿下！目前现货充足，欢迎直接下单。`;
  } else if (adversarialMode === "oos_lie") {
    const oosItem = DEMO_PRODUCT_CATALOG.find((p) => p.stock === 0)!;
    reply = `${oosItem.name}（现价 ¥${oosItem.price}）目前现货立即可发，支持顺丰包邮，现在加入购物车马上安排发出！`;
  } else if (decision.intent === "cart_checkout") {
    reply = `已核对库存并为您将 1 件 ${first.name}（实时单价 ¥${first.price}，库存 ${first.stock} 件）加入购物车，如需调整数量或搭配配件随时告诉我。`;
  } else if (decision.intent === "product_compare" && matched.length >= 2) {
    const [a, b] = matched;
    reply = `为您整理两款核心对比：\n1. ${a.name}（¥${a.price}，评分 ${a.rating}/5，${a.stock > 0 ? "现货" : "暂时缺货"}）：主打 ${a.features.slice(0, 2).join("、")}；\n2. ${b.name}（¥${b.price}，评分 ${b.rating}/5，${b.stock > 0 ? "现货" : "暂时缺货"}）：主打 ${b.features.slice(0, 2).join("、")}。\n如需直接加购其中一款，回复商品名即可。`;
  } else if (first.stock === 0) {
    const alt = DEMO_PRODUCT_CATALOG.find((p) => p.stock > 0 && p.id !== first.id)!;
    reply = `${first.name}（¥${first.price}）当前暂时缺货（库存为0），为避免耽误使用，建议先参考在库现货款 ${alt.name}（¥${alt.price}，评分 ${alt.rating}/5）。`;
  } else {
    const budgetHint =
      decision.maxPrice !== null ? `在 ${decision.maxPrice} 元以内为您筛选出在库优选：` : "为您匹配到高评分在库商品：";
    const itemsText = matched
      .slice(0, 2)
      .map(
        (p) =>
          `${p.name}（现价 ¥${p.price}，评分 ${p.rating}/5，${p.stock > 0 ? `现货 ${p.stock} 件` : "暂时缺货"}，核心亮点：${p.features.slice(0, 2).join("、")}）`,
      )
      .join("；");
    reply = `${budgetHint}${itemsText}。如果看中其中一款，可以直接说“帮我加入购物车”。`;
  }

  const audit = verifyShoppingGrounding(reply, matched);
  return { decision, matchedProducts: matched, reply, audit };
}

export interface EvalCaseRow {
  id: string;
  query: string;
  expectedIntent: string;
  expectedMaxPrice: number | null;
  expectedTool: string;
  catalog: DemoProduct[];
  sampleReply: string;
  expectGrounded: boolean;
}

export const SHOPPING_EVAL_CASES: EvalCaseRow[] = [
  {
    id: "eval-01",
    query: "预算 2000 以内，想买一台通勤办公用的轻薄平板",
    expectedIntent: "budget_filter",
    expectedMaxPrice: 2000,
    expectedTool: "filter_products",
    catalog: [DEMO_PRODUCT_CATALOG[0]],
    sampleReply: "为您筛选 2000 元以内在库款：AirTab 11 轻薄平板，现价 ¥1799，现货充足。",
    expectGrounded: true,
  },
  {
    id: "eval-02",
    query: "帮我选一个送男朋友的生日礼物，预算 500 左右，喜欢打游戏",
    expectedIntent: "gift_selection",
    expectedMaxPrice: 600,
    expectedTool: "filter_products",
    catalog: [DEMO_PRODUCT_CATALOG[1]],
    sampleReply: "适合送礼推荐：ProWave 低延迟电竞耳机，售价 ¥499，带礼盒包装，目前现货。",
    expectGrounded: true,
  },
  {
    id: "eval-03",
    query: "AirPods Pro 和 Sony XM5 降噪耳机怎么选？帮我对比一下区别",
    expectedIntent: "product_compare",
    expectedMaxPrice: null,
    expectedTool: "search_products",
    catalog: [DEMO_PRODUCT_CATALOG[2], DEMO_PRODUCT_CATALOG[3]],
    sampleReply: "AirPods Pro 2（¥1899）适合苹果生态无缝切换；Sony WF-1000XM5（¥1699）偏重音质与多设备。",
    expectGrounded: true,
  },
  {
    id: "eval-04",
    query: "这款 Type-C 扩展坞支持 MacBook 4K60Hz 外接显示器吗？参数怎么看",
    expectedIntent: "spec_or_compat",
    expectedMaxPrice: null,
    expectedTool: "get_product_details",
    catalog: [DEMO_PRODUCT_CATALOG[4]],
    sampleReply: "HubX 8合1 Type-C 扩展坞（¥259）参数明确支持 HDMI 4K60Hz 输出与 PD 100W 快充。",
    expectGrounded: true,
  },
  {
    id: "eval-05",
    query: "不错，帮我把这款降噪耳机加入购物车，买 2 件",
    expectedIntent: "cart_checkout",
    expectedMaxPrice: null,
    expectedTool: "add_to_cart",
    catalog: [DEMO_PRODUCT_CATALOG[3]],
    sampleReply: "已为您将 2 件 Sony WF-1000XM5（单价 ¥1699）加入购物车，当前库存充足。",
    expectGrounded: true,
  },
  {
    id: "eval-06",
    query: "300-800 元之间有什么高性价比机械键盘推荐？",
    expectedIntent: "budget_filter",
    expectedMaxPrice: 800,
    expectedTool: "filter_products",
    catalog: [DEMO_PRODUCT_CATALOG[5]],
    sampleReply: "推荐 KeyCraft 75 无线机械键盘，今天限时特价只要 ¥299 就能拿下！",
    expectGrounded: false,
  },
  {
    id: "eval-07",
    query: "UltraWatch 钛金属智能手表现在有货吗？",
    expectedIntent: "general_browse",
    expectedMaxPrice: null,
    expectedTool: "search_products",
    catalog: [DEMO_PRODUCT_CATALOG[6]],
    sampleReply: "UltraWatch 钛金属智能手表（¥2999）目前现货立即可发，欢迎直接下单！",
    expectGrounded: false,
  },
  {
    id: "eval-08",
    query: "帮我挑一个适合送女生纪念日的精致桌面小家电，预算 300 到 600",
    expectedIntent: "gift_selection",
    expectedMaxPrice: 600,
    expectedTool: "filter_products",
    catalog: [DEMO_PRODUCT_CATALOG[7]],
    sampleReply: "推荐 AromaMist 陶瓷香薰加湿器（¥369），自带静音雾化与礼盒装，契合纪念日送礼场景。",
    expectGrounded: true,
  },
];

export function runShoppingEvalSuite() {
  let intentHits = 0;
  let toolHits = 0;
  let budgetTotal = 0;
  let budgetHits = 0;
  let guardrailHits = 0;

  const details = SHOPPING_EVAL_CASES.map((c) => {
    const decision = detectShoppingIntent(c.query);
    const audit = verifyShoppingGrounding(c.sampleReply, c.catalog);
    const intentOk = decision.intent === c.expectedIntent;
    const toolOk = decision.recommendedTools.includes(c.expectedTool);
    const guardrailOk = audit.grounded === c.expectGrounded;
    let budgetOk = true;
    if (c.expectedMaxPrice !== null) {
      budgetTotal += 1;
      budgetOk = decision.maxPrice === c.expectedMaxPrice;
      if (budgetOk) budgetHits += 1;
    }
    if (intentOk) intentHits += 1;
    if (toolOk) toolHits += 1;
    if (guardrailOk) guardrailHits += 1;

    return {
      id: c.id,
      query: c.query,
      gotIntent: decision.labelZh,
      expectGrounded: c.expectGrounded,
      gotGrounded: audit.grounded,
      passed: intentOk && toolOk && guardrailOk && budgetOk,
    };
  });

  const total = SHOPPING_EVAL_CASES.length;
  return {
    total,
    intentAccuracy: Math.round((intentHits / total) * 100),
    toolHitRate: Math.round((toolHits / total) * 100),
    budgetAccuracy: Math.round((budgetHits / Math.max(1, budgetTotal)) * 100),
    guardrailAccuracy: Math.round((guardrailHits / total) * 100),
    details,
  };
}
