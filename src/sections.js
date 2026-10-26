import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, showcase, index, experiments, capabilities, approach } from "./data.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const chips = (a) => `<ul class="stack" aria-label="Technology">${a.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;

export function initSections({ animated, lenis, scrollToEl }) {
  const triggers = {};

  /* ------------------------------------------------------------------ Capabilities */
  const cards = $("#capCards");
  cards.innerHTML = capabilities
    .map(
      (c) => `<li class="cap-card"><p class="cap-card__tag">${esc(c.tag)}</p><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
      <p class="cap-card__proof"><span>In practice</span>${c.proof
        .map(([n, ref]) => (ref.startsWith("exp:") ? `<button type="button" data-exp="${esc(ref.slice(4))}">${esc(n)}</button>` : `<button type="button" data-case="${ref}">${esc(n)}</button>`))
        .join("")}</p></li>`
    )
    .join("");

  const track = $("#capTrack"), reveal = $("#capReveal"), headDot = $("#capHeadDot");
  const total = track.getTotalLength();
  const xs = [0.14, 0.39, 0.63, 0.87];
  const tilt = [-3, 2.5, -2, 3];
  const capEls = $$(".cap-card");
  const fracs = [];
  capEls.forEach((el, i) => {
    let lo = 0, hi = total;
    const tx = xs[i] * 1440;
    for (let k = 0; k < 28; k++) { const mid = (lo + hi) / 2; track.getPointAtLength(mid).x < tx ? (lo = mid) : (hi = mid); }
    const pt = track.getPointAtLength(lo);
    const above = i % 2 === 0;
    fracs.push(lo / total);
    el.style.left = (pt.x / 1440) * 100 + "%";
    el.style.top = (pt.y / 600) * 100 + "%";
    gsap.set(el, { xPercent: -50, yPercent: above ? -100 : 0, y: above ? -30 : 30, rotation: tilt[i] });
  });
  const dotAt = (f) => { const p = track.getPointAtLength(total * f); headDot.setAttribute("cx", p.x); headDot.setAttribute("cy", p.y); };

  if (animated) {
    reveal.style.strokeDasharray = total;
    reveal.style.strokeDashoffset = total;
    gsap.set(capEls, { autoAlpha: 0 });
    const prog = { v: 0 };
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "#capabilities", start: "top top", end: () => "+=" + Math.round(innerHeight * 1.15), pin: "#capStage", scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
    });
    triggers.capabilities = tl.scrollTrigger;
    tl.to(reveal, { strokeDashoffset: 0, duration: 1 }, 0).to(prog, { v: 1, duration: 1, onUpdate: () => dotAt(prog.v) }, 0);
    capEls.forEach((el, i) => {
      const above = i % 2 === 0, y = above ? -30 : 30;
      tl.fromTo(el, { autoAlpha: 0, y: y + (above ? -36 : 36), scale: 0.92, rotation: tilt[i] * 2 }, { autoAlpha: 1, y, scale: 1, rotation: tilt[i], duration: 0.16, ease: "power2.out" }, Math.max(0, fracs[i] - 0.07));
    });
    tl.to({}, { duration: 0.14 });
    gsap.set($(".cap__head"), { opacity: 1 });
  } else {
    dotAt(1);
  }

  /* ------------------------------------------------------------------ Work showcase */
  const rail = $("#showRail"), scenes = $("#showScenes");
  const feat = showcase.map((s) => bySlug[s]);
  rail.innerHTML = feat.map((p, i) => `<button type="button" class="rail__item" data-scene="${i}"><span class="rail__bar"><i></i></span><span class="rail__name">${esc(p.name)}</span></button>`).join("");
  scenes.innerHTML = feat
    .map(
      (p, i) => `<article class="scene" data-i="${i}" style="--accent:${p.accent}" aria-labelledby="scene-${p.slug}">
        <div class="scene__copy">
          <p class="eyebrow">${esc(p.category)}</p>
          <h3 class="scene__name" id="scene-${p.slug}">${esc(p.name)}</h3>
          <p class="scene__line">${esc(p.line)}</p>
          <dl class="scene__facts"><div><dt>The problem</dt><dd>${esc(p.problem)}</dd></div><div><dt>My part</dt><dd>${esc(p.role)}</dd></div></dl>
          ${chips(p.stack)}
          <p class="status"><span class="dot" aria-hidden="true"></span>${esc(p.status)}</p>
          <div class="scene__actions">
            <button class="pill pill--solid" type="button" data-case="${p.slug}">Read the case study <span aria-hidden="true">→</span></button>
            ${p.links[0] ? `<a class="pill" href="${p.links[0].url}" target="_blank" rel="noopener">${esc(p.links[0].label)} <span aria-hidden="true">↗</span></a>` : `<span class="scene__local">Local demo · walkthrough in the case study</span>`}
          </div>
        </div>
        <div class="scene__media"><figure class="device"><img src="${p.images[0].src}" alt="${esc(p.images[0].alt)}" loading="${i ? "lazy" : "eager"}" /></figure></div>
      </article>`
    )
    .join("");

  const sceneEls = $$(".scene"), railItems = $$(".rail__item"), glow = $("#showGlow");
  if (animated) {
    const kids = sceneEls.map((s) => [$(".scene__copy", s), $(".scene__media", s)]);
    sceneEls.forEach((s, i) => { if (i) gsap.set(kids[i], { autoAlpha: 0 }); });
    glow.style.setProperty("--c", feat[0].accent);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "#show", start: "top top", end: () => "+=" + Math.round(innerHeight * 2.4), pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true,
        snap: { snapTo: [0, 0.5, 1], directional: false, duration: { min: 0.25, max: 0.7 }, delay: 0.1, ease: "power1.inOut" },
        onUpdate(self) {
          const i = Math.round(self.progress * 2);
          sceneEls.forEach((s, k) => { s.inert = k !== i; });
          railItems.forEach((r, k) => r.classList.toggle("is-active", k === i));
        },
      },
    });
    triggers.show = tl.scrollTrigger;
    for (let k = 0; k < 2; k++) {
      const t = k + 0.35;
      tl.to(kids[k][0], { autoAlpha: 0, y: -44, duration: 0.3, ease: "power2.in" }, t)
        .to(kids[k][1], { autoAlpha: 0, x: -70, duration: 0.3, ease: "power2.in" }, t)
        .fromTo(kids[k + 1][0], { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, t + 0.25)
        .fromTo(kids[k + 1][1], { autoAlpha: 0, x: 90 }, { autoAlpha: 1, x: 0, duration: 0.34, ease: "power2.out" }, t + 0.2)
        .to(glow, { "--c": feat[k + 1].accent, duration: 0.5 }, t);
    }
    railItems.forEach((r, k) => tl.fromTo($("i", r), { scaleX: 0 }, { scaleX: 1, duration: [0.65, 1, 0.35][k] }, [0, 0.65, 1.65][k]));
    sceneEls.forEach((s, k) => (s.inert = k !== 0));
    railItems[0].classList.add("is-active");
    railItems.forEach((r, k) =>
      r.addEventListener("click", () => {
        const st = triggers.show;
        const y = st.start + (st.end - st.start) * (k / 2);
        lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y });
      })
    );
  } else {
    $("#showRail").hidden = true;
  }

  /* ------------------------------------------------------------------ More work */
  $("#moreGrid").innerHTML = index
    .map((s) => bySlug[s])
    .map(
      (p) => `<article class="mcard reveal" style="--accent:${p.accent}">
        <button type="button" class="mcard__img" data-case="${p.slug}" aria-label="Open the ${esc(p.name)} case study"><img src="${p.images[0].src}" alt="" loading="lazy" /></button>
        <div class="mcard__body">
          <p class="eyebrow">${esc(p.category)}</p>
          <h4>${esc(p.name)}</h4>
          <p>${esc(p.line)}</p>
          <p class="status"><span class="dot" aria-hidden="true"></span>${esc(p.status)}</p>
          <div class="mcard__actions"><button class="pill" type="button" data-case="${p.slug}">Case study <span aria-hidden="true">→</span></button><a class="mcard__link" href="${p.links[0].url}" target="_blank" rel="noopener">${esc(p.links[0].label)} <span aria-hidden="true">↗</span></a></div>
        </div>
      </article>`
    )
    .join("");

  /* ------------------------------------------------------------------ Experiments (filter + expandable) */
  const groups = [["all", "All"], ["academic", "Academic"], ["prototype", "Prototypes"], ["tools", "Tools"]];
  const chipBox = $("#labChips");
  chipBox.innerHTML = groups.map(([k, l]) => `<button type="button" class="chip" data-group="${k}" aria-pressed="${k === "all"}">${l}</button>`).join("");
  $("#labList").innerHTML = experiments
    .map(
      (e) => `<details class="exp" data-group="${e.group}"><summary><span class="exp__name">${esc(e.name)}</span><span class="exp__label">${esc(e.label)}</span><span class="exp__status">${esc(e.status)}</span><span class="exp__plus" aria-hidden="true"></span></summary>
      <div class="exp__body"><p>${esc(e.text)}</p>${chips(e.stack)}</div></details>`
    )
    .join("");
  chipBox.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-group]");
    if (!b) return;
    $$(".chip", chipBox).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    $$(".exp").forEach((d) => (d.hidden = b.dataset.group !== "all" && d.dataset.group !== b.dataset.group));
  });
  function openExperiment(name) {
    const d = $$(".exp").find((x) => $(".exp__name", x).textContent === name);
    if (!d) return;
    chipBox.querySelector('[data-group="all"]').click();
    d.open = true;
    scrollToEl($("#lab"), { offset: 90 });
    setTimeout(() => $("summary", d).focus({ preventScroll: true }), 600);
  }
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-exp]");
    if (b) openExperiment(b.dataset.exp);
  });

  /* ------------------------------------------------------------------ Approach */
  $("#stepsList").innerHTML = approach
    .map(
      (s, i) => `<li class="step"><span class="step__node" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
      <p class="step__practice"><span>In practice</span>${esc(s.practice)}</p><button class="step__link" type="button" data-case="${s.slug}">See the ${esc(bySlug[s.slug].name)} case study <span aria-hidden="true">→</span></button></li>`
    )
    .join("");
  if (animated) {
    const steps = $$(".step"), fill = $("#stepsFill");
    gsap.set(steps, { opacity: 0.32, y: 26 });
    gsap.set(fill, { scaleX: 0, transformOrigin: "0 50%" });
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#steps", start: "top 78%", end: "top 28%", scrub: 0.6 } });
    tl.to(fill, { scaleX: 1, duration: 1 }, 0);
    steps.forEach((s, i) => {
      tl.to(s, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out", onStart: () => s.classList.add("is-on"), onReverseComplete: () => s.classList.remove("is-on") }, i * 0.26);
    });
  } else $$(".step").forEach((s) => s.classList.add("is-on"));

  /* ------------------------------------------------------------------ Contact */
  const addr = $("#mailAddr").textContent;
  $("#copyMail").addEventListener("click", async () => {
    const status = $("#copyStatus"), btn = $("#copyMail");
    try {
      await navigator.clipboard.writeText(addr);
      status.textContent = "Email address copied.";
      btn.textContent = "Copied ✓";
    } catch {
      const r = document.createRange();
      r.selectNodeContents($("#mailAddr"));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      status.textContent = "Address selected. Press Ctrl+C to copy.";
      btn.textContent = "Selected: press Ctrl+C";
    }
    setTimeout(() => (btn.textContent = "Copy email address"), 2400);
  });

  if (animated) {
    gsap.set($$(".contact__name .m > span"), { yPercent: 105 });
    gsap.set([$(".contact__lead"), $(".contact__text"), $(".contact__actions"), $(".contact__addr")], { opacity: 0, y: 34 });
    gsap.timeline({ scrollTrigger: { trigger: "#contact", start: "top 62%", once: true } })
      .to($(".contact__lead"), { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
      .to([$(".contact__text"), $(".contact__actions"), $(".contact__addr")], { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, "-=0.55")
      .to($$(".contact__name .m > span"), { yPercent: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }, "-=0.5");
    gsap.set([$(".work__intro > *"), ...$$(".work__intro > *")], { opacity: 0, y: 30 });
    gsap.to($$(".work__intro > *"), { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".work__intro", start: "top 78%", once: true } });
    ScrollTrigger.batch(".reveal", { start: "top 88%", once: true, onEnter: (els) => gsap.from(els, { opacity: 0, y: 44, duration: 0.8, stagger: 0.12, ease: "power3.out" }) });
    gsap.set(".reveal", { opacity: 1 });
    gsap.from($$(".more__head > *, .lab__head > *"), { opacity: 0, y: 30, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "#more", start: "top 85%", once: true } });
  }

  return { triggers };
}
