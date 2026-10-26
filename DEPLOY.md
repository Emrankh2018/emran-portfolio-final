# Deployment candidate: Emran Khammash portfolio

Status: **deployed 2026-10-27** to worker `emran-portfolio` (version `7ce1f1a9-108e-4ab6-a403-7d40a1158165`, replacing `7915f07c-04eb-4317-8cf3-1571cf49258e`). Source: private repo `Emrankh2018/emran-portfolio-final`. Native Arabic read still pending. Rollback: see below.

## Target (verified read-only on 26 Oct 2026, nothing written)
- Host: Cloudflare Workers with static assets, Free plan, no database, no paid API, no domain purchase.
- Worker `emran-portfolio` on the account whose ID is in `wrangler.jsonc` (`ce4cd8f4f43232d4b18dcd07b56eeaf1`). Re-confirmed read-only on 26 Oct 2026 after the bilingual correction pass: `wrangler whoami` (4.151.2) listed one account with exactly this ID. Public origin `https://emran-portfolio.omrankhammash.workers.dev/` (HTTP 200 on `/` and `/work/sahra`).
- How it was checked, with Wrangler 4.151.2 and the existing OAuth login only: `wrangler whoami` lists exactly one account, ID `ce4cd8f4…eaf1` (the full 32-character ID is the one in `wrangler.jsonc`; an earlier revision of this note printed a wrong suffix `…49f9f`, a typo, not a different account), equal to the config; `wrangler deployments list --name emran-portfolio` and `versions list` show the live worker's single deployment, created 2026-10-19T22:58:35Z by the owner's Cloudflare login, version **`7915f07c-04eb-4317-8cf3-1571cf49258e`**; `wrangler deployments list --name emran-portfolio-v2` returns "This Worker does not exist on your account" (code 10007), and `emran-portfolio-v2.omrankhammash.workers.dev` returns 404, so that staging name is free. A `wrangler deploy --dry-run` against the final `dist` read 30 entries (26 files in 4 folders) and uploaded nothing.
- `wrangler.jsonc`: `name emran-portfolio`, `assets.directory ./dist`, `not_found_handling single-page-application`, `workers_dev true`. No tokens or secrets are in the repository. The OAuth token on this machine has write scopes; it was used only for the read-only calls above.
- **Deploying under this name replaces the current live (bilingual, original) site.**

## Routing and public-link compatibility
| Old URL | In this build |
|---|---|
| `/` | Home |
| `/work/top-vision`, `/work/sahra`, `/work/agentcheck`, `/work/datasentry` (the original case-study routes) | Same paths open the matching case study over the page (single-page fallback serves `index.html`) |
| `/work/pop-shelf`, `/work/knightlight` | New case studies |
| `#work`, `#approach`, `#about`, `#contact` | All resolve |
| `?lang=ar` and `/work/<slug>?lang=ar` | Supported: open in Arabic (RTL), including refresh and Back/Forward |
| Unknown `/work/<x>` | Serves Home (HTTP 200), no case study opens |

## Languages
The candidate is now bilingual (English and Arabic/RTL) with a header and mobile-menu language switch. Language lives in the URL (`?lang=ar`), as on the original site, so existing Arabic links keep working. Notes:
- Arabic copy was drafted by Claude. 146 strings are new drafts (including 7 that were reused originals and were corrected in the 26 Oct audit pass) and 73 are reused verbatim from the original approved Arabic; **please have a native speaker read `ARABIC-COPY-REVIEW.md` before publishing.**
- Link-preview and search bots that do not run JavaScript see the English title/description on `?lang=ar` URLs, because static hosting serves one HTML file (`hreflang` alternates are present and follow the open page, including each case study). A tiny edge Worker could rewrite the head per language; it is not included to avoid adding a backend.
- The social card image is English-only.
- Cost: English visitors download no Arabic font; Arabic visitors fetch one 180 KB same-origin WOFF2.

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
A dry run was already executed with the same Wrangler version (4.151.2) against this configuration: it read 26 files from `dist` and exited without uploading.

## What goes into `dist` (≈2.2 MB, 26 files)
Built HTML/CSS/JS (≈200 kB JS, ≈74 kB gzip, includes both languages), Outfit font and the Arabic subset font with their licences, the framed portrait (two sizes), project screenshots and logos, `social.jpg` (1200×630), `favicon.svg`, `robots.txt`, and `work/popshelf-demo.mp4` (785 KB, loaded only when someone opens the POP Shelf walkthrough tab). Not included: sources, tools, screenshots, recordings, notes, `.env`, databases, logs. Production build contains no `localhost`, `127.0.0.1` or preview wording (searched), and test hooks (`window.__preview`, `window.__cases`) are off unless `?testhooks` is added.

## Rollback
1. Source checkpoints: this repository has local commits (`git log`); the release candidate is tagged `release-candidate-1`. Original site source: `C:\Users\welcome\Desktop\myportfolio` at commit `204be16` (clean working tree on 26 Oct 2026).
2. The live version before any deployment is already recorded: `7915f07c-04eb-4317-8cf3-1571cf49258e` (2026-10-19). Re-run `npx wrangler@4.151.2 deployments list --name emran-portfolio` right before deploying in case it changed.
3. Fast rollback: `npx wrangler@4.151.2 rollback 7915f07c-04eb-4317-8cf3-1571cf49258e --name emran-portfolio` (or Cloudflare dashboard → Workers → emran-portfolio → Deployments → roll back).
4. Source rollback: from the original project run `npm ci && npm run deploy` at commit `204be16` (redeploys the bilingual site).
5. After either, recheck `/`, `/work/sahra`, and both languages.

## After deploying (read-only checks)
Open `/`, `/?lang=ar`, `/work/sahra` and `/work/sahra?lang=ar` (deep link and refresh), the language switch, the Top Vision / Sahra / Knightlight / GitHub links, `/social.jpg`, then paste the home URL into a link-preview tool to confirm the social card.
