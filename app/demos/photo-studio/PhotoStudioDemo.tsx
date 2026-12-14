"use client";

import { useMemo, useState } from "react";
import {
  composePhotoPrompt,
  evaluatePhotoSafeZone,
  PHOTO_CATEGORY_PRESETS,
  PHOTO_CHANNEL_SPECS,
  type PhotoChannelSpec,
} from "../../../lib/demo-engines";
import { useSite } from "../../components/SiteProvider";

const CHANNEL_LIST = Object.values(PHOTO_CHANNEL_SPECS);

export function PhotoStudioDemo() {
  const { lang } = useSite();
  const isEn = lang === "en";

  const [presetKey, setPresetKey] = useState(PHOTO_CATEGORY_PRESETS[0].key);
  const [channelKey, setChannelKey] =
    useState<PhotoChannelSpec["key"]>("douyin_ad_9x16");
  const [skuName, setSkuName] = useState(PHOTO_CATEGORY_PRESETS[0].sampleSku);
  const [sellingPoints, setSellingPoints] = useState(
    PHOTO_CATEGORY_PRESETS[0].samplePoints,
  );
  const [centerX, setCenterX] = useState(0.44);
  const [centerY, setCenterY] = useState(0.42);
  const [scaleW, setScaleW] = useState(0.48);
  const [scaleH, setScaleH] = useState(0.38);
  const [copied, setCopied] = useState(false);

  const preset = useMemo(
    () =>
      PHOTO_CATEGORY_PRESETS.find((p) => p.key === presetKey) ??
      PHOTO_CATEGORY_PRESETS[0],
    [presetKey],
  );
  const channel = PHOTO_CHANNEL_SPECS[channelKey];

  const qa = useMemo(
    () => evaluatePhotoSafeZone(centerX, centerY, scaleW, scaleH, channel),
    [centerX, centerY, scaleW, scaleH, channel],
  );

  const prompt = useMemo(
    () => composePhotoPrompt(skuName, sellingPoints, preset, channel),
    [skuName, sellingPoints, preset, channel],
  );

  const handleSelectPreset = (nextKey: string) => {
    setPresetKey(nextKey);
    const next = PHOTO_CATEGORY_PRESETS.find((p) => p.key === nextKey);
    if (next) {
      setSkuName(next.sampleSku);
      setSellingPoints(next.samplePoints);
    }
  };

  const applyRecommendedFraming = (targetChannel: PhotoChannelSpec) => {
    const [sx0, sy0, sx1, sy1] = targetChannel.safeZone;
    setCenterX(Number(((sx0 + sx1) / 2).toFixed(2)));
    setCenterY(Number(((sy0 + sy1) / 2).toFixed(2)));
    setScaleW(Number(((sx1 - sx0) * 0.68).toFixed(2)));
    setScaleH(Number(((sy1 - sy0) * 0.72).toFixed(2)));
  };

  const handleSelectChannel = (key: PhotoChannelSpec["key"]) => {
    setChannelKey(key);
    applyRecommendedFraming(PHOTO_CHANNEL_SPECS[key]);
  };

  const triggerOverlapDemo = () => {
    setChannelKey("douyin_ad_9x16");
    setCenterX(0.62);
    setCenterY(0.68);
    setScaleW(0.56);
    setScaleH(0.46);
  };

  const copyManifest = async () => {
    const payload = [
      `# 电商商拍执行单：${skuName}`,
      `- 品类模板：${preset.nameZh} (${preset.key})`,
      `- 目标渠道：${channel.nameZh} (${channel.width}x${channel.height})`,
      `- QA 状态：${qa.passed ? "PASS" : "WARN"} | 主体占比 ${(qa.areaRatio * 100).toFixed(1)}% | 安全框 [${qa.bbox.join(", ")}]`,
      `- 正向 Prompt：${prompt}`,
      `- 反向 Prompt：${preset.negativePrompt}`,
      `- 参数：cond_scale=${preset.condScale}, guidance_scale=${preset.guidanceScale}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  const [sx0, sy0, sx1, sy1] = channel.safeZone;
  const [bx0, by0, bx1, by1] = qa.bbox;

  return (
    <div className="demo-shell">
      <header className="demo-hero">
        <div className="demo-hero-top">
          <p className="section-kicker">
            LIVE DEMO 01 · {isEn ? "VISUAL STUDIO & SAFE-ZONE QA" : "商拍视觉工作流在线体验"}
          </p>
          <div className="demo-switcher" aria-label="切换在线 Demo">
            <a href="/demos/photo-studio" className="demo-switch-pill is-active">
              01 商拍工作流
            </a>
            <a href="/demos/ad-compliance" className="demo-switch-pill">
              02 广告合规工坊
            </a>
            <a href="/demos/shopping-agent" className="demo-switch-pill">
              03 导购与评测
            </a>
          </div>
        </div>

        <div className="demo-hero-row">
          <div>
            <h1 className="demo-title">
              {isEn
                ? "E-commerce Product Background Studio"
                : "电商商品图背景生成与商拍工作流"}
            </h1>
            <p className="demo-desc">
              {isEn
                ? "Interactive browser mirror of ecommerce_studio/: pick a category lighting preset, drag the product box inside real platform HUD safe zones, and export a production-ready diffusion manifest."
                : "实时体验仓库中的 ecommerce_studio 工作流：切换 6 大电商品类打光模板，拖动商品位置实时校验淘宝/小红书/抖音平台 UI 遮挡安全区，并一键导出防主体扩张 Prompt 执行单。"}
            </p>
          </div>

          <div className="demo-hero-actions">
            <a
              className="button"
              href="https://github.com/xingxing-del/photo-background-generation"
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "GitHub Repo" : "查看 GitHub 源码"} ↗
            </a>
            <a
              className="button ghost"
              href="https://github.com/yahoo/photo-background-generation"
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "Upstream (Apache-2.0)" : "上游仓库 (Apache-2.0)"} ↗
            </a>
          </div>
        </div>
      </header>

      <div className="demo-grid demo-grid-photo">
        {/* 左侧控制面板 */}
        <section className="demo-panel">
          <h2 className="demo-panel-title">
            {isEn ? "1. SKU & Category Preset" : "1. 商品输入与品类打光模板"}
          </h2>

          <div className="demo-field">
            <label htmlFor="sku-input">{isEn ? "SKU Name" : "商品名称 / 规格"}</label>
            <input
              id="sku-input"
              className="demo-input"
              value={skuName}
              onChange={(e) => setSkuName(e.target.value)}
            />
          </div>

          <div className="demo-field">
            <label htmlFor="sp-input">
              {isEn ? "Selling Points (comma separated)" : "核心视觉卖点（逗号分隔）"}
            </label>
            <input
              id="sp-input"
              className="demo-input"
              value={sellingPoints}
              onChange={(e) => setSellingPoints(e.target.value)}
            />
          </div>

          <div className="demo-field">
            <span className="demo-field-label">
              {isEn ? "Category Lighting Presets (6)" : "选择电商品类打光模板（6 套）"}
            </span>
            <div className="demo-chip-grid">
              {PHOTO_CATEGORY_PRESETS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  className={`demo-chip-btn${p.key === presetKey ? " is-active" : ""}`}
                  onClick={() => handleSelectPreset(p.key)}
                >
                  {isEn ? p.nameEn : p.nameZh}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-field">
            <span className="demo-field-label">
              {isEn ? "Target Channel & HUD Safe Zone" : "选择目标投放画幅（4 渠道）"}
            </span>
            <div className="demo-chip-grid">
              {CHANNEL_LIST.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`demo-chip-btn${c.key === channelKey ? " is-active" : ""}`}
                  onClick={() => handleSelectChannel(c.key)}
                >
                  {isEn ? c.nameEn : c.nameZh}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-sliders">
            <div className="demo-sliders-head">
              <span className="demo-field-label">
                {isEn ? "Product Subject Framing" : "商品前景位置与占比微调"}
              </span>
              <div className="demo-inline-actions">
                <button
                  type="button"
                  className="demo-mini-btn"
                  onClick={() => applyRecommendedFraming(channel)}
                >
                  {isEn ? "Auto-Fit Safe Zone" : "一键对齐安全区"}
                </button>
                <button
                  type="button"
                  className="demo-mini-btn"
                  onClick={triggerOverlapDemo}
                >
                  {isEn ? "Simulate HUD Overlap" : "模拟抖音遮挡预警"}
                </button>
              </div>
            </div>

            <div className="demo-slider-grid">
              <label className="demo-slider-row">
                <span>水平中心 X ({Math.round(centerX * 100)}%)</span>
                <input
                  type="range"
                  min={0.15}
                  max={0.85}
                  step={0.01}
                  value={centerX}
                  onChange={(e) => setCenterX(Number(e.target.value))}
                />
              </label>
              <label className="demo-slider-row">
                <span>垂直中心 Y ({Math.round(centerY * 100)}%)</span>
                <input
                  type="range"
                  min={0.15}
                  max={0.85}
                  step={0.01}
                  value={centerY}
                  onChange={(e) => setCenterY(Number(e.target.value))}
                />
              </label>
              <label className="demo-slider-row">
                <span>主体宽度 ({Math.round(scaleW * 100)}%)</span>
                <input
                  type="range"
                  min={0.18}
                  max={0.82}
                  step={0.01}
                  value={scaleW}
                  onChange={(e) => setScaleW(Number(e.target.value))}
                />
              </label>
              <label className="demo-slider-row">
                <span>主体高度 ({Math.round(scaleH * 100)}%)</span>
                <input
                  type="range"
                  min={0.18}
                  max={0.82}
                  step={0.01}
                  value={scaleH}
                  onChange={(e) => setScaleH(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        </section>

        {/* 右侧可视化画布 + QA + Prompt 执行单 */}
        <section className="demo-panel demo-panel-stage">
          <div className="demo-stage-head">
            <h2 className="demo-panel-title">
              {isEn ? "2. Live Safe-Zone Preview & QA" : "2. 平台安全区实时预览与 QA 检验"}
            </h2>
            <span className={`demo-status-pill ${qa.passed ? "is-pass" : "is-warn"}`}>
              {qa.passed ? "QA PASS · 可直接出图" : "QA WARN · 存在构图风险"}
            </span>
          </div>

          <div className="photo-canvas-wrap">
            <div
              className="photo-canvas-frame"
              style={{
                aspectRatio: `${channel.width} / ${channel.height}`,
                background: preset.backdropGradient,
              }}
            >
              {/* 平台安全区虚线框 */}
              <div
                className="photo-safe-zone"
                style={{
                  left: `${sx0 * 100}%`,
                  top: `${sy0 * 100}%`,
                  width: `${(sx1 - sx0) * 100}%`,
                  height: `${(sy1 - sy0) * 100}%`,
                }}
              >
                <span className="photo-safe-label">安全区 SAFE ZONE</span>
              </div>

              {/* 模拟平台 HUD 遮挡提示 */}
              {channelKey === "douyin_ad_9x16" && (
                <>
                  <div className="photo-hud-right">点赞 / 评论 / 收藏栏</div>
                  <div className="photo-hud-bottom">抖音商品卡 & 底部标题遮挡区</div>
                </>
              )}
              {channelKey === "taobao_main_1x1" && (
                <div className="photo-hud-bottom photo-hud-taobao">
                  大促价格利益点条预留区 (16%)
                </div>
              )}

              {/* 商品主体示意框 */}
              <div
                className={`photo-subject-box${qa.passed ? "" : " is-warn"}`}
                style={{
                  left: `${bx0 * 100}%`,
                  top: `${by0 * 100}%`,
                  width: `${(bx1 - bx0) * 100}%`,
                  height: `${(by1 - by0) * 100}%`,
                }}
              >
                <img
                  src={preset.previewImage}
                  alt={skuName}
                  className="photo-subject-img"
                />
                <span className="photo-subject-badge">
                  主体 {(qa.areaRatio * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="photo-metrics-col">
              <div className="demo-kpi-grid">
                <div className="demo-kpi">
                  <span>输出分辨率</span>
                  <strong>
                    {channel.width} × {channel.height}
                  </strong>
                </div>
                <div className="demo-kpi">
                  <span>主体面积占比</span>
                  <strong>{(qa.areaRatio * 100).toFixed(1)}%</strong>
                </div>
                <div className="demo-kpi">
                  <span>ControlNet 强度</span>
                  <strong>{preset.condScale}</strong>
                </div>
                <div className="demo-kpi">
                  <span>Guidance Scale</span>
                  <strong>{preset.guidanceScale}</strong>
                </div>
              </div>

              <p className="demo-hud-note">{isEn ? channel.hudNoteEn : channel.hudNoteZh}</p>

              {qa.warnings.length > 0 ? (
                <ul className="demo-alert-list">
                  {qa.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              ) : (
                <div className="demo-ok-banner">
                  主体完全处于安全区内且占比落在推荐区间（{Math.round(channel.minArea * 100)}%–
                  {Math.round(channel.maxArea * 100)}%），可直接送入防扩张背景生成管线。
                </div>
              )}

              <div className="demo-code-block">
                <div className="demo-code-head">
                  <span>实时生成正向 Prompt（含防主体扩张约束）</span>
                  <button
                    type="button"
                    className="demo-mini-btn"
                    onClick={copyManifest}
                  >
                    {copied ? "已复制执行单 ✓" : "复制完整执行单"}
                  </button>
                </div>
                <pre>{prompt}</pre>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
