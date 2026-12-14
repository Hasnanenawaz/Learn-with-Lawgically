/**
 * Full-page screenshots of the local site at desktop + mobile widths.
 *
 * Requires headless Chrome started with remote debugging, e.g.
 *   "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --remote-debugging-port=9223 --user-data-dir=%TEMP%\cdp-profile
 * and the production build running:
 *   npm.cmd run build && npm.cmd run start -- -p 3100
 *
 * Usage:
 *   node tools/reference/screenshots.js                  # all routes
 *   node tools/reference/screenshots.js home,blog         # selected routes
 *
 * Output: <repo>/shots/<label>-<route>.png
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(process.cwd(), process.env.SHOT_DIR || "shots");
const BASE = process.env.SITE_BASE || "http://127.0.0.1:3100";
const CDP = process.env.CDP_URL || "http://127.0.0.1:9223";

const routes = [
  ["home", "/"],
  ["resources", "/resources"],
  ["blog", "/blog"],
  ["podcast", "/podcast"],
  ["ai-law", "/ai-law"],
  ["ai-article", "/ai-law/contract-review"],
  ["about", "/about"],
  ["contact", "/contact"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const list = await (await fetch(`${CDP}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  if (!page) throw new Error("No page target. Is Chrome running with --remote-debugging-port?");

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

  const only = process.argv[2] ? process.argv[2].split(",") : null;

  for (const [name, route] of routes) {
    if (only && !only.includes(name)) continue;
    for (const [label, width, height, mobile] of [
      ["desk", 1440, 1000, false],
      ["mob", 390, 844, true],
    ]) {
      await send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile,
      });
      await send("Page.navigate", { url: BASE + route });
      await sleep(3500);

      const full = await evaluate("document.documentElement.scrollHeight");
      for (let y = 0; y < full; y += 400) {
        await evaluate(`window.scrollTo(0, ${y})`);
        await sleep(100);
      }
      await evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
      await sleep(1000);
      await evaluate("window.scrollTo(0, 0)");
      await sleep(700);

      const shot = await send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: Math.min(full, 16000), scale: 1 },
      });
      fs.writeFileSync(
        path.join(OUT, `${label}-${name}.png`),
        Buffer.from(shot.result.data, "base64"),
      );
      console.log(label, name, full);
    }
  }

  ws.close();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
