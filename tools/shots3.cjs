// Case-study dialog + reduced-motion screenshots (desktop).
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const path = require("path"), fs = require("fs");
const out = path.join(__dirname, "..", "screenshots", "v3"); fs.mkdirSync(out, { recursive: true });
const base = process.env.BASE || "http://127.0.0.1:5188"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  let c = await b.newContext({ viewport: { width: 1440, height: 900 } }); let p = await c.newPage();
  await p.goto(base + "/?nointro&testhooks"); await wait(1800);
  for (const s of ["top-vision", "pop-shelf", "knightlight"]) {
    await p.evaluate((s) => __cases.open(s, null), s); await wait(900);
    await p.screenshot({ path: path.join(out, `case-${s}.png`) });
    await p.keyboard.press("Escape"); await wait(400);
  }
  await c.close();
  c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" }); p = await c.newPage();
  const errs = []; p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
  await p.goto(base + "/?testhooks"); await wait(1200);
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  const pins = await p.evaluate(() => document.querySelectorAll(".pin-spacer").length);
  console.log("reduced scrollHeight", h, "pins", pins, "intro", !!(await p.$("#intro")));
  for (const id of ["capabilities", "work", "approach", "contact"]) {
    await p.evaluate((id) => document.getElementById(id).scrollIntoView(), id); await wait(500);
    await p.screenshot({ path: path.join(out, `reduced-${id}.png`) });
  }
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const vis = await p.evaluate(() => [...document.querySelectorAll(".cap-card,.scene,.step,.mcard")].filter((e) => getComputedStyle(e).opacity !== "1" || getComputedStyle(e).visibility !== "visible").length);
  console.log("reduced overflow", ov, "hidden items", vis, "errors", errs);
  await p.click('.nav__links a[data-nav="approach"]'); await wait(600);
  console.log("reduced nav → approach scrollY", await p.evaluate(() => Math.round(scrollY)), "current", await p.evaluate(() => document.querySelector('.nav__links [aria-current="true"]')?.textContent));
  await p.evaluate(() => document.querySelector('[data-case="sahra"]').click()); await wait(700);
  console.log("reduced case opens", await p.evaluate(() => document.getElementById("case").open));
  await p.screenshot({ path: path.join(out, "reduced-case.png") });
  await b.close();
})();
