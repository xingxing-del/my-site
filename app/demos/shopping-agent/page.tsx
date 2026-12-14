import type { Metadata } from "next";
import { SiteHeader } from "../../components/SiteHeader";
import { ShoppingAgentDemo } from "./ShoppingAgentDemo";

export const metadata: Metadata = {
  title: "中文电商售前导购 Agent 与评测 在线 Demo - 李立浩",
  description:
    "在线体验中文电商售前意图路由、预算抽取、商品匹配、价格/库存防幻觉审计器与离线自动化评测集。",
};

export default function ShoppingAgentDemoPage() {
  return (
    <div className="site-page">
      <div className="space-bg" aria-hidden="true"></div>
      <div className="stars" aria-hidden="true"></div>

      <SiteHeader backHref="/#projects" backLabel="返回项目" backLabelEn="Back to Projects" />

      <main className="demo-page">
        <ShoppingAgentDemo />
      </main>
    </div>
  );
}
