/**
 * Slices a tall full-page screenshot into 1440x1200 windows so sections can be
 * inspected at readable size.
 *
 * Usage:
 *   node tools/reference/crop.js shots/desk-home.png [from,to,...]
 *
 * Output: shots/crops/desk-home-<y>.png
 */
const fs = require("fs");
const path = require("path");

const CDP = process.env.CDP_URL || "http://127.0.0.1:9223";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Pass the screenshot path as the first argument");
  const offsets = JSON.parse(process.argv[3] || "[0,1200,2400,3600,4800,6000]");
  const width = Number(process.argv[4] || 1440);
  const absolute = path.resolve(source);
  const outDir = path.join(path.dirname(absolute), "crops");
  fs.mkdirSync(outDir, { recursive: true });

  const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff}#wrap{width:${width}px}img{display:block;width:${width}px;height:auto}</style></head><body><div id="wrap"><img src="file:///${absolute.replace(/\\/g, "/")}" /></div></body></html>`;
  const wrapper = path.join(outDir, "_crop.html");
  fs.writeFileSync(wrapper, html);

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
  await send("Emulation.setDeviceMetricsOverride", {
    width: width,
    height: 1200,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send("Page.navigate", {
    url: "file:///" + wrapper.replace(/\\/g, "/"),
  });
  await sleep(1200);

  for (const y of offsets) {
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
      clip: { x: 0, y, width, height: 1200, scale: 1 },
    });
    const name = path.join(
      outDir,
      `${path.basename(absolute, ".png")}-${y}.png`,
    );
    fs.writeFileSync(name, Buffer.from(shot.result.data, "base64"));
    console.log("saved", name);
  }

  ws.close();
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
