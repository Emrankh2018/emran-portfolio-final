// Case-study dialog screenshots in both languages (desktop + mobile). Run with BASE set; LANG_AR=1 for Arabic.
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const path = require("path"), fs = require("fs");
const out = path.join(__dirname, "..", "screenshots", "v4"); fs.mkdirSync(out, { recursive: true });
const base = process.env.BASE || "http://127.0.0.1:4173"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const pre = process.env.LANG_AR ? "ar-" : "";
(async () => {
  const b = await chromium.launch();
  for (const [W, H, n, mobile] of [[1440, 900, "desktop", false], [390, 844, "mobile", true]]) {
    const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 }); const p = await c.newPage();
    await p.goto(base + "/?nointro&testhooks"); await wait(1800);
    for (const s of ["top-vision", "pop-shelf"]) { await p.evaluate((s) => __cases.open(s, null), s); await wait(900); await p.screenshot({ path: path.join(out, `${pre}case-${s}-${n}.png`) }); await p.keyboard.press("Escape"); await wait(400); }
    await c.close();
  }
  await b.close();
})();
