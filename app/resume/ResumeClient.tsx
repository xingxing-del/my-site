"use client";

import type { PortfolioItem } from "../../lib/portfolio";
import { PROFILE } from "../../lib/profile";
import { useSite } from "../components/SiteProvider";

interface ResumeClientProps {
  works: PortfolioItem[];
}

export function ResumeClient({ works }: ResumeClientProps) {
  const { lang, copyEmail, openAgentBrief } = useSite();
  const isEn = lang === "en";
  const resumeMeta = isEn
    ? PROFILE.resumeHighlights.en
    : PROFILE.resumeHighlights.zh;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-shell">
      <div className="resume-toolbar no-print">
        <div>
          <p className="section-kicker">
            {isEn ? "CURRICULUM VITAE" : "在线简历 · 支持导出 A4 PDF"}
          </p>
          <h1 className="resume-page-title">
            {isEn ? "Resume — Li Lihao" : "李立浩 · 个人简历"}
          </h1>
        </div>
        <div className="resume-toolbar-actions">
          <button type="button" className="button" onClick={handlePrint}>
            {isEn ? "Print / Save PDF ↓" : "打印 / 导出 PDF ↓"}
          </button>
          <button type="button" className="button ghost" onClick={copyEmail}>
            {isEn ? "Copy Email" : "复制邮箱"}
          </button>
          <button
            type="button"
            className="button ghost"
            onClick={openAgentBrief}
          >
            {isEn ? "Agent Brief" : "Agent 简报"}
          </button>
        </div>
      </div>

      <article className="resume-sheet">
        <header className="resume-head">
          <div>
            <h2 className="resume-name">
              {isEn ? PROFILE.name.en : PROFILE.name.zh}
            </h2>
            <p className="resume-role">
              {isEn
                ? "AI Product Manager · E-commerce AIGC Pipelines & Agent Workflows"
                : "AI 产品经理 · 电商 AIGC 内容产线 / Agent 工作流 / RAG 与评测"}
            </p>
          </div>
          <ul className="resume-contact-list">
            <li>
              <span>{isEn ? "Email" : "邮箱"}：</span>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </li>
            <li>
              <span>GitHub：</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                github.com/{PROFILE.githubHandle}
              </a>
            </li>
            <li>
              <span>{isEn ? "Portfolio" : "作品集"}：</span>
              <a href="/portfolio">/portfolio ({works.length})</a>
            </li>
          </ul>
        </header>

        <section className="resume-section">
          <h3>{isEn ? "Profile Summary" : "个人简介"}</h3>
          <p className="resume-summary">{resumeMeta.summary}</p>
        </section>

        <section className="resume-section">
          <h3>{isEn ? "Core Competencies" : "核心能力与工具栈"}</h3>
          <div className="resume-skills-grid">
            {resumeMeta.skills.map((skill) => (
              <div className="resume-skill-row" key={skill.group}>
                <strong>{skill.group}</strong>
                <p>{skill.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h3>
            {isEn
              ? "Experience & Evolution (2024 — 2026)"
              : "AI 产品实践轨迹（2024 — 2026）"}
          </h3>
          <div className="resume-timeline">
            {PROFILE.timeline.map((item) => (
              <div className="resume-exp-item" key={item.period}>
                <div className="resume-exp-head">
                  <div>
                    <h4>{isEn ? item.stage.en : item.stage.zh}</h4>
                    <p className="resume-exp-role">
                      {isEn ? item.role.en : item.role.zh}
                    </p>
                  </div>
                  <span className="resume-exp-period">{item.period}</span>
                </div>
                <p className="resume-exp-summary">
                  {isEn ? item.summary.en : item.summary.zh}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h3>
            {isEn
              ? "Selected E-commerce AIGC Projects"
              : "代表性电商 AIGC 作品（精选）"}
          </h3>
          <div className="resume-projects-grid">
            {works.slice(0, 6).map((work) => (
              <div className="resume-project-item" key={work.id}>
                <div className="resume-project-top">
                  <strong>{isEn ? work.titleEn : work.title}</strong>
                  <span>
                    {isEn ? work.categoryLabelEn : work.categoryLabel} ·{" "}
                    {work.tool}
                  </span>
                </div>
                <p>{isEn ? work.pipelineEn : work.pipeline}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <p className="resume-edit-note no-print">{resumeMeta.note}</p>
    </div>
  );
}
