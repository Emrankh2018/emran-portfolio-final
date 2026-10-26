// Regression: pinned Work scenes must never be clipped by the viewport, overlap the selector rail, or overlap each other.
// Otherwise the layout must fall back to the stacked version. Run: NODE_PATH="$(npm root -g)" node tools/regress-scenes.cjs
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const base = process.env.BASE || "http://127.0.0.1:5188"; const results = [];
const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };
const sizes = [[1440, 900], [1280, 800], [1466, 734], [1280, 640], [1280, 560], [1100, 700], [900, 700], [1024, 600]];
(async () => {
  const b = await chromium.launch();
  for (const [W, H] of sizes) {
    const L = `${W}x${H}: `; const c = await b.newContext({ viewport: { width: W, height: H } }); const p = await c.newPage();
    await p.goto(base + "/?nointro&testhooks"); await wait(1800);
    // opening: hero copy and About copy must fit at every size too
    const hero = await p.evaluate(() => { const r = document.getElementById("heroCopy").getBoundingClientRect(), f = document.querySelector(".hero__portrait").getBoundingClientRect(), nav = document.getElementById("nav").getBoundingClientRect().bottom; return { ok: r.top >= nav - 2 && r.bottom <= innerHeight + 1 && f.top >= nav - 2 && f.bottom <= innerHeight + 1, r: [Math.round(r.top), Math.round(r.bottom)], f: [Math.round(f.top), Math.round(f.bottom)], vh: innerHeight }; });
    ck(L + "hero copy and framed portrait fit the viewport", hero.ok, JSON.stringify(hero));
    await p.evaluate(() => __preview.lenis.scrollTo(__preview.st.end, { immediate: true })); await wait(1500);
    const about = await p.evaluate(() => { const r = document.getElementById("aboutCopy").getBoundingClientRect(), f = document.querySelector(".hero__portrait").getBoundingClientRect(), nav = document.getElementById("nav").getBoundingClientRect().bottom; return { ok: r.top >= nav - 2 && r.bottom <= innerHeight + 1 && f.top >= nav - 2 && f.bottom <= innerHeight + 1, r: [Math.round(r.top), Math.round(r.bottom)], f: [Math.round(f.top), Math.round(f.bottom)], vh: innerHeight }; });
    ck(L + "About copy and the travelled portrait fit the viewport", about.ok, JSON.stringify(about));
    await p.evaluate(() => __preview.lenis.scrollTo(0, { immediate: true })); await wait(500);
    const pinned = await p.evaluate(() => document.getElementById("show").classList.contains("show--pin"));
    if (!pinned) {
      const fit = await p.evaluate(() => [...document.querySelectorAll(".scene")].every((s) => { const r = s.getBoundingClientRect(); return r.left >= -1 && r.right <= innerWidth + 1 && s.scrollHeight <= s.clientHeight + 2; }));
      ck(L + "showcase falls back to the stacked layout and every scene shows all its content", fit);
    } else {
      const T = await p.evaluate(() => { const t = __preview.sec.triggers.show; return { s: t.start, e: t.end }; });
      for (const f of [0, 0.5, 1]) {
        await p.evaluate((y) => __preview.lenis.scrollTo(y, { immediate: true }), T.s + (T.e - T.s) * f); await wait(1500);
        const m = await p.evaluate(() => {
          const R = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
          const act = document.querySelector(".scene:not([inert])"); const nav = document.getElementById("nav").getBoundingClientRect().bottom;
          const rail = R(document.getElementById("showRail"));
          const parts = [...act.querySelectorAll(".scene__copy, .scene__media, .scene__actions, .scene__name")].map((e) => ({ n: e.className, ...R(e) }));
          const others = [...document.querySelectorAll(".scene[inert] .scene__copy, .scene[inert] .scene__media")].filter((e) => getComputedStyle(e).visibility !== "hidden" && +getComputedStyle(e).opacity > 0.05).length;
          return { vh: innerHeight, vw: innerWidth, nav, rail, parts, others, name: act.querySelector(".scene__name").textContent };
        });
        const clipped = m.parts.filter((q) => q.t < m.nav - 2 || q.b > m.vh + 1 || q.l < -1 || q.r > m.vw + 1).map((q) => q.n);
        const hitRail = m.parts.filter((q) => q.b > m.rail.t + 1 && q.n.includes("scene__copy")).map((q) => q.n);
        ck(L + `[scene ${m.name}] content fully on screen below the header`, clipped.length === 0, clipped.join(","));
        ck(L + `[scene ${m.name}] copy clears the selector rail`, hitRail.length === 0);
        ck(L + `[scene ${m.name}] no other project visible at rest`, m.others === 0, `others ${m.others}`);
      }
    }
    await c.close();
  }
  await b.close();
  const f = results.filter((r) => !r.ok); console.log(`\n${results.length - f.length}/${results.length} passed`); process.exit(f.length ? 1 : 0);
})();
