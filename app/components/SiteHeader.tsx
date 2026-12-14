"use client";

import { PROFILE } from "../../lib/profile";
import { useSite } from "./SiteProvider";

interface SiteHeaderProps {
  backHref?: string;
  backLabel?: string;
  backLabelEn?: string;
  activeNav?: "portfolio" | "resume";
}

export function SiteHeader({
  backHref,
  backLabel = "返回",
  backLabelEn = "Back",
  activeNav,
}: SiteHeaderProps) {
  const { lang, toggleLang, openAgentBrief, copyEmail } = useSite();
  const isEn = lang === "en";

  const brand = (
    <a className="brand" href="/">
      <span>{isEn ? PROFILE.name.en : PROFILE.name.zh}</span>
      <span className="brand-mark">✱</span>
    </a>
  );

  return (
    <header className="header">
      {backHref ? (
        <div className="header-left">
          <a className="back-top" href={backHref}>
            <span aria-hidden="true">←</span>{" "}
            {isEn ? backLabelEn : backLabel}
          </a>
          {brand}
        </div>
      ) : (
        brand
      )}

      <nav className="nav" aria-label={isEn ? "Main navigation" : "主导航"}>
        <a
          className="status"
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
        >
          <span>GitHub</span>
        </a>
        <a
          href="/portfolio"
          className={activeNav === "portfolio" ? "nav-active" : undefined}
          aria-current={activeNav === "portfolio" ? "page" : undefined}
        >
          {isEn ? "Portfolio" : "作品集"}
        </a>
        <a href="/#projects" className="nav-hide-sm">
          {isEn ? "Projects" : "AI 项目"}
        </a>
        <a href="/#about" className="nav-hide-sm">
          {isEn ? "About" : "关于"}
        </a>
        <a
          href="/resume"
          className={activeNav === "resume" ? "nav-active" : undefined}
          aria-current={activeNav === "resume" ? "page" : undefined}
        >
          {isEn ? "Resume" : "简历"}
        </a>
        <button
          type="button"
          className="nav-action-link nav-hide-sm"
          onClick={copyEmail}
          title={PROFILE.email}
        >
          {isEn ? "Email" : "邮箱"}
        </button>
        <button
          type="button"
          className="nav-pill-btn nav-agent-btn"
          onClick={openAgentBrief}
        >
          {isEn ? "For Agents" : "Agent 简报"}
        </button>
        <button
          type="button"
          className="nav-pill-btn nav-lang-btn"
          onClick={toggleLang}
          aria-label={isEn ? "Switch to Chinese" : "Switch to English"}
        >
          {isEn ? "中" : "EN"}
        </button>
      </nav>
    </header>
  );
}
