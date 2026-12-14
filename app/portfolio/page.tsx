import type { Metadata } from "next";
import { PORTFOLIO_ITEMS } from "../../lib/portfolio";
import { SiteHeader } from "../components/SiteHeader";
import { PortfolioGallery } from "./PortfolioGallery";

export const metadata: Metadata = {
  title: "作品集 - 李立浩",
  description:
    "李立浩的 AIGC 电商作品集与内容生产链路：涵盖电商广告视频、商品视觉海报与开箱种草内容。",
};

export default function PortfolioPage() {
  return (
    <div className="site-page">
      <div className="space-bg" aria-hidden="true"></div>
      <div className="stars" aria-hidden="true"></div>

      <SiteHeader backHref="/" activeNav="portfolio" />

      <main className="portfolio-page">
        <PortfolioGallery items={PORTFOLIO_ITEMS} />
      </main>
    </div>
  );
}
