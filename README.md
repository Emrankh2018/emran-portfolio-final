# Emran Khammash portfolio: release candidate (not deployed)

English desktop and mobile candidate of the redesigned portfolio. The original (`C:\Users\welcome\Desktop\myportfolio`) is read-only reference and untouched. Arabic is not implemented in this candidate; see `DEPLOY.md` and `AUDIT-LEDGER.md`.

## Run it
```
cd E:\AI-HQ\Projects\emran-portfolio-redesign
npm ci                          # locked dependencies: gsap, lenis, vite
npm run dev                     # http://127.0.0.1:5188/   (development server)
npm run build && npm run preview   # http://127.0.0.1:4173/  (production build, what would be deployed)
```
`/?nointro` skips the intro, `/?static` shows the reduced-motion layout, `/?testhooks` exposes `window.__preview` and `window.__cases` for the test scripts (off by default in production). Case studies: `/work/top-vision`, `/work/pop-shelf`, `/work/sahra`, `/work/knightlight`, `/work/agentcheck`, `/work/datasentry`.

## Layout
`index.html` (markup, metadata) · `src/main.js` (intro, hero, About transition, navigation, routing) · `src/sections.js` (capabilities, work, approach, contact motion and layout modes) · `src/cases.js` (case-study dialog and routes) · `src/data.js` (all project/experiment/capability copy) · `src/style.css`, `src/sections.css` · `public/` (images, font, favicon, social card, walkthrough video) · `wrangler.jsonc`, `DEPLOY.md` (deployment candidate) · `AUDIT-LEDGER.md` (findings, fixes, verification) · `tools/` (checks and capture scripts).

## Checks (need a server; set `BASE` for the production preview)
```
set BASE=http://127.0.0.1:4173
node tools/verify-desktop.cjs      node tools/verify-mobile-a11y.cjs
node tools/regress-caps.cjs        node tools/regress-scenes.cjs
node tools/verify-resize.cjs       node tools/verify-reduced.cjs
node tools/verify-load.cjs         node tools/capture.cjs %BASE%
node tools/motion-perf.cjs         node tools/tour2.cjs 1440 900 desktop %BASE%
```
(Run with `NODE_PATH` pointing at the global Playwright install: `$(npm root -g)`.)

## Source rules
Project facts come from the original `src/projects.ts` and `docs/PROJECT-EVIDENCE.md`, the POP Shelf public README, Knightlight's progress/audit notes plus a read-only look at its live app, and the 26 Oct 2026 brief. Prototype, local, academic and in-development labels are part of the content; do not remove them to strengthen copy.
