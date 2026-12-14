import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("homepage renders the personal site without articles links", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /李立浩/);
  assert.match(html, /让 AI 真正进入业务/);
  assert.match(html, /做出被持续使用的产品/);
  assert.match(html, /href="\/portfolio"/);
  assert.match(html, /href="\/resume"/);
  assert.match(html, /href="https:\/\/github\.com\/xingxing-del"/);
  assert.match(html, /核心能力/);
  assert.match(html, /精选作品/);
  assert.match(html, /电商 AI 项目/);
  assert.match(html, /从商拍视觉到导购评测的电商 AI 实践/);
  assert.match(html, /href="\/demos\/photo-studio"/);
  assert.match(html, /href="\/demos\/ad-compliance"/);
  assert.match(html, /href="\/demos\/shopping-agent"/);
  assert.match(html, /href="https:\/\/github\.com\/xingxing-del\/photo-background-generation"/);
  assert.match(html, /href="https:\/\/github\.com\/xingxing-del\/OpenAdKit-Open-Source-AI-Marketing-Tool"/);
  assert.match(html, /href="https:\/\/github\.com\/xingxing-del\/ecommerce-chatbot"/);
  assert.match(html, /yahoo\/photo-background-generation/);
  assert.match(html, /三条产品原则/);
  assert.doesNotMatch(html, /href="\/articles"/);
});

test("portfolio page renders e-commerce pipeline, categories and items", async () => {
  const response = await render("/portfolio");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /作品集/);
  assert.match(html, /电商 AIGC 内容生产链路/);
  assert.match(html, /电商广告视频/);
  assert.match(html, /商品图 \/ 海报/);
  assert.match(html, /开箱 \/ 种草视频/);
  assert.match(html, /琥珀凝胶洁面动态广告/);
  assert.match(html, /高定丝绒礼盒俯拍开箱/);
  assert.match(html, /酸樱桃香氛悬浮冰块主图/);
});

test("resume page renders structured printable profile without articles section", async () => {
  const response = await render("/resume");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /个人简历/);
  assert.match(html, /打印 \/ 导出 PDF/);
  assert.match(html, /lilihao154@gmail\.com/);
  assert.doesNotMatch(html, /href="\/articles/);
});

test("removed articles route returns 404", async () => {
  const response = await render("/articles");
  assert.equal(response.status, 404);
});

test("interactive e-commerce AI demo pages render cleanly", async () => {
  const routes = [
    ["/demos/photo-studio", /电商商品图背景生成与商拍工作流/],
    ["/demos/ad-compliance", /电商多渠道广告与合规审核工坊/],
    ["/demos/shopping-agent", /中文电商售前导购 Agent 与评测/],
  ];
  for (const [path, pattern] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, `Expected 200 for ${path}`);
    const html = await response.text();
    assert.match(html, pattern);
  }
});
