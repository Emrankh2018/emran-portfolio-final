# Emran Khammash portfolio

The [live portfolio](https://emran-portfolio.omrankhammash.workers.dev/) supports English and Arabic (RTL) on desktop and mobile. The original (`C:\Users\welcome\Desktop\myportfolio`) is a historical reference. See `AUDIT-LEDGER.md` (findings and verification), `DEPLOY.md` (target, commands, rollback) and `ARABIC-COPY-REVIEW.md` (Arabic copy for native review).

## Run it
```
cd E:\AI-HQ\Projects\emran-portfolio-redesign
npm ci                          # locked dependencies: gsap, lenis, vite
npm run dev                     # http://127.0.0.1:5188/   (development server)
npm run build && npm run preview   # http://127.0.0.1:4173/  (production build, what would be deployed)
```
`/?lang=ar` is the Arabic site. The header switch changes language and updates the URL; `/work/<slug>?lang=ar` works too. `/?nointro` skips the intro, `/?static` shows the reduced-motion layout, `/?testhooks` exposes `window.__preview`, `window.__cases` and `window.__i18n` for the test scripts (off by default in production). Case studies: `/work/forsa`, `/work/top-vision`, `/work/pop-shelf`, `/work/sahra`, `/work/knightlight`, `/work/agentcheck`, `/work/datasentry`.

## Layout
`index.html` (markup, `data-i18n*` attributes, metadata) · `src/main.js` (intro, hero, About transition, navigation, routing, language switching) · `src/i18n.js` (language state, interface strings, head metadata) · `src/sections.js` (capabilities, work, approach, contact: layout modes and motion, re-rendered per language) · `src/cases.js` (case-study dialog and routes) · `src/data.js` (all project, experiment and capability copy as `T(en, ar)` pairs) · `src/style.css`, `src/sections.css`, `src/rtl.css` (Arabic typography and RTL overrides) · `public/` (images, fonts incl. the Arabic subset, favicon, social card, walkthrough video) · `wrangler.jsonc`, `DEPLOY.md` · `tools/` (checks and capture scripts).

## Checks (need a server; set `BASE` for the production preview)
```
set BASE=http://127.0.0.1:4173
node tools/verify-desktop.cjs      node tools/verify-mobile-a11y.cjs
node tools/regress-caps.cjs        node tools/regress-scenes.cjs
node tools/verify-resize.cjs       node tools/verify-reduced.cjs
node tools/verify-load.cjs         node tools/capture.cjs %BASE%
node tools/verify-i18n.cjs         node tools/motion-perf.cjs
node tools/tour2.cjs 1440 900 desktop %BASE%
```
Set `LANG_AR=1` to run `regress-caps`, `regress-scenes`, `verify-resize`, `verify-reduced`, `tour2`, `shots-i18n` and `record-walkthrough` against the Arabic site (`lang-patch.cjs` appends `?lang=ar` to every page load). Run the scripts with `NODE_PATH` pointing at the global Playwright install: `$(npm root -g)`. Regenerate the Arabic review file with `node tools/make-arabic-review.mjs`; the Arabic font subset comes from `tools/subset-arabic-font.py`.

## Source rules
Project facts come from the original `src/projects.ts` and `docs/PROJECT-EVIDENCE.md`, the POP Shelf public README, Knightlight's progress/audit notes plus a read-only look at its live app, and the 26 Oct 2026 brief. Prototype, local, academic and in-development labels are part of the content (in both languages); do not remove them to strengthen copy. In `data.js`, `T(en, ar, 1)` marks Arabic reused verbatim from the original approved copy; unflagged Arabic is new and awaits native review.

Forsa's case study uses Phase 1 platform screenshots showing sample data. The award section links to Al Arab's coverage of the Volunteer Hackathon results.
