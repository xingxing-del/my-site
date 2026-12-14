"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioItem,
} from "../../lib/portfolio";
import { PROFILE } from "../../lib/profile";
import { useSite } from "../components/SiteProvider";

interface PortfolioGalleryProps {
  items: PortfolioItem[];
}

function PortfolioCard({
  item,
  isEn,
  onOpen,
}: {
  item: PortfolioItem;
  isEn: boolean;
  onOpen: (item: PortfolioItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const title = isEn ? item.titleEn : item.title;
  const categoryLabel = isEn ? item.categoryLabelEn : item.categoryLabel;
  const summary = isEn ? item.summaryEn : item.summary;
  const industry = isEn ? item.industryEn : item.industry;

  return (
    <article
      className={`portfolio-card${hovered ? " is-hovered" : ""}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        className="portfolio-card-trigger"
        onClick={() => onOpen(item)}
        aria-label={`${isEn ? "View case study" : "查看作品详情"}：${title}`}
      >
        <div className="portfolio-media">
          {item.mediaType === "video" ? (
            <>
              {item.poster && (
                <img
                  src={item.poster}
                  alt={title}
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
                alt={title}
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
            <span className="portfolio-cat-tag">{categoryLabel}</span>
            <span className="portfolio-tool-tag">{item.tool}</span>
          </div>
          <h3 className="portfolio-card-title">{title}</h3>
          <p className="portfolio-card-summary">{summary}</p>
          <div className="portfolio-card-foot">
            <span className="portfolio-industry">{industry}</span>
            <span className="portfolio-open-hint">
              {isEn ? "Case study" : "查看拆解"} <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

export function PortfolioGallery({ items }: PortfolioGalleryProps) {
  const { lang } = useSite();
  const isEn = lang === "en";
  const [activeCategory, setActiveCategory] = useState<
    "all" | PortfolioCategory
  >("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const total = items.length;
  const videoCount = items.filter((item) => item.mediaType === "video").length;
  const imageCount = total - videoCount;

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const visibleItems = useMemo(() => {
    if (activeCategory === "all") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return visibleItems.findIndex((item) => item.id === selectedId);
  }, [selectedId, visibleItems]);

  const selectedItem =
    selectedIndex >= 0 ? visibleItems[selectedIndex] : null;

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedId(null);
      } else if (e.key === "ArrowRight" && visibleItems.length > 1) {
        const nextIdx = (selectedIndex + 1) % visibleItems.length;
        setSelectedId(visibleItems[nextIdx].id);
      } else if (e.key === "ArrowLeft" && visibleItems.length > 1) {
        const prevIdx =
          (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
        setSelectedId(visibleItems[prevIdx].id);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem, selectedIndex, visibleItems]);

  const goPrev = () => {
    if (visibleItems.length <= 1 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
    setSelectedId(visibleItems[prevIdx].id);
  };

  const goNext = () => {
    if (visibleItems.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % visibleItems.length;
    setSelectedId(visibleItems[nextIdx].id);
  };

  return (
    <>
      <div className="portfolio-page-head">
        <div className="portfolio-head-copy">
          <h1 className="portfolio-page-title">
            {isEn ? "Portfolio" : "作品集"}
          </h1>
          <p className="portfolio-page-sub">
            {isEn
              ? `E-commerce AIGC Content Pipeline & Showcase · ${total} curated cases (${videoCount} ad & unboxing videos · ${imageCount} hero stills & posters), built around real conversion workflows.`
              : `AIGC 电商内容产线与作品实践 · 共收录 ${total} 件作品（${videoCount} 支商业与开箱视频 · ${imageCount} 组商品主图与海报），聚焦真实转化场景下的 AI 批量内容生产。`}
          </p>
        </div>
        <div
          className="portfolio-stats"
          aria-label={isEn ? "Portfolio overview" : "作品概览"}
        >
          <div className="portfolio-stat">
            <span className="portfolio-stat-value">{total}</span>
            <span className="portfolio-stat-label">
              {isEn ? "Curated Cases" : "精选案例"}
            </span>
          </div>
          <div className="portfolio-stat">
            <span className="portfolio-stat-value">3</span>
            <span className="portfolio-stat-label">
              {isEn ? "Content Tracks" : "核心内容线"}
            </span>
          </div>
          <div className="portfolio-stat">
            <span className="portfolio-stat-value">4</span>
            <span className="portfolio-stat-label">
              {isEn ? "Pipeline Stages" : "产线关键节点"}
            </span>
          </div>
        </div>
      </div>

      {/* AI 产品经理视角：电商内容生产链路 */}
      <section
        className="pipeline-panel"
        aria-label={isEn ? "E-commerce AIGC pipeline" : "AIGC 电商内容生产链路"}
      >
        <div className="pipeline-head">
          <div>
            <p className="section-kicker">
              {isEn
                ? "PM WORKFLOW · PRODUCTION PIPELINE"
                : "产品经理视角 · 电商 AIGC 内容生产链路"}
            </p>
            <h2 className="pipeline-title">
              {isEn
                ? "Turning single-SKU packshots into multi-format ad creatives"
                : "从单品白底图到「广告视频 + 主图 + 开箱种草」的复用产线"}
            </h2>
          </div>
          <span className="pipeline-badge">
            {isEn ? "Higgsfield · Lovart · Multi-ratio QA" : "多工具协同 · 质检闭环"}
          </span>
        </div>

        <div className="pipeline-steps">
          {PROFILE.ecommercePipeline.map((node, index) => (
            <div className="pipeline-step" key={node.step}>
              <div className="pipeline-step-top">
                <span className="pipeline-step-num">{node.step}</span>
                <span className="pipeline-step-output">
                  {isEn ? node.output.en : node.output.zh}
                </span>
              </div>
              <h3>{isEn ? node.title.en : node.title.zh}</h3>
              <p>{isEn ? node.desc.en : node.desc.zh}</p>
              {index < PROFILE.ecommercePipeline.length - 1 && (
                <span className="pipeline-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="portfolio-toolbar">
        <div
          className="portfolio-filters"
          role="tablist"
          aria-label={isEn ? "Filter works by category" : "作品分类筛选"}
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`portfolio-filter-btn${isActive ? " is-active" : ""}`}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setSelectedId(null);
                }}
              >
                <span>{isEn ? cat.labelEn : cat.label}</span>
                <span className="portfolio-filter-count">
                  {counts[cat.key] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
        <p className="portfolio-tip">
          {isEn
            ? "Hover cards to preview video · Click for full playback & PM breakdown"
            : "悬停卡片预览视频 · 点击查看完整播放与产品链路拆解"}
        </p>
      </div>

      <section
        className="portfolio-grid"
        aria-label={isEn ? "Portfolio works" : "作品列表"}
      >
        {visibleItems.map((item) => (
          <PortfolioCard
            key={item.id}
            item={item}
            isEn={isEn}
            onOpen={(target) => setSelectedId(target.id)}
          />
        ))}
      </section>

      {selectedItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="portfolio-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? selectedItem.titleEn : selectedItem.title}
            onClick={() => setSelectedId(null)}
          >
            <div
              className="portfolio-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="portfolio-modal-close"
                onClick={() => setSelectedId(null)}
                aria-label={isEn ? "Close preview" : "关闭预览"}
              >
                ✕
              </button>

              <div className="portfolio-modal-stage">
                {selectedItem.mediaType === "video" ? (
                  <video
                    key={selectedItem.id}
                    className="portfolio-modal-video"
                    src={selectedItem.src}
                    poster={selectedItem.poster}
                    controls
                    autoPlay
                    loop
                    playsInline
                  />
                ) : (
                  <img
                    key={selectedItem.id}
                    className="portfolio-modal-image"
                    src={selectedItem.src}
                    alt={isEn ? selectedItem.titleEn : selectedItem.title}
                  />
                )}
              </div>

              <div className="portfolio-modal-info">
                <div className="portfolio-modal-badges">
                  <span className="portfolio-cat-tag">
                    {isEn
                      ? selectedItem.categoryLabelEn
                      : selectedItem.categoryLabel}
                  </span>
                  <span className="portfolio-tool-tag">
                    {selectedItem.tool}
                  </span>
                </div>

                <h2 className="portfolio-modal-title">
                  {isEn ? selectedItem.titleEn : selectedItem.title}
                </h2>
                <p className="portfolio-modal-summary">
                  {isEn ? selectedItem.summaryEn : selectedItem.summary}
                </p>

                <dl className="portfolio-modal-specs">
                  <div>
                    <dt>{isEn ? "Industry" : "品类方向"}</dt>
                    <dd>
                      {isEn ? selectedItem.industryEn : selectedItem.industry}
                    </dd>
                  </div>
                  <div>
                    <dt>{isEn ? "Channel / Use Case" : "投放场景"}</dt>
                    <dd>
                      {isEn ? selectedItem.useCaseEn : selectedItem.useCase}
                    </dd>
                  </div>
                  <div>
                    <dt>{isEn ? "Format" : "画幅规格"}</dt>
                    <dd>
                      {selectedItem.aspect}
                      {selectedItem.duration
                        ? ` · ${selectedItem.duration}`
                        : ""}
                    </dd>
                  </div>
                  <div>
                    <dt>{isEn ? "Tooling" : "工具参考"}</dt>
                    <dd>{selectedItem.tool}</dd>
                  </div>
                </dl>

                <div className="portfolio-modal-case">
                  <div className="portfolio-case-block">
                    <h3>{isEn ? "Business Pain Point" : "业务痛点"}</h3>
                    <p>
                      {isEn ? selectedItem.problemEn : selectedItem.problem}
                    </p>
                  </div>
                  <div className="portfolio-case-block">
                    <h3>{isEn ? "Production Flow" : "生产链路"}</h3>
                    <p className="portfolio-pipeline-line">
                      {isEn ? selectedItem.pipelineEn : selectedItem.pipeline}
                    </p>
                  </div>
                </div>

                <div className="portfolio-modal-highlights">
                  <h3>{isEn ? "Creative & Conversion Notes" : "创意与转化拆解"}</h3>
                  <ul>
                    {(isEn
                      ? selectedItem.highlightsEn
                      : selectedItem.highlights
                    ).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="portfolio-modal-nav">
                  <button
                    type="button"
                    className="button ghost"
                    onClick={goPrev}
                  >
                    {isEn ? "← Prev" : "← 上一个"}
                  </button>
                  <span className="portfolio-modal-counter">
                    {selectedIndex + 1} / {visibleItems.length}
                  </span>
                  <button
                    type="button"
                    className="button ghost"
                    onClick={goNext}
                  >
                    {isEn ? "Next →" : "下一个 →"}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
