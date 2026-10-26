// Browser checks + screenshots for the opening prototype.
// Run: NODE_PATH="$(npm root -g)" node tools/capture.cjs [baseUrl]
const { chromium } = require("playwright"); require("./lang-patch.cjs");
const fs = require("fs");
const path = require("path");

const base = process.argv[2] || "http://127.0.0.1:5188";
const out = path.join(__dirname, "..", "screenshots");
fs.mkdirSync(out, { recursive: true });
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok, detail }); console.log((ok ? "PASS " : "FAIL ") + name + (detail ? " — " + detail : "")); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function scrollTo(page, y) {
  await page.evaluate((y) => window.__preview.lenis.scrollTo(y, { immediate: true }), y);
  await wait(1300); // let scrub (0.7s) settle
}

async function run(browser, label, ctxOpts, { reduced = false } = {}) {
  const ctx = await browser.newContext({ ...ctxOpts, reducedMotion: reduced ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  const vw = ctxOpts.viewport.width;

  // ---- intro (animated runs only)
  if (!reduced) {
    // Event-driven (not a fixed sleep after load): the old "present at 0.9 s" check raced slow page loads.
    await page.goto(base + "/?testhooks", { waitUntil: "commit" });
    const present = await page.waitForSelector("#intro", { state: "attached", timeout: 5000 }).then(() => true).catch(() => false);
    check(`${label}: intro overlay appears`, present);
    await wait(700);
    await page.screenshot({ path: path.join(out, `${label}-0-intro.png`) });
    const t = await page.waitForFunction(() => (document.getElementById("intro") ? false : performance.now()), null, { timeout: 12000 }).then((h) => h.jsonValue()).catch(() => null);
    check(`${label}: intro clears itself (page time ${t && Math.round(t)} ms, limit 6000)`, t !== null && t < 6000);
    await wait(800);
  } else {
    await page.goto(base + "/?testhooks");
    await wait(800);
    check(`${label}: no intro in reduced motion`, !(await page.$("#intro")) || !(await page.isVisible("#intro")));
  }

  await page.screenshot({ path: path.join(out, `${label}-1-hero.png`) });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(`${label}: no horizontal overflow (hero)`, overflow <= 1, `delta ${overflow}`);

  if (!reduced) {
    const end = await page.evaluate(() => window.__preview.st.end);
    // real wheel input path (Lenis + ScrollTrigger pin)
    await page.mouse.move(vw / 2, 300);
    for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 120); await wait(60); }
    await wait(1500);
    const sy = await page.evaluate(() => scrollY);
    check(`${label}: wheel scrolls the page`, sy > 300, `scrollY ${sy}`);
    await scrollTo(page, end * 0.3);
    await page.screenshot({ path: path.join(out, `${label}-2-transition-30.png`) });
    await scrollTo(page, end * 0.6);
    await page.screenshot({ path: path.join(out, `${label}-3-transition-60.png`) });
    await scrollTo(page, end);
    await page.screenshot({ path: path.join(out, `${label}-4-about.png`) });
    const inert = await page.evaluate(() => ({ hero: document.getElementById("home").inert, about: document.getElementById("about").inert }));
    check(`${label}: at About, hero inert & about interactive`, inert.hero && !inert.about, JSON.stringify(inert));
    const cur = await page.evaluate(() => document.querySelector('.nav__links [aria-current="true"]')?.textContent || document.querySelector('.menu [aria-current="true"]')?.textContent);
    check(`${label}: nav marks About current`, cur === "About", String(cur));
    const ov2 = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(`${label}: no horizontal overflow (about)`, ov2 <= 1, `delta ${ov2}`);
    // text fully inside viewport at About
    const clipped = await page.evaluate(() => {
      const r = document.getElementById("aboutCopy").getBoundingClientRect();
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), vh: innerHeight };
    });
    check(`${label}: about copy fits viewport`, clipped.top >= 0 && clipped.bottom <= clipped.vh, JSON.stringify(clipped));
    // scroll back up restores hero
    await scrollTo(page, 0);
    const back = await page.evaluate(() => ({ hero: document.getElementById("home").inert, about: document.getElementById("about").inert }));
    check(`${label}: scroll back restores hero`, !back.hero && back.about, JSON.stringify(back));
    // anchor nav via keyboard
    await page.evaluate(() => window.scrollTo(0, 0));
  } else {
    await page.evaluate(() => document.getElementById("about").scrollIntoView());
    await wait(500);
    await page.screenshot({ path: path.join(out, `${label}-4-about.png`) });
    const vis = await page.evaluate(() => {
      const c = document.getElementById("aboutCard"); const t = document.getElementById("aboutCopy");
      return [getComputedStyle(c).opacity, getComputedStyle(t.children[1]).opacity, getComputedStyle(document.querySelector(".hero__copy .m > span")).transform];
    });
    check(`${label}: reduced motion shows content statically`, vis[0] === "1" && vis[1] === "1" && (vis[2] === "none" || vis[2] === "matrix(1, 0, 0, 1, 0, 0)"), JSON.stringify(vis));
    const noPin = await page.evaluate(() => !document.querySelector(".pin-spacer") && !window.__preview);
    check(`${label}: no pin / no GSAP stage in reduced motion`, noPin);
  }

  // ---- keyboard
  await page.goto(base + "/?nointro&testhooks" + (reduced ? "" : ""));
  await wait(900);
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement.className + "|" + document.activeElement.textContent.trim().slice(0, 20));
  check(`${label}: first Tab focuses skip link`, first.startsWith("skip"), first);
  const order = [];
  for (let i = 0; i < 6; i++) { await page.keyboard.press("Tab"); order.push(await page.evaluate(() => (document.activeElement.getAttribute("aria-label") || document.activeElement.textContent.trim()).slice(0, 18))); }
  console.log("  focus order:", order.join(" > "));
  const focusRing = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  check(`${label}: focused element shows outline`, focusRing !== "none", focusRing);

  // ---- mobile menu
  if (vw < 900) {
    await page.goto(base + "/?nointro&testhooks"); await wait(900);
    await page.click("#burger"); await wait(300);
    await page.screenshot({ path: path.join(out, `${label}-5-menu.png`) });
    check(`${label}: menu opens`, await page.isVisible("#menu"));
    check(`${label}: burger aria-expanded true`, (await page.getAttribute("#burger", "aria-expanded")) === "true");
    const f1 = await page.evaluate(() => document.activeElement.textContent.trim());
    check(`${label}: focus moves into menu`, f1 === "Home", f1);
    for (let i = 0; i < 8; i++) await page.keyboard.press("Tab");
    const trapped = await page.evaluate(() => !!document.activeElement.closest("#menu") || document.activeElement.id === "burger");
    check(`${label}: focus trapped in menu`, trapped);
    await page.keyboard.press("Escape"); await wait(200);
    check(`${label}: Escape closes menu`, !(await page.isVisible("#menu")));
    check(`${label}: focus returns to burger`, (await page.evaluate(() => document.activeElement.id)) === "burger");
    await page.click("#burger"); await wait(200);
    await page.click('#menu a[data-nav="about"]'); await wait(2200);
    const sy = await page.evaluate(() => scrollY);
    const endY = reduced ? 1 : await page.evaluate(() => window.__preview && window.__preview.st.end);
    check(`${label}: menu → About scrolls`, sy > 100, `scrollY ${sy} / end ${endY}`);
    check(`${label}: menu closed after navigation`, !(await page.isVisible("#menu")));
  } else if (!reduced) {
    await page.goto(base + "/?nointro&testhooks"); await wait(900);
    await page.click('.nav__links a[data-nav="about"]'); await wait(2400);
    const sy = await page.evaluate(() => scrollY), e = await page.evaluate(() => window.__preview.st.end);
    check(`${label}: nav About link lands at About state`, Math.abs(sy - e) < 6, `scrollY ${sy} end ${e}`);
    await page.click('.nav__links a[data-nav="home"]'); await wait(2400);
    check(`${label}: nav Home link returns to top`, (await page.evaluate(() => scrollY)) < 4);
  }

  check(`${label}: no console errors`, errors.length === 0, errors.join(" | ").slice(0, 300));
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  await run(browser, "desktop", { viewport: { width: 1440, height: 900 } });
  await run(browser, "laptop", { viewport: { width: 1280, height: 640 } });
  await run(browser, "tablet", { viewport: { width: 820, height: 1180 }, hasTouch: true });
  await run(browser, "mobile", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await run(browser, "mobile-small", { viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await run(browser, "desktop-reduced", { viewport: { width: 1440, height: 900 } }, { reduced: true });
  await run(browser, "mobile-reduced", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, { reduced: true });
  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  fs.writeFileSync(path.join(out, "check-results.json"), JSON.stringify(results, null, 2));
  process.exit(failed.length ? 1 : 0);
})();
