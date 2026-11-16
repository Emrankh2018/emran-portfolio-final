import { projects } from "./data.js";
import { t, pick, applyHead } from "./i18n.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const order = projects.map((p) => p.slug);
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const arr = (g) => `<span class="arr" aria-hidden="true">${g}</span>`;

/** Accessible case-study dialog with path routing (/work/<slug>), language-aware. */
export function initCases({ lenis }) {
  const dlg = document.createElement("dialog");
  dlg.className = "case";
  dlg.id = "case";
  dlg.setAttribute("aria-labelledby", "caseName");
  dlg.setAttribute("data-lenis-prevent", "");
  dlg.innerHTML = `
    <div class="case__inner">
      <header class="case__bar">
        <div class="case__id">
          <img class="case__logo" id="caseLogo" alt="" hidden />
          <div><p class="eyebrow" id="caseCat"></p><h2 id="caseName"></h2></div>
        </div>
        <div class="case__actions">
          <button class="lang-switch case__lang" type="button" id="caseLang" data-lang-switch></button>
          <button class="pill case__close" type="button" id="caseClose"></button>
        </div>
      </header>
      <div class="case__body" id="caseBody">
        <div class="case__media">
          <div class="case__frame" id="caseFrame"></div>
          <div class="case__tabs" id="caseTabs" role="group"></div>
          <p class="case__caption" id="caseCaption"></p>
        </div>
        <div class="case__text">
          <p class="status" id="caseStatus"></p>
          <dl class="case__facts" id="caseFacts"></dl>
          <ul class="stack" id="caseStack"></ul>
          <div class="case__links" id="caseLinks"></div>
        </div>
      </div>
      <footer class="case__nav">
        <button class="case__step" type="button" id="casePrev"></button>
        <button class="case__step case__step--next" type="button" id="caseNext"></button>
      </footer>
    </div>`;
  document.body.appendChild(dlg);

  const $ = (id) => document.getElementById(id);
  let opener = null;
  let pushed = false;
  let current = null;
  let tabIndex = 0;

  function syncSwitch() {
    const sw = $("caseLang");
    sw.textContent = t("lang.label");
    sw.setAttribute("lang", t("lang.target"));
    sw.setAttribute("aria-label", t("lang.aria"));
  }
  syncSwitch();

  const itemsOf = (p) => [...p.images.map((im) => ({ type: "img", ...im })), ...(p.video ? [{ type: "video", label: t("case.walk"), ...p.video }] : [])];

  function renderMedia(p, idx) {
    tabIndex = idx;
    const frame = $("caseFrame");
    const it = itemsOf(p)[idx];
    if (it.type === "video") {
      frame.innerHTML = `<video controls preload="metadata" poster="${it.poster}" aria-label="${esc(t("case.walkLabel"))}"><source src="${it.src}" type="video/mp4" /></video>`;
      $("caseCaption").textContent = t("case.walkLabel");
    } else {
      frame.innerHTML = `<img src="${it.src}" alt="${esc(pick(it.alt))}" ${it.rtl ? 'dir="rtl"' : ""} />`;
      $("caseCaption").textContent = pick(it.alt);
    }
    $("caseTabs").querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
  }

  function fill(p, keepTab = false) {
    current = p.slug;
    dlg.style.setProperty("--accent", p.accent);
    $("caseCat").textContent = pick(p.category);
    $("caseName").textContent = pick(p.name);
    const logo = $("caseLogo");
    if (p.logo) { logo.src = p.logo; logo.hidden = false; } else logo.hidden = true;
    syncSwitch();
    $("caseClose").innerHTML = `${esc(t("case.close"))} <span aria-hidden="true">✕</span>`;
    $("caseClose").setAttribute("aria-label", t("case.closeAria"));
    $("caseStatus").innerHTML = `<span class="dot" aria-hidden="true"></span>${esc(pick(p.status))}`;
    const facts = [
      ["case.problem", p.problem],
      ["case.role", p.role],
      ["case.built", p.solution],
      ["case.decision", p.decision],
      ["case.result", p.result],
    ];
    $("caseFacts").innerHTML = facts.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(pick(v))}</dd></div>`).join("");
    $("caseStack").setAttribute("aria-label", t("stack.aria"));
    $("caseStack").innerHTML = p.stack.map((s) => `<li>${esc(pick(s))}</li>`).join("");
    $("caseLinks").innerHTML = p.links.length
      ? p.links.map((l) => `<a class="pill pill--solid" href="${l.url}" target="_blank" rel="noopener">${esc(pick(l.label))} ${arr("↗")}</a>`).join("")
      : p.video ? `<p class="case__note">${esc(t("case.noLink"))}</p>` : "";
    const tabs = $("caseTabs");
    const items = itemsOf(p);
    tabs.hidden = items.length < 2;
    tabs.setAttribute("aria-label", t("case.visuals"));
    tabs.innerHTML = "";
    items.forEach((it, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = pick(it.label);
      if (it.labelLang) b.lang = it.labelLang;
      b.addEventListener("click", () => renderMedia(p, i));
      tabs.appendChild(b);
    });
    renderMedia(p, keepTab ? Math.min(tabIndex, items.length - 1) : 0);
    const i = order.indexOf(p.slug);
    const prev = bySlug[order[(i + order.length - 1) % order.length]];
    const next = bySlug[order[(i + 1) % order.length]];
    $("casePrev").innerHTML = `${arr("←")} <span><small>${esc(t("case.prev"))}</small>${esc(pick(prev.name))}</span>`;
    $("caseNext").innerHTML = `<span><small>${esc(t("case.next"))}</small>${esc(pick(next.name))}</span> ${arr("→")}`;
    $("casePrev").dataset.slug = prev.slug;
    $("caseNext").dataset.slug = next.slug;
    if (!keepTab) { $("caseBody").scrollTop = 0; dlg.scrollTop = 0; }
    applyHead(p);
  }

  function open(slug, from, { push = true } = {}) {
    const p = bySlug[slug];
    if (!p) return;
    if (from) opener = from;
    fill(p);
    if (!dlg.open) {
      dlg.showModal();
      lenis && lenis.stop();
      document.documentElement.classList.add("case-open");
      if (push) { history.pushState({ case: slug }, "", "/work/" + slug + location.search); pushed = true; }
      else pushed = false;
    } else {
      history.replaceState({ case: slug }, "", "/work/" + slug + location.search);
    }
    $("caseClose").focus({ preventScroll: true });
  }

  function hide() {
    if (!dlg.open) return;
    dlg.close();
    lenis && lenis.start();
    document.documentElement.classList.remove("case-open");
    current = null;
    applyHead();
    const o = opener;
    opener = null;
    if (o && document.contains(o)) o.focus({ preventScroll: true });
  }

  function requestClose() {
    if (!dlg.open) return;
    if (pushed) { pushed = false; history.back(); } // popstate handler hides it
    else { history.replaceState(null, "", "/" + location.search + "#work"); hide(); }
  }

  $("caseClose").addEventListener("click", requestClose);
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); requestClose(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) requestClose(); });
  for (const id of ["casePrev", "caseNext"]) $(id).addEventListener("click", (e) => open(e.currentTarget.dataset.slug, null));

  // /work/<slug> is canonical (the original site used it too); #/work/<slug> from the earlier preview still works.
  const fromHash = () => {
    const m = location.pathname.match(/^\/work\/([a-z-]+)\/?$/) || location.hash.match(/^#\/work\/([a-z-]+)$/);
    return m && bySlug[m[1]] ? m[1] : null;
  };
  window.addEventListener("popstate", () => {
    const s = fromHash();
    if (s) open(s, null, { push: false });
    else hide();
  });

  /** Re-render an open case study after a language change (keeps the selected visual). */
  function relocalize() {
    const wasFocus = document.activeElement && dlg.contains(document.activeElement) ? document.activeElement.id : "";
    const body = $("caseBody");
    const read = body.scrollHeight > body.clientHeight ? body.scrollTop / (body.scrollHeight - body.clientHeight) : 0;
    const dlgRead = dlg.scrollHeight > dlg.clientHeight ? dlg.scrollTop / (dlg.scrollHeight - dlg.clientHeight) : 0;
    if (dlg.open && current) fill(bySlug[current], true);
    // text length differs between languages: keep the same relative read position
    body.scrollTop = read * (body.scrollHeight - body.clientHeight);
    dlg.scrollTop = dlgRead * (dlg.scrollHeight - dlg.clientHeight);
    if (wasFocus && $(wasFocus)) $(wasFocus).focus({ preventScroll: true });
  }

  return { open, hide, fromHash, relocalize, isOpen: () => dlg.open, current: () => current };
}
