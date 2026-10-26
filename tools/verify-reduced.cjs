// Reduced-motion version: nothing pinned or hidden, every section readable, navigation and case studies still work.
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const base = process.env.BASE || "http://127.0.0.1:4173"; const results = [];
const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };
const inter = (a, b) => a.left < b.right - 2 && a.right > b.left + 2 && a.top < b.bottom - 2 && a.bottom > b.top + 2;
(async () => {
  const b = await chromium.launch();
  for (const [W, H, mobile] of [[1440, 900, false], [1280, 800, false], [1466, 734, false], [390, 844, true]]) {
    const L = `reduced ${W}x${H}: `;
    const c = await b.newContext({ viewport: { width: W, height: H }, reducedMotion: "reduce", isMobile: mobile, hasTouch: mobile }); const p = await c.newPage();
    const errs = []; p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
    await p.goto(base + "/?testhooks"); await wait(1500);
    const s = await p.evaluate(() => ({ pins: document.querySelectorAll(".pin-spacer").length, intro: !!document.getElementById("intro") && getComputedStyle(document.getElementById("intro")).display !== "none", hooks: !!window.__preview, ov: document.documentElement.scrollWidth - innerWidth,
      hidden: [...document.querySelectorAll(".cap-card,.scene,.step,.mcard,.contact__lead,.contact__actions,.work__intro > *,.contact__name .m > span")].filter((e) => { const st = getComputedStyle(e); return +st.opacity < 1 || st.visibility !== "visible" || (e.matches(".m > span") && st.transform !== "none"); }).length }));
    ck(L + "no pinned sections, no intro, nothing hidden, no horizontal overflow", s.pins === 0 && !s.intro && s.hidden === 0 && s.ov <= 1, JSON.stringify(s));
    // capability cards: no overlap with heading/each other, inside their area
    const cap = await p.evaluate(() => { const R = (e) => e.getBoundingClientRect(); const head = R(document.querySelector(".cap__head")); const box = R(document.getElementById("capPath")); const cs = [...document.querySelectorAll(".cap-card")].map((e) => ({ r: R(e), t: e.querySelector("h3").textContent }));
      return { mode: document.getElementById("capabilities").className.match(/cap--(\w+)/)?.[1], head: { left: head.left, right: head.right, top: head.top, bottom: head.bottom }, box: { top: box.top, bottom: box.bottom }, cs: cs.map((c) => ({ t: c.t, left: c.r.left, right: c.r.right, top: c.r.top, bottom: c.r.bottom })), vw: innerWidth }; });
    const hit = cap.cs.filter((c) => inter(c, cap.head)).map((c) => c.t); let pair = [];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (cap.mode !== "grid" ? inter(cap.cs[i], cap.cs[j]) : false) pair.push(cap.cs[i].t);
    const inside = cap.mode === "grid" || cap.cs.every((c) => c.top >= cap.box.top - 1 && c.bottom <= cap.box.bottom + 1 && c.left >= -1 && c.right <= cap.vw + 1);
    ck(L + `capability cards (${cap.mode}) clear the heading, each other and their area`, hit.length === 0 && pair.length === 0 && inside, JSON.stringify({ hit, pair, inside }));
    // nav + case study + filter + copy in reduced motion
    const sel = mobile ? null : '.nav__links a[data-nav="approach"]';
    if (!mobile) { await p.click(sel); await wait(700); ck(L + "nav → Approach lands and is marked current", (await p.evaluate(() => document.querySelector('.nav__links [aria-current="true"]')?.dataset.nav)) === "approach"); }
    await p.evaluate(() => document.querySelector('[data-case="top-vision"]').click()); await wait(600);
    ck(L + "case study opens", await p.evaluate(() => document.getElementById("case").open));
    await p.keyboard.press("Escape"); await wait(400);
    ck(L + "case study closes with Escape", !(await p.evaluate(() => document.getElementById("case").open)));
    ck(L + "console clean", errs.length === 0, errs.join(" | ").slice(0, 200));
    await c.close();
  }
  await b.close(); const f = results.filter((r) => !r.ok); console.log(`\n${results.length - f.length}/${results.length} passed`); process.exit(f.length ? 1 : 0);
})();
