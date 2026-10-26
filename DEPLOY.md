# Deployment candidate: Emran Khammash portfolio

Status: **prepared, not deployed.** Nothing here has been published, pushed or pointed at DNS. Each command below needs the owner's explicit go-ahead.

## Target (read from the original project's `docs/MAINTENANCE.md` and `wrangler.jsonc`, not assumed)
- Host: Cloudflare Workers with static assets, Free plan, no database, no paid API, no domain purchase.
- Worker name: `emran-portfolio`. Public origin: `https://emran-portfolio.omrankhammash.workers.dev/` (the historical live site; HTTP 200 on 26 Oct 2026).
- `wrangler.jsonc` in this folder: `name emran-portfolio`, `assets.directory ./dist`, `not_found_handling single-page-application`, `workers_dev true`.
- `account_id` is copied from the original `wrangler.jsonc`. It identifies the account (it is not a credential); confirm it is the intended account before deploying. No tokens or secrets are in this repository.
- **Deploying under this name replaces the current live site.**

## Routing and public-link compatibility
| Old URL | In this build |
|---|---|
| `/` | Home |
| `/work/top-vision`, `/work/sahra`, `/work/agentcheck`, `/work/datasentry` (the original case-study routes) | Same paths open the matching case study over the page (single-page fallback serves `index.html`) |
| `/work/pop-shelf`, `/work/knightlight` | New case studies |
| `#work`, `#approach`, `#about`, `#contact` | All resolve |
| `?lang=ar` and `/work/<slug>?lang=ar` | **Not supported: they show the English page.** See "Language decision" |
| Unknown `/work/<x>` | Serves Home (HTTP 200), no case study opens |

## Language decision (open launch blocker)
The live site is bilingual (English and Arabic with right-to-left layout). This candidate is **English only**. All new sections (capabilities, approach, experiments, contact, interface strings) have no Arabic text, and the pinned scenes have not been built or tested right-to-left. No language control exists in the candidate, so nothing is broken or fake, but deploying it to the live address would remove Arabic from the public site. Options:
1. Accept English-only for launch and add Arabic later (the original Arabic copy for hero, About and the four original case studies is in the original `src/copy.ts` and `src/projects.ts`).
2. Complete and verify Arabic/RTL first (needs new Arabic copy for every new section, owner review, and RTL testing of the path, pinned scenes and dialog).
3. Stage the English candidate on a separate address and keep the bilingual site live until Arabic is done (command below).

## Commands (run from `E:\AI-HQ\Projects\emran-portfolio-redesign`)
```powershell
npm ci                       # install exactly the locked dependencies (gsap, lenis, vite)
npm run deploy:check         # production build + `wrangler deploy --dry-run` (reads dist, uploads nothing)
npx wrangler@4.151.2 login   # only if signed out; opens the browser sign-in, no tokens pasted anywhere
```
Staging on a separate free address (leaves the live site untouched; its canonical/social tags still name the main origin):
```powershell
npm run build
npx wrangler@4.151.2 deploy --name emran-portfolio-v2
```
Final publication (replaces the live site; **needs authorization**):
```powershell
npm run deploy               # = build + npx wrangler@4.151.2 deploy
```
A dry run was already executed with the same Wrangler version (4.151.2) against this configuration: it read 28 asset files from `dist` and exited without uploading.

## What goes into `dist` (2.0 MB, 28 files)
Built HTML/CSS/JS (168 kB JS, 63 kB gzip), Outfit font and its licence, the framed portrait (two sizes), project screenshots and logos, `social.jpg` (1200×630), `favicon.svg`, `robots.txt`, and `work/popshelf-demo.mp4` (785 KB, loaded only when someone opens the POP Shelf walkthrough tab). Not included: sources, tools, screenshots, recordings, notes, `.env`, databases, logs. Production build contains no `localhost`, `127.0.0.1` or preview wording (searched), and test hooks (`window.__preview`, `window.__cases`) are off unless `?testhooks` is added.

## Rollback
1. Source checkpoints: this repository has local commits (`git log`); the release candidate is tagged `release-candidate-1`. Original site source: `C:\Users\welcome\Desktop\myportfolio` at commit `204be16` (clean working tree on 26 Oct 2026).
2. Before deploying, record the live version: `npx wrangler@4.151.2 deployments list --name emran-portfolio` and note the current version id.
3. Fast rollback: `npx wrangler@4.151.2 rollback <previous-version-id> --name emran-portfolio` (or Cloudflare dashboard → Workers → emran-portfolio → Deployments → roll back).
4. Source rollback: from the original project run `npm ci && npm run deploy` at commit `204be16` (redeploys the bilingual site).
5. After either, recheck `/`, `/work/sahra`, and both languages.

## After deploying (read-only checks)
Open `/`, `/work/sahra` (deep link and refresh), the Top Vision / Sahra / Knightlight / GitHub links, `/social.jpg`, then paste the home URL into a link-preview tool to confirm the social card.
