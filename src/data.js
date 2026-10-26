// Content for Work, bilingual. T(en, ar, o): `o` marks Arabic taken verbatim from the original portfolio's approved copy
// (src/projects.ts, src/copy.ts). All other Arabic is newly drafted and flagged for owner review (ARABIC-COPY-REVIEW.md).
// English sources: original src/projects.ts, docs/PROJECT-EVIDENCE.md, POP Shelf public README, Knightlight PROGRESS/AUDIT_REPORT
// plus a read-only look at its live app (26 Oct 2026), and the 2026-10-26 brief.
import { T } from "./i18n.js";

export const EMAIL = "emrankhammash@gmail.com";
export const GITHUB = "https://github.com/Emrankh2018";

export const projects = [
  {
    slug: "top-vision",
    name: T("Top Vision", "توب فيجن", 1),
    kind: "client",
    category: T("Client work · Commerce", "عمل لعميل · تجارة إلكترونية", 1),
    line: T("A bilingual storefront, with the operational thinking behind it.", "متجر بلغتين، وهندسة تهتم بما وراء واجهة البيع.", 1),
    badge: T("Live client website · Arabic and English", "موقع عميل منشور · بالعربية والإنجليزية"),
    status: T("Client website · delivery recorded in the 18 October 2026 handoff", "موقع عميل · التسليم موثّق في مذكرة تسليم 18 أكتوبر 2026"),
    stack: ["React", "TypeScript", "TanStack Start", "PostgreSQL", "Docker"],
    logo: "/work/topvision-logo.png",
    accent: "#c99a5b",
    images: [
      { src: "/work/topvision-en.webp", label: "English", labelLang: "en", alt: T("Top Vision storefront, English version", "واجهة متجر توب فيجن، النسخة الإنجليزية") },
      { src: "/work/topvision-ar.webp", label: "العربية", labelLang: "ar", rtl: true, alt: T("Top Vision storefront, Arabic right-to-left version", "واجهة متجر توب فيجن، النسخة العربية من اليمين إلى اليسار") },
    ],
    problem: T(
      "A Qatar beauty business needed an Arabic and English shopping experience, practical administration, and a dependable path for its data.",
      "احتاجت شركة قطرية لمنتجات العناية إلى تجربة تسوّق بالعربية والإنجليزية، وإدارة عملية، ومسار واضح لحماية بياناتها.", 1),
    role: T(
      "Storefront and administration development, commerce integrations, and database migration and recovery work.",
      "تطوير واجهات المتجر والإدارة، وربط خدمات التجارة، والعمل على نقل قاعدة البيانات واستعادتها.", 1),
    solution: T(
      "Built catalog, cart, checkout and guest-order flows alongside administration tools. Prepared the move to a VPS PostgreSQL database with verification and recovery documentation.",
      "بنيت الكتالوج والسلة وإتمام الطلب وطلبات الزوار، إلى جانب أدوات الإدارة. وجهّزت الانتقال إلى PostgreSQL على خادم خاص مع توثيق التحقق والاستعادة.", 1),
    decision: T(
      "Treat the database switch as an operational change: reconcile data, establish one writing authority, and verify recovery before closing the handoff.",
      "تعاملت مع نقل قاعدة البيانات كتغيير تشغيلي: مطابقة البيانات، وتحديد جهة واحدة للكتابة، والتحقق من الاستعادة قبل التسليم.", 1),
    result: T(
      "The 18 October 2026 handoff records website acceptance and a completed VPS cutover. Payment and sign-in flows were not retested for this portfolio, and the WhatsApp assistant is separate work.",
      "يوثّق تسليم 18 أكتوبر 2026 قبول الموقع وإتمام الانتقال إلى الخادم الخاص. لم أعد اختبار الدفع وتسجيل الدخول ضمن هذا المعرض، ومساعد واتساب مشروع منفصل.", 1),
    links: [{ label: T("Visit the client website", "زيارة موقع العميل"), url: "https://topvisionqa.com/" }],
  },
  {
    slug: "pop-shelf",
    name: T("POP Shelf", "POP Shelf"),
    kind: "product",
    category: T("Personal project · Interactive commerce demo", "مشروع شخصي · عرض تجارة تفاعلي"),
    line: T("A shop that behaves like a display shelf.", "متجر يتصرف كرفّ عرض."),
    badge: T("Interactive demo · runs locally", "عرض تفاعلي · يعمل محلياً"),
    status: T("Local full-stack demo · not deployed · no payments taken", "عرض محلي متكامل · غير منشور · لا تُحصَّل أي مدفوعات"),
    stack: ["React", "TypeScript", "Vite", "Tailwind", "GSAP", "Three.js", "Hono", "SQLite", "Zod"],
    accent: "#ff6b3d",
    images: [
      { src: "/work/popshelf-hero.webp", label: T("Hero shelf", "الرف الرئيسي"), alt: T("POP Shelf hero with six designer-toy figures on one shelf", "الواجهة الرئيسية في POP Shelf مع ستة مجسّمات على رفّ واحد") },
      { src: "/work/popshelf-shop.webp", label: T("Shop", "المتجر"), alt: T("POP Shelf shop page listing the figures", "صفحة المتجر في POP Shelf تعرض المجسّمات") },
      { src: "/work/popshelf-product.webp", label: T("3D product", "منتج ثلاثي الأبعاد"), alt: T("POP Shelf product page with a live 3D figure and turn buttons", "صفحة منتج في POP Shelf مع مجسّم ثلاثي الأبعاد حي وأزرار تدوير") },
      { src: "/work/popshelf-box.webp", label: T("Box (cart)", "الصندوق (السلة)"), alt: T("POP Shelf cart drawer showing a figure, subtotal and checkout", "درج السلة في POP Shelf يعرض مجسّماً والمجموع الفرعي وزر إتمام الطلب") },
    ],
    video: { src: "/work/popshelf-demo.mp4", poster: "/work/popshelf-hero.webp" },
    problem: T(
      "Product pages are usually flat grids of cards. POP Shelf explores a small shop where the interface behaves like a display shelf: every figure owns a colour, and navigation, product pages and the cart all happen on the same shelf line.",
      "صفحات المنتجات عادةً شبكات مسطحة من البطاقات. يستكشف POP Shelf متجراً صغيراً تتصرف واجهته كرفّ عرض: لكل مجسّم لونه، وتجري عمليات التنقل وصفحات المنتج والسلة كلها على خط الرف نفسه."),
    role: T(
      "Designed and built the whole stack: the React client and motion, the 3D viewer, the API and database, and the test suites.",
      "صمّمت وبنيت المنظومة كاملة: واجهة React والحركة، وعارض المجسّمات ثلاثي الأبعاد، وواجهة الخادم وقاعدة البيانات، ومجموعات الاختبار."),
    solution: T(
      "Six original designer-toy figures, a shelf hero, a pinned shelf walk, colour-wipe navigation, a live draggable 3D product viewer with an image fallback, a server-held cart, a transactional demo checkout and admin tools for price, stock and orders.",
      "ستة مجسّمات أصلية من ألعاب المصمّمين، وواجهة رئيسية على شكل رفّ، وجولة مثبّتة على الرف، وتنقّل بانتقال لوني، وعارض ثلاثي الأبعاد قابل للسحب مع صورة بديلة، وسلة يحتفظ بها الخادم، وإتمام طلب تجريبي بمعاملة قاعدة بيانات واحدة، وأدوات إدارة للأسعار والمخزون والطلبات."),
    decision: T(
      "The server prices everything. The browser sends only figure slugs and quantities, money is integer cents, and checkout re-reads prices and decrements stock in one transaction, with an idempotency key so a double submit becomes one order.",
      "الخادم هو من يحدد كل الأسعار. يرسل المتصفح معرّفات المجسّمات وكمياتها فقط، والمبالغ أعداد صحيحة بالسنتات، ويعيد إتمام الطلب قراءة الأسعار وإنقاص المخزون في معاملة واحدة، مع مفتاح تكرار يجعل الإرسال المزدوج طلباً واحداً."),
    result: T(
      "A working local demo with a recorded walkthrough, plus 79 API and unit tests and 33 browser journeys documented in its README. No payment is taken, nothing ships, and it is not deployed, so there is no public link.",
      "عرض محلي يعمل مع عرض مصوّر، إضافة إلى 79 اختبار واجهة ووحدات و33 مساراً في المتصفح موثّقة في ملف README الخاص به. لا تُحصَّل أي مدفوعات، ولا يُشحن شيء، وهو غير منشور، لذلك لا يوجد رابط عام."),
    links: [],
  },
  {
    slug: "sahra",
    name: T("Sahra", "سهرة", 1),
    kind: "product",
    category: T("Personal product · Recommendations", "منتج شخصي · اقتراحات أفلام", 1),
    line: T("Less searching. A more considered shortlist for movie night.", "بحث أقل، وقائمة أفلام مختارة بعناية لسهرتك.", 1),
    badge: T("Public preview · recommendations still being refined", "نسخة منشورة للمعاينة · الاقتراحات قيد التحسين"),
    status: T("Public preview live · newer local recommendation engine still being refined", "نسخة المعاينة العامة متاحة · محرّك الاقتراحات المحلي الأحدث قيد التحسين"),
    stack: ["React", "TypeScript", "Vite", "Cloudflare Workers", "TMDB"],
    logo: "/work/sahra-logo.svg",
    accent: "#b4324a",
    images: [
      { src: "/work/sahra-en.webp", label: "English", labelLang: "en", alt: T("Sahra landing page, English version", "الصفحة الرئيسية لسهرة، النسخة الإنجليزية") },
      { src: "/work/sahra-ar.webp", label: "العربية", labelLang: "ar", rtl: true, alt: T("Sahra landing page, Arabic right-to-left version", "الصفحة الرئيسية لسهرة، النسخة العربية من اليمين إلى اليسار") },
    ],
    problem: T(
      "Choosing a film often means endless browsing. Some viewers start with a mood; others already know their genres and constraints.",
      "اختيار فيلم يتحوّل بسهولة إلى تصفّح طويل. بعض المشاهدين يبدأون بجوّ السهرة، وآخرون يعرفون الأنواع والشروط التي يريدونها.", 1),
    role: T(
      "Product design, bilingual interface development, catalog integration, recommendation rules and validation.",
      "تصميم المنتج، وتطوير واجهة بلغتين، وربط الكتالوج، وبناء قواعد الاقتراح والتحقق منها.", 1),
    solution: T(
      "Created Arabic and English journeys for mood discovery and explicit genre filters, with a small shortlist shaped by runtime, viewing company and catalog metadata.",
      "طوّرت مسارات بالعربية والإنجليزية لاكتشاف الأفلام حسب الجوّ أو تحديد الأنواع مباشرة، مع قائمة قصيرة تراعي الوقت ورفقة المشاهدة وبيانات الكتالوج.", 1),
    decision: T(
      "Separate eligibility from ranking. Keep a shorter list when the evidence is weak, and make mood rules explicit enough to test.",
      "فصلت أهلية الفيلم للظهور عن ترتيبه. القائمة الأقصر أفضل عند ضعف الدليل، وقواعد الجوّ واضحة بما يكفي لاختبارها.", 1),
    result: T(
      "The interface and recommendation rules are implemented. A newer local recommendation engine is still being refined, and its mood-fit validation has not yet reached its own target, so no accuracy figure is claimed.",
      "نُفّذت الواجهة وقواعد الاقتراح. ولا يزال محرّك اقتراحات محلي أحدث قيد التحسين، ولم يبلغ التحقق من ملاءمة الجوّ فيه هدفه بعد، لذلك لا يُذكر أي رقم للدقة."),
    links: [{ label: T("Open the public preview", "استعرض النسخة المنشورة", 1), url: "https://movie-night-engine-beta.pages.dev/" }],
  },
  {
    slug: "knightlight",
    name: T("Knightlight", "Knightlight"),
    kind: "product",
    category: T("Personal product · Chess learning", "منتج شخصي · تعلّم الشطرنج"),
    line: T("Chess practice that suits a beginner and a classroom.", "تدريب على الشطرنج يناسب المبتدئ والصف الدراسي."),
    badge: T("In development · live app available", "قيد التطوير · التطبيق متاح"),
    status: T("In development · live app available · courses still being reviewed", "قيد التطوير · التطبيق متاح · الدورات قيد المراجعة"),
    stack: ["React", "TypeScript", "Vite", "chess.js", "react-chessboard", "Zustand"],
    accent: "#e8a33d",
    images: [{ src: "/work/knightlight.webp", label: T("Home", "الرئيسية"), alt: T("Knightlight home screen with level, streak and review cards", "الشاشة الرئيسية في Knightlight مع بطاقات المستوى وسلسلة الأيام والمراجعة") }],
    problem: T(
      "Beginners need regular, structured practice, and teachers need something they can use in a lesson without setting up accounts for every student.",
      "يحتاج المبتدئون إلى تدريب منتظم ومنظَّم، ويحتاج المعلّمون إلى أداة يستخدمونها في الدرس دون إنشاء حسابات لكل طالب."),
    role: T(
      "Product direction, React and TypeScript development, the practice engine and the lesson-content format.",
      "توجيه المنتج، وتطوير React وTypeScript، ومحرّك التدريب، وصيغة محتوى الدروس."),
    solution: T(
      "A static web app with local player profiles, a puzzle trainer, courses and lessons, spaced review, XP and streaks, a teacher analysis board, play against a bot and a local students area, plus a PGN-based lesson format for authoring courses.",
      "تطبيق ويب ثابت بملفات تعريف لاعبين محلية، ومدرّب ألغاز، ودورات ودروس، ومراجعة متباعدة، ونقاط خبرة وسلاسل أيام، ولوحة تحليل للمعلّم، واللعب ضد روبوت، ومنطقة طلاب محلية، إضافة إلى صيغة دروس مبنية على PGN لتأليف الدورات."),
    decision: T(
      "Keep profiles, progress and backups on the device. Classroom use then needs no account service, and no student records have to leave the machine.",
      "إبقاء الملفات الشخصية والتقدّم والنسخ الاحتياطية على الجهاز. فلا يحتاج استخدام الصف إلى خدمة حسابات، ولا تغادر سجلات الطلاب الجهاز."),
    result: T(
      "Checked read-only on 26 October 2026, the live app opens puzzles, courses, a teacher analysis board, bot play and a local students area. The courses are marked as still being checked, and an internal audit on 19 October 2026 listed issues to fix before any classroom release; which of those are resolved in the live version has not been verified. Knightlight is therefore shown as in development, not as a finished classroom product. Puzzles come from the Lichess open database (CC0).",
      "عند فحصه للقراءة فقط في 26 أكتوبر 2026، كان التطبيق المنشور يفتح الألغاز والدورات ولوحة تحليل المعلّم واللعب ضد روبوت ومنطقة طلاب محلية. الدورات معلَّمة بأنها ما زالت قيد المراجعة، وقد سجّلت مراجعة داخلية في 19 أكتوبر 2026 مشكلات يجب إصلاحها قبل أي إصدار للصفوف الدراسية؛ ولم يُتحقق ممّا حُلّ منها في النسخة المنشورة. لذلك يُعرض Knightlight قيد التطوير، لا كمنتج صفّي مكتمل. الألغاز من قاعدة بيانات Lichess المفتوحة (CC0)."),
    links: [{ label: T("Open the live app", "افتح التطبيق المنشور"), url: "https://knightlight.omrankhammash.workers.dev/" }],
  },
  {
    slug: "agentcheck",
    name: T("AgentCheck", "AgentCheck", 1),
    kind: "open",
    category: T("Open source · Agent evaluation", "مفتوح المصدر · تقييم الوكلاء", 1),
    line: T("An agent score should come with an explanation.", "نتيجة تقييم الوكيل يجب أن تأتي مع تفسير.", 1),
    badge: T("Open source · v0.1.0", "مفتوح المصدر · v0.1.0", 1),
    status: T("Open source · v0.1.0 · fictional example traces", "مفتوح المصدر · v0.1.0 · سجلات أمثلة خيالية"),
    stack: ["Python", "Streamlit", "pytest", "GitHub Actions"],
    accent: "#4f7ac7",
    images: [{ src: "/work/agentcheck.webp", label: T("Dashboard", "لوحة العرض"), alt: T("AgentCheck dashboard showing a fictional delayed-parcel scenario with 100 of 100 score", "لوحة AgentCheck تعرض سيناريو خيالياً لطرد متأخر بنتيجة 100 من 100") }],
    problem: T(
      "A final answer can look convincing even when a tool call is missing, incorrectly formed or unauthorized. A single score hides the reason.",
      "قد تبدو الإجابة مقنعة رغم غياب استدعاء أداة أو خطأ معاملاته أو عدم السماح به. والنتيجة الإجمالية وحدها لا تشرح السبب.", 1),
    role: T(
      "Designed and built the deterministic evaluator, input models, CLI, dashboard, fictional scenarios and tests.",
      "صمّمت وبنيت محرّك التقييم الحتمي، ونماذج المدخلات، وأداة سطر الأوامر، ولوحة العرض، والسيناريوهات الافتراضية والاختبارات.", 1),
    solution: T(
      "Compare recorded traces against explicit scenarios: tool choice, typed arguments, sequence, missing and unexpected calls, and required response phrases. Every check is exposed in JSON and a dashboard.",
      "يقارن سجلات التنفيذ بسيناريوهات محددة: اختيار الأداة، وأنواع المعاملات، والترتيب، والاستدعاءات الناقصة وغير المتوقعة، والعبارات المطلوبة. ويعرض تفسير كل فحص في JSON ولوحة تفاعلية.", 1),
    decision: T(
      "Keep traces inert and evaluation local. Exact rules make the score reproducible, while documented limits stop it being mistaken for a measure of model intelligence.",
      "أبقيت السجلات بيانات لا تُنفّذ، والتقييم محليًا. القواعد الدقيقة تجعل النتيجة قابلة للتكرار، والحدود الموثّقة توضّح أنها ليست مقياسًا لذكاء النموذج.", 1),
    result: T(
      "Version 0.1.0 provides explainable reports and threshold-based CLI gates. The bundled examples are fictional simulations; no live model or tool execution is evaluated.",
      "يوفّر الإصدار 0.1.0 تقارير مفسّرة وشروط نجاح عبر سطر الأوامر. الأمثلة المرفقة محاكاة افتراضية؛ ولا يتضمن تقييم نموذج حي أو تنفيذ أدوات.", 1),
    links: [{ label: T("Explore the source", "تصفّح الشيفرة", 1), url: "https://github.com/Emrankh2018/agentcheck" }],
  },
  {
    slug: "datasentry",
    name: T("DataSentry", "DataSentry", 1),
    kind: "open",
    category: T("Open source · Data quality", "مفتوح المصدر · جودة البيانات", 1),
    line: T("Understand a dataset before deciding what to change.", "افهم بياناتك قبل أن تقرّر ما الذي يحتاج إلى تغيير.", 1),
    badge: T("Open source · in development", "مفتوح المصدر · قيد التطوير"),
    status: T("Open source · release verification pending", "مفتوح المصدر · التحقق من الإصدار معلّق", 1),
    stack: ["Python", "pandas", "Streamlit", "pytest"],
    accent: "#2f9d8f",
    images: [{ src: "/work/datasentry.webp", label: T("Comparison", "المقارنة"), alt: T("DataSentry dashboard comparing two fictional CSV files", "لوحة DataSentry تقارن بين ملفَّي CSV خياليين") }],
    problem: T(
      "CSV files can hide missing values, repetitions and inconsistent formats. Automatic cleanup can also damage identifiers or erase meaningful differences.",
      "قد تخفي ملفات CSV قيمًا ناقصة وتكرارًا وصيغًا غير متسقة. وقد يفسد التنظيف التلقائي المعرّفات أو يمحو فروقًا مهمة.", 1),
    role: T(
      "Built the ingestion and profiling engine, dataset comparison, CLI, local dashboard and adversarial validation fixtures.",
      "بنيت محرّك قراءة البيانات وتحليلها، ومقارنة مجموعات البيانات، وأداة سطر الأوامر، ولوحة محلية، وحالات اختبار تتحدى الحدود.", 1),
    solution: T(
      "Inspect missingness, exact duplicates, conservative type checks, IQR anomalies and text variants. Compare schemas and quality rates, with evidence and aggregate JSON reports.",
      "يفحص النواقص والتكرار المطابق وأنواع القيم بحذر، ويرصد الشذوذ بطريقة IQR والاختلافات النصية. ويقارن البنية ومعدلات الجودة، مع أدلة وتقارير JSON إجمالية.", 1),
    decision: T(
      "Preserve raw strings and distinguish observed facts from heuristic warnings. Inspect data without silently repairing it, and keep raw field values out of exported reports.",
      "حافظت على النصوص الأصلية وفصلت الحقائق المرصودة عن التحذيرات الاستدلالية. يفحص البيانات دون تعديل صامت، ويستبعد قيم الحقول الأصلية من التقارير المصدّرة.", 1),
    result: T(
      "The audit corrected percentage-point calculations and widened edge-case coverage. Release remains on hold until browser export saving is verified in an approved environment; no release tag is claimed.",
      "صحّحت المراجعة حساب فروق النقاط المئوية ووسّعت تغطية الحالات الحدّية. يبقى الإصدار معلّقًا لحين التحقق من حفظ تقارير المتصفح في بيئة معتمدة، دون وسم إصدار منشور.", 1),
    links: [{ label: T("Explore the source", "تصفّح الشيفرة", 1), url: "https://github.com/Emrankh2018/datasentry" }],
  },
];

export const showcase = ["top-vision", "pop-shelf", "sahra"];
export const index = ["knightlight", "agentcheck", "datasentry"];

export const experiments = [
  {
    id: "vetease",
    name: T("VetEase", "VetEase"),
    group: "academic",
    label: T("Academic collaboration", "تعاون أكاديمي"),
    status: T("University project · built with Omar Anouti", "مشروع جامعي · بالتعاون مع Omar Anouti"),
    stack: ["Laravel", T("Separate AI-related services", "خدمات منفصلة متعلقة بالذكاء الاصطناعي")],
    text: T(
      "Appointments, pet health histories, adoption workflows and preliminary symptom support in one experience, built together with Omar Anouti. It explores how software can make pet care easier to manage. It is an academic project: not a deployed clinic system, and no diagnostic reliability is claimed.",
      "يجمع المواعيد والسجل الصحي للحيوانات وإجراءات التبنّي والدعم الأولي لفهم الأعراض في تجربة واحدة، وقد طوّرناه معاً أنا وOmar Anouti. يستكشف كيف يمكن للبرمجيات أن تجعل رعاية الحيوانات الأليفة أسهل في الإدارة. هو مشروع أكاديمي: ليس نظاماً مطبّقاً في عيادة، ولا يُدّعى له أي موثوقية تشخيصية."),
  },
  {
    id: "whatsapp-agent",
    name: T("AI WhatsApp Business Agent", "وكيل واتساب للأعمال بالذكاء الاصطناعي"),
    group: "prototype",
    label: T("Prototype", "نموذج أولي"),
    status: T("Local demo · no live providers", "عرض محلي · بلا مزوّدين فعليين"),
    stack: ["Next.js", "TypeScript", "Tailwind", "Zod", "Vitest"],
    text: T(
      "A demonstration of business messaging automation: a bilingual WhatsApp-style chat simulator, deterministic mock replies, knowledge matching, lead capture and a human-handoff queue over seeded Qatar cosmetics data. The WhatsApp, database and model providers are scaffolds, so the demo runs without credentials. It is separate from the Top Vision work.",
      "عرض توضيحي لأتمتة رسائل الأعمال: محاكي دردشة بأسلوب واتساب بلغتين، وردود تجريبية حتمية، ومطابقة للمعرفة، والتقاط للعملاء المحتملين، وطابور لتحويل المحادثات إلى فريق بشري، على بيانات مُعدّة مسبقاً لمتجر مستحضرات تجميل قطري. مزوّدو واتساب وقاعدة البيانات والنماذج هياكل جاهزة للربط فقط، لذا يعمل العرض دون بيانات اعتماد. وهو منفصل عن عمل توب فيجن."),
  },
  {
    id: "doc-explainer",
    name: T("AI Document Explainer", "شارح المستندات بالذكاء الاصطناعي"),
    group: "prototype",
    label: T("Prototype", "نموذج أولي"),
    status: T("Local prototype · mock AI mode", "نموذج محلي · وضع ذكاء اصطناعي تجريبي"),
    stack: ["Next.js", "TypeScript", "Zod", "Vitest"],
    text: T(
      "Fictional rental, insurance and university documents, or pasted and uploaded .txt text, become plain-language summaries with dates, fees, obligations and red flags, plus questions answered with citations to the source passage. It runs in a mock AI mode; PDF upload is a scaffold, and it is not legal or official advice.",
      "مستندات خيالية للإيجار والتأمين والسياسات الجامعية، أو نصوص .txt تُلصق أو تُرفع، تتحول إلى ملخصات بلغة مبسّطة تتضمن المواعيد والرسوم والالتزامات ونقاط الخطر، مع إجابات عن الأسئلة تشير إلى المقطع المصدر. يعمل بوضع ذكاء اصطناعي تجريبي؛ ورفع ملفات PDF هيكل أولي فقط، وهو ليس استشارة قانونية أو رسمية."),
  },
  {
    id: "build-checkpoint",
    name: T("Build Checkpoint", "Build Checkpoint"),
    group: "tools",
    label: T("Personal tool", "أداة شخصية"),
    status: T("In development", "قيد التطوير"),
    stack: [T("Local workflow tooling", "أدوات سير عمل محلية")],
    text: T(
      "A personal local tool for AI-assisted coding that works from explicit intent, phased plans, review and resumable checkpoints. It is in active development and not a finished product.",
      "أداة شخصية محلية للبرمجة بمساعدة الذكاء الاصطناعي، تعمل انطلاقاً من نية صريحة وخطط مرحلية ومراجعة ونقاط حفظ قابلة للاستئناف. هي قيد التطوير النشط وليست منتجاً مكتملاً."),
  },
  {
    id: "dashboard-demo",
    name: T("Spreadsheet dashboard demo", "تجربة لوحة جداول البيانات"),
    group: "tools",
    label: T("Small experiment", "تجربة صغيرة"),
    status: T("Fictional data · embedded snapshot", "بيانات خيالية · لقطة مضمّنة"),
    stack: ["HTML", "CSV"],
    text: T(
      "A small experiment that turns 15 fictional inquiries into a self-contained dashboard snapshot: 6 new, 5 follow-up and 4 booked. The data is embedded, with no live sync and no client outcome behind it.",
      "تجربة صغيرة تحوّل 15 استفساراً خيالياً إلى لقطة لوحة مستقلة: 6 جديدة و5 للمتابعة و4 محجوزة. البيانات مضمّنة، بلا مزامنة مباشرة ولا نتيجة حقيقية لعميل وراءها."),
  },
];

export const capabilities = [
  {
    tag: T("Web products & commerce", "منتجات الويب والتجارة"),
    title: T("Storefronts that run on solid ground", "متاجر تقوم على أساس متين"),
    text: T("Bilingual shops, admin tools and checkout flows, built with the data and operations behind them in mind.", "متاجر بلغتين، وأدوات إدارة، ومسارات إتمام طلب، تُبنى مع الانتباه للبيانات والتشغيل الذي يقف خلفها."),
    proof: [["case", "top-vision"], ["case", "pop-shelf"], ["case", "sahra"]],
  },
  {
    tag: T("AI tools & assistants", "أدوات ومساعدات الذكاء الاصطناعي"),
    title: T("Assistants with clear boundaries", "مساعدون بحدود واضحة"),
    text: T("Tools that say what they know and hand off when they should. These are demonstrations, not production deployments.", "أدوات توضّح ما تعرفه وتحوّل المحادثة إلى إنسان عند الحاجة. هذه عروض توضيحية، لا أنظمة قيد الإنتاج."),
    proof: [["exp", "doc-explainer", T("Document Explainer", "شارح المستندات")], ["exp", "whatsapp-agent", T("WhatsApp agent demo", "عرض وكيل واتساب")]],
  },
  {
    tag: T("Automations & integrations", "الأتمتة والتكاملات", 1),
    title: T("Connected systems, careful edges", "أنظمة مترابطة، وحالات طرفية بعناية"),
    text: T("Join the services a business already uses, and handle the exceptions as carefully as the normal path.", "ربط الأدوات التي يستخدمها العمل بالفعل، مع العناية بالحالات الاستثنائية بقدر المسار المعتاد.", 1),
    proof: [["case", "top-vision", T("Top Vision data cutover", "نقل بيانات توب فيجن")], ["case", "sahra", T("Sahra catalog integration", "ربط كتالوج سهرة")]],
  },
  {
    tag: T("Data & evaluation", "البيانات والتقييم"),
    title: T("Results you can inspect", "نتائج يمكن فحصها"),
    text: T("Explainable evaluation, data profiling and explicit rules that can be tested.", "تقييم قابل للتفسير، وتحليل للبيانات، وقواعد صريحة يمكن اختبارها."),
    proof: [["case", "agentcheck"], ["case", "datasentry"]],
  },
];

export const approach = [
  { title: T("Understand the problem", "فهم المشكلة"), text: T("Start with the people, the workflow and what a useful outcome looks like. Define the problem before choosing tools.", "أبدأ بالأشخاص وسير العمل والنتيجة المفيدة لهم. أحدد المشكلة قبل اختيار الأدوات.", 1), practice: T("Top Vision: bilingual shoppers, shop administrators, and the data that had to survive a move.", "توب فيجن: متسوّقون بلغتين، ومسؤولو المتجر، وبيانات كان لا بد أن تنجو من الانتقال."), slug: "top-vision" },
  { title: T("Design the experience", "تصميم التجربة"), text: T("Map the smallest useful system. Make boundaries, data flow and trade-offs explicit before implementation.", "أرسم أبسط نظام يحقق الهدف، وأوضح حدوده وتدفق البيانات والمفاضلات قبل التنفيذ.", 1), practice: T("Sahra: eligibility separated from ranking before any interface polish.", "سهرة: فصل أهلية الفيلم عن ترتيبه قبل أي تحسين للواجهة."), slug: "sahra" },
  { title: T("Build and integrate", "البناء والتكامل"), text: T("Connect the pieces into a working product, kept focused, readable and maintainable.", "أربط الأجزاء في منتج يعمل، بتنفيذ مركز وكود واضح يسهل فهمه وصيانته.", 1), practice: T("POP Shelf: server-owned prices and a single-transaction checkout.", "POP Shelf: أسعار يحددها الخادم، وإتمام طلب في معاملة واحدة."), slug: "pop-shelf" },
  { title: T("Test and refine", "الاختبار والتحسين"), text: T("Test decisions against real behaviour, check the edge cases and write down what is still uncertain.", "أختبر القرارات على سلوك فعلي. أفحص الحالات الطرفية وتجربة الاستخدام، وأوثق ما لم يُحسم بعد.", 1), practice: T("DataSentry: adversarial CSV fixtures, and a release held until export checks pass.", "DataSentry: ملفات CSV اختبارية صعبة، وإصدار معلّق حتى تنجح فحوص التصدير."), slug: "datasentry" },
];
