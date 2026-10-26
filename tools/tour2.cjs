// Whole-page tour at any viewport. Desktop pinned layouts: named stops. Narrow layouts: viewport-sized steps.
// Run: NODE_PATH="$(npm root -g)" node tools/tour2.cjs <W> <H> [mobile] [baseUrl]
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const path = require("path"), fs = require("fs");
const W = +process.argv[2] || 1440, H = +process.argv[3] || 900, mobile = process.argv[4] === "mobile";
const base = process.argv[5] || "http://127.0.0.1:5188";
const out = path.join(__dirname, "..", "screenshots", "v4"); fs.mkdirSync(out, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  const p = await c.newPage();
  const errs = []; p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
  await p.goto(base + "/?nointro&testhooks"); await wait(2000);
  const tag = (process.env.LANG_AR ? "ar-" : "") + `${W}x${H}`;
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  const shot = async (n, y) => { await p.evaluate((y) => window.__preview.lenis.scrollTo(y, { immediate: true }), y); await wait(1300); await p.screenshot({ path: path.join(out, `${tag}-${n}.png`) }); };
  if (!mobile && W >= 900) {
    const A = await p.evaluate(() => { const g = (id) => document.getElementById(id).getBoundingClientRect().top + scrollY; const T = window.__preview.sec.triggers; return { about: window.__preview.st.end, cap: T.capabilities, show: T.show, work: g("work"), more: g("more"), lab: g("lab"), approach: g("approach"), contact: g("contact") }; });
    await shot("00-hero", 0); await shot("01-about", A.about);
    const cs = A.cap, ss = A.show;
    await shot("02-cap-start", cs.start + 4); await shot("03-cap-mid", cs.start + (cs.end - cs.start) * 0.5); await shot("04-cap-end", cs.end);
    await shot("05-work-intro", A.work + 60);
    await shot("06-show-0", ss.start + 2); await shot("07-show-1", ss.start + (ss.end - ss.start) / 2); await shot("08-show-2", ss.end);
    await shot("09-more", A.more + 30); await shot("10-lab", A.lab + 30);
    await shot("11-approach", A.approach + 40); await shot("12-approach-b", A.approach + H * 0.5);
    await shot("13-contact", A.contact + 20); await shot("14-end", total - H);
  } else {
    let k = 0;
    for (let y = 0; y < total - H + H * 0.9; y += H * 0.9) { await shot(String(k++).padStart(2, "0"), Math.min(y, total - H)); }
  }
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(tag, "scrollHeight", total, "overflowX", ov, "errors", errs);
  await b.close();
})();
