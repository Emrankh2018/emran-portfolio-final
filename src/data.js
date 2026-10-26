// Content for Work. Sources: original portfolio src/projects.ts and docs/PROJECT-EVIDENCE.md (dated evidence, not fresh audits),
// POP Shelf public README, Knightlight PROGRESS/AUDIT_REPORT (2026-10-19), and the 2026-10-26 continuation brief.

export const EMAIL = "emrankhammash@gmail.com";
export const GITHUB = "https://github.com/Emrankh2018";

export const projects = [
  {
    slug: "top-vision",
    name: "Top Vision",
    kind: "client",
    category: "Client work · Commerce",
    line: "A bilingual storefront, with the operational thinking behind it.",
    badge: "Live client website · Arabic and English",
    status: "Client website · delivery recorded in the 18 October 2026 handoff",
    stack: ["React", "TypeScript", "TanStack Start", "PostgreSQL", "Docker"],
    logo: "/work/topvision-logo.png",
    accent: "#c99a5b",
    images: [
      { src: "/work/topvision-en.webp", label: "English", alt: "Top Vision storefront, English version" },
      { src: "/work/topvision-ar.webp", label: "العربية", alt: "Top Vision storefront, Arabic right-to-left version" },
    ],
    problem:
      "A Qatar beauty business needed an Arabic and English shopping experience, practical administration, and a dependable path for its data.",
    role: "Storefront and administration development, commerce integrations, and database migration and recovery work.",
    solution:
      "Built catalog, cart, checkout and guest-order flows alongside administration tools. Prepared the move to a VPS PostgreSQL database with verification and recovery documentation.",
    decision:
      "Treat the database switch as an operational change: reconcile data, establish one writing authority, and verify recovery before closing the handoff.",
    result:
      "The 18 October 2026 handoff records website acceptance and a completed VPS cutover. Payment and sign-in flows were not retested for this portfolio, and the WhatsApp assistant is separate work.",
    links: [{ label: "Visit the client website", url: "https://topvisionqa.com/" }],
  },
  {
    slug: "pop-shelf",
    name: "POP Shelf",
    kind: "product",
    category: "Personal project · Interactive commerce demo",
    line: "A shop that behaves like a display shelf.",
    badge: "Interactive demo · runs locally",
    status: "Local full-stack demo · not deployed · no payments taken",
    stack: ["React", "TypeScript", "Vite", "Tailwind", "GSAP", "Three.js", "Hono", "SQLite", "Zod"],
    accent: "#ff6b3d",
    images: [
      { src: "/work/popshelf-hero.webp", label: "Hero shelf", alt: "POP Shelf hero with six designer-toy figures on one shelf" },
      { src: "/work/popshelf-shop.webp", label: "Shop", alt: "POP Shelf shop page listing the figures" },
      { src: "/work/popshelf-product.webp", label: "3D product", alt: "POP Shelf product page with a live 3D figure and turn buttons" },
      { src: "/work/popshelf-box.webp", label: "Box (cart)", alt: "POP Shelf cart drawer showing a figure, subtotal and checkout" },
    ],
    video: { src: "/work/popshelf-demo.mp4", poster: "/work/popshelf-hero.webp", label: "40-second walkthrough: hero, menu, colour wipe, 3D viewer, box and demo checkout" },
    problem:
      "Product pages are usually flat grids of cards. POP Shelf explores a small shop where the interface behaves like a display shelf: every figure owns a colour, and navigation, product pages and the cart all happen on the same shelf line.",
    role: "Designed and built the whole stack: the React client and motion, the 3D viewer, the API and database, and the test suites.",
    solution:
      "Six original designer-toy figures, a shelf hero, a pinned shelf walk, colour-wipe navigation, a live draggable 3D product viewer with an image fallback, a server-held cart, a transactional demo checkout and admin tools for price, stock and orders.",
    decision:
      "The server prices everything. The browser sends only figure slugs and quantities, money is integer cents, and checkout re-reads prices and decrements stock in one transaction, with an idempotency key so a double submit becomes one order.",
    result:
      "A working local demo with a recorded walkthrough, plus 79 API and unit tests and 33 browser journeys documented in its README. No payment is taken, nothing ships, and it is not deployed, so there is no public link.",
    links: [],
  },
  {
    slug: "sahra",
    name: "Sahra",
    kind: "product",
    category: "Personal product · Recommendations",
    line: "Less searching. A more considered shortlist for movie night.",
    badge: "Public preview · recommendations still being refined",
    status: "Public preview live · newer local recommendation engine still being refined",
    stack: ["React", "TypeScript", "Vite", "Cloudflare Workers", "TMDB"],
    logo: "/work/sahra-logo.svg",
    accent: "#b4324a",
    images: [
      { src: "/work/sahra-en.webp", label: "English", alt: "Sahra landing page, English version" },
      { src: "/work/sahra-ar.webp", label: "العربية", alt: "Sahra landing page, Arabic right-to-left version" },
    ],
    problem:
      "Choosing a film often means endless browsing. Some viewers start with a mood; others already know their genres and constraints.",
    role: "Product design, bilingual interface development, catalog integration, recommendation rules and validation.",
    solution:
      "Created Arabic and English journeys for mood discovery and explicit genre filters, with a small shortlist shaped by runtime, viewing company and catalog metadata.",
    decision:
      "Separate eligibility from ranking. Keep a shorter list when the evidence is weak, and make mood rules explicit enough to test.",
    result:
      "The interface and recommendation rules are implemented. A newer local recommendation engine is still being refined, and its mood-fit validation has not yet reached its own target, so no accuracy figure is claimed.",
    links: [{ label: "Open the public preview", url: "https://movie-night-engine-beta.pages.dev/" }],
  },
  {
    slug: "knightlight",
    name: "Knightlight",
    kind: "product",
    category: "Personal product · Chess learning",
    line: "Chess practice that suits a beginner and a classroom.",
    badge: "In development · live app available",
    status: "In development · live app available · courses still being reviewed",
    stack: ["React", "TypeScript", "Vite", "chess.js", "react-chessboard", "Zustand"],
    accent: "#e8a33d",
    images: [{ src: "/work/knightlight.webp", label: "Home", alt: "Knightlight home screen with level, streak and review cards" }],
    problem:
      "Beginners need regular, structured practice, and teachers need something they can use in a lesson without setting up accounts for every student.",
    role: "Product direction, React and TypeScript development, the practice engine and the lesson-content format.",
    solution:
      "A static web app with local player profiles, a puzzle trainer, courses and lessons, spaced review, XP and streaks, a teacher analysis board, play against a bot and a local students area, plus a PGN-based lesson format for authoring courses.",
    decision:
      "Keep profiles, progress and backups on the device. Classroom use then needs no account service, and no student records have to leave the machine.",
    result:
      "Checked read-only on 26 October 2026, the live app opens puzzles, courses, a teacher analysis board, bot play and a local students area. The courses are marked as still being checked, and an internal audit on 19 October 2026 listed issues to fix before any classroom release; which of those are resolved in the live version has not been verified. Knightlight is therefore shown as in development, not as a finished classroom product. Puzzles come from the Lichess open database (CC0).",
    links: [{ label: "Open the live app", url: "https://knightlight.omrankhammash.workers.dev/" }],
  },
  {
    slug: "agentcheck",
    name: "AgentCheck",
    kind: "open",
    category: "Open source · Agent evaluation",
    line: "An agent score should come with an explanation.",
    badge: "Open source · v0.1.0",
    status: "Open source · v0.1.0 · fictional example traces",
    stack: ["Python", "Streamlit", "pytest", "GitHub Actions"],
    accent: "#4f7ac7",
    images: [{ src: "/work/agentcheck.webp", label: "Dashboard", alt: "AgentCheck dashboard showing a fictional delayed-parcel scenario with 100 of 100 score" }],
    problem:
      "A final answer can look convincing even when a tool call is missing, incorrectly formed or unauthorized. A single score hides the reason.",
    role: "Designed and built the deterministic evaluator, input models, CLI, dashboard, fictional scenarios and tests.",
    solution:
      "Compare recorded traces against explicit scenarios: tool choice, typed arguments, sequence, missing and unexpected calls, and required response phrases. Every check is exposed in JSON and a dashboard.",
    decision:
      "Keep traces inert and evaluation local. Exact rules make the score reproducible, while documented limits stop it being mistaken for a measure of model intelligence.",
    result:
      "Version 0.1.0 provides explainable reports and threshold-based CLI gates. The bundled examples are fictional simulations; no live model or tool execution is evaluated.",
    links: [{ label: "Explore the source", url: "https://github.com/Emrankh2018/agentcheck" }],
  },
  {
    slug: "datasentry",
    name: "DataSentry",
    kind: "open",
    category: "Open source · Data quality",
    line: "Understand a dataset before deciding what to change.",
    badge: "Open source · in development",
    status: "Open source · release verification pending",
    stack: ["Python", "pandas", "Streamlit", "pytest"],
    accent: "#2f9d8f",
    images: [{ src: "/work/datasentry.webp", label: "Comparison", alt: "DataSentry dashboard comparing two fictional CSV files" }],
    problem:
      "CSV files can hide missing values, repetitions and inconsistent formats. Automatic cleanup can also damage identifiers or erase meaningful differences.",
    role: "Built the ingestion and profiling engine, dataset comparison, CLI, local dashboard and adversarial validation fixtures.",
    solution:
      "Inspect missingness, exact duplicates, conservative type checks, IQR anomalies and text variants. Compare schemas and quality rates, with evidence and aggregate JSON reports.",
    decision:
      "Preserve raw strings and distinguish observed facts from heuristic warnings. Inspect data without silently repairing it, and keep raw field values out of exported reports.",
    result:
      "The audit corrected percentage-point calculations and widened edge-case coverage. Release remains on hold until browser export saving is verified in an approved environment; no release tag is claimed.",
    links: [{ label: "Explore the source", url: "https://github.com/Emrankh2018/datasentry" }],
  },
];

export const showcase = ["top-vision", "pop-shelf", "sahra"];
export const index = ["knightlight", "agentcheck", "datasentry"];

export const experiments = [
  {
    name: "VetEase",
    group: "academic",
    label: "Academic collaboration",
    status: "University project · built with Omar Anouti",
    stack: ["Laravel", "Separate AI-related services"],
    text: "Appointments, pet health histories, adoption workflows and preliminary symptom support in one experience, built together with Omar Anouti. It explores how software can make pet care easier to manage. It is an academic project: not a deployed clinic system, and no diagnostic reliability is claimed.",
  },
  {
    name: "AI WhatsApp Business Agent",
    group: "prototype",
    label: "Prototype",
    status: "Local demo · no live providers",
    stack: ["Next.js", "TypeScript", "Tailwind", "Zod", "Vitest"],
    text: "A demonstration of business messaging automation: a bilingual WhatsApp-style chat simulator, deterministic mock replies, knowledge matching, lead capture and a human-handoff queue over seeded Qatar cosmetics data. The WhatsApp, database and model providers are scaffolds, so the demo runs without credentials. It is separate from the Top Vision work.",
  },
  {
    name: "AI Document Explainer",
    group: "prototype",
    label: "Prototype",
    status: "Local prototype · mock AI mode",
    stack: ["Next.js", "TypeScript", "Zod", "Vitest"],
    text: "Fictional rental, insurance and university documents, or pasted and uploaded .txt text, become plain-language summaries with dates, fees, obligations and red flags, plus questions answered with citations to the source passage. It runs in a mock AI mode; PDF upload is a scaffold, and it is not legal or official advice.",
  },
  {
    name: "Build Checkpoint",
    group: "tools",
    label: "Personal tool",
    status: "In development",
    stack: ["Local workflow tooling"],
    text: "A personal local tool for AI-assisted coding that works from explicit intent, phased plans, review and resumable checkpoints. It is in active development and not a finished product.",
  },
  {
    name: "Spreadsheet dashboard demo",
    group: "tools",
    label: "Small experiment",
    status: "Fictional data · embedded snapshot",
    stack: ["HTML", "CSV"],
    text: "A small experiment that turns 15 fictional inquiries into a self-contained dashboard snapshot: 6 new, 5 follow-up and 4 booked. The data is embedded, with no live sync and no client outcome behind it.",
  },
];

export const capabilities = [
  { tag: "Web products & commerce", title: "Storefronts that run on solid ground", text: "Bilingual shops, admin tools and checkout flows, built with the data and operations behind them in mind.", proof: [["Top Vision", "top-vision"], ["POP Shelf", "pop-shelf"], ["Sahra", "sahra"]] },
  { tag: "AI tools & assistants", title: "Assistants with clear boundaries", text: "Tools that say what they know and hand off when they should. These are demonstrations, not production deployments.", proof: [["Document Explainer", "exp:AI Document Explainer"], ["WhatsApp agent demo", "exp:AI WhatsApp Business Agent"]] },
  { tag: "Automations & integrations", title: "Connected systems, careful edges", text: "Join the services a business already uses, and handle the exceptions as carefully as the normal path.", proof: [["Top Vision data cutover", "top-vision"], ["Sahra catalog integration", "sahra"]] },
  { tag: "Data & evaluation", title: "Results you can inspect", text: "Explainable evaluation, data profiling and explicit rules that can be tested.", proof: [["AgentCheck", "agentcheck"], ["DataSentry", "datasentry"]] },
];

export const approach = [
  { title: "Understand the problem", text: "Start with the people, the workflow and what a useful outcome looks like. Define the problem before choosing tools.", practice: "Top Vision: bilingual shoppers, shop administrators, and the data that had to survive a move.", slug: "top-vision" },
  { title: "Design the experience", text: "Map the smallest useful system. Make boundaries, data flow and trade-offs explicit before implementation.", practice: "Sahra: eligibility separated from ranking before any interface polish.", slug: "sahra" },
  { title: "Build and integrate", text: "Connect the pieces into a working product, kept focused, readable and maintainable.", practice: "POP Shelf: server-owned prices and a single-transaction checkout.", slug: "pop-shelf" },
  { title: "Test and refine", text: "Test decisions against real behaviour, check the edge cases and write down what is still uncertain.", practice: "DataSentry: adversarial CSV fixtures, and a release held until export checks pass.", slug: "datasentry" },
];
