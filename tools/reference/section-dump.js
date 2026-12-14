/**
 * Dumps the reference site's rendered <section> elements, then prints a compact
 * outline (tag, classes, visible text) so components can be matched exactly.
 *
 * Usage:
 *   node tools/reference/section-dump.js "https://reference-url/" [outDir]
 *
 * Output: <outDir>/ref-section-<n>.html and .txt
 */
const fs = require("fs");
const path = require("path");

const CDP = process.env.CDP_URL || "http://127.0.0.1:9223";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function outline(html) {
  const lines = [];
  const pattern = /<(\/?)([a-zA-Z0-9-]+)([^>]*?)(\/?)>|([^<]+)/g;
  let depth = 0;
  let match;
  while ((match = pattern.exec(html))) {
    const [, close, tag, attrs, self, text] = match;
    if (text !== undefined) {
      const trimmed = text.replace(/\s+/g, " ").trim();
      if (trimmed) lines.push("  ".repeat(depth) + '"' + trimmed + '"');
      continue;
    }
    if (close) {
      depth = Math.max(0, depth - 1);
      continue;
    }
    const className = (attrs.match(/class="([^"]*)"/) || [])[1] || "";
    const href = (attrs.match(/href="([^"]*)"/) || [])[1] || "";
    const type = (attrs.match(/\btype="([^"]*)"/) || [])[1] || "";
    const extra = [href && `href=${href}`, type && `type=${type}`]
      .filter(Boolean)
      .join(" ");
    lines.push(
      "  ".repeat(depth) +
        "<" +
        tag +
        (className ? " ." + className : "") +
        (extra ? " " + extra : "") +
        ">",
    );
    if (!self) depth += 1;
  }
  return lines.join("\n");
}

async function main() {
  const url = process.argv[2];
  if (!url) throw new Error("Pass the reference URL as the first argument");
  const outDir = process.argv[3] || path.join(process.cwd(), "shots", "reference");
  fs.mkdirSync(outDir, { recursive: true });

  const list = await (await fetch(`${CDP}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  };
  await new Promise((resolve) => (ws.onopen = resolve));
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const current = ++id;
      pending.set(current, resolve);
      ws.send(JSON.stringify({ id: current, method, params }));
    });
  await send("Page.enable");
  await send("Runtime.enable");

  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    return result.result && result.result.result
      ? result.result.result.value
      : undefined;
  };

  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url });
  await sleep(6000);

  const height = await evaluate("document.documentElement.scrollHeight");
  for (let y = 0; y < height; y += 500) {
    await evaluate(`window.scrollTo(0, ${y})`);
    await sleep(150);
  }
  await evaluate("window.scrollTo(0, 0)");
  await sleep(800);

  const raw = await evaluate(
    "JSON.stringify(Array.from(document.querySelectorAll('section')).map((s, i) => ({ i, html: s.outerHTML })))",
  );

  for (const section of JSON.parse(raw)) {
    const prefix = path.join(outDir, `ref-section-${section.i}`);
    fs.writeFileSync(prefix + ".html", section.html);
    fs.writeFileSync(prefix + ".txt", outline(section.html));
    console.log("saved", prefix);
  }

  ws.close();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
