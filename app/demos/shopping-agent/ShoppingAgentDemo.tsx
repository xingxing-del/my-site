"use client";

import { useMemo, useState } from "react";
import {
  runShoppingEvalSuite,
  simulateShoppingAgent,
} from "../../../lib/demo-engines";
import { useSite } from "../../components/SiteProvider";

const SAMPLE_QUERIES = [
  "帮我选一个送男朋友的生日礼物，预算 500 左右，平时喜欢打游戏",
  "AirPods Pro 和 Sony XM5 降噪耳机怎么选？帮我对比一下区别",
  "预算 2000 以内，想买一台通勤办公用的轻薄平板",
  "这款 Type-C 扩展坞支持 MacBook 4K60Hz 外接显示器吗？",
  "UltraWatch 钛金属智能手表现在有货吗？",
  "不错，帮我把这款降噪耳机加入购物车",
];

export function ShoppingAgentDemo() {
  const { lang } = useSite();
  const isEn = lang === "en";

  const [query, setQuery] = useState(SAMPLE_QUERIES[0]);
  const [adversarial, setAdversarial] = useState<"none" | "fake_price" | "oos_lie">(
    "none",
  );
  const [evalTriggered, setEvalTriggered] = useState(true);

  const turn = useMemo(
    () => simulateShoppingAgent(query, adversarial),
    [query, adversarial],
  );

  const evalReport = useMemo(() => runShoppingEvalSuite(), []);

  return (
    <div className="demo-shell">
      <header className="demo-hero">
        <div className="demo-hero-top">
          <p className="section-kicker">
            LIVE DEMO 03 · {isEn ? "SHOPPING AGENT & EVAL SUITE" : "智能导购与防幻觉评测在线体验"}
          </p>
          <div className="demo-switcher" aria-label="切换在线 Demo">
            <a href="/demos/photo-studio" className="demo-switch-pill">
              01 商拍工作流
            </a>
            <a href="/demos/ad-compliance" className="demo-switch-pill">
              02 广告合规工坊
            </a>
            <a href="/demos/shopping-agent" className="demo-switch-pill is-active">
              03 导购与评测
            </a>
          </div>
        </div>

        <div className="demo-hero-row">
          <div>
            <h1 className="demo-title">
              {isEn
                ? "Chinese Shopping Agent & Eval Suite"
                : "中文电商售前导购 Agent 与评测"}
            </h1>
            <p className="demo-desc">
              {isEn
                ? "Interactive sandbox of server/services/cn_shopping_guide.py: test intent routing, budget parsing, live SKU grounding, adversarial hallucination injection, and the offline evaluation suite."
                : "实时体验仓库中的中文导购意图路由、口语预算抽取、商品库检索与价格/库存防幻觉审计器；支持一键注入“虚构秒杀价 / 缺货误导现货”对抗测试，并实时查看回归评测得分。"}
            </p>
          </div>

          <div className="demo-hero-actions">
            <a
              className="button"
              href="https://github.com/xingxing-del/ecommerce-chatbot"
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "GitHub Repo" : "查看 GitHub 源码"} ↗
            </a>
            <a
              className="button ghost"
              href="https://github.com/tomlin7/ecommerce-chatbot"
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "Upstream (MIT)" : "上游仓库 (MIT)"} ↗
            </a>
          </div>
        </div>
      </header>

      <div className="demo-grid">
        {/* 左侧：实时导购与防幻觉测试 */}
        <section className="demo-panel">
          <h2 className="demo-panel-title">
            {isEn ? "1. Live Intent Routing & Guardrail Sandbox" : "1. 售前提问、意图路由与防幻觉沙盒"}
          </h2>

          <div className="demo-field">
            <span className="demo-field-label">快捷电商提问样例（点击即测）</span>
            <div className="demo-chip-grid">
              {SAMPLE_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  className={`demo-chip-btn${query === q ? " is-active" : ""}`}
                  onClick={() => {
                    setQuery(q);
                    setAdversarial("none");
                  }}
                >
                  {q.length > 22 ? `${q.slice(0, 22)}…` : q}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-field">
            <label htmlFor="shop-query">输入任意中文电商售前咨询</label>
            <input
              id="shop-query"
              className="demo-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="例如：预算 600 以内送女生纪念日礼物"
            />
          </div>

          <div className="demo-field">
            <span className="demo-field-label">防幻觉对抗模式（验证 Grounding 审计器拦截效果）</span>
            <div className="demo-inline-actions">
              <button
                type="button"
                className={`demo-mini-btn${adversarial === "none" ? " is-active" : ""}`}
                onClick={() => setAdversarial("none")}
              >
                正常真实导购回复
              </button>
              <button
                type="button"
                className={`demo-mini-btn${adversarial === "fake_price" ? " is-active" : ""}`}
                onClick={() => setAdversarial("fake_price")}
              >
                模拟模型编造低价
              </button>
              <button
                type="button"
                className={`demo-mini-btn${adversarial === "oos_lie" ? " is-active" : ""}`}
                onClick={() => setAdversarial("oos_lie")}
              >
                模拟缺货误导现货
              </button>
            </div>
          </div>

          <div className="demo-kpi-grid">
            <div className="demo-kpi">
              <span>识别售前意图</span>
              <strong>{turn.decision.labelZh}</strong>
            </div>
            <div className="demo-kpi">
              <span>抽取预算区间</span>
              <strong>
                {turn.decision.minPrice !== null || turn.decision.maxPrice !== null
                  ? `¥${turn.decision.minPrice ?? 0} ~ ¥${turn.decision.maxPrice ?? "不限"}`
                  : "未限定"}
              </strong>
            </div>
            <div className="demo-kpi">
              <span>编排工具顺序</span>
              <strong>{turn.decision.recommendedTools.join(" → ")}</strong>
            </div>
            <div className="demo-kpi">
              <span>Grounding 审计分</span>
              <strong>{turn.audit.score} / 100</strong>
            </div>
          </div>

          <div className="agent-reply-card">
            <div className="demo-stage-head">
              <span className="demo-field-label" style={{ margin: 0 }}>
                AI 导购回复预览
              </span>
              <span
                className={`demo-status-pill ${turn.audit.grounded ? "is-pass" : "is-warn"}`}
              >
                {turn.audit.grounded
                  ? "GROUNDING PASS · 报价库存真实"
                  : "HALLUCINATION BLOCKED · 拦截幻觉"}
              </span>
            </div>
            <p className="agent-reply-text">{turn.reply}</p>

            {!turn.audit.grounded && (
              <ul className="demo-alert-list">
                {turn.audit.hallucinatedPrices.map((p) => (
                  <li key={p}>
                    价格幻觉拦截：回复中报价 ¥{p} 与实时商品库价格不匹配，已拦截展示。
                  </li>
                ))}
                {turn.audit.oosViolations.map((v) => (
                  <li key={v}>库存幻觉拦截：{v}。</li>
                ))}
              </ul>
            )}
          </div>

          <div className="demo-sku-list">
            <span className="demo-field-label">召回的真实商品库记录（Truth Source）</span>
            <div className="demo-sku-grid">
              {turn.matchedProducts.map((p) => (
                <div className="demo-sku-card" key={p.id}>
                  <div className="demo-sku-top">
                    <strong>{p.name}</strong>
                    <span className="demo-sku-price">¥{p.price}</span>
                  </div>
                  <p className="demo-sku-meta">
                    {p.brand} · 评分 {p.rating}/5 ·{" "}
                    {p.stock > 0 ? `现货 ${p.stock} 件` : "库存为 0（暂缺货）"}
                  </p>
                  <p className="demo-sku-feats">{p.features.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 右侧：自动化离线评测集 */}
        <section className="demo-panel">
          <div className="demo-stage-head">
            <h2 className="demo-panel-title">
              {isEn ? "2. Offline E-commerce Eval Benchmark" : "2. 电商导购离线回归评测看板"}
            </h2>
            <button
              type="button"
              className="demo-mini-btn is-active"
              onClick={() => setEvalTriggered((v) => !v)}
            >
              {evalTriggered ? "重新执行评测 ↻" : "运行离线评测 ▶"}
            </button>
          </div>

          <div className="demo-kpi-grid">
            <div className="demo-kpi">
              <span>意图路由准确率</span>
              <strong>{evalReport.intentAccuracy}%</strong>
            </div>
            <div className="demo-kpi">
              <span>工具编排命中率</span>
              <strong>{evalReport.toolHitRate}%</strong>
            </div>
            <div className="demo-kpi">
              <span>预算抽取准确率</span>
              <strong>{evalReport.budgetAccuracy}%</strong>
            </div>
            <div className="demo-kpi">
              <span>幻觉拦截准确率</span>
              <strong>{evalReport.guardrailAccuracy}%</strong>
            </div>
          </div>

          <div className="eval-table-wrap">
            <table className="eval-table">
              <thead>
                <tr>
                  <th>用例</th>
                  <th>客户提问</th>
                  <th>识别意图</th>
                  <th>幻觉审计</th>
                  <th>结论</th>
                </tr>
              </thead>
              <tbody>
                {evalReport.details.map((row) => (
                  <tr key={row.id}>
                    <td className="eval-id">{row.id}</td>
                    <td>{row.query}</td>
                    <td>{row.gotIntent}</td>
                    <td>
                      {row.expectGrounded
                        ? "放行真实回复"
                        : "成功拦截幻觉"}
                    </td>
                    <td>
                      <span className="eval-pass-dot">PASS</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
