/**
 * Smoke audit: loads each route, then reports console errors, page exceptions
 * and the number of <h1> elements (the accessibility rule is exactly one).
 *
 * Requires headless Chrome on 9223 and the production build on 3100.
 *
 * Usage:
 *   node tools/reference/audit.js                 # all routes
 *   node tools/reference/audit.js about,resources
 */
const CDP = process.env.CDP_URL || "http://127.0.0.1:9223";
const BASE = process.env.SITE_BASE || "http://127.0.0.1:3100";

const routes = [
  ["home", "/"],
  ["resources", "/resources"],
  ["blog", "/blog"],
  ["podcast", "/podcast"],
  ["ai-law", "/ai-law"],
  ["ai-article", "/ai-law/contract-review"],
  ["about", "/about"],
  ["contact", "/contact"],
  ["not-found", "/this-route-does-not-exist"],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const list = await (await fetch(`${CDP}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  if (!page) throw new Error("No page target. Is Chrome running?");

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  let problems = [];

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
      return;
    }
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
      problems.push(
        "console.error: " +
          message.params.args
            .map((arg) => arg.value ?? arg.description ?? arg.type)
            .join(" "),
      );
    }
    if (message.method === "Runtime.exceptionThrown") {
      problems.push(
        "exception: " +
          (message.params.exceptionDetails.exception?.description ||
            message.params.exceptionDetails.text),
      );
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

  const evaluate = async (expression) => {
    const result = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    return result.result?.result?.value;
  };

  const only = process.argv[2] ? process.argv[2].split(",") : null;
  const rows = [];

  for (const [name, route] of routes) {
    if (only && !only.includes(name)) continue;
    problems = [];
    await send("Page.navigate", { url: BASE + route });
    await sleep(2500);
    const info = await evaluate(
      "JSON.stringify({ h1: document.querySelectorAll('h1').length, h2: document.querySelectorAll('h2').length, title: document.title, h1Text: Array.from(document.querySelectorAll('h1')).map((n) => n.textContent.trim()).join(' | ') })",
    );
    await sleep(300);
    rows.push({ name, route, ...JSON.parse(info), problems: [...problems] });
  }

  for (const row of rows) {
    console.log(
      `${row.name.padEnd(11)} h1=${row.h1} h2=${row.h2} ${row.problems.length ? "PROBLEMS" : "ok"}`,
    );
    console.log(`   ${row.route} — ${row.h1Text || "(no h1)"}`);
    for (const problem of row.problems) console.log(`   ! ${problem}`);
  }

  ws.close();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
