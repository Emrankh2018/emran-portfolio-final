// Mobile/tablet fit checks + structural accessibility checks. NOT a screen-reader test and not a substitute for one.
// Run: NODE_PATH="$(npm root -g)" node tools/verify-mobile-a11y.cjs   (BASE=http://127.0.0.1:4173 for the production preview)
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const fs = require("fs"), path = require("path");
const base = process.env.BASE || "http://127.0.0.1:5188"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = []; const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };
const lum = (hex) => { const c = hex.match(/\w\w/g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const blend = (fg, a, bg) => "#" + [0, 2, 4].map((i) => Math.round(parseInt(fg.slice(1 + i, 3 + i), 16) * a + parseInt(bg.slice(1 + i, 3 + i), 16) * (1 - a)).toString(16).padStart(2, "0")).join("");

(async () => {
  const b = await chromium.launch();
  for (const [W, H, label, touch] of [[390, 844, "mobile 390×844", true], [360, 640, "mobile 360×640", true], [820, 1180, "tablet 820×1180", true]]) {
    const L = label + ": ";
    const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: touch, deviceScaleFactor: 2 });
    const p = await c.newPage();
    const errs = []; p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
    const bad = []; p.on("response", (r) => { if (r.status() >= 400 && r.url().startsWith(base)) bad.push(r.status() + " " + r.url()); });
    await p.goto(base + "/?testhooks", { waitUntil: "commit" });
    const t = await p.waitForFunction(() => (document.getElementById("intro") ? false : performance.now()), null, { timeout: 12000 }).then((h) => h.jsonValue()).catch(() => null);
    ck(L + "intro clears (no stuck overlay)", t !== null && t < 6000, `page time ${t && Math.round(t)} ms`);
    await wait(1500);

    // whole-page walk: horizontal overflow, offenders wider than viewport, vertical clipping of headings/text
    const total = await p.evaluate(() => document.documentElement.scrollHeight);
    let maxOv = 0; const offenders = new Set();
    for (let y = 0; y < total; y += Math.round(H * 0.8)) {
      await p.evaluate((y) => window.scrollTo(0, y), y); await wait(250);
      const r = await p.evaluate(() => {
        const vw = innerWidth, out = [];
        for (const e of document.querySelectorAll("main *, .nav *")) {
          if (e.closest(".cap__glow,.glow,.contact__glow,.show__glow,.approach,.cap__path svg,dialog:not([open]),.skip,.intro,.sr-only")) { if (!e.closest(".approach__head,.steps")) continue; }
          const r = e.getBoundingClientRect(); const st = getComputedStyle(e);
          if (r.width === 0 || st.visibility === "hidden" || st.display === "none") continue;
          if (r.right > vw + 2 && r.left < vw && !e.closest("svg")) out.push((e.className && e.className.baseVal === undefined ? e.className : e.tagName) + ":" + Math.round(r.right));
        }
        return { ov: document.documentElement.scrollWidth - vw, out: out.slice(0, 6) };
      });
      maxOv = Math.max(maxOv, r.ov); r.out.forEach((o) => offenders.add(o));
    }
    ck(L + "no horizontal overflow anywhere on the page", maxOv <= 1, `max ${maxOv}`);
    ck(L + "no content extends beyond the right edge", offenders.size === 0, [...offenders].slice(0, 6).join(", "));

    // headings never clipped by their container horizontally; contact name fits
    const fit = await p.evaluate(() => {
      const n = document.querySelector(".contact__name"); const r = [...n.querySelectorAll(".m > span")].map((s) => s.getBoundingClientRect().right);
      return { nameRight: Math.max(...r), vw: innerWidth };
    });
    ck(L + "oversized contact name fits the screen", fit.nameRight <= fit.vw + 1, `right ${Math.round(fit.nameRight)} / ${fit.vw}`);

    // capability cards (grid mode) readable
    const cap = await p.evaluate(() => { const m = document.getElementById("capabilities").className; return { m, ok: [...document.querySelectorAll(".cap-card")].every((e) => { const r = e.getBoundingClientRect(); return r.width > 220 && r.left >= -1 && r.right <= innerWidth + 1 && getComputedStyle(e).opacity === "1"; }) }; });
    ck(L + "capability cards readable and on screen", cap.ok && /cap--grid/.test(cap.m), cap.m);

    // menu + navigation
    await p.evaluate(() => window.scrollTo(0, 0)); await wait(300);
    ck(L + "menu button has an accessible name and state", (await p.getAttribute("#burger", "aria-label")) === "Open menu" && (await p.getAttribute("#burger", "aria-expanded")) === "false");
    await p.tap("#burger"); await wait(300);
    ck(L + "menu opens and moves focus inside", (await p.isVisible("#menu")) && (await p.evaluate(() => document.activeElement.closest("#menu") !== null)));
    for (let i = 0; i < 9; i++) await p.keyboard.press("Tab");
    ck(L + "focus stays within menu + toggle", await p.evaluate(() => !!document.activeElement.closest("#menu") || document.activeElement.id === "burger"));
    await p.keyboard.press("Escape"); await wait(250);
    ck(L + "Escape closes menu and restores focus to the toggle", !(await p.isVisible("#menu")) && (await p.evaluate(() => document.activeElement.id)) === "burger");
    for (const id of ["about", "capabilities", "work", "approach", "contact"]) {
      await p.tap("#burger"); await wait(250); await p.tap(`#menu a[data-nav="${id}"]`); await wait(2300);
      const cur = await p.evaluate(() => document.querySelector('#menu [aria-current="true"]')?.dataset.nav);
      const top = await p.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, id);
      ck(L + `menu → ${id}: lands on the section, menu closes, active state set`, !(await p.isVisible("#menu")) && cur === id && Math.abs(top) < H * 0.6, `section top ${Math.round(top)} current ${cur}`);
    }

    // case study on a small screen
    await p.evaluate(() => document.querySelector('.more [data-case="agentcheck"].pill').scrollIntoView({ block: "center" })); await wait(500);
    await p.tap('.more [data-case="agentcheck"].pill'); await wait(800);
    const dlg = await p.evaluate(() => { const d = document.getElementById("case"), r = d.getBoundingClientRect(), cl = document.getElementById("caseClose").getBoundingClientRect(); return { open: d.open, w: Math.round(r.width), h: Math.round(r.height), closeVisible: cl.top >= 0 && cl.bottom <= innerHeight && cl.right <= innerWidth + 1, scrolls: document.getElementById("caseBody").scrollHeight > document.getElementById("caseBody").clientHeight || d.scrollHeight > d.clientHeight }; });
    ck(L + "case study fills the screen with a visible Close control", dlg.open && dlg.w >= W - 2 && dlg.closeVisible, JSON.stringify(dlg));
    await p.evaluate(() => { const b = document.getElementById("caseBody"); b.scrollTop = b.scrollHeight; }); await wait(300);
    const linkVis = await p.evaluate(() => { const l = document.querySelector("#caseLinks a"); const b = document.getElementById("caseBody").getBoundingClientRect(); const r = l.getBoundingClientRect(); return r.bottom <= b.bottom + 1 && r.top >= b.top - 1; });
    ck(L + "case study can be scrolled to its links", linkVis);
    await p.tap("#caseNext"); await wait(400);
    ck(L + "Next project works by touch", (await p.evaluate(() => document.getElementById("caseName").textContent)) === "DataSentry");
    await p.keyboard.press("Escape"); await wait(500);
    ck(L + "Escape closes the case study", !(await p.evaluate(() => document.getElementById("case").open)));

    // experiments by touch
    await p.evaluate(() => document.getElementById("lab").scrollIntoView()); await wait(400);
    await p.tap('#labChips [data-group="academic"]'); await wait(200);
    ck(L + "filter works by touch", (await p.evaluate(() => [...document.querySelectorAll(".exp")].filter((e) => !e.hidden).length)) === 1);

    // tap targets
    const small = await p.evaluate(() => [...document.querySelectorAll("a[href],button")].filter((e) => { const r = e.getBoundingClientRect(), st = getComputedStyle(e); return r.width > 0 && st.visibility !== "hidden" && !e.closest("dialog:not([open]),#menu[hidden],.skip,.sr-only") && (r.height < 30 || r.width < 30) && !e.closest(".cap-card__proof,.mcard__link,.step__link,.stack"); }).map((e) => (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 24) + ` ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`));
    ck(L + "no primary control smaller than 30px", small.length === 0, small.slice(0, 5).join(" | "));
    ck(L + "console clean", errs.length === 0, errs.join(" | ").slice(0, 200));
    ck(L + "no failed local requests", bad.length === 0, bad.join(","));
    await c.close();
  }

  // ---- structure / accessibility (desktop DOM, English)
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
  await p.goto(base + "/?nointro&testhooks"); await wait(1800);
  const s = await p.evaluate(() => {
    const hs = [...document.querySelectorAll("h1,h2,h3,h4")].filter((h) => !h.closest("dialog"));
    const seq = hs.map((h) => +h.tagName[1]); let skips = 0; for (let i = 1; i < seq.length; i++) if (seq[i] - seq[i - 1] > 1) skips++;
    const unnamed = [...document.querySelectorAll("a[href],button")].filter((e) => !e.closest("dialog:not([open])")).filter((e) => !(e.getAttribute("aria-label") || e.textContent).trim() && !e.querySelector("img[alt]:not([alt=''])")).map((e) => e.outerHTML.slice(0, 80));
    const noAlt = [...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => i.src);
    const emptyAltInfo = [...document.images].filter((i) => i.alt === "" && !i.closest("button[aria-label],.mcard__img,.about__card,.case__logo")).map((i) => i.src);
    return { h1: document.querySelectorAll("h1").length, skips, unnamed, noAlt, emptyAltInfo, lang: document.documentElement.lang, main: !!document.querySelector("main#main"), skip: !!document.querySelector("a.skip[href='#main']"), navs: [...document.querySelectorAll("nav")].map((n) => n.getAttribute("aria-label")), dialogLabel: document.getElementById("case").getAttribute("aria-labelledby"), title: document.title, canonical: document.querySelector('link[rel=canonical]')?.href, og: document.querySelector('meta[property="og:image"]')?.content, headings: hs.map((h) => h.tagName + " " + h.textContent.trim().slice(0, 28)) };
  });
  console.log("  headings:", s.headings.join(" | "));
  ck("a11y: exactly one h1 and no skipped heading levels", s.h1 === 1 && s.skips === 0, `h1 ${s.h1}, skips ${s.skips}`);
  ck("a11y: every link/button has an accessible name", s.unnamed.length === 0, s.unnamed.join(" | "));
  ck("a11y: every image has an alt attribute (decorative ones empty)", s.noAlt.length === 0, s.noAlt.join(","));
  ck("a11y: page has lang, main landmark, skip link, labelled navs and a labelled dialog", s.lang === "en" && s.main && s.skip && s.navs.every(Boolean) && !!s.dialogLabel, JSON.stringify(s.navs));
  ck("metadata: production title/canonical/social image, no preview wording", /Emran Khammash/.test(s.title) && !/preview|prototype/i.test(s.title) && s.canonical === "https://emran-portfolio.omrankhammash.workers.dev/" && /social\.jpg$/.test(s.og), `${s.title} | ${s.canonical}`);
  // focus visibility on a representative control from each family
  const ring = [];
  for (const sel of [".nav__links a", ".hero .pill--solid", ".rail__item", ".chip", ".exp summary", "#copyMail", ".foot__top"]) {
    await p.evaluate((sel) => { document.querySelector(sel)?.scrollIntoView(); }, sel);
    await p.focus(sel).catch(() => {}); await p.keyboard.press("Shift+Tab"); await p.keyboard.press("Tab");
    ring.push([sel, await p.evaluate(() => { const st = getComputedStyle(document.activeElement); return st.outlineStyle !== "none" && parseFloat(st.outlineWidth) >= 2; })]);
  }
  ck("a11y: visible focus ring on nav, CTA, selector, chip, summary, copy button, back-to-top", ring.every(([, ok]) => ok), ring.filter(([, ok]) => !ok).map(([s]) => s).join(","));
  // contrast of the palette pairs actually used for text (computed, not sampled from pixels)
  const pairs = [["warm text on midnight", "#f5f2ee", "#08090e"], ["rose labels on midnight", "#b6a3a8", "#08090e"], ["body 78% on footer bg", blend("#f5f2ee", 0.78, "#120a0d"), "#120a0d"], ["muted 72% on work bg", blend("#f5f2ee", 0.72, "#0b0709"), "#0b0709"], ["midnight on ember button", "#08090e", "#f15b43"], ["card tag on card", "#ffb7a6", "#2a0d12"], ["rose on card bg", "#b6a3a8", "#1a0b0f"], ["ember accent on midnight (large text)", "#f15b43", "#08090e"]];
  for (const [n, f, bgc] of pairs) { const r = contrast(f, bgc); ck(`contrast: ${n} = ${r.toFixed(1)}:1 (≥4.5)`, r >= 4.5); }
  await c.close();

  await b.close();
  const f = results.filter((r) => !r.ok);
  console.log(`\n${results.length - f.length}/${results.length} passed`);
  fs.writeFileSync(path.join(__dirname, "..", "screenshots", "verify-mobile-a11y.json"), JSON.stringify(results, null, 1));
  process.exit(f.length ? 1 : 0);
})();
