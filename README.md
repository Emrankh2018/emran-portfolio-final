# Emran portfolio redesign: complete desktop candidate (local preview only)

Not deployed, not published. The original portfolio (`C:\Users\welcome\Desktop\myportfolio`) is read-only reference and untouched.

## View it
```
cd E:\AI-HQ\Projects\emran-portfolio-redesign
npm install        # first time only (gsap, lenis, vite)
npm run dev        # http://127.0.0.1:5188/
```
- `/` full intro, `/?nointro` skip intro, `/?static` reduced-motion layout (no pins, no scrub).
- Deep links: `/#about`, `/#work`, `/#approach`, `/#contact`, and `/#/work/<slug>` for a case study (top-vision, pop-shelf, sahra, knightlight, agentcheck, datasentry).
- Production check: `npm run build && npm run preview`.

## Structure
| Section | What it is | Files |
|---|---|---|
| Intro, hero, About | Approved framed-photograph opening; one portrait travels into About | `src/main.js`, `src/style.css` |
| Capabilities | Four glowing cards revealed along a dotted path (pinned, scrubbed) | `src/sections.js`, `src/data.js` |
| Work | Pinned 3-scene showcase (Top Vision, POP Shelf, Sahra) with snap and rail; "More selected work" (Knightlight, AgentCheck, DataSentry); filterable experiments | `src/sections.js` |
| Case studies | `<dialog>` with hash routes, image/video tabs, prev/next, focus return | `src/cases.js` |
| Approach | Four connected steps on a dotted line that fills with scroll | `src/sections.js` |
| Contact + footer | Oversized name, `mailto`, copy-address, GitHub, back to top | `index.html`, `src/sections.css` |

All content lives in `src/data.js`. Sources: original `src/projects.ts` and `docs/PROJECT-EVIDENCE.md`, the POP Shelf public README, Knightlight PROGRESS/AUDIT_REPORT (2026-10-19), and the 2026-10-26 brief.

## Content guardrails applied
- Top Vision: dated delivery evidence only; payment and sign-in not claimed. POP Shelf: local demo, no public link (walkthrough video included). Sahra: refinement ongoing, no accuracy claim. Knightlight: "in development", audit noted. AgentCheck: v0.1.0, fictional examples. DataSentry: release verification pending.
- Experiments: VetEase credited to Emran Khammash and Omar Anouti (academic). WhatsApp agent and Document Explainer labelled prototypes with scaffolds. Build Checkpoint and the spreadsheet dashboard labelled tools/experiments.
- Held (not enough confirmed source): Pixel Cat, Spidey Pomodoro, a Rabt studio mention.

## Checks (dev server running)
- `NODE_PATH="$(npm root -g)" node tools/verify-desktop.cjs`: navigation, active states, six case studies, deep link, back button, filters, contact, images (1440×900 and 1280×800).
- `tools/capture.cjs` is the older opening/mobile/reduced-motion suite. `tools/tour.cjs`, `tools/shots*.cjs`, `tools/record-walkthrough.cjs` make screenshots and the recording.

## Not done
Mobile refinement (basic stacking only, not QA'd), the Arabic version of the redesign, talking video and sound.
