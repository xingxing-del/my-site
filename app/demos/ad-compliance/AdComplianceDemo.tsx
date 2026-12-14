"use client";

import { useMemo, useState } from "react";
import {
  AD_BRAND_TEMPLATES,
  AD_CHANNELS,
  auditAdCopy,
  buildAdChannelBrief,
  type AdChannelKey,
} from "../../../lib/demo-engines";
import { useSite } from "../../components/SiteProvider";

const CHANNEL_LIST = Object.values(AD_CHANNELS);

export function AdComplianceDemo() {
  const { lang } = useSite();
  const isEn = lang === "en";

  const [templateSlug, setTemplateSlug] = useState(AD_BRAND_TEMPLATES[0].slug);
  const [channelKey, setChannelKey] = useState<AdChannelKey>("xiaohongshu_note");
  const [skuName, setSkuName] = useState(AD_BRAND_TEMPLATES[0].sampleSku);
  const [offer, setOffer] = useState(AD_BRAND_TEMPLATES[0].sampleOffer);
  const [headline, setHeadline] = useState(AD_BRAND_TEMPLATES[0].badHeadline);
  const [copy, setCopy] = useState(AD_BRAND_TEMPLATES[0].badCopy);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const template = useMemo(
    () =>
      AD_BRAND_TEMPLATES.find((t) => t.slug === templateSlug) ??
      AD_BRAND_TEMPLATES[0],
    [templateSlug],
  );
  const channel = AD_CHANNELS[channelKey];

  const report = useMemo(
    () => auditAdCopy(copy, channelKey, headline),
    [copy, channelKey, headline],
  );

  const brief = useMemo(
    () => buildAdChannelBrief(template, channelKey, skuName, offer),
    [template, channelKey, skuName, offer],
  );

  const selectTemplate = (slug: string) => {
    setTemplateSlug(slug);
    const next = AD_BRAND_TEMPLATES.find((t) => t.slug === slug);
    if (next) {
      setSkuName(next.sampleSku);
      setOffer(next.sampleOffer);
      setHeadline(next.badHeadline);
      setCopy(next.badCopy);
      if (slug === "crossborder_dtc_tiktok") {
        setChannelKey("tiktok_shop");
      }
    }
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="demo-shell">
      <header className="demo-hero">
        <div className="demo-hero-top">
          <p className="section-kicker">
            LIVE DEMO 02 · {isEn ? "AD COPY & COMPLIANCE AUDITOR" : "电商广告生成与合规审核在线体验"}
          </p>
          <div className="demo-switcher" aria-label="切换在线 Demo">
            <a href="/demos/photo-studio" className="demo-switch-pill">
              01 商拍工作流
            </a>
            <a href="/demos/ad-compliance" className="demo-switch-pill is-active">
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
                ? "E-commerce Ad & Compliance Studio"
                : "电商多渠道广告与合规审核工坊"}
            </h1>
            <p className="demo-desc">
              {isEn
                ? "Live browser mirror of lib/cn-ecommerce-compliance.ts: switch between 3 e-commerce Brand Brain presets, edit ad headlines/copy, and see PRC Advertising Law & platform moderation findings update in real time."
                : "实时体验仓库中的电商 Brand Brain 模板与广告法合规引擎：任意修改标题和正文，即时检测极限词、医疗功效宣称、虚假最低价、站外导流词及平台字数上限，并生成可直接喂给大模型的渠道 Brief。"}
            </p>
          </div>

          <div className="demo-hero-actions">
            <a
              className="button"
              href="https://github.com/xingxing-del/OpenAdKit-Open-Source-AI-Marketing-Tool"
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "GitHub Repo" : "查看 GitHub 源码"} ↗
            </a>
            <a
              className="button ghost"
              href="https://github.com/IamRamgarhia/OpenAdKit-Open-Source-AI-Marketing-Tool"
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "Upstream (MIT)" : "上游仓库 (MIT)"} ↗
            </a>
          </div>
        </div>
      </header>

      <div className="demo-grid">
        {/* 左侧：品牌脑 + 文案编辑器 */}
        <section className="demo-panel">
          <h2 className="demo-panel-title">
            {isEn ? "1. Brand Brain & Copy Editor" : "1. 电商 Brand Brain 模板与文案输入"}
          </h2>

          <div className="demo-field">
            <span className="demo-field-label">
              {isEn ? "E-commerce Brand Brain Templates (3)" : "切换电商行业品牌脑模板（3 套）"}
            </span>
            <div className="demo-chip-grid">
              {AD_BRAND_TEMPLATES.map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  className={`demo-chip-btn${t.slug === templateSlug ? " is-active" : ""}`}
                  onClick={() => selectTemplate(t.slug)}
                >
                  {t.emoji} {t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-field">
            <span className="demo-field-label">
              {isEn ? "Target Channel Rules" : "选择投放渠道（字数与结构校验）"}
            </span>
            <div className="demo-chip-grid">
              {CHANNEL_LIST.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`demo-chip-btn${c.key === channelKey ? " is-active" : ""}`}
                  onClick={() => setChannelKey(c.key)}
                >
                  {isEn ? c.labelEn : c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-sliders-head" style={{ marginTop: 4 }}>
            <span className="demo-field-label">
              {isEn ? "Quick Test Presets" : "一键填充对照样例"}
            </span>
            <div className="demo-inline-actions">
              <button
                type="button"
                className="demo-mini-btn"
                onClick={() => {
                  setHeadline(template.badHeadline);
                  setCopy(template.badCopy);
                }}
              >
                填入高危违规文案
              </button>
              <button
                type="button"
                className="demo-mini-btn"
                onClick={() => {
                  setHeadline(template.goodHeadline);
                  setCopy(template.goodCopy);
                }}
              >
                填入合规高转化文案
              </button>
            </div>
          </div>

          <div className="demo-field">
            <label htmlFor="ad-headline">
              标题（当前 {report.headlineChars} / 上限 {channel.maxHeadlineChars} 字）
            </label>
            <input
              id="ad-headline"
              className="demo-input"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
            />
          </div>

          <div className="demo-field">
            <label htmlFor="ad-copy">
              投放正文 / 种草脚本（当前 {report.charCount} 字，建议 {channel.recommendedBodyRange[0]}–
              {channel.recommendedBodyRange[1]} 字）
            </label>
            <textarea
              id="ad-copy"
              className="demo-textarea"
              rows={5}
              value={copy}
              onChange={(e) => setCopy(e.target.value)}
            />
          </div>

          <div className="demo-two-col">
            <div className="demo-field">
              <label htmlFor="ad-sku">商品 SKU</label>
              <input
                id="ad-sku"
                className="demo-input"
                value={skuName}
                onChange={(e) => setSkuName(e.target.value)}
              />
            </div>
            <div className="demo-field">
              <label htmlFor="ad-offer">活动权益 / 利益点</label>
              <input
                id="ad-offer"
                className="demo-input"
                value={offer}
                onChange={(e) => setOffer(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* 右侧：实时合规报告 + 渠道 Brief */}
        <section className="demo-panel">
          <div className="demo-stage-head">
            <h2 className="demo-panel-title">
              {isEn ? "2. Live Compliance Audit & Brief" : "2. 实时合规审计与投放 Brief"}
            </h2>
            <span
              className={`demo-status-pill ${report.passed ? "is-pass" : "is-warn"}`}
            >
              {report.passed
                ? `审核通过 · ${report.score} 分`
                : `建议拦截修改 · ${report.score} 分`}
            </span>
          </div>

          <div className="demo-kpi-grid">
            <div className="demo-kpi">
              <span>合规综合得分</span>
              <strong>{report.score} / 100</strong>
            </div>
            <div className="demo-kpi">
              <span>高危拒审拦截</span>
              <strong>{report.blockers} 项</strong>
            </div>
            <div className="demo-kpi">
              <span>限流风险提醒</span>
              <strong>{report.warnings} 项</strong>
            </div>
            <div className="demo-kpi">
              <span>标题长度校验</span>
              <strong>{report.headlineLengthOk ? "达标" : "超限"}</strong>
            </div>
          </div>

          {report.findings.length > 0 ? (
            <div className="demo-findings">
              {report.findings.map((f) => (
                <article
                  key={`${f.ruleId}-${f.matched}`}
                  className={`demo-finding-card is-${f.severity}`}
                >
                  <div className="demo-finding-head">
                    <span className="demo-finding-term">命中词：「{f.matched}」</span>
                    <span className="demo-finding-cat">
                      {f.severity === "blocker" ? "高危拦截" : "风险提醒"} · {f.category}
                    </span>
                  </div>
                  <p className="demo-finding-reason">{f.reason}</p>
                  <p className="demo-finding-tip">改写建议：{f.suggestion}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="demo-ok-banner">
              未检测到《广告法》极限词、医疗功效宣称、虚假最低价或站外导流词，可放心送入千川 / 聚光 / 详情页投放审核。
            </div>
          )}

          {report.notes.length > 0 && (
            <ul className="demo-alert-list">
              {report.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}

          <div className="demo-code-block">
            <div className="demo-code-head">
              <span>结构化渠道生成 Brief（自动注入禁用词红线）</span>
              <button type="button" className="demo-mini-btn" onClick={copyBrief}>
                {copiedBrief ? "已复制 Brief ✓" : "一键复制 Brief"}
              </button>
            </div>
            <pre>{brief}</pre>
          </div>
        </section>
      </div>
    </div>
  );
}
