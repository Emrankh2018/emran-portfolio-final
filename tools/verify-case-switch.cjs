// Visitor-level regression for the language switch inside an open case study and for case-specific hreflang alternates.
// No test hooks: the page is loaded WITHOUT ?testhooks, and everything is driven by real mouse / keyboard events.
// Run: BASE=http://127.0.0.1:4173 NODE_PATH="$(npm root -g)" node tools/verify-case-switch.cjs
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path");
const base = process.env.BASE || "http://127.0.0.1:4173"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const O = "https://emran-portfolio.omrankhammash.workers.dev";
const results = []; const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };

const alts = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('link[rel="alternate"]')].map((l) => [l.hreflang, l.href])));
const canon = (p) => p.evaluate(() => document.querySelector('link[rel="canonical"]').href);
const st = (p) => p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, open: document.getElementById("case").open, name: document.getElementById("caseName")?.textContent, path: location.pathname, search: location.search, title: document.title, tab: [...document.querySelectorAll("#caseTabs button")].findIndex((b) => b.getAttribute("aria-pressed") === "true"), focus: document.activeElement?.id || document.activeElement?.tagName, hooks: !!(window.__cases || window.__i18n || window.__preview) }));
const exactAlts = (slug, ar) => { const pg = O + (slug ? "/work/" + slug : "/"); return { en: pg, ar: pg + "?lang=ar", "x-default": pg }; };
const same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());

async function open(b, o, url) {
  const c = await b.newContext({ ...o }); const p = await c.newPage(); const errs = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
  await p.goto(base + url); await wait(2200); return { c, p, errs };
}
const tabsToSwitch = async (p, max = 12) => { for (let i = 1; i <= max; i++) { await p.keyboard.press("Shift+Tab"); if (await p.evaluate(() => document.activeElement?.id === "caseLang")) return i; } return 0; };

(async () => {
  const b = await chromium.launch();
  const desk = { viewport: { width: 1440, height: 900 } };

  for (const from of ["en", "ar"]) {
    const to = from === "en" ? "ar" : "en"; const suffix = (l) => (l === "ar" ? "?lang=ar" : ""); const L = `[${from}→${to}] `;
    const { c, p, errs } = await open(b, desk, `/work/pop-shelf${suffix(from)}${from === "ar" ? "&" : "?"}nointro`.replace("?lang=ar&nointro", "?lang=ar&nointro"));
    ck(L + "page has no test hooks (production behaviour)", !(await st(p)).hooks);
    let s = await st(p);
    ck(L + "deep link opens POP Shelf in the right language", s.open && s.lang === from && s.name === "POP Shelf", JSON.stringify(s));
    ck(L + "hreflang alternates name the case page (exact URLs)", same(await alts(p), exactAlts("pop-shelf")), JSON.stringify(await alts(p)));
    ck(L + "canonical names the case page in the current language", (await canon(p)) === O + "/work/pop-shelf" + suffix(from));

    // real click on a non-default visual tab, then scroll the case text with the real wheel
    await p.click("#caseTabs button:nth-child(3)"); await wait(300);
    await p.mouse.move(900, 500); await p.mouse.wheel(0, 500); await wait(500);
    const before = await p.evaluate(() => { const b = document.getElementById("caseBody"); return { top: b.scrollTop, max: b.scrollHeight - b.clientHeight }; });
    // visible and keyboard reachable: Tab from the close button (the dialog's initial focus) to the switch
    const sw = await p.evaluate(() => { const e = document.getElementById("caseLang"); const r = e.getBoundingClientRect(), c = document.getElementById("caseClose").getBoundingClientRect(); const v = r.width > 0 && r.right <= innerWidth && r.left >= 0 && r.top >= 0 && r.bottom <= innerHeight; const overlap = !(r.right <= c.left || r.left >= c.right); return { v, overlap, text: e.textContent, lang: e.lang, label: e.getAttribute("aria-label"), h: Math.round(r.height) }; });
    ck(L + "switch is visible in the dialog bar, labelled, not overlapping Close", sw.v && !sw.overlap && sw.lang === to && sw.text === (to === "ar" ? "العربية" : "English") && sw.h >= 40, JSON.stringify(sw));
    await p.focus("#caseClose");
    const tabs = await tabsToSwitch(p);
    ck(L + "switch is reachable by keyboard (Shift+Tab from Close; the page-header switch is inert)", tabs > 0 && tabs <= 3, `tabs=${tabs}`);
    await p.keyboard.press("Enter"); await wait(1400);
    s = await st(p);
    ck(L + "keyboard Enter changes language and direction, case + visual tab + URL kept", s.open && s.lang === to && s.dir === (to === "ar" ? "rtl" : "ltr") && s.tab === 2 && s.path === "/work/pop-shelf" && (new URLSearchParams(s.search).get("lang") === "ar") === (to === "ar"), JSON.stringify(s));
    ck(L + "focus stays on the switch", s.focus === "caseLang", s.focus);
    ck(L + "alternates + canonical updated for the case after switching (exact)", same(await alts(p), exactAlts("pop-shelf")) && (await canon(p)) === O + "/work/pop-shelf" + suffix(to), JSON.stringify(await alts(p)));
    ck(L + "document title is in the new language", to === "ar" ? /[؀-ۿ]/.test(s.title) || s.title.startsWith("POP Shelf") : /Emran Khammash/.test(s.title), s.title);
    const after = await p.evaluate(() => { const b = document.getElementById("caseBody"); return { top: b.scrollTop, max: b.scrollHeight - b.clientHeight }; });
    const r0 = before.max ? before.top / before.max : 0, r1 = after.max ? after.top / after.max : 0;
    ck(L + "read position kept (same relative scroll)", Math.abs(r0 - r1) < 0.06, `${r0.toFixed(2)} → ${r1.toFixed(2)}`);
    ck(L + "dialog text really is in the new language", await p.evaluate((to) => { const t = document.getElementById("caseFacts").textContent; return to === "ar" ? /[؀-ۿ]/.test(t) : !/[؀-ۿ]/.test(t); }, to));
    // real mouse click switches back
    await p.click("#caseLang"); await wait(1400);
    s = await st(p);
    ck(L + "mouse click switches back, still the same case + visual", s.open && s.lang === from && s.tab === 2 && s.path === "/work/pop-shelf", JSON.stringify(s));
    // Space on the keyboard
    await p.focus("#caseLang"); await p.keyboard.press("Space"); await wait(1400);
    ck(L + "keyboard Space also switches", (await st(p)).lang === to);
    await p.keyboard.press("Space"); await wait(1400);

    // focus trap still intact: Tab 30 times never leaves the dialog
    let escaped = 0;
    for (let i = 0; i < 30; i++) { await p.keyboard.press("Tab"); if (!(await p.evaluate(() => { const a = document.activeElement; return !a || a === document.body || a === document.documentElement || document.getElementById("case").contains(a); }))) escaped++; }
    ck(L + "tabbing never reaches a page element behind the dialog (focus is in the dialog or browser UI)", escaped === 0, `${escaped} escapes`);

    // Next (real click), then switch there: alternates follow the case
    await p.click("#caseNext"); await wait(900);
    s = await st(p);
    ck(L + "Next opens the next case; alternates + canonical follow it", s.name === "Sahra" || s.name === "سهرة" ? same(await alts(p), exactAlts("sahra")) && (await canon(p)) === O + "/work/sahra" + suffix(from) : false, JSON.stringify([s.name, await alts(p)]));
    await p.click("#caseLang"); await wait(1400);
    ck(L + "switch inside the second case: alternates exact for sahra", same(await alts(p), exactAlts("sahra")) && (await canon(p)) === O + "/work/sahra" + suffix(to) && (await st(p)).path === "/work/sahra", JSON.stringify(await alts(p)));
    await p.click("#casePrev"); await wait(900);
    ck(L + "Previous returns to POP Shelf; alternates exact", same(await alts(p), exactAlts("pop-shelf")) && (await st(p)).name === "POP Shelf", JSON.stringify(await alts(p)));
    // refresh keeps case + language + alternates
    await p.reload(); await wait(2600);
    s = await st(p);
    ck(L + "refresh keeps the open case, language and exact alternates", s.open && s.path === "/work/pop-shelf" && same(await alts(p), exactAlts("pop-shelf")), JSON.stringify(s));
    // closing restores homepage alternates
    await p.keyboard.press("Escape"); await wait(800);
    s = await st(p);
    ck(L + "closing restores the homepage alternates + canonical (exact)", !s.open && s.path === "/" && same(await alts(p), exactAlts("")) && (await canon(p)) === O + "/" + (s.lang === "ar" ? "?lang=ar" : ""), JSON.stringify([s.path, s.search, await alts(p), await canon(p)]));
    ck(L + "no console errors", errs.length === 0, errs.join(" | ").slice(0, 200));
    await c.close();
  }

  // opening through the page itself (real click on a project control), then switching with the mouse
  for (const lang of ["en", "ar"]) {
    const L = `[${lang}] opened from the page: `;
    const { c, p, errs } = await open(b, desk, `/?nointro${lang === "ar" ? "&lang=ar" : ""}`);
    const target = p.locator('[data-case="knightlight"]').first();
    await target.scrollIntoViewIfNeeded(); await wait(1200);
    await target.click(); await wait(900);
    let s = await st(p);
    ck(L + "real click opens Knightlight with home alternates replaced", s.open && s.path === "/work/knightlight" && same(await alts(p), exactAlts("knightlight")), JSON.stringify([s.path, await alts(p)]));
    await p.click("#caseLang"); await wait(1400);
    s = await st(p);
    ck(L + "switch in the dialog works; case stays; alternates exact", s.open && s.lang === (lang === "ar" ? "en" : "ar") && same(await alts(p), exactAlts("knightlight")), JSON.stringify(s));
    await p.click("#caseNext"); await wait(900);
    const nx = (await st(p)).path;
    ck(L + "Next from there: alternates follow the new case", same(await alts(p), exactAlts(nx.replace("/work/", ""))), nx);
    await p.goBack(); await wait(1100);
    s = await st(p);
    ck(L + "Back closes the case and restores homepage alternates (exact)", !s.open && s.path === "/" && same(await alts(p), exactAlts("")) && (await canon(p)) === O + "/" + (s.lang === "ar" ? "?lang=ar" : ""), JSON.stringify([s.path, s.search, await alts(p)]));
    await p.goForward(); await wait(1300);
    s = await st(p);
    ck(L + "Forward reopens the case with that case's alternates (exact)", s.open && s.path === nx && same(await alts(p), exactAlts(nx.replace("/work/", ""))), JSON.stringify([s.path, s.open, await alts(p)]));
    await p.click("#caseClose"); await wait(1100);
    s = await st(p);
    ck(L + "Close returns home in the switched language with homepage alternates", !s.open && s.path === "/" && same(await alts(p), exactAlts("")), JSON.stringify([s.path, s.search, await alts(p)]));
    ck(L + "no console errors", errs.length === 0, errs.join(" | ").slice(0, 200));
    await c.close();
  }

  // phones: switch fits next to the title and Close, tap target size, no overflow, usable by touch
  for (const [W, H] of [[390, 844], [360, 640]]) for (const lang of ["en", "ar"]) {
    const L = `[${lang}] ${W}×${H} dialog bar: `;
    const { c, p, errs } = await open(b, { viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, `/work/top-vision?nointro${lang === "ar" ? "&lang=ar" : ""}`);
    const g = await p.evaluate(() => { const q = (s) => document.querySelector(s).getBoundingClientRect(); const sw = q("#caseLang"), cl = q("#caseClose"), id = q(".case__id"), bar = q(".case__bar"); return { swW: Math.round(sw.width), swH: Math.round(sw.height), inView: sw.left >= 0 && sw.right <= innerWidth && cl.left >= 0 && cl.right <= innerWidth, sepSwClose: sw.right <= cl.left + 0.5 || sw.left >= cl.right - 0.5, idClear: id.right <= Math.min(sw.left, cl.left) + 0.5 || id.left >= Math.max(sw.right, cl.right) - 0.5 || id.bottom <= Math.min(sw.top, cl.top) + 0.5 || Math.max(sw.bottom, cl.bottom) <= id.top + 0.5, barH: Math.round(bar.height), ov: document.getElementById("case").scrollWidth - document.getElementById("case").clientWidth }; });
    ck(L + "switch + Close + title fit without overlap or overflow", g.inView && g.sepSwClose && g.idClear && g.ov <= 1 && g.swH >= 40, JSON.stringify(g));
    await p.tap("#caseLang"); await wait(1400);
    const s = await st(p);
    ck(L + "touch tap switches language, case stays open", s.open && s.lang === (lang === "ar" ? "en" : "ar") && s.path === "/work/top-vision", JSON.stringify(s));
    const g2 = await p.evaluate(() => { const q = (s) => document.querySelector(s).getBoundingClientRect(); const sw = q("#caseLang"), cl = q("#caseClose"), id = q(".case__id"); const h2 = document.getElementById("caseName"); return { inView: sw.left >= 0 && sw.right <= innerWidth && cl.left >= 0 && cl.right <= innerWidth, sep: sw.right <= cl.left + 0.5 || sw.left >= cl.right - 0.5, idClear: id.right <= Math.min(sw.left, cl.left) + 0.5 || id.left >= Math.max(sw.right, cl.right) - 0.5 || id.bottom <= Math.min(sw.top, cl.top) + 0.5 || Math.max(sw.bottom, cl.bottom) <= id.top + 0.5, ov: document.getElementById("case").scrollWidth - document.getElementById("case").clientWidth, hClip: h2.scrollWidth > h2.clientWidth + 2 }; });
    ck(L + "layout still fits after switching", g2.inView && g2.sep && g2.idClear && g2.ov <= 1 && !g2.hClip, JSON.stringify(g2));
    ck(L + "no console errors", errs.length === 0, errs.join(" | ").slice(0, 200));
    await c.close();
  }

  await b.close();
  const f = results.filter((r) => !r.ok); console.log(`\n${results.length - f.length}/${results.length} passed`);
  fs.writeFileSync(path.join(__dirname, "..", "screenshots", "verify-case-switch.json"), JSON.stringify(results, null, 1));
  process.exit(f.length ? 1 : 0);
})();
