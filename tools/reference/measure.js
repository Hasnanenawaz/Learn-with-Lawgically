/**
 * Prints computed styles for selected elements on a page, to compare against
 * the reference design.
 *
 * Usage:
 *   node tools/reference/measure.js "<url>" "<selector>" [...more selectors]
 */
const CDP = process.env.CDP_URL || "http://127.0.0.1:9223";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const url = process.argv[2];
  const selectors = process.argv.slice(3);
  if (!url || selectors.length === 0) {
    throw new Error('Usage: node measure.js "<url>" "<selector>" [...]');
  }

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
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", { url });
  await sleep(5000);

  for (const selector of selectors) {
    const expression = `(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return "MISSING";
      const cs = getComputedStyle(el);
      const box = el.getBoundingClientRect();
      return JSON.stringify({
        selector: ${JSON.stringify(selector)},
        text: (el.textContent || "").trim().slice(0, 60),
        font: cs.fontFamily.split(",")[0],
        size: cs.fontSize,
        weight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        width: Math.round(box.width),
        height: Math.round(box.height),
        x: Math.round(box.x),
        y: Math.round(box.y + window.scrollY),
      });
    })()`;
    const result = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    const value = result.result && result.result.result && result.result.result.value;
    console.log(value);
  }

  ws.close();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
