// Generates ARABIC-COPY-REVIEW.md: every Arabic string, flagged as reused-from-original (approved) or newly drafted (needs the owner's review).
// Run: node tools/make-arabic-review.mjs
import { writeFileSync } from "node:fs";
import { UI } from "../src/i18n.js";
import { projects, experiments, capabilities, approach } from "../src/data.js";

const rows = [];
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
const add = (area, key, v) => { if (v && typeof v === "object" && "en" in v) rows.push({ area, key, en: strip(v.en), ar: strip(v.ar), o: !!v.o }); };

for (const [k, v] of Object.entries(UI)) { if (!k.startsWith("meta.") && k !== "lang.target") add("Interface", k, v); else if (k.startsWith("meta.")) add("Metadata", k, v); }
for (const p of projects) {
  for (const f of ["name", "category", "line", "badge", "status", "problem", "role", "solution", "decision", "result"]) add(`Project: ${p.slug}`, f, p[f]);
  p.links.forEach((l, i) => add(`Project: ${p.slug}`, `link ${i + 1}`, l.label));
  p.images.forEach((im, i) => { if (typeof im.label === "object") add(`Project: ${p.slug}`, `visual ${i + 1} tab`, im.label); add(`Project: ${p.slug}`, `visual ${i + 1} alt text`, im.alt); });
}
for (const e of experiments) { for (const f of ["name", "label", "status", "text"]) add(`Experiment: ${e.id}`, f, e[f]); e.stack.forEach((s, i) => add(`Experiment: ${e.id}`, `stack ${i + 1}`, s)); }
capabilities.forEach((c, i) => { for (const f of ["tag", "title", "text"]) add(`Capability ${i + 1}`, f, c[f]); c.proof.forEach((p, j) => add(`Capability ${i + 1}`, `chip ${j + 1}`, p[2])); });
approach.forEach((s, i) => { for (const f of ["title", "text", "practice"]) add(`Approach step ${i + 1}`, f, s[f]); });

const fresh = rows.filter((r) => !r.o && r.en !== r.ar), orig = rows.filter((r) => r.o), same = rows.filter((r) => !r.o && r.en === r.ar);
const md = (s) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");
let out = `# Arabic copy for review\n\nGenerated from \`src/i18n.js\` and \`src/data.js\` (run \`node tools/make-arabic-review.mjs\` to refresh). Arabic is written to be natural professional prose, not word-for-word; it was drafted by Claude and **has not been reviewed by a native Arabic speaker**. Please read the new drafts in Part A. Edit them in \`src/data.js\` / \`src/i18n.js\` (the second string of each \`T(en, ar)\` pair) or send corrections.\n\n- **Part A: newly drafted, needs your review:** ${fresh.length} strings.\n- **Part B: reused verbatim from the original portfolio's approved Arabic** (\`src/copy.ts\`, \`src/projects.ts\`): ${orig.length} strings.\n- Names identical in both languages (brand and technology names) are not listed: ${same.length}.\n\n## Decisions worth checking\n- Project names follow the original site: توب فيجن (Top Vision) and سهرة (Sahra) in Arabic; POP Shelf, Knightlight, AgentCheck, DataSentry, VetEase and Build Checkpoint stay Latin.\n- "Omar Anouti" is left in Latin script inside Arabic sentences because I did not want to guess the Arabic spelling of the name. Please supply it if you want it in Arabic.\n- Technology names, the email address, URLs, "GitHub", "Lichess", "CC0", "PGN" stay Latin. Dates use Latin digits as in the original ("18 أكتوبر 2026").\n- Where the English was newly written after the original portfolio (status lines, capabilities, experiments, contact lead, Knightlight and POP Shelf case studies), the Arabic is new. Where meaning matched the original, the approved Arabic was reused.\n- 26 Oct 2026 independent audit corrections (\`bilingual-release-audit-2026-10-26.md\`) are applied: every string changed in that pass is now listed in Part A (new draft, still awaiting native review) and no longer carries the reused-verbatim marker. Replacement wording is editorial and not yet owner-approved final copy.
- Factual limits are carried over unchanged: demo / local / not deployed / prototype / in development / academic labels and the Top Vision, Sahra, Knightlight, DataSentry and VetEase caveats.\n\n## Part A: new drafts\n\n| Area | Key | English | Arabic |\n|---|---|---|---|\n`;
for (const r of fresh) out += `| ${md(r.area)} | ${md(r.key)} | ${md(r.en)} | ${md(r.ar)} |\n`;
out += `\n## Part B: reused from the original (already approved)\n\n| Area | Key | Arabic |\n|---|---|---|\n`;
for (const r of orig) out += `| ${md(r.area)} | ${md(r.key)} | ${md(r.ar)} |\n`;
writeFileSync(new URL("../ARABIC-COPY-REVIEW.md", import.meta.url), out);
console.log({ fresh: fresh.length, orig: orig.length, same: same.length });
