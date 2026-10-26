// Desktop walkthrough recording (1440x900): intro -> hero -> About -> Capabilities -> Work -> case study -> Approach -> Contact.
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const path = require("path"), fs = require("fs");
const out = path.join(__dirname, "..", "recordings"); fs.mkdirSync(out, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: out, size: { width: 1440, height: 900 } } });
  const p = await c.newPage();
  await p.goto((process.env.BASE || "http://127.0.0.1:4173") + "/?testhooks"); await wait(4200);
  const to = async (y, ms = 2600, hold = 900) => { await p.evaluate(([y, d]) => __preview.lenis.scrollTo(y, { duration: d / 1000, easing: (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2 }), [y, ms]); await wait(ms + hold); };
  const g = (id) => p.evaluate((id) => document.getElementById(id).getBoundingClientRect().top + scrollY, id);
  const A = { about: await p.evaluate(() => __preview.st.end), cap: await g("capabilities"), work: await g("work"), show: await g("show"), more: await g("more"), lab: await g("lab"), approach: await g("approach"), contact: await g("contact") };
  const st = await p.evaluate(() => ({ cs: __preview.sec.triggers.capabilities.end, ss: __preview.sec.triggers.show.start, se: __preview.sec.triggers.show.end }));
  await to(A.about, 3200, 1800);
  await to(A.cap + 40, 2200, 600);
  await to(st.cs, 3600, 1600);
  await to(A.work + 80, 2600, 1200);
  await to(st.ss + 5, 2200, 1500);
  await to(st.ss + (st.se - st.ss) / 2, 2600, 1700);
  await to(st.se, 2600, 1700);
  await p.evaluate(() => document.querySelector(".scene:not([inert]) [data-case]").click()); await wait(2800);
  await p.click("#caseNext"); await wait(1800); await p.click("#caseClose"); await wait(1200);
  await to(A.more + 20, 2600, 1800);
  await to(A.lab + 20, 2000, 600);
  await p.click(".exp summary"); await wait(1600);
  await to(A.approach + 40, 2400, 600);
  await to(A.approach + 400, 2600, 1800);
  await to(A.contact, 2600, 1000);
  await to(await p.evaluate(() => document.documentElement.scrollHeight), 1800, 1600);
  // language switch: back to the top, switch, show the other language settle, then into About
  await to(0, 3000, 900);
  await p.click(".nav__end .lang-switch"); await wait(3200);
  await to(A.about, 2600, 1800);
  const v = p.video(); await c.close(); fs.renameSync(await v.path(), path.join(out, `desktop-${process.env.LANG_AR ? "ar" : "en"}-walkthrough.webm`));
  await b.close();
})();
