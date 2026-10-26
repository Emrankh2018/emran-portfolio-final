import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "./sections.css";
import { initSections } from "./sections.js";
import { initCases } from "./cases.js";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const root = document.documentElement;
const hooks = import.meta.env.DEV || new URLSearchParams(location.search).has("testhooks"); // test hooks are off in production
const animated = root.classList.contains("anim"); // false => reduced motion / ?static: plain stacked layout
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const stage = $("#stage"), hero = $("#home"), about = $("#about");
const portrait = $("#portrait"), portraitImg = $("#portraitImg"), frame = $(".frame", portrait);
const heroCopy = $("#heroCopy"), card = $("#aboutCard"), aboutCopy = $("#aboutCopy");
const glowA = $("#glowA"), glowB = $("#glowB"), nav = $("#nav"), cue = $(".scrollcue");
const intro = $("#intro"), introWord = $("#introWord");
const burger = $("#burger"), menu = $("#menu");

let lenis = null;
let pinST = null;

/* ------------------------------------------------------------ navigation targets */
const secEl = { home: hero, about, capabilities: $("#capabilities"), work: $("#work"), approach: $("#approach"), contact: $("#contact") };
const order = ["home", "about", "capabilities", "work", "approach", "contact"];

function yOf(el) { return el.getBoundingClientRect().top + window.scrollY; }

function targetY(id) {
  if (id === "home") return 0;
  if (id === "about") return animated && pinST ? pinST.end : yOf(about);
  return Math.min(yOf(secEl[id]), document.documentElement.scrollHeight - innerHeight);
}

function scrollToY(y, immediate = false) {
  if (lenis) lenis.scrollTo(y, immediate ? { immediate: true } : { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else window.scrollTo({ top: y });
}

function scrollToEl(el, { offset = 0 } = {}) { scrollToY(yOf(el) - offset); }

function go(id) {
  scrollToY(targetY(id));
  history.replaceState(null, "", "/" + location.search + "#" + id);
}

$$("[data-nav]").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    closeMenu(false);
    go(a.dataset.nav);
  })
);

function setCurrent(id) {
  $$("[data-nav]").forEach((a) => {
    if (a.classList.contains("nav__logo") || a.classList.contains("pill") || a.classList.contains("scrollcue") || a.classList.contains("foot__top") || a.closest(".foot")) return;
    a.dataset.nav === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  });
}

/* active section = last one whose top has passed the viewport midline (works pinned or static) */
function updateCurrent() {
  const mid = innerHeight * 0.5;
  let cur = "home";
  if (animated && pinST) { if (window.scrollY > pinST.end * 0.55) cur = "about"; }
  else if (about.getBoundingClientRect().top < mid) cur = "about";
  for (const id of order.slice(2)) if (secEl[id].getBoundingClientRect().top < mid) cur = id;
  setCurrent(cur);
}
addEventListener("scroll", updateCurrent, { passive: true });

/* ------------------------------------------------------------ mobile menu (focus-trapped dialog) */
function openMenu() {
  menu.hidden = false;
  burger.setAttribute("aria-expanded", "true");
  burger.setAttribute("aria-label", "Close menu");
  lenis && lenis.stop();
  document.body.style.overflow = "hidden";
  $("a", menu).focus();
}
function closeMenu(restoreFocus = true) {
  if (menu.hidden) return;
  menu.hidden = true;
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Open menu");
  lenis && lenis.start();
  document.body.style.overflow = "";
  if (restoreFocus) burger.focus();
}
burger.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu()));
document.addEventListener("keydown", (e) => {
  if (menu.hidden) return;
  if (e.key === "Escape") return closeMenu();
  if (e.key !== "Tab") return;
  const f = [burger, ...$$("a", menu)];
  const i = f.indexOf(document.activeElement);
  if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
});
matchMedia("(min-width: 900px)").addEventListener("change", (m) => m.matches && closeMenu(false));

/* ------------------------------------------------------------ static layout: plain stacked sections */
if (!animated) {
  initSections({ animated: false, lenis: null, scrollToEl });
  updateCurrent();
}

/* ------------------------------------------------------------ animated layout */
if (animated) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  /* initial hidden states (the intro overlay covers all of this) */
  const heroLines = $$(".m > span", heroCopy);
  gsap.set(frame, { clipPath: "inset(0% 0% 100% 0%)" });
  gsap.set(portraitImg, { scale: 1.07, transformOrigin: "50% 40%" });
  gsap.set(heroLines, { yPercent: 115 });
  gsap.set(nav, { autoAlpha: 0 });
  gsap.set(glowA, { opacity: 0 });
  gsap.set(cue, { autoAlpha: 0 });
  gsap.set(aboutCopy.children, { opacity: 0, y: 40 });
  gsap.set(glowB, { opacity: 0 });
  about.inert = true;

  /* ---- scroll transition: hero -> About. One portrait travels into the About card. ---- */
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => "+=" + Math.round(window.innerHeight * 1.3),
      pin: true,
      scrub: 0.7,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const p = self.progress;
        const inAbout = p > 0.55;
        hero.inert = inAbout;
        about.inert = !inAbout;
      },
    },
  });
  pinST = tl.scrollTrigger;

  // layout-based (transform-independent) geometry so refresh/resize stay correct
  const center = (el) => ({ x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 });
  const toCard = {
    x: () => center(card).x - center(portrait).x,
    y: () => center(card).y - center(portrait).y,
    scale: () => card.offsetWidth / portrait.offsetWidth,
  };

  tl.to(heroCopy, { y: -60, opacity: 0, duration: 0.34, ease: "power2.in" }, 0)
    .to(cue, { autoAlpha: 0, duration: 0.1 }, 0)
    // the same framed photograph (same 4:5 box, uniform scale) moves into the About slot: nothing is re-cropped or stretched
    .to(portrait, { x: toCard.x, y: toCard.y, scale: toCard.scale, duration: 0.82, ease: "power2.inOut" }, 0)
    .to(glowA, { opacity: 0, duration: 0.7 }, 0)
    .to(glowB, { opacity: 1, duration: 0.8 }, 0.1)
    .to(aboutCopy.children, { opacity: 1, y: 0, duration: 0.26, stagger: 0.07, ease: "power3.out" }, 0.5)
    .to({}, { duration: 0.12 }); // short hold so the About state settles before the pin releases

  /* ---- intro, then hero entrance ---- */
  // one coordinated reveal: photograph and headline start together, share an ease, and settle together
  const enter = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  enter
    .to(glowA, { opacity: 1, duration: 1.4 }, 0)
    .to(frame, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "expo.out" }, 0)
    .to(portraitImg, { scale: 1, duration: 1.6 }, 0)
    .to(heroLines, { yPercent: 0, duration: 1.05, stagger: 0.08, ease: "expo.out" }, 0.1)
    .to(nav, { autoAlpha: 1, duration: 0.7 }, 0.4)
    .to(cue, { autoAlpha: 1, duration: 0.6 }, 1.0);

  const finishIntro = () => {
    intro.remove();
    root.classList.add("ready");
    ScrollTrigger.refresh();
  };

  const skip = new URLSearchParams(location.search).has("nointro");
  if (skip) {
    intro.remove();
    enter.progress(1);
    root.classList.add("ready");
  } else {
    // Hold the wordmark until the hero photograph and font are ready (max 3 s), so a slow connection never reveals an empty frame.
    const ready = Promise.race([
      Promise.all([
        portraitImg.complete ? Promise.resolve() : new Promise((r) => { portraitImg.onload = portraitImg.onerror = r; }),
        document.fonts ? document.fonts.ready : Promise.resolve(),
      ]),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
    const it = gsap.timeline({ paused: true, onComplete: finishIntro });
    ready.then(() => it.play());
    it.fromTo(introWord, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" })
      .to(introWord, { duration: 0.3 })
      .to(introWord, { opacity: 0, duration: 0.3, ease: "power2.in" })
      .add(() => enter.play(), "-=0.1")
      .to(intro, { autoAlpha: 0, duration: 0.5, ease: "power1.out" }, "-=0.2");
    const speedUp = () => it.timeScale(4);
    addEventListener("pointerdown", speedUp, { once: true });
    addEventListener("keydown", speedUp, { once: true });
  }

  addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());

  const sec = initSections({ animated: true, lenis, scrollToEl });
  lenis.on("scroll", updateCurrent);
  ScrollTrigger.addEventListener("refresh", updateCurrent);
  if (hooks) window.__preview = { st: pinST, tl, lenis, sec, go };
}

/* ------------------------------------------------------------ case studies + deep links */
const cases = initCases({ lenis });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-case]");
  if (b) cases.open(b.dataset.case, b);
});
if (hooks) window.__cases = cases;

const hash = location.hash.replace("#", "");
const startAt = () => {
  const slug = cases.fromHash();
  if (slug) { scrollToY(targetY("work"), true); cases.open(slug, null, { push: false }); }
  else if (secEl[hash] && hash !== "home") go(hash);
};
if (location.hash || cases.fromHash()) setTimeout(startAt, animated && !new URLSearchParams(location.search).has("nointro") ? 3400 : 700);
