// Functional desktop verification: navigation, active states, case studies, filters, contact, keyboard. No emails are sent.
// Run: NODE_PATH="$(npm root -g)" node tools/verify-desktop.cjs   (dev server on :5188)
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const fs = require("fs"), path = require("path");
const base = process.env.BASE || "http://127.0.0.1:5188"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = []; const ck = (n, ok, d = "") => { results.push({ n, ok, d }); console.log((ok ? "PASS " : "FAIL ") + n + (d ? " — " + d : "")); };
(async () => {
  const b = await chromium.launch();
  for (const [W, H] of [[1440, 900], [1280, 800]]) {
    const L = `${W}x${H}: `;
    const c = await b.newContext({ viewport: { width: W, height: H } });
    await c.grantPermissions(["clipboard-read", "clipboard-write"], { origin: base });
    const p = await c.newPage();
    const errs = []; p.on("console", (m) => m.type() === "error" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
    const bad = []; p.on("response", (r) => { if (r.status() >= 400 && r.url().startsWith(base)) bad.push(r.status() + " " + r.url()); });
    await p.goto(base + "/?nointro&testhooks"); await wait(1800);
    const cur = () => p.evaluate(() => document.querySelector('.nav__links [aria-current="true"]')?.textContent || "");
    const names = { home: "Home", about: "About", capabilities: "Capabilities", work: "Work", approach: "Approach", contact: "Contact" };
    for (const id of ["about", "capabilities", "work", "approach", "contact", "home"]) {
      await p.click(`.nav__links a[data-nav="${id}"]`); await wait(2600);
      ck(L + `nav → ${id}: active "${names[id]}"`, (await cur()) === names[id], `scrollY ${Math.round(await p.evaluate(() => scrollY))} current "${await cur()}"`);
    }
    await p.click('.hero .cta a[data-nav="work"]'); await wait(2600); ck(L + "hero 'View my work' scrolls to Work", (await cur()) === "Work");
    await p.click(".nav__cta"); await wait(2600); ck(L + "nav 'Let's talk' scrolls to Contact", (await cur()) === "Contact");
    await p.click(".foot__top"); await wait(2600); ck(L + "Back to top returns home", (await p.evaluate(() => scrollY)) < 5);

    const slugs = ["forsa", "top-vision", "pop-shelf", "sahra", "knightlight", "agentcheck", "datasentry"];
    await p.click('.nav__links a[data-nav="work"]'); await wait(2500);
    for (const s of slugs) {
      await p.evaluate((s) => window.__cases.open(s, null), s); await wait(500);
      const info = await p.evaluate(() => ({ open: document.getElementById("case").open, name: document.getElementById("caseName").textContent, facts: document.querySelectorAll("#caseFacts dt").length, stack: document.querySelectorAll("#caseStack li").length, links: document.querySelectorAll("#caseLinks a").length, imgOk: (() => { const i = document.querySelector("#caseFrame img"); return !!i && i.complete && i.naturalWidth > 0; })(), path: location.pathname }));
      ck(L + `case ${s}: opens with 5 sections, stack, image`, info.open && info.facts === 5 && info.stack > 0 && info.imgOk && info.path === "/work/" + s, JSON.stringify(info));
      await p.keyboard.press("Escape"); await wait(500);
      ck(L + `case ${s}: Escape closes`, !(await p.evaluate(() => document.getElementById("case").open)));
    }
    await p.evaluate(() => __preview.go("work")); await wait(2500);
    await p.evaluate(() => { const st = __preview.sec.triggers.show; __preview.lenis.scrollTo(st.start + 5, { immediate: true }); }); await wait(1500);
    await p.click(".scene:not([inert]) [data-case]"); await wait(700);
    ck(L + "scene button opens a case", await p.evaluate(() => document.getElementById("case").open));
    await p.click("#caseClose"); await wait(600);
    const foc = await p.evaluate(() => document.activeElement.getAttribute("data-case") || document.activeElement.textContent.trim().slice(0, 20));
    ck(L + "closing restores focus to the Forsa opener", foc === "forsa", foc);
    await p.evaluate(() => __preview.lenis.scrollTo(document.getElementById("more").getBoundingClientRect().top + scrollY - 40, { immediate: true })); await wait(800);
    await p.click('.more [data-case="agentcheck"].pill'); await wait(600);
    await p.click("#caseNext"); await wait(400);
    ck(L + "Next case moves forward (AgentCheck → DataSentry)", (await p.evaluate(() => document.getElementById("caseName").textContent)) === "DataSentry");
    await p.click("#casePrev"); await wait(300); await p.click("#casePrev"); await wait(300);
    ck(L + "Previous case works", (await p.evaluate(() => document.getElementById("caseName").textContent)) === "Knightlight");
    await p.goBack(); await wait(600);
    ck(L + "browser Back closes the case", !(await p.evaluate(() => document.getElementById("case").open)));
    await p.evaluate(() => __cases.open("pop-shelf", null)); await wait(400);
    await p.click("#caseTabs button:last-child"); await wait(800);
    ck(L + "POP Shelf walkthrough video loads", await p.evaluate(() => { const v = document.querySelector("#caseFrame video"); return !!v && v.readyState >= 1; }));
    await p.evaluate(() => __cases.open("top-vision", null)); await wait(300); await p.click("#caseTabs button:nth-child(2)"); await wait(300);
    ck(L + "Top Vision Arabic tab switches image (RTL)", await p.evaluate(() => document.querySelector("#caseFrame img").src.includes("topvision-ar") && document.querySelector("#caseFrame img").dir === "rtl"));
    await p.keyboard.press("Escape"); await wait(400);

    await p.goto(base + "/?nointro&testhooks#/work/sahra"); await wait(2200);
    ck(L + "deep link #/work/sahra opens Sahra on load", await p.evaluate(() => document.getElementById("case").open && document.getElementById("caseName").textContent === "Sahra"));
    await p.keyboard.press("Escape"); await wait(600); await p.reload(); await wait(1800);
    ck(L + "refresh after close does not reopen", !(await p.evaluate(() => document.getElementById("case").open)));

    await p.evaluate(() => __preview.lenis.scrollTo(document.getElementById("lab").getBoundingClientRect().top + scrollY - 80, { immediate: true })); await wait(700);
    await p.click('#labChips [data-group="prototype"]'); await wait(200);
    ck(L + "filter 'Prototypes' leaves 2", (await p.evaluate(() => [...document.querySelectorAll(".exp")].filter((e) => !e.hidden).length)) === 2);
    await p.click('#labChips [data-group="all"]'); await p.click(".exp summary"); await wait(300);
    ck(L + "experiment expands", await p.evaluate(() => document.querySelector(".exp").open));

    await p.evaluate(() => { __preview.lenis.scrollTo(document.getElementById("capabilities").getBoundingClientRect().top + scrollY + innerHeight * 1.2, { immediate: true }); }); await wait(1500);
    await p.click('.cap-card [data-exp="doc-explainer"]'); await wait(2200);
    ck(L + "capability chip scrolls to + opens the experiment", await p.evaluate(() => [...document.querySelectorAll(".exp")].find((e) => e.dataset.id === "doc-explainer").open));

    // ---- release-pass additions ----
    await p.goto(base + "/work/sahra?nointro&testhooks"); await wait(2200);
    ck(L + "path deep link /work/sahra opens Sahra", await p.evaluate(() => document.getElementById("case").open && document.getElementById("caseName").textContent === "Sahra" && location.pathname === "/work/sahra"));
    await p.click("#caseClose"); await wait(700);
    ck(L + "closing a path deep link returns to the home URL (no dead end)", await p.evaluate(() => !document.getElementById("case").open && location.pathname === "/"), await p.evaluate(() => location.href));
    await p.reload(); await wait(1800);
    ck(L + "refresh after closing does not reopen the case", !(await p.evaluate(() => document.getElementById("case").open)));
    await p.evaluate(() => __cases.open("agentcheck", null)); await wait(500);
    await p.goBack(); await wait(500);
    const closedByBack = !(await p.evaluate(() => document.getElementById("case").open));
    await p.goForward(); await wait(700);
    ck(L + "Back closes and Forward reopens the case", closedByBack && (await p.evaluate(() => document.getElementById("case").open && document.getElementById("caseName").textContent === "AgentCheck")));
    const y0 = await p.evaluate(() => scrollY); await p.mouse.move(W / 2, H / 2); await p.mouse.wheel(0, 900); await wait(600);
    ck(L + "page behind an open case does not scroll", (await p.evaluate(() => scrollY)) === y0);
    await p.keyboard.press("Escape"); await wait(500);
    // every visual tab of every project
    for (const s of slugs) {
      await p.evaluate((s) => __cases.open(s, null), s); await wait(400);
      const n = await p.evaluate(() => (document.getElementById("caseTabs").hidden ? 0 : document.querySelectorAll("#caseTabs button").length));
      let ok = await p.evaluate(() => { const im = document.querySelector("#caseFrame img"); return !!im && im.complete && im.naturalWidth > 0; }), det = "";
      for (let i = 0; i < n; i++) {
        await p.click(`#caseTabs button:nth-child(${i + 1})`); await wait(500);
        const r = await p.evaluate(() => { const v = document.querySelector("#caseFrame video"), im = document.querySelector("#caseFrame img"); return v ? { t: "video", ok: v.readyState >= 1 } : { t: "img", ok: !!im && im.complete && im.naturalWidth > 0 }; });
        if (!r.ok) { ok = false; det += `${i}:${r.t} `; }
      }
      ck(L + `case ${s}: visual(s) load (${n || 1})`, ok, det);
      await p.keyboard.press("Escape"); await wait(300);
    }
    // keyboard: featured-project selector
    await p.evaluate(() => __preview.go("work")); await wait(2300);
    await p.evaluate(() => { const st = __preview.sec.triggers.show; __preview.lenis.scrollTo(st.start + 3, { immediate: true }); }); await wait(1400);
    await p.focus('.rail__item[data-scene="1"]'); await p.keyboard.press("Enter"); await wait(2200);
    ck(L + "keyboard Enter on the Top Vision selector shows Top Vision", await p.evaluate(() => document.querySelector(".rail__item.is-active")?.textContent === "Top Vision" && !document.querySelector('.scene[data-slug="top-vision"]').inert));
    await p.focus('.rail__item[data-scene="2"]'); await p.click('.rail__item[data-scene="2"]'); await wait(2200);
    ck(L + "clicking the Sahra selector shows Sahra", await p.evaluate(() => document.querySelector(".rail__item.is-active")?.textContent === "Sahra"));
    // clicking navigation while a previous navigation is still moving
    await p.evaluate(() => __preview.go("home")); await wait(2000);
    await p.click('.nav__links a[data-nav="contact"]'); await wait(350); await p.click('.nav__links a[data-nav="about"]'); await wait(2800);
    const endY = await p.evaluate(() => __preview.st.end);
    ck(L + "second nav click mid-motion wins (About)", Math.abs((await p.evaluate(() => scrollY)) - endY) < 8 && (await cur()) === "About", `scrollY ${Math.round(await p.evaluate(() => scrollY))} end ${endY}`);
    await p.click('.nav__links a[data-nav="work"]'); await wait(300); await p.click('.nav__links a[data-nav="approach"]'); await wait(2800);
    ck(L + "work→approach clicked quickly lands on Approach", (await cur()) === "Approach");
    // copy failure path
    await p.evaluate(() => __preview.go("contact")); await wait(2300);
    await p.evaluate(() => { window.__clip = navigator.clipboard; Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("blocked")) }, configurable: true }); });
    await p.click("#copyMail"); await wait(300);
    ck(L + "copy failure selects the address and says so", await p.evaluate(() => /Ctrl\+C/.test(document.getElementById("copyStatus").textContent) && getSelection().toString().includes("emrankhammash@gmail.com")));
    await p.evaluate(() => { Object.defineProperty(navigator, "clipboard", { value: window.__clip, configurable: true }); });
    // wording and destinations
    const text = await p.evaluate(() => document.body.innerText + " " + document.title);
    ck(L + "no internal/prototype wording on the page", !/dated delivery evidence|redesign preview|prototype boundary|prototype-/i.test(text));
    const ext = await p.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="http"]')].map((a) => a.href))]);
    const allowed = ["https://github.com/Emrankh2018", "https://topvisionqa.com/", "https://movie-night-engine-beta.pages.dev/", "https://knightlight.omrankhammash.workers.dev/", "https://github.com/Emrankh2018/agentcheck", "https://github.com/Emrankh2018/datasentry"];
    allowed.push("https://alarab.qa/article/16/11/2026/%D9%82%D8%B7%D8%B1-%D8%A7%D9%84%D8%AE%D9%8A%D8%B1%D9%8A%D8%A9-%D8%AA%D9%83%D8%B1%D9%85-%D8%A7%D9%84%D9%81%D8%A7%D8%A6%D8%B2%D9%8A%D9%86-%D9%81%D9%8A-%D9%87%D8%A7%D9%83%D8%A7%D8%AB%D9%88%D9%86-%D8%A7%D9%84%D8%AA%D8%B7%D9%88%D8%B9");
    ck(L + "external links are exactly the approved public destinations", ext.every((u) => allowed.includes(u)), ext.join(" "));
    ck(L + "external links open safely (rel=noopener)", await p.evaluate(() => [...document.querySelectorAll('a[target="_blank"]')].every((a) => /noopener/.test(a.rel))));
    const hrefs = await p.evaluate(() => ({ mail: document.getElementById("mailLink").getAttribute("href"), gh: [...document.querySelectorAll('a[href^="https://github.com"]')].map((a) => a.href) }));
    ck(L + "mailto and GitHub destinations", hrefs.mail.startsWith("mailto:emrankhammash@gmail.com") && hrefs.gh.includes("https://github.com/Emrankh2018"), JSON.stringify(hrefs));
    await p.evaluate(() => __preview.go("contact")); await wait(2500);
    await p.click("#copyMail"); await wait(300);
    ck(L + "Copy email writes the address", (await p.evaluate(() => navigator.clipboard.readText())) === "emrankhammash@gmail.com");

    const imgs = await p.evaluate(async () => { const a = [...document.images]; a.forEach((i) => (i.loading = "eager")); await Promise.all(a.map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))); return a.filter((i) => i.naturalWidth === 0 && i.currentSrc).map((i) => i.src); });
    ck(L + "all images load", imgs.length === 0, imgs.join(","));
    const dead = await p.evaluate(() => [...document.querySelectorAll('a[href="#"],a:not([href])')].map((a) => a.outerHTML.slice(0, 60)));
    ck(L + "no dead '#' links", dead.length === 0, dead.join("|"));
    ck(L + "no leftover placeholder", !(await p.evaluate(() => /Prototype boundary|follow once this direction/.test(document.body.innerText))));
    ck(L + "no horizontal overflow", (await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 1);
    await p.evaluate(() => __cases.open("sahra", null)); await wait(400);
    let behind = 0; // native modal dialog: focus may pass through the browser UI at the wrap point, but must never reach the page behind
    for (let i = 0; i < 24; i++) { await p.keyboard.press("Tab"); if (await p.evaluate(() => { const a = document.activeElement; return !!a && a !== document.body && a !== document.documentElement && !a.closest("#case"); })) behind++; }
    ck(L + "focus stays inside open dialog", behind === 0, `${behind} presses landed on the page behind`);
    await p.keyboard.press("Escape"); await wait(300);
    ck(L + "console clean", errs.length === 0, errs.join(" | ").slice(0, 300));
    ck(L + "no 4xx/5xx local responses", bad.length === 0, bad.join(","));
    await c.close();
  }
  await b.close();
  const f = results.filter((r) => !r.ok);
  console.log(`\n${results.length - f.length}/${results.length} passed`);
  fs.writeFileSync(path.join(__dirname, "..", "screenshots", "verify-desktop.json"), JSON.stringify(results, null, 1));
})();
