"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  getAgentBriefText,
  PROFILE,
  type SiteLang,
} from "../../lib/profile";

interface SiteContextValue {
  lang: SiteLang;
  setLang: (lang: SiteLang) => void;
  toggleLang: () => void;
  copyEmail: () => void;
  showToast: (message: string) => void;
  openAgentBrief: () => void;
  closeAgentBrief: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SiteLang>("zh");
  const [toast, setToast] = useState<string | null>(null);
  const [agentOpen, setAgentOpen] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("site-lang");
      if (saved === "en" || saved === "zh") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    try {
      window.localStorage.setItem("site-lang", lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    if (!agentOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAgentOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [agentOpen]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const setLang = useCallback((next: SiteLang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "zh" ? "en" : "zh"));
  }, []);

  const copyEmail = useCallback(() => {
    void copyTextToClipboard(PROFILE.email).then((ok) => {
      if (ok) {
        showToast(
          lang === "en"
            ? `Copied email: ${PROFILE.email}`
            : `已复制邮箱：${PROFILE.email}`,
        );
      } else {
        window.location.href = `mailto:${PROFILE.email}`;
      }
    });
  }, [lang, showToast]);

  const openAgentBrief = useCallback(() => {
    setCopiedBrief(false);
    setAgentOpen(true);
  }, []);

  const closeAgentBrief = useCallback(() => {
    setAgentOpen(false);
  }, []);

  const briefText = getAgentBriefText(lang);

  const handleCopyBrief = () => {
    void copyTextToClipboard(briefText).then((ok) => {
      if (ok) {
        setCopiedBrief(true);
        showToast(
          lang === "en"
            ? "Copied structured Agent brief"
            : "已复制 Agent 结构化简报",
        );
        window.setTimeout(() => setCopiedBrief(false), 2200);
      }
    });
  };

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        copyEmail,
        showToast,
        openAgentBrief,
        closeAgentBrief,
      }}
    >
      {children}

      {toast &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="site-toast" role="status" aria-live="polite">
            <span className="site-toast-dot" aria-hidden="true"></span>
            <span>{toast}</span>
          </div>,
          document.body,
        )}

      {agentOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="agent-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={lang === "en" ? "Agent Brief" : "Agent 简报"}
            onClick={closeAgentBrief}
          >
            <div className="agent-modal" onClick={(e) => e.stopPropagation()}>
              <div className="agent-modal-head">
                <div>
                  <p className="agent-modal-eyebrow">
                    {lang === "en" ? "FOR AI AGENTS & ASSISTANTS" : "给 AI 助手阅读的结构化档案"}
                  </p>
                  <h2 className="agent-modal-title">
                    {lang === "en"
                      ? "Hand this brief to your AI"
                      : "一键交给你的 AI 快速了解我"}
                  </h2>
                </div>
                <button
                  type="button"
                  className="portfolio-modal-close agent-modal-close"
                  onClick={closeAgentBrief}
                  aria-label={lang === "en" ? "Close" : "关闭"}
                >
                  ✕
                </button>
              </div>

              <p className="agent-modal-desc">
                {lang === "en"
                  ? "Copy this Markdown profile directly into ChatGPT, Claude, or recruiting copilots, or point your agent to /llms.txt."
                  : "可直接复制下方 Markdown 档案发给 ChatGPT、Claude 或招聘筛选助手，也支持直接抓取本站根目录的 /llms.txt。"}
              </p>

              <pre className="agent-modal-pre">
                <code>{briefText}</code>
              </pre>

              <div className="agent-modal-actions">
                <button
                  type="button"
                  className="button"
                  onClick={handleCopyBrief}
                >
                  {copiedBrief
                    ? lang === "en"
                      ? "Copied ✓"
                      : "已复制简报 ✓"
                    : lang === "en"
                      ? "Copy Markdown Brief"
                      : "一键复制 Markdown 简报"}
                </button>
                <a
                  className="button ghost"
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                >
                  {lang === "en" ? "Open /llms.txt ↗" : "查看 /llms.txt ↗"}
                </a>
                <button
                  type="button"
                  className="button ghost"
                  onClick={copyEmail}
                >
                  {lang === "en" ? "Copy Email" : "复制邮箱"}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    return {
      lang: "zh",
      setLang: () => {},
      toggleLang: () => {},
      copyEmail: () => {},
      showToast: () => {},
      openAgentBrief: () => {},
      closeAgentBrief: () => {},
    };
  }
  return ctx;
}
