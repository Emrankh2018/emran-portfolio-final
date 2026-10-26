// Resize / zoom behaviour: layout modes switch cleanly, nothing is left broken after returning to desktop.
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const base = process.env.BASE || "http://127.0.0.1:5188"; const results = [];
const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
  const errs = []; p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
  await p.goto(base + "/?nointro&testhooks"); await wait(1800);
  const mode = () => p.evaluate(() => ({ cap: document.getElementById("capabilities").className.match(/cap--(\w+)/)?.[1], show: document.getElementById("show").classList.contains("show--pin"), ov: document.documentElement.scrollWidth - innerWidth, pins: document.querySelectorAll(".pin-spacer").length }));
  ck("1440×900 starts pinned (cap=pin, showcase pinned)", JSON.stringify(await mode()).includes('"cap":"pin"') && (await mode()).show);
  await p.evaluate(() => __preview.lenis.scrollTo(document.getElementById("capabilities").getBoundingClientRect().top + scrollY + innerHeight * 0.6, { immediate: true })); await wait(800);
  for (const [w, h, expCap, expShow] of [[1100, 800, "grid", null], [700, 900, "grid", false], [1440, 900, "pin", true], [1280, 560, "flow", false], [1440, 900, "pin", true]]) {
    await p.setViewportSize({ width: w, height: h }); await wait(1200);
    const m = await mode();
    ck(`resize → ${w}×${h}: cap=${expCap}, showcase pinned=${expShow}, no horizontal overflow`, m.cap === expCap && (expShow === null || m.show === expShow) && m.ov <= 1, JSON.stringify(m));
  }
  // after the round trip the capability reveal still works
  const st = await p.evaluate(() => { const t = __preview.sec.triggers.capabilities; return t ? { s: t.start, e: t.end } : null; });
  await p.evaluate((y) => __preview.lenis.scrollTo(y, { immediate: true }), st.e); await wait(1400);
  const vis = await p.evaluate(() => [...document.querySelectorAll(".cap-card")].filter((e) => +getComputedStyle(e).opacity > 0.9).length);
  ck("after resizing back, the capability reveal still completes (4 cards)", vis === 4, `visible ${vis}`);
  // showcase after round trip
  const sh = await p.evaluate(() => { const t = __preview.sec.triggers.show; return { s: t.start, e: t.end }; });
  await p.evaluate((y) => __preview.lenis.scrollTo(y, { immediate: true }), sh.s + (sh.e - sh.s) / 2); await wait(1500);
  ck("after resizing back, the showcase still shows POP Shelf at mid-scroll", await p.evaluate(() => document.querySelector(".rail__item.is-active")?.textContent === "POP Shelf"));
  // browser zoom 200% equivalent: 720 css px wide
  await p.setViewportSize({ width: 720, height: 450 }); await wait(1200);
  const z = await mode();
  ck("200% zoom equivalent (720×450): stacked layout, no horizontal overflow", z.ov <= 1 && !z.show, JSON.stringify(z));
  ck("no console errors during resizing", errs.length === 0, errs.join(" | ").slice(0, 200));
  await b.close();
  const f = results.filter((r) => !r.ok); console.log(`\n${results.length - f.length}/${results.length} passed`); process.exit(f.length ? 1 : 0);
})();
