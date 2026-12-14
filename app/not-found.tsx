import Link from "next/link";
import { SiteHeader } from "./components/SiteHeader";

export default function NotFound() {
  return (
    <div className="site-page">
      <div className="space-bg" aria-hidden="true"></div>
      <div className="stars" aria-hidden="true"></div>
      <SiteHeader backHref="/" />
      <main className="not-found">
        <h1>404</h1>
        <p>页面不存在或已被移除。</p>
        <Link href="/">返回首页</Link>
      </main>
    </div>
  );
}
