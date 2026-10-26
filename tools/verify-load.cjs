// First-visit weight, media loading, slow-connection intro behaviour, unknown-route fallback.
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const base = process.env.BASE || "http://127.0.0.1:4173"; const results = [];
const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };
(async () => {
  const b = await chromium.launch();
  for (const [W, H, label] of [[1440, 900, "desktop"], [390, 844, "mobile"]]) {
    const c = await b.newContext({ viewport: { width: W, height: H } }); const p = await c.newPage();
    const reqs = []; p.on("requestfinished", async (r) => { const s = await r.sizes().catch(() => null); reqs.push({ url: r.url(), bytes: s ? s.responseBodySize + s.responseHeadersSize : 0 }); });
    await p.goto(base + "/"); await wait(5000);
    const total = reqs.reduce((a, r) => a + r.bytes, 0);
    ck(`${label}: first visit transfers under 1.6 MB (before any scrolling)`, total < 1.6e6, `${(total / 1024).toFixed(0)} KB over ${reqs.length} requests`);
    ck(`${label}: the 785 KB walkthrough video is not downloaded on first visit`, !reqs.some((r) => /\.mp4/.test(r.url)));
    ck(`${label}: no request leaves the site (no third-party calls)`, reqs.every((r) => r.url.startsWith(base)), reqs.filter((r) => !r.url.startsWith(base)).map((r) => r.url).join(","));
    await c.close();
  }
  // slow connection + slow CPU: intro must not reveal an empty frame and must still clear
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
  const cdp = await c.newCDPSession(p);
  await cdp.send("Network.enable"); await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.goto(base + "/?testhooks", { waitUntil: "commit" });
  const appeared = await p.waitForSelector("#intro", { state: "attached", timeout: 15000 }).then(() => true).catch(() => false);
  ck("slow network + 4× CPU: intro appears", appeared);
  let imgReadyBeforeReveal = null;
  await p.waitForFunction(() => { const i = document.getElementById("portraitImg"); const f = document.querySelector(".frame"); return i && i.complete && getComputedStyle(f).clipPath !== "inset(0% 0% 100% 0%)" ? true : false; }, null, { timeout: 25000, polling: 100 }).then(() => (imgReadyBeforeReveal = true)).catch(() => (imgReadyBeforeReveal = false));
  ck("slow network: the photograph has loaded by the time the frame starts revealing", imgReadyBeforeReveal === true);
  const t = await p.waitForFunction(() => (document.getElementById("intro") ? false : performance.now()), null, { timeout: 30000 }).then((h) => h.jsonValue()).catch(() => null);
  ck("slow network + 4× CPU: intro clears by itself", t !== null, `page time ${t && Math.round(t)} ms`);
  await c.close();
  // unknown route + trailing slash
  const c2 = await b.newContext(); const p2 = await c2.newPage();
  const r1 = await p2.goto(base + "/work/not-a-project"); ck("unknown /work/<slug> still serves the page (no raw 404)", r1.status() === 200);
  await wait(1500); ck("unknown slug does not open a case study", !(await p2.evaluate(() => document.getElementById("case")?.open)));
  const r2 = await p2.goto(base + "/work/sahra/?testhooks"); await wait(3500);
  ck("trailing-slash deep link /work/sahra/ opens Sahra", r2.status() === 200 && (await p2.evaluate(() => document.getElementById("case").open && document.getElementById("caseName").textContent === "Sahra")));
  await b.close();
  const f = results.filter((r) => !r.ok); console.log(`\n${results.length - f.length}/${results.length} passed`); process.exit(f.length ? 1 : 0);
})();
