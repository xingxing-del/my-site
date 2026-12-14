import type { Metadata } from "next";
import { SiteProvider } from "./components/SiteProvider";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: "李立浩 - 让 AI 真正进入业务，做出被持续使用的产品",
  description:
    "李立浩，AI 产品经理。专注电商 AIGC 内容产线、Agent 工作流与评测体系，推动 AI 从 Demo 走向可复用的规模化交付。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
