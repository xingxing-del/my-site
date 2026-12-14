import type { Metadata } from "next";
import { PORTFOLIO_ITEMS } from "../../lib/portfolio";
import { SiteHeader } from "../components/SiteHeader";
import { ResumeClient } from "./ResumeClient";

export const metadata: Metadata = {
  title: "简历 - 李立浩",
  description: "李立浩（AI 产品经理）在线简历，支持一键打印导出 PDF。",
};

export default function ResumePage() {
  return (
    <div className="site-page">
      <div className="space-bg no-print" aria-hidden="true"></div>
      <div className="stars no-print" aria-hidden="true"></div>

      <div className="no-print">
        <SiteHeader backHref="/" activeNav="resume" />
      </div>

      <main className="resume-page">
        <ResumeClient works={PORTFOLIO_ITEMS} />
      </main>
    </div>
  );
}
