import type { Metadata } from "next";
import { SiteHeader } from "../../components/SiteHeader";
import { PhotoStudioDemo } from "./PhotoStudioDemo";

export const metadata: Metadata = {
  title: "电商商拍背景生成与安全区 QA 在线 Demo - 李立浩",
  description:
    "在线体验电商商品图品类打光模板、淘宝/小红书/抖音多渠道安全区构图 QA 与 Prompt 执行单生成。",
};

export default function PhotoStudioDemoPage() {
  return (
    <div className="site-page">
      <div className="space-bg" aria-hidden="true"></div>
      <div className="stars" aria-hidden="true"></div>

      <SiteHeader backHref="/#projects" backLabel="返回项目" backLabelEn="Back to Projects" />

      <main className="demo-page">
        <PhotoStudioDemo />
      </main>
    </div>
  );
}
