import { projects } from "./data.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const order = projects.map((p) => p.slug);
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

/** Accessible case-study dialog with hash routing (#/work/<slug>). */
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
        <button class="pill case__close" type="button" id="caseClose">Close <span aria-hidden="true">✕</span></button>
      </header>
      <div class="case__body" id="caseBody">
        <div class="case__media">
          <div class="case__frame" id="caseFrame"></div>
          <div class="case__tabs" id="caseTabs" role="group" aria-label="Project visuals"></div>
          <p class="case__caption" id="caseCaption"></p>
        </div>
        <div class="case__text">
          <p class="status" id="caseStatus"></p>
          <dl class="case__facts" id="caseFacts"></dl>
          <ul class="stack" id="caseStack" aria-label="Technology"></ul>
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

  function renderMedia(p, idx) {
    const frame = $("caseFrame");
    const items = [...p.images.map((im) => ({ type: "img", ...im }))];
    if (p.video) items.push({ type: "video", label: "Walkthrough", ...p.video });
    const it = items[idx];
    if (it.type === "video") {
      frame.innerHTML = `<video controls preload="metadata" poster="${it.poster}" aria-label="${esc(it.label)}"><source src="${it.src}" type="video/mp4" /></video>`;
      $("caseCaption").textContent = it.label;
    } else {
      frame.innerHTML = `<img src="${it.src}" alt="${esc(it.alt)}" ${/العربية/.test(it.label) ? 'dir="rtl"' : ""} />`;
      $("caseCaption").textContent = it.alt;
    }
    $("caseTabs").querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
    return items;
  }

  function fill(p) {
    current = p.slug;
    dlg.style.setProperty("--accent", p.accent);
    $("caseCat").textContent = p.category;
    $("caseName").textContent = p.name;
    const logo = $("caseLogo");
    if (p.logo) { logo.src = p.logo; logo.hidden = false; } else logo.hidden = true;
    $("caseStatus").innerHTML = `<span class="dot" aria-hidden="true"></span>${esc(p.status)}`;
    const facts = [
      ["The problem", p.problem],
      ["My role", p.role],
      ["What I built", p.solution],
      ["A decision worth explaining", p.decision],
      ["Outcome and status", p.result],
    ];
    $("caseFacts").innerHTML = facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("caseStack").innerHTML = p.stack.map((s) => `<li>${esc(s)}</li>`).join("");
    $("caseLinks").innerHTML = p.links.length
      ? p.links.map((l) => `<a class="pill pill--solid" href="${l.url}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("")
      : `<p class="case__note">No public link: this is a local demo, so the visuals and walkthrough above are the way to see it.</p>`;
    const tabs = $("caseTabs");
    const count = p.images.length + (p.video ? 1 : 0);
    tabs.hidden = count < 2;
    tabs.innerHTML = "";
    const labels = [...p.images.map((i) => i.label), ...(p.video ? ["Walkthrough"] : [])];
    labels.forEach((l, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = l;
      if (/[؀-ۿ]/.test(l)) b.lang = "ar";
      b.addEventListener("click", () => renderMedia(p, i));
      tabs.appendChild(b);
    });
    renderMedia(p, 0);
    const i = order.indexOf(p.slug);
    const prev = bySlug[order[(i + order.length - 1) % order.length]];
    const next = bySlug[order[(i + 1) % order.length]];
    $("casePrev").innerHTML = `<span aria-hidden="true">←</span> <span><small>Previous</small>${esc(prev.name)}</span>`;
    $("caseNext").innerHTML = `<span><small>Next</small>${esc(next.name)}</span> <span aria-hidden="true">→</span>`;
    $("casePrev").dataset.slug = prev.slug;
    $("caseNext").dataset.slug = next.slug;
    $("caseBody").scrollTop = 0;
    dlg.scrollTop = 0;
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

  return { open, hide, fromHash, isOpen: () => dlg.open };
}
