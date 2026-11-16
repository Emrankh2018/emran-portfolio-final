// Localization regressions: document language/direction, metadata, Arabic font loading, RTL geometry, language switching (section, scene, case study),
// ?lang=ar URLs with refresh / Back / Forward, untranslated-text leakage, wrapping and overflow in both languages.
// Run: BASE=http://127.0.0.1:4173 NODE_PATH="$(npm root -g)" node tools/verify-i18n.cjs   (do NOT set LANG_AR: this script drives both languages itself)
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path");
const base = process.env.BASE || "http://127.0.0.1:4173"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = []; const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };

// Latin tokens that are allowed inside Arabic pages (product, technology, person and file names; email; standards)
const LATIN_OK = new Set(["pop","shelf","knightlight","agentcheck","datasentry","vetease","build","checkpoint","omar","anouti","react","typescript","tanstack","start","postgresql","docker","vite","tailwind","css","gsap","three.js","hono","sqlite","zod","cloudflare","workers","tmdb","chess.js","react-chessboard","zustand","python","streamlit","pytest","github","actions","pandas","laravel","next.js","vitest","html","csv","json","iqr","cli","pgn","readme","lichess","cc0","ctrl","english","emrankhammash","gmail.com","txt","pdf","xp","qr","v0.1.0","emrankhammash@gmail.com","api","ai","top","vision","sahra","emran","khammash","qatar","doha"]);
const scanFn = () => {
  const out = { latin: [], arabic: [] };
  const skip = (e) => e.closest("script,style,noscript,.sr-only,dialog:not([open]),[hidden],.intro,svg");
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { const e = n.parentElement; if (!e || skip(e)) continue; const s = n.nodeValue; if (!s.trim()) continue; out.latin.push(...(s.match(/[A-Za-z][A-Za-z0-9.@+\-]*[A-Za-z0-9]/g) || [])); if (/[؀-ۿ]/.test(s)) out.arabic.push(s.trim().slice(0, 30)); }
  for (const e of document.querySelectorAll("[alt],[aria-label],[title]")) { if (skip(e) && !e.matches("img")) continue; for (const a of ["alt", "aria-label", "title"]) { const v = e.getAttribute(a); if (v) { out.latin.push(...(v.match(/[A-Za-z][A-Za-z0-9.@+\-]*[A-Za-z0-9]/g) || [])); if (/[؀-ۿ]/.test(v)) out.arabic.push(a + ":" + v.slice(0, 24)); } } }
  return out;
};

async function open(browser, o, url, { reduced = false } = {}) {
  const c = await browser.newContext({ ...o, reducedMotion: reduced ? "reduce" : "no-preference" }); const p = await c.newPage();
  const errs = [], reqs = [];
  p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
  p.on("response", (r) => reqs.push({ url: r.url(), status: r.status() }));
  await p.goto(base + url); await wait(2000);
  return { c, p, errs, reqs };
}
const curNav = (p) => p.evaluate(() => (document.querySelector('.nav__links [aria-current="true"]') || document.querySelector('#menu [aria-current="true"]'))?.dataset.nav || "");

(async () => {
  const b = await chromium.launch();
  const desk = { viewport: { width: 1440, height: 900 } };

  /* ---------- 1. document language, direction, metadata, font, third-party requests ---------- */
  for (const lang of ["en", "ar"]) {
    const { c, p, errs, reqs } = await open(b, desk, `/?nointro&testhooks${lang === "ar" ? "&lang=ar" : ""}`);
    const L = `[${lang}] `;
    const d = await p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, title: document.title, desc: document.querySelector('meta[name="description"]').content, canon: document.querySelector('link[rel="canonical"]').href, loc: document.querySelector('meta[property="og:locale"]').content, ogt: document.querySelector('meta[property="og:title"]').content, sw: [...document.querySelectorAll("[data-lang-switch]")].map((e) => [e.textContent, e.lang, e.getAttribute("aria-label")]) }));
    ck(L + "html lang/dir", d.lang === lang && d.dir === (lang === "ar" ? "rtl" : "ltr"), `${d.lang}/${d.dir}`);
    ck(L + "title and description are in the page language", lang === "ar" ? /[؀-ۿ]/.test(d.title) && /[؀-ۿ]/.test(d.desc) : /Emran Khammash/.test(d.title) && !/[؀-ۿ]/.test(d.title + d.desc), d.title);
    ck(L + "canonical + og:locale match the language", d.canon === "https://emran-portfolio.omrankhammash.workers.dev/" + (lang === "ar" ? "?lang=ar" : "") && d.loc === (lang === "ar" ? "ar_AR" : "en_US"), `${d.canon} ${d.loc}`);
    ck(L + "language switch shows the other language, tagged with its own lang", d.sw.every(([txt, l]) => (lang === "ar" ? txt === "English" && l === "en" : txt === "العربية" && l === "ar")), JSON.stringify(d.sw[0]));
    const fontReq = reqs.filter((r) => /noto-sans-arabic/.test(r.url));
    const fontState = await p.evaluate(() => [...document.fonts].filter((f) => f.family.includes("Noto Sans Arabic")).map((f) => f.status));
    if (lang === "ar") ck(L + "Arabic font requested once from this origin and loaded", fontReq.length >= 1 && fontReq.every((r) => r.status === 200 && r.url.startsWith(base)) && fontState.includes("loaded"), `${fontReq.length} request(s), ${fontState}`);
    else ck(L + "Arabic font is NOT downloaded for English", fontReq.length === 0);
    if (lang === "ar") ck(L + "Arabic headings actually render with the Arabic font", await p.evaluate(() => document.fonts.check('700 32px "Noto Sans Arabic"', "مرحباً") && getComputedStyle(document.querySelector("h1")).fontFamily.includes("Noto Sans Arabic")));
    ck(L + "no third-party requests", reqs.every((r) => r.url.startsWith(base)), reqs.filter((r) => !r.url.startsWith(base)).map((r) => r.url).join(","));
    const sc = await p.evaluate(scanFn);
    if (lang === "ar") { const bad = [...new Set(sc.latin.filter((w) => !LATIN_OK.has(w.toLowerCase())))]; ck(L + "no untranslated English words in the Arabic page (text, alt, aria-label)", bad.length === 0, bad.slice(0, 12).join(" ")); }
    else { const bad = sc.arabic.filter((s) => !/^العربية$|^aria-label:العربية/.test(s) && !/^aria-label:العربية — switch/.test(s)); ck(L + "no stray Arabic in the English page except the language switch", bad.length === 0, bad.slice(0, 5).join(" | ")); }
    ck(L + "console clean", errs.length === 0, errs.join(" | ").slice(0, 160));
    await c.close();
  }

  /* ---------- 2. RTL geometry (desktop) ---------- */
  for (const lang of ["en", "ar"]) {
    const { c, p } = await open(b, desk, `/?nointro&testhooks${lang === "ar" ? "&lang=ar" : ""}`); const L = `[${lang}] `;
    const g = await p.evaluate(() => { const cx = (e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }; return { portrait: cx(document.querySelector(".hero__portrait")), copy: cx(document.getElementById("heroCopy")), home: cx(document.querySelector('.nav__links [data-nav="home"]')), contact: cx(document.querySelector('.nav__links [data-nav="contact"]')), vw: innerWidth }; });
    const ar = lang === "ar";
    ck(L + `hero: portrait is on the ${ar ? "right" : "left"}, copy on the ${ar ? "left" : "right"}`, ar ? g.portrait > g.copy && g.portrait > g.vw / 2 : g.portrait < g.copy && g.portrait < g.vw / 2, JSON.stringify(g));
    ck(L + "navigation order follows the reading direction", ar ? g.home > g.contact : g.home < g.contact);
    // capabilities: reveal complete, first card on the starting side
    const T = await p.evaluate(() => { const t = __preview.sec.triggers.capabilities; return { s: t.start, e: t.end }; });
    await p.evaluate((y) => __preview.lenis.scrollTo(y, { immediate: true }), T.e); await wait(1500);
    const cards = await p.evaluate(() => [...document.querySelectorAll(".cap-card")].map((e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }));
    ck(L + "capability path and first card start on the reading-start side", ar ? cards[0] > cards[3] : cards[0] < cards[3], cards.map(Math.round).join(","));
    // showcase layout
    const S = await p.evaluate(() => { const t = __preview.sec.triggers.show; return t ? { s: t.start, e: t.end } : null; });
    if (S) {
      await p.evaluate((y) => __preview.lenis.scrollTo(y, { immediate: true }), S.s + 4); await wait(1400);
      const m = await p.evaluate(() => { const sc = document.querySelector(".scene:not([inert])"); const cx = (e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }; return { media: cx(sc.querySelector(".scene__media")), copy: cx(sc.querySelector(".scene__copy")) }; });
      ck(L + "showcase: copy on the reading-start side, screenshot opposite", ar ? m.copy > m.media : m.copy < m.media, JSON.stringify(m));
    }
    // dialog layout
    await p.evaluate(() => __cases.open("sahra", null)); await wait(600);
    const dlg = await p.evaluate(() => { const cx = (id) => { const r = document.getElementById(id).getBoundingClientRect(); return r.left + r.width / 2; }; return { dir: getComputedStyle(document.getElementById("case")).direction, prev: cx("casePrev"), next: cx("caseNext"), close: document.getElementById("caseClose").textContent.trim(), closeAria: document.getElementById("caseClose").getAttribute("aria-label"), media: cx("caseFrame"), text: cx("caseFacts") }; });
    ck(L + "case dialog: direction, Previous/Next positions, media/text sides", dlg.dir === (ar ? "rtl" : "ltr") && (ar ? dlg.prev > dlg.next && dlg.media > dlg.text : dlg.prev < dlg.next && dlg.media < dlg.text), JSON.stringify(dlg));
    ck(L + "case dialog: Close label and accessible name in the page language", ar ? /إغلاق/.test(dlg.close) && /إغلاق/.test(dlg.closeAria) : /Close/.test(dlg.close) && /Close/.test(dlg.closeAria));
    const tt = await p.evaluate(() => document.title); ck(L + "document title follows the open case study", ar ? /سهرة/.test(tt) && /عمران/.test(tt) : /^Sahra — Emran/.test(tt), tt);
    await p.keyboard.press("Escape"); await wait(500);
    ck(L + "closing the case restores the home title", await p.evaluate(() => !/Sahra|سهرة/.test(document.title)));
    await c.close();
  }

  /* ---------- 3. language switching preserves position / scene / open case ---------- */
  const startStates = [
    ["Approach (unpinned section)", async (p) => { await p.evaluate(() => __preview.go("approach")); await wait(2300); }, async (p) => (await curNav(p)) === "approach"],
    ["Contact", async (p) => { await p.evaluate(() => __preview.go("contact")); await wait(2300); }, async (p) => (await curNav(p)) === "contact"],
    ["About state of the opening transition", async (p) => { await p.evaluate(() => __preview.lenis.scrollTo(__preview.st.end, { immediate: true })); await wait(1500); }, async (p) => (await curNav(p)) === "about" && Math.abs((await p.evaluate(() => scrollY)) - (await p.evaluate(() => __preview.st.end))) < 6],
    ["Capabilities, mid reveal", async (p) => { await p.evaluate(() => { const t = __preview.sec.triggers.capabilities; __preview.lenis.scrollTo(t.start + (t.end - t.start) * 0.5, { immediate: true }); }); await wait(1500); }, async (p) => { const r = await p.evaluate(() => { const t = __preview.sec.triggers.capabilities; return (scrollY - t.start) / (t.end - t.start); }); return (await curNav(p)) === "capabilities" && Math.abs(r - 0.5) < 0.12; }],
    ["Work showcase, second scene (Top Vision)", async (p) => { await p.evaluate(() => { const t = __preview.sec.triggers.show; __preview.lenis.scrollTo(t.start + (t.end - t.start) * 0.5, { immediate: true }); }); await wait(1600); }, async (p) => (await p.evaluate(() => [...document.querySelectorAll(".rail__item")].findIndex((e) => e.classList.contains("is-active")))) === 1],
  ];
  for (const [from, to] of [["en", "ar"], ["ar", "en"]]) {
    for (const [label, setup, check] of startStates) {
      const { c, p, errs } = await open(b, desk, `/?nointro&testhooks${from === "ar" ? "&lang=ar" : ""}`); const L = `[${from}→${to}] `;
      await setup(p);
      const before = await check(p);
      await p.click(".nav__end .lang-switch"); await wait(2200);
      const dir = await p.evaluate(() => document.documentElement.dir);
      ck(L + `switch keeps ${label}`, before && (await check(p)) && dir === (to === "ar" ? "rtl" : "ltr"), `dir ${dir}`);
      ck(L + `switch updates the URL (${label})`, await p.evaluate((to) => (new URLSearchParams(location.search).get("lang") === "ar") === (to === "ar"), to));
      ck(L + `no console errors after switching (${label})`, errs.length === 0, errs.join(" | ").slice(0, 160));
      await c.close();
    }
    // open case study survives the switch, including the selected visual tab
    const { c, p } = await open(b, desk, `/?nointro&testhooks${from === "ar" ? "&lang=ar" : ""}`); const L = `[${from}→${to}] `;
    await p.evaluate(() => __cases.open("pop-shelf", null)); await wait(600);
    await p.click("#caseTabs button:nth-child(3)"); await wait(300);
    await p.focus("#caseClose");
    await p.evaluate(() => document.querySelector(".nav__end .lang-switch") && null);
    await p.keyboard.press("Escape"); await wait(400); await p.evaluate(() => __cases.open("pop-shelf", null)); await wait(400);
    await p.click("#caseTabs button:nth-child(3)"); await wait(200);
    await p.evaluate(() => __i18n.setLanguage(document.documentElement.lang === "ar" ? "en" : "ar")); await wait(1500);
    const st = await p.evaluate(() => ({ open: document.getElementById("case").open, name: document.getElementById("caseName").textContent, tab: [...document.querySelectorAll("#caseTabs button")].findIndex((b) => b.getAttribute("aria-pressed") === "true"), path: location.pathname, lang: new URLSearchParams(location.search).get("lang"), status: document.getElementById("caseStatus").textContent }));
    ck(L + "open case study stays open, same project and visual tab, new language", st.open && st.tab === 2 && st.path === "/work/pop-shelf" && (st.lang === "ar") === (to === "ar") && (to === "ar" ? /[؀-ۿ]/.test(st.status) : !/[؀-ۿ]/.test(st.status)), JSON.stringify(st));
    await c.close();
  }

  /* ---------- 4. URLs: ?lang=ar deep links, refresh, Back/Forward ---------- */
  {
    let { c, p } = await open(b, desk, "/work/sahra?lang=ar&nointro&testhooks");
    ck("deep link /work/sahra?lang=ar opens Sahra in Arabic", await p.evaluate(() => document.getElementById("case").open && document.documentElement.dir === "rtl" && document.getElementById("caseName").textContent === "سهرة"));
    await p.reload(); await wait(2500);
    ck("refresh keeps case + language", await p.evaluate(() => document.getElementById("case").open && document.documentElement.lang === "ar"));
    await p.keyboard.press("Escape"); await wait(600);
    ck("closing returns to /?lang=ar (language kept)", await p.evaluate(() => location.pathname === "/" && /lang=ar/.test(location.search) && !document.getElementById("case").open), await p.evaluate(() => location.href));
    await p.reload(); await wait(2200);
    ck("refresh after closing stays Arabic and does not reopen the case", await p.evaluate(() => document.documentElement.lang === "ar" && !document.getElementById("case").open));
    await c.close();
    ({ c, p } = await open(b, desk, "/?nointro&testhooks"));
    await p.evaluate(() => __cases.open("agentcheck", null)); await wait(600);                       // entry 2: /work/agentcheck (English)
    await p.click("#caseClose"); await wait(200);                                                      // (closing uses Back)
    await p.evaluate(() => __cases.open("agentcheck", null)); await wait(600);
    await p.evaluate(() => __i18n.setLanguage("ar")); await wait(1200);                                // replaces entry: /work/agentcheck?lang=ar
    await p.goBack(); await wait(900);
    const back = await p.evaluate(() => ({ lang: document.documentElement.lang, open: document.getElementById("case").open, search: location.search }));
    await p.goForward(); await wait(1200);
    const fwd = await p.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, open: document.getElementById("case").open, search: location.search, name: document.getElementById("caseName").textContent }));
    ck("Back returns to the English, case-closed entry", back.lang === "en" && !back.open && !/lang=ar/.test(back.search), JSON.stringify(back));
    ck("Forward restores Arabic with the case study open", fwd.lang === "ar" && fwd.dir === "rtl" && fwd.open && /lang=ar/.test(fwd.search) && fwd.name === "AgentCheck", JSON.stringify(fwd));
    await c.close();
    ({ c, p } = await open(b, desk, "/?nointro&testhooks&lang=ar#approach"));
    await wait(1500);
    ck("/?lang=ar#approach lands on the Approach section in Arabic", (await curNav(p)) === "approach" && (await p.evaluate(() => document.documentElement.lang)) === "ar");
    await c.close();
  }

  /* ---------- 5. keyboard, messages, focus (desktop) ---------- */
  for (const lang of ["en", "ar"]) {
    const { c, p } = await open(b, desk, `/?nointro&testhooks${lang === "ar" ? "&lang=ar" : ""}`); const L = `[${lang}] `;
    await p.focus(".nav__end .lang-switch");
    const ring = await p.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2; });
    ck(L + "language switch has a visible focus ring", ring);
    await p.keyboard.press("Enter"); await wait(1500);
    ck(L + "keyboard Enter switches the language and focus stays on the switch", (await p.evaluate(() => document.documentElement.lang)) === (lang === "ar" ? "en" : "ar") && (await p.evaluate(() => document.activeElement.hasAttribute("data-lang-switch"))));
    await p.keyboard.press("Space"); await wait(1500);
    ck(L + "keyboard Space switches back", (await p.evaluate(() => document.documentElement.lang)) === lang);
    // copy messages
    await p.evaluate(() => __preview.go("contact")); await wait(2300);
    await c.grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
    await p.click("#copyMail"); await wait(300);
    const ok = await p.evaluate(() => [document.getElementById("copyStatus").textContent, document.getElementById("copyMail").textContent]);
    await p.evaluate(() => { window.__clip = navigator.clipboard; Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("x")) }, configurable: true }); });
    await p.waitForTimeout(2800); await p.click("#copyMail"); await wait(300);
    const bad = await p.evaluate(() => [document.getElementById("copyStatus").textContent, document.getElementById("copyMail").textContent, getSelection().toString()]);
    ck(L + "copy success + failure messages are in the page language", lang === "ar" ? /نسخ/.test(ok[0]) && /تعذّر/.test(bad[0]) && bad[2].includes("emrankhammash@gmail.com") : /copied/i.test(ok[0]) && /blocked/i.test(bad[0]) && bad[2].includes("emrankhammash@gmail.com"), JSON.stringify([ok, bad]));
    ck(L + "mailto subject is localized and the address is unchanged", await p.evaluate((l) => { const h = document.getElementById("mailLink").getAttribute("href"); return h.startsWith("mailto:emrankhammash@gmail.com?subject=") && (l === "ar" ? /%D8/.test(h) : /Project%20conversation/.test(h)); }, lang));
    await c.close();
  }

  /* ---------- 6. viewport matrix, both languages: overflow, wrapping, menu, tap targets ---------- */
  const sizes = [[1440, 900, "desktop"], [1280, 800, "desktop"], [1466, 734, "short desktop"], [820, 1180, "tablet"], [390, 844, "mobile"], [360, 640, "small mobile"]];
  for (const lang of ["en", "ar"]) {
    for (const [W, H, name] of sizes) {
      const mobile = W < 900; const L = `[${lang}] ${W}×${H} ${name}: `;
      const { c, p, errs } = await open(b, { viewport: { width: W, height: H }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 }, `/?nointro&testhooks${lang === "ar" ? "&lang=ar" : ""}`);
      const total = await p.evaluate(() => document.documentElement.scrollHeight); let maxOv = 0; const off = new Set(); const heads = new Set();
      for (let y = 0; y < total; y += Math.round(H * 0.8)) {
        await p.evaluate((y) => window.scrollTo(0, y), y); await wait(220);
        const r = await p.evaluate(() => {
          const vw = innerWidth, out = [], hs = [];
          for (const e of document.querySelectorAll("main *, .nav *")) {
            if (e.closest(".cap__glow,.glow,.contact__glow,.show__glow,.approach::before,.cap__path svg,dialog:not([open]),.skip,.intro,.sr-only,.about__card,.show--pin .scene")) continue; // pinned scenes slide in from outside the viewport by design
            const r = e.getBoundingClientRect(), st = getComputedStyle(e);
            if (r.width === 0 || st.visibility === "hidden" || st.display === "none" || +st.opacity === 0) continue;
            if ((r.right > vw + 2 || r.left < -2) && !e.closest("svg") && !e.closest(".cap-card") && !e.closest(".hero__portrait") && r.top > -50 && r.top < innerHeight) out.push((e.className || e.tagName) + ":" + Math.round(r.left) + "/" + Math.round(r.right));
            if (e.matches("h1,h2,h3,h4,.display,.contact__lead") && e.scrollWidth > e.clientWidth + 2) hs.push(e.tagName + ":" + e.textContent.trim().slice(0, 20));
          }
          return { ov: document.documentElement.scrollWidth - vw, out: out.slice(0, 5), hs };
        });
        maxOv = Math.max(maxOv, r.ov); r.out.forEach((o) => off.add(o)); r.hs.forEach((h) => heads.add(h));
      }
      ck(L + "no horizontal overflow, nothing past either edge", maxOv <= 1 && off.size === 0, `ov ${maxOv} ${[...off].slice(0, 4).join(", ")}`);
      ck(L + "no heading wider than its box (no wrapping clipped)", heads.size === 0, [...heads].join(", "));
      const nm = await p.evaluate(() => { const n = document.querySelector(".contact__name"); return Math.max(...[...n.querySelectorAll(".m > span")].map((s) => s.getBoundingClientRect().right)) <= innerWidth + 1 && Math.min(...[...n.querySelectorAll(".m > span")].map((s) => s.getBoundingClientRect().left)) >= -2; });
      ck(L + "oversized contact name fits", nm);
      if (mobile) {
        await p.evaluate(() => window.scrollTo(0, 0)); await wait(300);
        const hc = await p.evaluate(() => { const c = document.getElementById("heroCopy").getBoundingClientRect(), f = document.querySelector(".hero__portrait").getBoundingClientRect(); return { gap: Math.round(c.top - f.bottom), copyTop: Math.round(c.top), frameBottom: Math.round(f.bottom), bottom: Math.round(c.bottom), vh: innerHeight }; });
        ck(L + "hero text starts below the portrait frame and fits the screen", hc.gap >= 4 && hc.bottom <= hc.vh + 1, JSON.stringify(hc));
        await p.tap("#burger"); await wait(300);
        const mm = await p.evaluate(() => ({ open: !document.getElementById("menu").hidden, label: document.getElementById("burger").getAttribute("aria-label"), sw: !!document.querySelector("#menu [data-lang-switch]"), first: document.activeElement.textContent.trim(), dir: getComputedStyle(document.getElementById("menu")).direction }));
        ck(L + "menu opens with an Arabic/English name, contains the language switch, focus inside", mm.open && mm.sw && (lang === "ar" ? /القائمة/.test(mm.label) && mm.dir === "rtl" : /Close menu/.test(mm.label)) && mm.first.length > 0, JSON.stringify(mm));
        await p.tap("#menu [data-lang-switch]"); await wait(1500);
        ck(L + "switching language from the menu works and keeps the menu open", await p.evaluate((l) => document.documentElement.lang === (l === "ar" ? "en" : "ar") && !document.getElementById("menu").hidden, lang));
        await p.keyboard.press("Escape"); await wait(300);
        ck(L + "Escape closes the menu", !(await p.isVisible("#menu")));
      }
      ck(L + "console clean", errs.length === 0, errs.join(" | ").slice(0, 160));
      await c.close();
    }
  }

  /* ---------- 7. reduced motion in both languages ---------- */
  for (const lang of ["en", "ar"]) {
    for (const [W, H] of [[1440, 900], [390, 844]]) {
      const L = `[${lang}] reduced ${W}×${H}: `; const mobile = W < 900;
      const { c, p, errs } = await open(b, { viewport: { width: W, height: H }, isMobile: mobile, hasTouch: mobile }, `/${lang === "ar" ? "?lang=ar" : ""}`, { reduced: true });
      const s = await p.evaluate(() => ({ pins: document.querySelectorAll(".pin-spacer").length, ov: document.documentElement.scrollWidth - innerWidth, dir: document.documentElement.dir, hidden: [...document.querySelectorAll(".cap-card,.scene,.step,.mcard")].filter((e) => { const st = getComputedStyle(e); return +st.opacity < 1 || st.visibility !== "visible"; }).length }));
      ck(L + "no pins, nothing hidden, no overflow, correct direction", s.pins === 0 && s.ov <= 1 && s.hidden === 0 && s.dir === (lang === "ar" ? "rtl" : "ltr"), JSON.stringify(s));
      await p.evaluate(() => document.querySelector('[data-case="top-vision"]').click()); await wait(600);
      await p.keyboard.press("Escape"); await wait(400);
      ck(L + "case study opens and closes", !(await p.evaluate(() => document.getElementById("case").open)));
      if (!mobile) { await p.click(".nav__end .lang-switch"); await wait(900); ck(L + "language switch works", (await p.evaluate(() => document.documentElement.lang)) === (lang === "ar" ? "en" : "ar")); }
      ck(L + "console clean", errs.length === 0, errs.join(" | ").slice(0, 160));
      await c.close();
    }
  }

  await b.close();
  const f = results.filter((r) => !r.ok); console.log(`\n${results.length - f.length}/${results.length} passed`);
  fs.writeFileSync(path.join(__dirname, "..", "screenshots", "verify-i18n.json"), JSON.stringify(results, null, 1));
  process.exit(f.length ? 1 : 0);
})();
