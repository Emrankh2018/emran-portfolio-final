// Regression: capability cards must never overlap the heading or each other, and must be fully on screen when revealed.
// Checks start / middle / end of the reveal in every layout mode. Run: NODE_PATH="$(npm root -g)" node tools/regress-caps.cjs [baseUrl]
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const fs = require("fs"), path = require("path");
const base = process.argv[2] || "http://127.0.0.1:5188"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = []; const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };
const sizes = [[1440, 900], [1280, 800], [1466, 734], [1280, 640], [1280, 520], [1200, 720], [1024, 768], [820, 1180], [390, 844], [360, 640]];
const inter = (a, b, m = 0) => a.left < b.right - m && a.right > b.left + m && a.top < b.bottom - m && a.bottom > b.top + m;

(async () => {
  const b = await chromium.launch();
  for (const [W, H] of sizes) {
    const L = `${W}x${H}: `;
    const c = await b.newContext({ viewport: { width: W, height: H } }); const p = await c.newPage();
    await p.goto(base + "/?nointro&testhooks"); await wait(1800);
    const mode = await p.evaluate(() => document.getElementById("capabilities").className.match(/cap--(\w+)/)?.[1]);
    const info = await p.evaluate(() => { const st = window.__preview.sec.triggers.capabilities; return st ? { start: st.start, end: st.end } : null; });
    const secTop = await p.evaluate(() => document.getElementById("capabilities").getBoundingClientRect().top + scrollY);
    console.log(L + "mode", mode, JSON.stringify(info));
    const stops = [];
    if (info) for (const f of [0.02, 0.35, 0.6, 1]) stops.push([f, info.start + (info.end - info.start) * f]);
    else stops.push(["grid-top", secTop + 40], ["grid-bottom", secTop + 400]);
    for (const [f, y] of stops) {
      await p.evaluate((y) => window.__preview.lenis.scrollTo(y, { immediate: true }), y); await wait(1400);
      const m = await p.evaluate(() => {
        const R = (e) => { const r = e.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
        const head = document.querySelector(".cap__head"); const hr = R(head);
        const cards = [...document.querySelectorAll(".cap-card")].map((e) => ({ r: R(e), o: +getComputedStyle(e).opacity, vis: getComputedStyle(e).visibility !== "hidden", t: e.querySelector("h3").textContent }));
        const nav = document.getElementById("nav").getBoundingClientRect().bottom;
        return { hr, cards, nav, vh: innerHeight, vw: innerWidth };
      });
      const shown = m.cards.filter((c) => c.o > 0.6 && c.vis);
      const hitHead = shown.filter((c) => inter(c.r, m.hr, 2)).map((c) => c.t);
      ck(L + `[${mode}@${f}] no card overlaps heading`, hitHead.length === 0, hitHead.join(","));
      let pair = [];
      for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) if (inter(shown[i].r, shown[j].r, 2)) pair.push(shown[i].t + "×" + shown[j].t);
      ck(L + `[${mode}@${f}] no card overlaps another`, pair.length === 0, pair.join(","));
      if (f === 1 && mode === "pin") {
        const clipped = shown.filter((c) => c.r.left < -1 || c.r.right > m.vw + 1 || c.r.top < m.nav - 1 || c.r.bottom > m.vh + 1).map((c) => `${c.t} [${Math.round(c.r.top)},${Math.round(c.r.bottom)}]`);
        ck(L + `[pin@1] all 4 cards fully visible together`, clipped.length === 0 && shown.length === 4, `shown ${shown.length} ${clipped.join(" ")}`);
      }
      if (f === 1 && mode === "flow") {
        ck(L + `[flow@1] all 4 cards revealed`, shown.length === 4, `shown ${shown.length}`);
        const stageOk = await p.evaluate(() => { const box = document.getElementById("capPath").getBoundingClientRect(); return [...document.querySelectorAll(".cap-card")].every((e) => { const r = e.getBoundingClientRect(); return r.top >= box.top - 1 && r.bottom <= box.bottom + 1 && r.left >= -1 && r.right <= innerWidth + 1; }); });
        ck(L + `[flow@1] every card sits inside the path area (no clipping by its container)`, stageOk);
        for (let i = 0; i < 4; i++) {
          await p.evaluate((i) => { const r = document.querySelectorAll(".cap-card")[i].getBoundingClientRect(); window.__preview.lenis.scrollTo(scrollY + r.top + r.height / 2 - innerHeight / 2, { immediate: true }); }, i); await wait(500);
          const ok = await p.evaluate((i) => { const r = document.querySelectorAll(".cap-card")[i].getBoundingClientRect(); const nav = document.getElementById("nav").getBoundingClientRect().bottom; return r.top >= nav - 1 && r.bottom <= innerHeight + 1; }, i);
          ck(L + `[flow] card ${i + 1} can be brought fully on screen`, ok);
        }
      }
      if (mode === "grid") {
        await p.evaluate(() => { const r = document.querySelector(".cap__cards").getBoundingClientRect(); });
        const sizesOk = await p.evaluate(() => [...document.querySelectorAll(".cap-card")].every((e) => { const r = e.getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1 && r.height < innerHeight - 80; }));
        ck(L + `[grid] cards fit the width and are shorter than the viewport`, sizesOk);
      }
    }
    console.log(L + "geometry", JSON.stringify(await p.evaluate(() => window.__preview.sec.info())));
    await c.close();
  }
  await b.close();
  const f = results.filter((r) => !r.ok);
  console.log(`\n${results.length - f.length}/${results.length} passed`);
  fs.writeFileSync(path.join(__dirname, "..", "screenshots", "regress-caps.json"), JSON.stringify(results, null, 1));
  process.exit(f.length ? 1 : 0);
})();
