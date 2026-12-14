"use client";

import { useRef, useState } from "react";
import type { PortfolioItem } from "../lib/portfolio";
import { PROFILE } from "../lib/profile";
import { SiteHeader } from "./components/SiteHeader";
import { useSite } from "./components/SiteProvider";

interface HomeClientProps {
  featuredWorks: PortfolioItem[];
  totalWorks: number;
}

function FeaturedWorkCard({
  item,
  isEn,
}: {
  item: PortfolioItem;
  isEn: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const onEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  const onLeave = () => {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <a
      href="/portfolio"
      className={`portfolio-card home-work-card${hovered ? " is-hovered" : ""}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="portfolio-media">
        {item.mediaType === "video" ? (
          <>
            {item.poster && (
              <img
                src={item.poster}
                alt={isEn ? item.titleEn : item.title}
                className="portfolio-poster"
                loading="lazy"
              />
            )}
            <video
              ref={videoRef}
              className="portfolio-video"
              src={item.src}
              poster={item.poster}
              muted
              loop
              playsInline
              preload="none"
            />
            <span className="portfolio-badge-media" aria-hidden="true">
              <span className="portfolio-play-dot">▶</span>
              {item.duration ?? (isEn ? "Video" : "视频")}
            </span>
          </>
        ) : (
          <>
            <img
              src={item.src}
              alt={isEn ? item.titleEn : item.title}
              className="portfolio-image"
              loading="lazy"
            />
            <span className="portfolio-badge-media" aria-hidden="true">
              {isEn ? "Still" : "商品图"}
            </span>
          </>
        )}
        <span className="portfolio-aspect-tag">{item.aspect}</span>
      </div>

      <div className="portfolio-card-body">
        <div className="portfolio-card-meta">
          <span className="portfolio-cat-tag">
            {isEn ? item.categoryLabelEn : item.categoryLabel}
          </span>
          <span className="portfolio-tool-tag">{item.tool}</span>
        </div>
        <h3 className="portfolio-card-title">
          {isEn ? item.titleEn : item.title}
        </h3>
        <p className="portfolio-card-summary">
          {isEn ? item.summaryEn : item.summary}
        </p>
      </div>
    </a>
  );
}

export function HomeClient({
  featuredWorks,
  totalWorks,
}: HomeClientProps) {
  const { lang, copyEmail, openAgentBrief } = useSite();
  const isEn = lang === "en";
  const marqueeTools = [...PROFILE.toolStack, ...PROFILE.toolStack];

  return (
    <div className="site-page home-shell">
      <div className="space-bg" aria-hidden="true"></div>
      <div className="stars" aria-hidden="true"></div>

      {/* 首屏深空 Hero：保留原版 3D 透明机器人与深空氛围 */}
      <section className="home-hero" id="home">
        <div className="robot-stage" aria-hidden="true">
          <video
            className="robot-video"
            id="robotVideo"
            src="/robot-transparent.webm"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          ></video>
        </div>

        <SiteHeader />

        <div className="content">
          <div className="copy">
            <p className="hero-eyebrow fade-in delay-1">
              <span className="hero-eyebrow-dot" aria-hidden="true"></span>
              {isEn ? PROFILE.hero.eyebrow.en : PROFILE.hero.eyebrow.zh}
            </p>
            <h1 className="fade-in delay-1">
              <span className="hero-line">
                {isEn ? PROFILE.hero.titleLine1.en : PROFILE.hero.titleLine1.zh}
              </span>
              <span className="hero-line hero-line-accent">
                {isEn ? PROFILE.hero.titleLine2.en : PROFILE.hero.titleLine2.zh}
              </span>
            </h1>
            <p className="intro fade-in delay-2">
              {isEn ? PROFILE.hero.intro.en : PROFILE.hero.intro.zh}
            </p>

            <div className="actions fade-in delay-3">
              <a className="button" href="/portfolio">
                {isEn ? "View Portfolio" : "查看作品集"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="button secondary" href="/resume">
                {isEn ? "Resume" : "在线简历"}{" "}
                <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button ghost"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="button ghost"
                onClick={copyEmail}
                title={PROFILE.email}
              >
                {isEn ? "Copy Email" : "复制邮箱"}
              </button>
            </div>

            <div
              className="hero-metrics fade-in delay-3"
              aria-label={isEn ? "Key highlights" : "核心指标"}
            >
              {PROFILE.hero.metrics.map((m) => (
                <div className="hero-metric" key={m.value}>
                  <span className="hero-metric-val">
                    {isEn ? m.valueEn : m.value}
                  </span>
                  <span className="hero-metric-label">
                    {isEn ? m.label.en : m.label.zh}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <a
          className="scroll-cue"
          href="#capabilities"
          aria-label={isEn ? "Scroll to explore" : "向下探索"}
        >
          <span>{isEn ? "Explore" : "向下浏览"}</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      {/* 下滑内容区 */}
      <main className="home-main">
        {/* 01 核心能力 + AI 工具栈跑马灯 */}
        <section
          className="home-section"
          id="capabilities"
          aria-labelledby="sec-cap-title"
        >
          <div className="section-head">
            <div>
              <p className="section-kicker">
                01 · {isEn ? "CAPABILITIES" : "核心能力"}
              </p>
              <h2 className="section-title" id="sec-cap-title">
                {isEn
                  ? "From business scenarios to repeatable AI systems"
                  : "把模型能力拆进真实业务节点"}
              </h2>
            </div>
            <p className="section-sub">
              {isEn
                ? "Focused on e-commerce AIGC pipelines, production Agent workflows, and measurable evaluation."
                : "聚焦电商 AIGC 内容产线、Agent 工作流落地与可验证评测体系。"}
            </p>
          </div>

          <div className="capability-grid">
            {PROFILE.capabilities.map((cap) => (
              <div className="capability-card" key={cap.num}>
                <div className="capability-top">
                  <span className="capability-num">{cap.num}</span>
                  <span className="capability-sub">
                    {isEn ? cap.subtitle.en : cap.subtitle.zh}
                  </span>
                </div>
                <h3 className="capability-title">
                  {isEn ? cap.title.en : cap.title.zh}
                </h3>
                <p className="capability-detail">
                  {isEn ? cap.detail.en : cap.detail.zh}
                </p>
              </div>
            ))}
          </div>

          <div
            className="tool-marquee"
            aria-label={isEn ? "AI tools and stack" : "常用 AI 工具与方法栈"}
          >
            <div className="tool-marquee-track">
              {marqueeTools.map((tool, idx) => (
                <span className="tool-chip" key={`${tool}-${idx}`}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 02 精选作品预览 */}
        <section
          className="home-section"
          id="featured-works"
          aria-labelledby="sec-works-title"
        >
          <div className="section-head">
            <div>
              <p className="section-kicker">
                02 · {isEn ? "SELECTED PORTFOLIO" : "精选作品"}
              </p>
              <h2 className="section-title" id="sec-works-title">
                {isEn
                  ? "E-commerce AIGC Ads, Product Shots & Unboxing"
                  : "电商 AIGC 广告视频、商品图与开箱种草"}
              </h2>
            </div>
            <a className="section-more" href="/portfolio">
              {isEn
                ? `View all ${totalWorks} works →`
                : `查看全部 ${totalWorks} 件作品 →`}
            </a>
          </div>

          <div className="portfolio-grid home-works-grid">
            {featuredWorks.map((item) => (
              <FeaturedWorkCard key={item.id} item={item} isEn={isEn} />
            ))}
          </div>
        </section>

        {/* 03 电商 AI 落地项目 */}
        <section
          className="home-section"
          id="projects"
          aria-labelledby="sec-oss-title"
        >
          <div className="section-head">
            <div>
              <p className="section-kicker">
                03 · {isEn ? "E-COMMERCE AI PROJECTS" : "电商 AI 项目"}
              </p>
              <h2 className="section-title" id="sec-oss-title">
                {isEn
                  ? "From Visual Studio to Shopping Agent & Evals"
                  : "从商拍视觉到导购评测的电商 AI 实践"}
              </h2>
            </div>
            <a
              className="section-more"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
            >
              {isEn ? "View all on GitHub ↗" : "访问全部 GitHub 仓库 ↗"}
            </a>
          </div>

          <div className="oss-projects-grid">
            {PROFILE.openSourceProjects.map((project) => (
              <article className="oss-card" key={project.id}>
                <div className="oss-card-top">
                  <span className="oss-stage">
                    {project.num} · {isEn ? project.stage.en : project.stage.zh}
                  </span>
                  <span className="oss-license">{project.license}</span>
                </div>

                <h3 className="oss-title">
                  <a href={project.demoUrl}>
                    {isEn ? project.title.en : project.title.zh}
                  </a>
                </h3>

                <p className="oss-summary">
                  {isEn ? project.summary.en : project.summary.zh}
                </p>

                <ul className="oss-highlights">
                  {(isEn ? project.highlights.en : project.highlights.zh).map(
                    (item) => (
                      <li key={item}>{item}</li>
                    )
                  )}
                </ul>

                <div className="oss-tags">
                  {project.techStack.map((tech) => (
                    <span className="mini-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="oss-upstream">
                  {isEn ? "Upstream (" : "上游开源仓库（"}
                  {project.license}
                  {isEn ? "): " : "）："}
                  <a
                    href={project.upstreamUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.upstreamName}
                  </a>
                </p>

                <div className="oss-actions">
                  <a className="button oss-primary-btn" href={project.demoUrl}>
                    {isEn ? "Try Live Demo" : "在线体验 Demo"}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="button ghost oss-secondary-btn"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {isEn ? "GitHub Repo" : "GitHub 仓库"}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 04 产品观 & 2024–2026 成长轨迹 */}
        <section
          className="home-section"
          id="about"
          aria-labelledby="sec-about-title"
        >
          <div className="section-head">
            <div>
              <p className="section-kicker">
                04 · {isEn ? "ABOUT & PHILOSOPHY" : "产品观与轨迹"}
              </p>
              <h2 className="section-title" id="sec-about-title">
                {isEn
                  ? "How I build and evolve AI products"
                  : "对问题保持诚实，对落地保持耐心"}
              </h2>
            </div>
            <a className="section-more" href="/resume">
              {isEn ? "View full resume →" : "查看完整在线简历 →"}
            </a>
          </div>

          <div className="about-split">
            <div className="principles-col">
              <p className="about-col-label">
                {isEn ? "PRODUCT PRINCIPLES" : "三条产品原则"}
              </p>
              <div className="principles-list">
                {PROFILE.principles.map((p) => (
                  <article className="principle-card" key={p.num}>
                    <span className="principle-num">{p.num}</span>
                    <div>
                      <h3>{isEn ? p.title.en : p.title.zh}</h3>
                      <p>{isEn ? p.body.en : p.body.zh}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="timeline-col">
              <p className="about-col-label">
                {isEn ? "2024 — 2026 JOURNEY" : "2024 — 2026 实践轨迹"}
              </p>
              <ol className="timeline-list">
                {PROFILE.timeline.map((item) => (
                  <li className="timeline-item" key={item.period}>
                    <div className="timeline-year">{item.period}</div>
                    <div className="timeline-body">
                      <h3>{isEn ? item.stage.en : item.stage.zh}</h3>
                      <p className="timeline-role">
                        {isEn ? item.role.en : item.role.zh}
                      </p>
                      <p className="timeline-desc">
                        {isEn ? item.summary.en : item.summary.zh}
                      </p>
                      <div className="timeline-tags">
                        {item.tags.map((tag) => (
                          <span className="mini-tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 05 底部联系与合作收口 */}
        <section className="home-contact" aria-labelledby="sec-contact-title">
          <div className="home-contact-card">
            <p className="section-kicker">
              05 · {isEn ? "GET IN TOUCH" : "联系与合作"}
            </p>
            <h2 className="home-contact-title" id="sec-contact-title">
              {isEn ? PROFILE.contact.heading.en : PROFILE.contact.heading.zh}
            </h2>
            <p className="home-contact-sub">
              {isEn ? PROFILE.contact.sub.en : PROFILE.contact.sub.zh}
            </p>
            <div className="home-contact-actions">
              <button
                type="button"
                className="button"
                onClick={copyEmail}
              >
                {isEn ? "Copy Email" : "一键复制邮箱"} · {PROFILE.email}
              </button>
              <a className="button ghost" href="/resume">
                {isEn ? "Printable Resume ↓" : "在线简历 / 导出 PDF ↓"}
              </a>
              <button
                type="button"
                className="button ghost"
                onClick={openAgentBrief}
              >
                {isEn ? "Agent Brief (/llms.txt)" : "Agent 简报 (/llms.txt)"}
              </button>
              <a
                className="button ghost"
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <footer className="site-footer">
            <span>
              © 2026 {isEn ? PROFILE.name.en : PROFILE.name.zh} ·{" "}
              {isEn ? PROFILE.role.en : PROFILE.role.zh}
            </span>
            <div className="site-footer-links">
              <a href="/portfolio">{isEn ? "Portfolio" : "作品集"}</a>
              <a href="/#projects">{isEn ? "Projects" : "AI 项目"}</a>
              <a href="/resume">{isEn ? "Resume" : "简历"}</a>
              <a href="/llms.txt" target="_blank" rel="noreferrer">
                llms.txt
              </a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
