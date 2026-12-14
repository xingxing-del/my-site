import type { Metadata } from "next";
import { SiteHeader } from "../../components/SiteHeader";
import { AdComplianceDemo } from "./AdComplianceDemo";

export const metadata: Metadata = {
  title: "电商多渠道广告与合规审核工坊 在线 Demo - 李立浩",
  description:
    "在线体验电商 Brand Brain 模板、中国广告法与平台违禁词实时拦截打分，以及投放 Brief 一键生成。",
};

export default function AdComplianceDemoPage() {
  return (
    <div className="site-page">
      <div className="space-bg" aria-hidden="true"></div>
      <div className="stars" aria-hidden="true"></div>

      <SiteHeader backHref="/#projects" backLabel="返回项目" backLabelEn="Back to Projects" />

      <main className="demo-page">
        <AdComplianceDemo />
      </main>
    </div>
  );
}
