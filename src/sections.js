import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, showcase, index, experiments, capabilities, approach } from "./data.js";
import { t, pick, isRtl, dirSign } from "./i18n.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const chips = (a) => `<ul class="stack" aria-label="${esc(t("stack.aria"))}">${a.map((s) => `<li>${esc(pick(s))}</li>`).join("")}</ul>`;
const fwd = '<span class="arr" aria-hidden="true">→</span>';
const ext = '<span class="arr" aria-hidden="true">↗</span>';

const VB_W = 1440, VB_H = 600; // capability path viewBox
const CARD_GAP = 26; // clear space between the path and a card edge (covers the card tilt)
const PIN_MIN_W = 900; // below this the Work showcase is a plain stack
const PATH_MIN_W = 1200; // below this the capability cards are a plain grid (no curved path)

export function initSections({ animated, lenis, scrollToEl }) {
  const triggers = {};

  const sec = $("#capabilities"), pathBox = $("#capPath");
  const track = $("#capTrack"), reveal = $("#capReveal"), headDot = $("#capHeadDot");
  const total = track.getTotalLength();
  const xs = [0.13, 0.37, 0.63, 0.87];
  const tilt = [-3, 2.5, -2, 3];
  const pts = [], fracs = [];
  xs.forEach((x) => {
    let lo = 0, hi = total;
    const tx = x * VB_W;
    for (let k = 0; k < 28; k++) { const mid = (lo + hi) / 2; track.getPointAtLength(mid).x < tx ? (lo = mid) : (hi = mid); }
    pts.push(track.getPointAtLength(lo));
    fracs.push(lo / total);
  });
  const dotAt = (f) => { const p = track.getPointAtLength(total * f); headDot.setAttribute("cx", p.x); headDot.setAttribute("cy", p.y); };

  let capEls = [], sceneEls = [], railItems = [];
  let above = [true, false, true, false];
  let capCtx = null, showCtx = null, motion = null, capState = "", capInfo = {};
  const glow = $("#showGlow");

  /* ------------------------------------------------------------------ markup (re-rendered on language change) */
  function renderAll() {
    // capabilities
    $("#capCards").innerHTML = capabilities
      .map((c) => `<li class="cap-card"><p class="cap-card__tag">${esc(pick(c.tag))}</p><h3>${esc(pick(c.title))}</h3><p>${esc(pick(c.text))}</p>
      <p class="cap-card__proof"><span>${esc(t("cap.practice"))}</span>${c.proof
        .map(([kind, ref, label]) => {
          const name = label ? pick(label) : pick(bySlug[ref].name);
          return kind === "exp" ? `<button type="button" data-exp="${ref}">${esc(name)}</button>` : `<button type="button" data-case="${ref}">${esc(name)}</button>`;
        })
        .join("")}</p></li>`)
      .join("");
    capEls = $$(".cap-card");
    above = capEls.map((_, i) => i % 2 === 0);

    // work showcase
    const feat = showcase.map((s) => bySlug[s]);
    $("#showRail").innerHTML = feat.map((p, i) => `<button type="button" class="rail__item" data-scene="${i}"><span class="rail__bar"><i></i></span><span class="rail__name">${esc(pick(p.name))}</span></button>`).join("");
    $("#showScenes").innerHTML = feat
      .map(
        (p, i) => `<article class="scene" data-i="${i}" data-slug="${p.slug}" style="--accent:${p.accent}" aria-labelledby="scene-${p.slug}">
        <div class="scene__copy">
          <p class="eyebrow">${esc(pick(p.category))}</p>
          <h3 class="scene__name" id="scene-${p.slug}">${esc(pick(p.name))}</h3>
          <p class="scene__line">${esc(pick(p.line))}</p>
          <dl class="scene__facts"><div><dt>${esc(t("scene.problem"))}</dt><dd>${esc(pick(p.problem))}</dd></div><div><dt>${esc(t("scene.part"))}</dt><dd>${esc(pick(p.role))}</dd></div></dl>
          ${chips(p.stack)}
          <p class="status"><span class="dot" aria-hidden="true"></span>${esc(pick(p.badge))}</p>
          <div class="scene__actions">
            <button class="pill pill--solid" type="button" data-case="${p.slug}">${esc(t("scene.read"))} ${fwd}</button>
            ${p.links[0] ? `<a class="pill" href="${p.links[0].url}" target="_blank" rel="noopener">${esc(pick(p.links[0].label))} ${ext}</a>` : `<span class="scene__local">${esc(t("scene.local"))}</span>`}
          </div>
        </div>
        <div class="scene__media"><figure class="device"><img src="${p.images[0].src}" alt="${esc(pick(p.images[0].alt))}" loading="${i ? "lazy" : "eager"}" /></figure></div>
      </article>`
      )
      .join("");
    sceneEls = $$(".scene");
    railItems = $$(".rail__item");

    // more work
    $("#moreGrid").innerHTML = index
      .map((s) => bySlug[s])
      .map(
        (p) => `<article class="mcard reveal" style="--accent:${p.accent}">
        <button type="button" class="mcard__img" data-case="${p.slug}" aria-label="${esc(t("more.open", { n: pick(p.name) }))}"><img src="${p.images[0].src}" alt="" loading="lazy" /></button>
        <div class="mcard__body">
          <p class="eyebrow">${esc(pick(p.category))}</p>
          <h4>${esc(pick(p.name))}</h4>
          <p>${esc(pick(p.line))}</p>
          <p class="status"><span class="dot" aria-hidden="true"></span>${esc(pick(p.badge))}</p>
          <div class="mcard__actions"><button class="pill" type="button" data-case="${p.slug}">${esc(t("more.case"))} ${fwd}</button><a class="mcard__link" href="${p.links[0].url}" target="_blank" rel="noopener">${esc(pick(p.links[0].label))} ${ext}</a></div>
        </div>
      </article>`
      )
      .join("");

    // experiments
    const groups = [["all", "lab.all"], ["academic", "lab.academic"], ["prototype", "lab.prototype"], ["tools", "lab.tools"]];
    const cur = $('#labChips [aria-pressed="true"]')?.dataset.group || "all";
    $("#labChips").innerHTML = groups.map(([k, key]) => `<button type="button" class="chip" data-group="${k}" aria-pressed="${k === cur}">${esc(t(key))}</button>`).join("");
    const openIds = $$(".exp[open]").map((d) => d.dataset.id);
    $("#labList").innerHTML = experiments
      .map(
        (e) => `<details class="exp" data-group="${e.group}" data-id="${e.id}"${openIds.includes(e.id) ? " open" : ""}${cur !== "all" && e.group !== cur ? " hidden" : ""}><summary><span class="exp__name">${esc(pick(e.name))}</span><span class="exp__label">${esc(pick(e.label))}</span><span class="exp__status">${esc(pick(e.status))}</span><span class="exp__plus" aria-hidden="true"></span></summary>
      <div class="exp__body"><p>${esc(pick(e.text))}</p>${chips(e.stack)}</div></details>`
      )
      .join("");

    // approach
    $("#stepsList").innerHTML = approach
      .map(
        (s, i) => `<li class="step"><span class="step__node" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(pick(s.title))}</h3><p>${esc(pick(s.text))}</p>
      <p class="step__practice"><span>${esc(t("cap.practice"))}</span>${esc(pick(s.practice))}</p><button class="step__link" type="button" data-case="${s.slug}">${esc(t("approach.see", { n: pick(bySlug[s.slug].name) }))} ${fwd}</button></li>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------ capabilities layout (pin / flow / grid) */
  function capMode() {
    sec.classList.remove("cap--pin", "cap--flow", "cap--grid");
    pathBox.style.height = "";
    if (innerWidth < PATH_MIN_W) { sec.classList.add("cap--grid"); return { mode: "grid" }; }
    sec.classList.add("cap--pin");
    const h = Math.max(...capEls.map((e) => e.offsetHeight));
    // cards alternate sides so neighbours never share a row; pick the alternation that needs the least height
    const needFor = (pat) => Math.ceil(VB_H * Math.max(...pts.map((p, i) => (CARD_GAP + h + 12) / (pat[i] ? p.y : VB_H - p.y))));
    const patA = capEls.map((_, i) => i % 2 === 0), patB = patA.map((v) => !v);
    above = needFor(patA) <= needFor(patB) ? patA : patB;
    const need = needFor(above);
    const avail = pathBox.clientHeight;
    capInfo = { h, need, avail };
    if (animated && avail >= need) return { mode: "pin", h: avail };
    sec.classList.remove("cap--pin");
    sec.classList.add("cap--flow");
    pathBox.style.height = Math.max(need, 440) + "px";
    return { mode: "flow", h: Math.max(need, 440) };
  }

  function placeCards(mode) {
    capEls.forEach((el, i) => {
      if (mode === "grid") { gsap.set(el, { clearProps: "all" }); el.style.left = el.style.top = ""; return; }
      const x = isRtl() ? VB_W - pts[i].x : pts[i].x; // the path is mirrored in Arabic (CSS flips the SVG)
      el.style.left = (x / VB_W) * 100 + "%";
      el.style.top = (pts[i].y / VB_H) * 100 + "%";
      gsap.set(el, { xPercent: -50, yPercent: above[i] ? -100 : 0, y: above[i] ? -CARD_GAP : CARD_GAP, rotation: tilt[i] * dirSign(), autoAlpha: 1, scale: 1 });
    });
  }

  function buildCaps() {
    capCtx && capCtx.revert();
    capCtx = gsap.context(() => {
      const { mode, h } = capMode();
      capState = mode + ":" + (mode === "flow" ? h : "");
      placeCards(mode);
      if (mode === "grid") {
        dotAt(1);
        if (animated) gsap.from(capEls, { autoAlpha: 0, y: 36, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: "#capCards", start: "top 85%", once: true } });
        return;
      }
      reveal.style.strokeDasharray = total;
      reveal.style.strokeDashoffset = animated ? total : 0;
      if (!animated) { dotAt(1); return; }
      gsap.set(capEls, { autoAlpha: 0 });
      const prog = { v: 0 };
      const st = mode === "pin"
        ? { trigger: "#capabilities", start: "top top", end: () => "+=" + Math.round(innerHeight * 1.15), pin: "#capStage", scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true }
        : { trigger: "#capPath", start: "top 82%", end: "bottom 62%", scrub: 0.6, invalidateOnRefresh: true };
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: st });
      triggers.capabilities = tl.scrollTrigger;
      tl.to(reveal, { strokeDashoffset: 0, duration: 1 }, 0).to(prog, { v: 1, duration: 1, onUpdate: () => dotAt(prog.v) }, 0);
      capEls.forEach((el, i) => {
        const y = above[i] ? -CARD_GAP : CARD_GAP, r = tilt[i] * dirSign();
        tl.fromTo(el, { autoAlpha: 0, y: y + (above[i] ? -36 : 36), scale: 0.92, rotation: r * 2 }, { autoAlpha: 1, y, scale: 1, rotation: r, duration: 0.16, ease: "power2.out" }, Math.max(0, fracs[i] - 0.07));
      });
      tl.to({}, { duration: 0.14 });
    });
  }

  /* ------------------------------------------------------------------ work showcase pin */
  function buildShow() {
    showCtx && showCtx.revert();
    showCtx = gsap.context(() => {
      const showEl = $("#show");
      showEl.classList.remove("show--pin");
      if (!animated || innerWidth < PIN_MIN_W) return;
      showEl.classList.add("show--pin");
      // a scene that cannot fit the pinned viewport would be clipped: fall back to the readable stacked layout
      const railTop = $("#showRail").getBoundingClientRect().top;
      if (sceneEls.some((sc) => sc.scrollHeight > sc.clientHeight + 2 || $(".scene__copy", sc).getBoundingClientRect().bottom > railTop - 6)) { showEl.classList.remove("show--pin"); return; }
      const feat = showcase.map((s) => bySlug[s]);
      const sgn = dirSign();
      const kids = sceneEls.map((s) => [$(".scene__copy", s), $(".scene__media", s)]);
      sceneEls.forEach((s, i) => { if (i) gsap.set(kids[i], { autoAlpha: 0 }); });
      glow.style.setProperty("--c", feat[0].accent);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#show", start: "top top", end: () => "+=" + Math.round(innerHeight * 2.4), pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
          snap: { snapTo: [0, 0.5, 1], directional: false, inertia: false, duration: { min: 0.25, max: 0.7 }, delay: 0.1, ease: "power1.inOut" },
          onUpdate(self) {
            const i = Math.round(self.progress * 2);
            sceneEls.forEach((s, k) => { s.inert = k !== i; });
            railItems.forEach((r, k) => r.classList.toggle("is-active", k === i));
          },
        },
      });
      triggers.show = tl.scrollTrigger;
      for (let k = 0; k < 2; k++) {
        const tt = k + 0.35;
        tl.to(kids[k][0], { autoAlpha: 0, y: -44, duration: 0.3, ease: "power2.in" }, tt)
          .to(kids[k][1], { autoAlpha: 0, x: -70 * sgn, duration: 0.3, ease: "power2.in" }, tt)
          .fromTo(kids[k + 1][0], { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, tt + 0.25)
          .fromTo(kids[k + 1][1], { autoAlpha: 0, x: 90 * sgn }, { autoAlpha: 1, x: 0, duration: 0.34, ease: "power2.out" }, tt + 0.2)
          .to(glow, { "--c": feat[k + 1].accent, duration: 0.5 }, tt);
      }
      const origin = isRtl() ? "100% 50%" : "0 50%";
      railItems.forEach((r, k) => tl.fromTo($("i", r), { scaleX: 0, transformOrigin: origin }, { scaleX: 1, duration: [0.65, 1, 0.35][k] }, [0, 0.65, 1.65][k]));
      sceneEls.forEach((s, k) => (s.inert = k !== 0));
      railItems[0].classList.add("is-active");
      return () => { sceneEls.forEach((s) => (s.inert = false)); railItems.forEach((r) => r.classList.remove("is-active")); };
    });
  }

  /* ------------------------------------------------------------------ motion for the always-on sections */
  function buildMotion() {
    motion && motion.revert();
    motion = gsap.context(() => { // created after the pins so document-order refresh is correct
      if (animated) {
        const steps = $$(".step"), fill = $("#stepsFill");
        gsap.set(steps, { opacity: 0.32, y: 26 });
        gsap.set(fill, { scaleX: 0, transformOrigin: isRtl() ? "100% 50%" : "0 50%" });
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#steps", start: "top 78%", end: "top 28%", scrub: 0.6 } });
        tl.to(fill, { scaleX: 1, duration: 1 }, 0);
        steps.forEach((s, i) => {
          tl.to(s, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", onStart: () => s.classList.add("is-on"), onReverseComplete: () => s.classList.remove("is-on") }, i * 0.26);
        });

        gsap.set($$(".contact__name .m > span"), { yPercent: 105 });
        gsap.set([$(".contact__lead"), $(".contact__text"), $(".contact__actions"), $(".contact__addr")], { opacity: 0, y: 34 });
        gsap.timeline({ scrollTrigger: { trigger: "#contact", start: "top 62%", once: true } })
          .to($(".contact__lead"), { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
          .to([$(".contact__text"), $(".contact__actions"), $(".contact__addr")], { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, "-=0.55")
          .to($$(".contact__name .m > span"), { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, "-=0.5");
        gsap.set($$(".work__intro > *"), { opacity: 0, y: 30 });
        gsap.to($$(".work__intro > *"), { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".work__intro", start: "top 78%", once: true } });
        ScrollTrigger.batch(".reveal", { start: "top 88%", once: true, onEnter: (els) => gsap.from(els, { opacity: 0, y: 44, duration: 0.8, stagger: 0.12, ease: "power3.out" }) });
        gsap.from($$(".more__head > *, .lab__head > *"), { opacity: 0, y: 30, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "#more", start: "top 85%", once: true } });
      } else {
        $$(".step").forEach((s) => s.classList.add("is-on"));
      }
    });
  }

  /* ------------------------------------------------------------------ one-time listeners (delegated, so re-rendering never breaks them) */
  $("#showRail").addEventListener("click", (ev) => {
    const r = ev.target.closest(".rail__item");
    if (!r) return;
    const st = triggers.show;
    if (!st) return;
    const y = st.start + (st.end - st.start) * (railItems.indexOf(r) / 2);
    lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y });
  });

  $("#labChips").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-group]");
    if (!b) return;
    $$(".chip", $("#labChips")).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    $$(".exp").forEach((d) => (d.hidden = b.dataset.group !== "all" && d.dataset.group !== b.dataset.group));
  });

  function openExperiment(id) {
    const d = $$(".exp").find((x) => x.dataset.id === id);
    if (!d) return;
    $('#labChips [data-group="all"]').click();
    d.open = true;
    scrollToEl($("#lab"), { offset: 90 });
    setTimeout(() => $("summary", d).focus({ preventScroll: true }), 700);
  }
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-exp]");
    if (b) openExperiment(b.dataset.exp);
  });

  let copyTimer = 0;
  $("#copyMail").addEventListener("click", async () => {
    const status = $("#copyStatus"), btn = $("#copyMail"), addr = $("#mailAddr").textContent;
    clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText(addr);
      status.textContent = t("contact.copiedMsg");
      btn.textContent = t("contact.copied");
    } catch {
      const r = document.createRange();
      r.selectNodeContents($("#mailAddr"));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      status.textContent = t("contact.selectedMsg");
      btn.textContent = t("contact.selected");
    }
    copyTimer = setTimeout(() => (btn.textContent = t("contact.copy")), 2600);
  });

  /* ------------------------------------------------------------------ build + rebuild on real layout changes */
  function buildAll() {
    buildCaps(); buildShow(); buildMotion();
    ScrollTrigger.sort();
  }
  renderAll();
  buildAll();

  /** Language changed (strings, direction, animation geometry): tear down, re-render, rebuild, refresh. */
  function setLang() {
    capCtx && capCtx.revert(); showCtx && showCtx.revert(); motion && motion.revert();
    renderAll();
    buildAll();
    ScrollTrigger.refresh();
  }

  let lastW = innerWidth, lastH = innerHeight, timer = 0;
  function onResize() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      // ignore mobile toolbar show/hide (height-only change on narrow screens)
      if (innerWidth === lastW && innerWidth < PATH_MIN_W && Math.abs(innerHeight - lastH) < 160) return;
      lastW = innerWidth; lastH = innerHeight;
      const y = scrollY;
      buildCaps();
      buildShow();
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
    }, 220);
  }
  addEventListener("resize", onResize);
  document.fonts && document.fonts.ready.then(() => { buildCaps(); buildShow(); ScrollTrigger.sort(); ScrollTrigger.refresh(); });

  return { triggers, rebuild: buildAll, setLang, mode: () => capState, info: () => capInfo };
}
