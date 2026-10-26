// Functional desktop verification: navigation, active states, case studies, filters, contact, keyboard. No emails are sent.
// Run: NODE_PATH="$(npm root -g)" node tools/verify-desktop.cjs   (dev server on :5188)
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path");
const base = "http://127.0.0.1:5188"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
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
    await p.goto(base + "/?nointro"); await wait(1800);
    const cur = () => p.evaluate(() => document.querySelector('.nav__links [aria-current="true"]')?.textContent || "");
    const names = { home: "Home", about: "About", capabilities: "Capabilities", work: "Work", approach: "Approach", contact: "Contact" };
    for (const id of ["about", "capabilities", "work", "approach", "contact", "home"]) {
      await p.click(`.nav__links a[data-nav="${id}"]`); await wait(2600);
      ck(L + `nav → ${id}: active "${names[id]}"`, (await cur()) === names[id], `scrollY ${Math.round(await p.evaluate(() => scrollY))} current "${await cur()}"`);
    }
    await p.click('.hero .cta a[data-nav="work"]'); await wait(2600); ck(L + "hero 'View my work' scrolls to Work", (await cur()) === "Work");
    await p.click(".nav__cta"); await wait(2600); ck(L + "nav 'Let's talk' scrolls to Contact", (await cur()) === "Contact");
    await p.click(".foot__top"); await wait(2600); ck(L + "Back to top returns home", (await p.evaluate(() => scrollY)) < 5);

    const slugs = ["top-vision", "pop-shelf", "sahra", "knightlight", "agentcheck", "datasentry"];
    await p.click('.nav__links a[data-nav="work"]'); await wait(2500);
    for (const s of slugs) {
      await p.evaluate((s) => window.__cases.open(s, null), s); await wait(500);
      const info = await p.evaluate(() => ({ open: document.getElementById("case").open, name: document.getElementById("caseName").textContent, facts: document.querySelectorAll("#caseFacts dt").length, stack: document.querySelectorAll("#caseStack li").length, links: document.querySelectorAll("#caseLinks a").length, imgOk: (() => { const i = document.querySelector("#caseFrame img"); return !!i && i.complete && i.naturalWidth > 0; })(), hash: location.hash }));
      ck(L + `case ${s}: opens with 5 sections, stack, image`, info.open && info.facts === 5 && info.stack > 0 && info.imgOk && info.hash === "#/work/" + s, JSON.stringify(info));
      await p.keyboard.press("Escape"); await wait(500);
      ck(L + `case ${s}: Escape closes`, !(await p.evaluate(() => document.getElementById("case").open)));
    }
    await p.evaluate(() => __preview.go("work")); await wait(2500);
    await p.evaluate(() => { const st = __preview.sec.triggers.show; __preview.lenis.scrollTo(st.start + 5, { immediate: true }); }); await wait(1500);
    await p.click(".scene:not([inert]) [data-case]"); await wait(700);
    ck(L + "scene button opens a case", await p.evaluate(() => document.getElementById("case").open));
    await p.click("#caseClose"); await wait(600);
    const foc = await p.evaluate(() => document.activeElement.getAttribute("data-case") || document.activeElement.textContent.trim().slice(0, 20));
    ck(L + "closing restores focus to the opener", /top-vision|Read the case/.test(foc), foc);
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

    await p.goto(base + "/?nointro#/work/sahra"); await wait(2200);
    ck(L + "deep link #/work/sahra opens Sahra on load", await p.evaluate(() => document.getElementById("case").open && document.getElementById("caseName").textContent === "Sahra"));
    await p.keyboard.press("Escape"); await wait(600); await p.reload(); await wait(1800);
    ck(L + "refresh after close does not reopen", !(await p.evaluate(() => document.getElementById("case").open)));

    await p.evaluate(() => __preview.lenis.scrollTo(document.getElementById("lab").getBoundingClientRect().top + scrollY - 80, { immediate: true })); await wait(700);
    await p.click('#labChips [data-group="prototype"]'); await wait(200);
    ck(L + "filter 'Prototypes' leaves 2", (await p.evaluate(() => [...document.querySelectorAll(".exp")].filter((e) => !e.hidden).length)) === 2);
    await p.click('#labChips [data-group="all"]'); await p.click(".exp summary"); await wait(300);
    ck(L + "experiment expands", await p.evaluate(() => document.querySelector(".exp").open));

    await p.evaluate(() => { __preview.lenis.scrollTo(document.getElementById("capabilities").getBoundingClientRect().top + scrollY + innerHeight * 1.2, { immediate: true }); }); await wait(1500);
    await p.click('.cap-card [data-exp="AI Document Explainer"]'); await wait(2200);
    ck(L + "capability chip scrolls to + opens the experiment", await p.evaluate(() => [...document.querySelectorAll(".exp")].find((e) => e.querySelector(".exp__name").textContent === "AI Document Explainer").open));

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
    for (let i = 0; i < 14; i++) await p.keyboard.press("Tab");
    ck(L + "focus stays inside open dialog", await p.evaluate(() => !!document.activeElement.closest("#case")));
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
