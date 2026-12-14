import type { Metadata } from "next";
import { PORTFOLIO_ITEMS } from "../lib/portfolio";
import { HomeClient } from "./HomeClient";

export const metadata: Metadata = {
  title: "李立浩 - 让 AI 真正进入业务，做出被持续使用的产品",
  description:
    "李立浩，AI 产品经理。专注电商 AIGC 内容产线、Agent 工作流与评测体系，推动 AI 从 Demo 走向可复用的规模化交付。",
};

export default function Home() {
  const featuredWorks = PORTFOLIO_ITEMS.slice(0, 4);

  return (
    <HomeClient
      featuredWorks={featuredWorks}
      totalWorks={PORTFOLIO_ITEMS.length}
    />
  );
}
