// Language state and interface strings. `o: 1` marks Arabic taken from the original portfolio's approved copy (src/copy.ts, src/projects.ts);
// everything else in Arabic is newly drafted and listed for owner review in ARABIC-COPY-REVIEW.md.

export const T = (en, ar, o) => (o ? { en, ar, o: 1 } : { en, ar });

export const state = { lang: "en" };
export const isRtl = () => state.lang === "ar";
export const dirSign = () => (isRtl() ? -1 : 1);
export const pick = (v) => (v && typeof v === "object" && "en" in v ? (state.lang === "ar" ? v.ar : v.en) : v);

/** Interface strings. Values may contain trusted inline HTML when used through data-i18n-html. */
export const UI = {
  "skip": T("Skip to content", "انتقل إلى المحتوى", 1),
  "intro.word": T("Emran<i>.</i>", "عمران<i>.</i>"),
  "logo": T("Emran<i>.</i>", "عمران<i>.</i>"),
  "logo.aria": T("Emran — home", "عمران — الصفحة الرئيسية"),
  "nav.home": T("Home", "الرئيسية"),
  "nav.about": T("About", "نبذة عني", 1),
  "nav.capabilities": T("Capabilities", "ماذا أبني", 1),
  "nav.work": T("Work", "أعمالي", 1),
  "nav.approach": T("Approach", "منهجي", 1),
  "nav.contact": T("Contact", "تواصل", 1),
  "nav.talk": T("Let’s talk", "لنتحدث", 1),
  "nav.primary": T("Primary", "التنقل الرئيسي", 1),
  "nav.mobile": T("Mobile", "التنقل في القائمة"),
  "nav.footer": T("Footer", "روابط التذييل"),
  "menu.open": T("Open menu", "افتح القائمة"),
  "menu.close": T("Close menu", "أغلق القائمة", 1),
  "menu.aria": T("Menu", "القائمة", 1),
  "lang.label": T("العربية", "English"),
  "lang.aria": T("العربية — switch the page to Arabic", "English — التبديل إلى النسخة الإنجليزية"),
  "lang.target": T("ar", "en"),

  "hero.eyebrow": T("Doha, Qatar", "الدوحة، قطر", 1),
  "hero.h1a": T("Hi, I’m Emran<i>.</i>", "مرحباً، أنا عمران<i>.</i>"),
  "hero.h1b": T("<span class=\"accent\">AI &amp; Automation</span>", "<span class=\"accent\">مهندس ذكاء اصطناعي</span>"),
  "hero.h1c": T("<span class=\"accent\">Engineer</span>", "<span class=\"accent\">وأتمتة</span>"),
  "hero.lede": T("I build AI systems, automations, and web applications that make everyday work flow better.", "أبني أنظمة ذكاء اصطناعي وأتمتة وتطبيقات ويب تجعل العمل اليومي أسهل وأكثر سلاسة.", 1),
  "hero.cta1": T("View my work", "استعرض أعمالي", 1),
  "hero.cue": T("Scroll to About", "انتقل إلى نبذة عني"),
  "hero.alt": T("Emran Khammash, AI and automation engineer", "عمران خماش، مهندس ذكاء اصطناعي وأتمتة", 1),

  "about.eyebrow": T("About me", "نبذة عني", 1),
  "about.title": T("AI systems, built for <span class=\"accent\">real work.</span>", "أنظمة ذكاء اصطناعي <span class=\"accent\">لتلبية احتياجات العمل الفعلية.</span>"),
  "about.p1": T("I’m Emran Khammash, an AI &amp; Automation Engineer based in Doha. I design and build AI systems, intelligent agents, business automations, and full-stack web applications.", "أنا عمران خماش، مهندس ذكاء اصطناعي وأتمتة مقيم في الدوحة. أصمم وأبني أنظمة ذكاء اصطناعي ووكلاء أذكياء، وأتمتة للأعمال، وتطبيقات ويب متكاملة من الواجهة إلى الخادم.", 1),
  "about.p2": T("My work connects interfaces, services, and data into practical products, from bilingual websites to automated workflows. I take projects from understanding the problem through design, implementation, and testing, with a focus on clear decisions, intuitive experiences, and dependable systems.", "أربط الواجهات والخدمات والبيانات في حلول عملية، من المواقع ثنائية اللغة إلى مسارات العمل المؤتمتة. أعمل على المشروع من فهم المشكلة وتصميم الحل إلى التنفيذ والاختبار، مع التركيز على قرارات واضحة، وتجربة استخدام سهلة، وأنظمة يمكن الاعتماد عليها.", 1),

  "cap.eyebrow": T("What I build", "ماذا أبني", 1),
  "cap.title": T("Connected thinking. <span class=\"accent\">Useful systems.</span>", "أربط الأفكار <span class=\"accent\">لأبني أنظمة عملية.</span>"),
  "cap.practice": T("In practice", "مثال عملي"),

  "work.eyebrow": T("Selected work", "أعمال مختارة", 1),
  "work.title": T("Built around <span class=\"accent\">real problems.</span>", "كل مشروع يبدأ <span class=\"accent\">بمشكلة حقيقية.</span>", 1),
  "work.lede": T("Client work, community initiatives, personal products and open-source tools.", "أعمال لعملاء، ومبادرات مجتمعية، ومنتجات شخصية، وأدوات مفتوحة المصدر."),
  "award.date": T("Milestone · 14 November 2026", "محطة في المسيرة · ١٤ نوفمبر ٢٠٢٦"),
  "award.title": T("Forsa won first place", "فرصة تحصد المركز الأول"),
  "award.text": T("Our team presented Forsa to the judges at the third Volunteer Hackathon, organized by Qatar Charity’s Ezdehar platform. Fourteen teams took part.", "عرض فريقنا مبادرة فرصة أمام لجنة التحكيم في النسخة الثالثة من هاكاثون التطوع، الذي نظّمته منصة ازدهار التابعة لقطر الخيرية بمشاركة ١٤ فريقًا."),
  "award.coverage": T("Read Al Arab’s coverage (Arabic)", "اقرأ تغطية صحيفة العرب"),
  "show.aria": T("Featured projects", "المشاريع المميزة"),
  "scene.problem": T("The problem", "المشكلة", 1),
  "scene.part": T("My part", "مساهمتي", 1),
  "scene.read": T("Read the case study", "اقرأ تفاصيل المشروع", 1),
  "more.title": T("More selected work", "المزيد من الأعمال المختارة"),
  "more.text": T("More projects and open-source tools, with details on how they were built.", "مشاريع وأدوات أخرى، مع تفاصيل تنفيذ كل منها."),
  "more.case": T("Case study", "تفاصيل المشروع"),
  "more.open": T("Open the {n} case study", "افتح تفاصيل مشروع {n}"),
  "lab.title": T("Experiments &amp; studies", "تجارب ودراسات"),
  "lab.text": T("Academic projects, prototypes and personal tools, with their current stage clearly labelled. This collection excludes client work.", "مشاريع أكاديمية ونماذج أولية وأدوات شخصية، مع توضيح مرحلة كل مشروع. لا تشمل هذه المجموعة مشاريع منفّذة لعملاء."),
  "lab.filter": T("Filter experiments", "تصفية التجارب"),
  "lab.all": T("All", "الكل"),
  "lab.academic": T("Academic", "أكاديمي"),
  "lab.prototype": T("Prototypes", "نماذج أولية"),
  "lab.tools": T("Tools", "أدوات"),
  "stack.aria": T("Technology", "التقنيات", 1),

  "approach.eyebrow": T("From question to working software", "من السؤال إلى برنامج يعمل", 1),
  "approach.title": T("A clear path through <span class=\"accent\">the complexity.</span>", "طريق واضح <span class=\"accent\">وسط التعقيد.</span>", 1),
  "approach.see": T("See the {n} case study", "اطّلع على تفاصيل مشروع {n}"),

  "contact.eyebrow": T("Contact", "تواصل", 1),
  "contact.lead": T("Have a product to build, a workflow to improve, or an idea to <span class=\"accent\">bring to life?</span>", "هل لديك منتج تريد تطويره، أو سير عمل ترغب في تحسينه، أو فكرة <span class=\"accent\">تريد تنفيذها؟</span>"),
  "contact.text": T("Send a short note about your project and the challenges you want to solve.", "أرسل لي نبذة عن مشروعك والتحديات التي ترغب في حلّها."),
  "contact.email": T("Email Emran", "راسل عمران", 1),
  "contact.subject": T("Project conversation", "استفسار بشأن مشروع"),
  "contact.copy": T("Copy email address", "نسخ البريد الإلكتروني"),
  "contact.copied": T("Copied ✓", "تم النسخ ✓"),
  "contact.copiedMsg": T("Email address copied.", "تم نسخ البريد الإلكتروني."),
  "contact.selected": T("Selected: press Ctrl+C", "حُدِّد: اضغط Ctrl+C"),
  "contact.selectedMsg": T("Copying was blocked. The address is selected: press Ctrl+C to copy it.", "تعذّر النسخ تلقائياً. حُدِّد العنوان: اضغط Ctrl+C لنسخه."),
  "contact.github": T("GitHub profile", "حسابي على GitHub", 1),
  "contact.name1": T("Emran", "عمران"),
  "contact.name2": T("Khammash<i>.</i>", "خماش<i>.</i>"),
  "foot.copy": T("© 2026 Emran Khammash · Doha, Qatar", "© 2026 عمران خماش · الدوحة، قطر"),
  "foot.top": T("Back to top <span aria-hidden=\"true\">↑</span>", "إلى أعلى الصفحة <span aria-hidden=\"true\">↑</span>", 1),

  "case.close": T("Close", "إغلاق"),
  "case.closeAria": T("Close case study", "إغلاق تفاصيل المشروع"),
  "case.prev": T("Previous", "السابق"),
  "case.next": T("Next", "التالي"),
  "case.visuals": T("Project visuals", "صور المشروع"),
  "case.problem": T("The problem", "المشكلة", 1),
  "case.role": T("My role", "مساهمتي", 1),
  "case.built": T("What I built", "التنفيذ", 1),
  "case.decision": T("A decision worth explaining", "قرار هندسي مهم", 1),
  "case.result": T("Outcome and status", "النتيجة والحالة الحالية", 1),
  "case.noLink": T("No public link: this is a local demo, so the visuals and walkthrough above are the way to see it.", "هذا نموذج يعمل محلياً ولم يُنشر على الإنترنت. يمكنك الاطلاع عليه من خلال الصور والعرض المصوّر أعلاه."),
  "case.walk": T("Walkthrough", "عرض مصوّر"),
  "case.walkLabel": T("40-second walkthrough: hero, menu, colour wipe, 3D viewer, box and demo checkout", "عرض مصوّر مدته 40 ثانية: الواجهة الرئيسية والقائمة والانتقال اللوني وعارض المنتج ثلاثي الأبعاد والصندوق وإتمام الطلب التجريبي"),

  "meta.title": T("Emran Khammash — AI & Automation Engineer in Doha", "عمران خماش — مهندس ذكاء اصطناعي وأتمتة في الدوحة"),
  "meta.desc": T("Emran Khammash builds AI systems, automations and web applications that make everyday work flow better. Selected work, case studies and contact.", "عمران خماش يبني أنظمة ذكاء اصطناعي وأتمتة وتطبيقات ويب تجعل العمل اليومي أسهل وأكثر سلاسة. أعمال مختارة وتفاصيل المشاريع وطرق التواصل."),
  "meta.ogTitle": T("Emran Khammash — AI & Automation Engineer", "عمران خماش — مهندس ذكاء اصطناعي وأتمتة"),
  "meta.ogDesc": T("AI systems, automations and web applications that make everyday work flow better. Selected work and case studies from Doha, Qatar.", "أنظمة ذكاء اصطناعي وأتمتة وتطبيقات ويب تجعل العمل اليومي أسهل وأكثر سلاسة. أعمال مختارة وتفاصيل مشاريع من الدوحة، قطر."),
  "meta.ogAlt": T("Emran Khammash, AI and automation engineer, framed portrait beside the headline", "عمران خماش، مهندس ذكاء اصطناعي وأتمتة، صورة شخصية مؤطرة بجوار العنوان الرئيسي"),
};

export const t = (k, vars) => {
  const v = pick(UI[k]);
  if (v === undefined) throw new Error("missing i18n key " + k);
  return vars ? v.replace(/\{(\w+)\}/g, (_, n) => vars[n]) : v;
};

/** Apply data-i18n / data-i18n-html / data-i18n-attr="attr:key,attr:key" to the static page. */
export function applyStatic(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = t(e.dataset.i18n)));
  root.querySelectorAll("[data-i18n-html]").forEach((e) => (e.innerHTML = t(e.dataset.i18nHtml)));
  root.querySelectorAll("[data-i18n-attr]").forEach((e) =>
    e.dataset.i18nAttr.split(",").forEach((pair) => { const [a, k] = pair.split(":"); e.setAttribute(a.trim(), t(k.trim())); })
  );
}

const origin = "https://emran-portfolio.omrankhammash.workers.dev";

/** Document language/direction and localized head metadata. `project` (optional) localizes title/description for a case study. */
export function applyHead(project) {
  const ar = state.lang === "ar";
  const root = document.documentElement;
  root.lang = state.lang;
  root.dir = ar ? "rtl" : "ltr";
  root.classList.toggle("is-ar", ar);
  const set = (sel, attr, val) => { const e = document.querySelector(sel); if (e) e.setAttribute(attr, val); };
  const nameOf = pick({ en: "Emran Khammash", ar: "عمران خماش" });
  const path = project ? "/work/" + project.slug : "/";
  const url = origin + path + (ar ? "?lang=ar" : "");
  document.title = project ? `${pick(project.name)} — ${nameOf}` : t("meta.title");
  const desc = project ? pick(project.line) : t("meta.desc");
  set('meta[name="description"]', "content", desc);
  set('link[rel="canonical"]', "href", url);
  const page = origin + path;
  set('link[rel="alternate"][hreflang="en"]', "href", page);
  set('link[rel="alternate"][hreflang="ar"]', "href", page + "?lang=ar");
  set('link[rel="alternate"][hreflang="x-default"]', "href", page);
  set('meta[property="og:url"]', "content", url);
  set('meta[property="og:title"]', "content", project ? document.title : t("meta.ogTitle"));
  set('meta[property="og:description"]', "content", project ? desc : t("meta.ogDesc"));
  set('meta[property="og:locale"]', "content", ar ? "ar_AR" : "en_US");
  set('meta[property="og:image:alt"]', "content", t("meta.ogAlt"));
  set('meta[name="twitter:title"]', "content", project ? document.title : t("meta.ogTitle"));
  set('meta[name="twitter:description"]', "content", project ? desc : t("meta.ogDesc"));
}

export function readLang() {
  return new URLSearchParams(location.search).get("lang") === "ar" ? "ar" : "en";
}
