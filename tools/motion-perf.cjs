// Frame-timing and pin-stability sampling while scrolling the whole page with the real smooth-scroll path.
// Headless Chromium uses software rendering, so absolute numbers are pessimistic; this detects stalls and jitter, not GPU smoothness.
const { chromium } = require("playwright"); require("./lang-patch.cjs"); const fs = require("fs"), path = require("path");
const base = process.env.BASE || "http://127.0.0.1:4173"; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(); const out = [];
  for (const [W, H] of [[1440, 900], [1280, 800]]) {
    const c = await b.newContext({ viewport: { width: W, height: H } }); const p = await c.newPage();
    await p.goto(base + "/?nointro&testhooks"); await wait(2000);
    const r = await p.evaluate(async () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      const stage = document.getElementById("stage"), capStage = document.getElementById("capStage"), show = document.getElementById("show");
      const frames = [], jit = { stage: 0, cap: 0, show: 0 }, seen = { stage: 0, cap: 0, show: 0 };
      let last = performance.now(), running = true;
      const tick = (t) => {
        frames.push(t - last); last = t;
        const y = scrollY;
        const chk = (el, key, st) => { if (!st) return; if (y > st.start + 2 && y < st.end - 2) { seen[key]++; if (Math.abs(el.getBoundingClientRect().top) > 1.5) jit[key]++; } };
        chk(stage, "stage", window.__preview.st); chk(capStage, "cap", window.__preview.sec.triggers.capabilities); chk(show, "show", window.__preview.sec.triggers.show);
        if (running) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      const seg = 9000; // ms for the full downward pass
      await new Promise((res) => { window.__preview.lenis.scrollTo(total, { duration: seg / 1000, easing: (t) => t, onComplete: res }); });
      await new Promise((r) => setTimeout(r, 1500));
      await new Promise((res) => { window.__preview.lenis.scrollTo(0, { duration: 6, easing: (t) => t, onComplete: res }); });
      running = false;
      const s = frames.slice(2).sort((a, b) => a - b); const q = (x) => s[Math.min(s.length - 1, Math.floor(s.length * x))];
      return { n: s.length, p50: q(0.5), p95: q(0.95), p99: q(0.99), max: s[s.length - 1], over33: s.filter((x) => x > 33.4).length, over100: s.filter((x) => x > 100).length, jit, seen };
    });
    const line = `${W}x${H}: frames ${r.n}, median ${r.p50.toFixed(1)} ms, p95 ${r.p95.toFixed(1)}, p99 ${r.p99.toFixed(1)}, max ${r.max.toFixed(0)}; >33 ms: ${r.over33}, >100 ms: ${r.over100}; pinned-stage drift frames (stage/cap/show): ${r.jit.stage}/${r.jit.cap}/${r.jit.show} of ${r.seen.stage}/${r.seen.cap}/${r.seen.show}`;
    console.log(line); out.push(line); await c.close();
  }
  fs.writeFileSync(path.join(__dirname, "..", "screenshots", "motion-perf.txt"), out.join("\n") + "\n");
  await b.close();
})();
