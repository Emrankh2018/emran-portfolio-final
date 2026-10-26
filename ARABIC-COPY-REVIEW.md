# Arabic copy for review

Generated from `src/i18n.js` and `src/data.js` (run `node tools/make-arabic-review.mjs` to refresh). Arabic is written to be natural professional prose, not word-for-word; it was drafted by Claude and **has not been reviewed by a native Arabic speaker**. Please read the new drafts in Part A. Edit them in `src/data.js` / `src/i18n.js` (the second string of each `T(en, ar)` pair) or send corrections.

- **Part A: newly drafted, needs your review:** 146 strings.
- **Part B: reused verbatim from the original portfolio's approved Arabic** (`src/copy.ts`, `src/projects.ts`): 73 strings.
- Names identical in both languages (brand and technology names) are not listed: 4.

## Decisions worth checking
- Project names follow the original site: توب فيجن (Top Vision) and سهرة (Sahra) in Arabic; POP Shelf, Knightlight, AgentCheck, DataSentry, VetEase and Build Checkpoint stay Latin.
- "Omar Anouti" is left in Latin script inside Arabic sentences because I did not want to guess the Arabic spelling of the name. Please supply it if you want it in Arabic.
- Technology names, the email address, URLs, "GitHub", "Lichess", "CC0", "PGN" stay Latin. Dates use Latin digits as in the original ("18 أكتوبر 2026").
- Where the English was newly written after the original portfolio (status lines, capabilities, experiments, contact lead, Knightlight and POP Shelf case studies), the Arabic is new. Where meaning matched the original, the approved Arabic was reused.
- 26 Oct 2026 independent audit corrections (`bilingual-release-audit-2026-10-26.md`) are applied: every string changed in that pass is now listed in Part A (new draft, still awaiting native review) and no longer carries the reused-verbatim marker. Replacement wording is editorial and not yet owner-approved final copy.
- Factual limits are carried over unchanged: demo / local / not deployed / prototype / in development / academic labels and the Top Vision, Sahra, Knightlight, DataSentry and VetEase caveats.

## Part A: new drafts

| Area | Key | English | Arabic |
|---|---|---|---|
| Interface | intro.word | Emran. | عمران. |
| Interface | logo | Emran. | عمران. |
| Interface | logo.aria | Emran — home | عمران — الصفحة الرئيسية |
| Interface | nav.home | Home | الرئيسية |
| Interface | nav.mobile | Mobile | التنقل في القائمة |
| Interface | nav.footer | Footer | روابط التذييل |
| Interface | menu.open | Open menu | افتح القائمة |
| Interface | lang.label | العربية | English |
| Interface | lang.aria | العربية — switch the page to Arabic | English — التبديل إلى النسخة الإنجليزية |
| Interface | hero.h1a | Hi, I’m Emran. | مرحباً، أنا عمران. |
| Interface | hero.h1b | AI & Automation | مهندس ذكاء اصطناعي |
| Interface | hero.h1c | Engineer | وأتمتة |
| Interface | hero.cue | Scroll to About | انتقل إلى نبذة عني |
| Interface | about.title | AI systems, built for real work. | أنظمة ذكاء اصطناعي لتلبية احتياجات العمل الفعلية. |
| Interface | cap.title | Connected thinking. Useful systems. | أربط الأفكار لأبني أنظمة عملية. |
| Interface | cap.practice | In practice | مثال عملي |
| Interface | show.aria | Featured projects | المشاريع المميزة |
| Interface | scene.local | Runs locally · walkthrough in the case study | يعمل محلياً · عرض مصوّر في صفحة المشروع |
| Interface | more.title | More selected work | المزيد من الأعمال المختارة |
| Interface | more.text | More projects and open-source tools, with details on how they were built. | مشاريع وأدوات أخرى، مع تفاصيل تنفيذ كل منها. |
| Interface | more.case | Case study | تفاصيل المشروع |
| Interface | more.open | Open the {n} case study | افتح تفاصيل مشروع {n} |
| Interface | lab.title | Experiments & studies | تجارب ودراسات |
| Interface | lab.text | Academic projects, prototypes and personal tools, with their current stage clearly labelled. This collection excludes client work. | مشاريع أكاديمية ونماذج أولية وأدوات شخصية، مع توضيح مرحلة كل مشروع. لا تشمل هذه المجموعة مشاريع منفّذة لعملاء. |
| Interface | lab.filter | Filter experiments | تصفية التجارب |
| Interface | lab.all | All | الكل |
| Interface | lab.academic | Academic | أكاديمي |
| Interface | lab.prototype | Prototypes | نماذج أولية |
| Interface | lab.tools | Tools | أدوات |
| Interface | approach.see | See the {n} case study | اطّلع على تفاصيل مشروع {n} |
| Interface | contact.lead | Have a product to build, a workflow to improve, or an idea to bring to life? | هل لديك منتج تريد تطويره، أو سير عمل ترغب في تحسينه، أو فكرة تريد تنفيذها؟ |
| Interface | contact.text | Send a short note about your project and the challenges you want to solve. | أرسل لي نبذة عن مشروعك والتحديات التي ترغب في حلّها. |
| Interface | contact.subject | Project conversation | استفسار بشأن مشروع |
| Interface | contact.copy | Copy email address | نسخ البريد الإلكتروني |
| Interface | contact.copied | Copied ✓ | تم النسخ ✓ |
| Interface | contact.copiedMsg | Email address copied. | تم نسخ البريد الإلكتروني. |
| Interface | contact.selected | Selected: press Ctrl+C | حُدِّد: اضغط Ctrl+C |
| Interface | contact.selectedMsg | Copying was blocked. The address is selected: press Ctrl+C to copy it. | تعذّر النسخ تلقائياً. حُدِّد العنوان: اضغط Ctrl+C لنسخه. |
| Interface | contact.name1 | Emran | عمران |
| Interface | contact.name2 | Khammash. | خماش. |
| Interface | foot.copy | © 2026 Emran Khammash · Doha, Qatar | © 2026 عمران خماش · الدوحة، قطر |
| Interface | case.close | Close | إغلاق |
| Interface | case.closeAria | Close case study | إغلاق تفاصيل المشروع |
| Interface | case.prev | Previous | السابق |
| Interface | case.next | Next | التالي |
| Interface | case.visuals | Project visuals | صور المشروع |
| Interface | case.noLink | No public link: this is a local demo, so the visuals and walkthrough above are the way to see it. | هذا نموذج يعمل محلياً ولم يُنشر على الإنترنت. يمكنك الاطلاع عليه من خلال الصور والعرض المصوّر أعلاه. |
| Interface | case.walk | Walkthrough | عرض مصوّر |
| Interface | case.walkLabel | 40-second walkthrough: hero, menu, colour wipe, 3D viewer, box and demo checkout | عرض مصوّر مدته 40 ثانية: الواجهة الرئيسية والقائمة والانتقال اللوني وعارض المنتج ثلاثي الأبعاد والصندوق وإتمام الطلب التجريبي |
| Metadata | meta.title | Emran Khammash — AI & Automation Engineer in Doha | عمران خماش — مهندس ذكاء اصطناعي وأتمتة في الدوحة |
| Metadata | meta.desc | Emran Khammash builds AI systems, automations and web applications that make everyday work flow better. Selected work, case studies and contact. | عمران خماش يبني أنظمة ذكاء اصطناعي وأتمتة وتطبيقات ويب تجعل العمل اليومي أسهل وأكثر سلاسة. أعمال مختارة وتفاصيل المشاريع وطرق التواصل. |
| Metadata | meta.ogTitle | Emran Khammash — AI & Automation Engineer | عمران خماش — مهندس ذكاء اصطناعي وأتمتة |
| Metadata | meta.ogDesc | AI systems, automations and web applications that make everyday work flow better. Selected work and case studies from Doha, Qatar. | أنظمة ذكاء اصطناعي وأتمتة وتطبيقات ويب تجعل العمل اليومي أسهل وأكثر سلاسة. أعمال مختارة وتفاصيل مشاريع من الدوحة، قطر. |
| Metadata | meta.ogAlt | Emran Khammash, AI and automation engineer, framed portrait beside the headline | عمران خماش، مهندس ذكاء اصطناعي وأتمتة، صورة شخصية مؤطرة بجوار العنوان الرئيسي |
| Project: top-vision | line | A bilingual storefront, with the operational thinking behind it. | متجر إلكتروني بالعربية والإنجليزية، مع اهتمام بالأنظمة والعمليات التي تدعمه. |
| Project: top-vision | badge | Live client website · Arabic and English | موقع عميل منشور · بالعربية والإنجليزية |
| Project: top-vision | status | Client website · delivery recorded in the 18 October 2026 handoff | موقع عميل · التسليم موثّق في مذكرة تسليم 18 أكتوبر 2026 |
| Project: top-vision | solution | Built catalog, cart, checkout and guest-order flows alongside administration tools. Prepared the move to a VPS PostgreSQL database with verification and recovery documentation. | بنيت كتالوج المنتجات وسلة التسوق وخطوات إتمام الطلب، بما فيها الطلب دون إنشاء حساب، إلى جانب أدوات الإدارة. وجهّزت الانتقال إلى قاعدة بيانات PostgreSQL على خادم خاص افتراضي (VPS)، مع توثيق التحقق واستعادة البيانات. |
| Project: top-vision | link 1 | Visit the client website | زيارة موقع العميل |
| Project: top-vision | visual 1 alt text | Top Vision storefront, English version | واجهة متجر توب فيجن، النسخة الإنجليزية |
| Project: top-vision | visual 2 alt text | Top Vision storefront, Arabic right-to-left version | واجهة متجر توب فيجن، النسخة العربية من اليمين إلى اليسار |
| Project: pop-shelf | category | Personal project · Interactive commerce demo | مشروع شخصي · نموذج متجر إلكتروني تفاعلي |
| Project: pop-shelf | line | A shop that behaves like a display shelf. | متجر إلكتروني مستوحى من طريقة عرض المنتجات على الرفوف. |
| Project: pop-shelf | badge | Interactive demo · runs locally | عرض تفاعلي · يعمل محلياً |
| Project: pop-shelf | status | Local full-stack demo · not deployed · no payments taken | عرض محلي متكامل · غير منشور · لا تُحصَّل أي مدفوعات |
| Project: pop-shelf | problem | Many stores show products in a grid of cards. POP Shelf explores a shelf-inspired alternative: every figure owns a colour, and navigation, product pages and the cart all happen on the same shelf line. | تعرض كثير من المتاجر المنتجات في شبكة من البطاقات. يقدّم POP Shelf بديلاً مستوحى من رفوف العرض: لكل مجسّم لونه، ويجمع التنقل وصفحات المنتجات والسلة في المسار البصري نفسه. |
| Project: pop-shelf | role | Designed and built the whole stack: the React client and motion, the 3D viewer, the API and database, and the test suites. | صممت وبنيت المشروع من الواجهة إلى الخادم: واجهة React وحركاتها الانتقالية، وعارض المجسّمات ثلاثي الأبعاد، وواجهات API، وقاعدة البيانات، والاختبارات. |
| Project: pop-shelf | solution | Six original designer-toy figures, a shelf hero, a pinned shelf walk, colour-wipe navigation, a live draggable 3D product viewer with an image fallback, a server-held cart, a transactional demo checkout and admin tools for price, stock and orders. | ستة مجسّمات أصلية قابلة للاقتناء، وواجهة رئيسية على شكل رف، وعرض للمنتجات يبقى ثابتاً أثناء التمرير، وتنقلات لونية بين الصفحات. يضم المشروع عارضاً تفاعلياً ثلاثي الأبعاد مع صورة بديلة عند تعذّر عرضه، وسلة محفوظة على الخادم، وإتمام طلب تجريبياً يعتمد على معاملة في قاعدة البيانات، وأدوات لإدارة الأسعار والمخزون والطلبات. |
| Project: pop-shelf | decision | The server prices everything. The browser sends only figure slugs and quantities, money is integer cents, and checkout re-reads prices and decrements stock in one transaction, with an idempotency key so a double submit becomes one order. | يحدد الخادم الأسعار، ولا يرسل المتصفح سوى معرّفات المجسّمات والكميات. تُخزّن المبالغ بالسنتات كأعداد صحيحة. وعند إتمام الطلب، يعيد الخادم قراءة الأسعار ويحدّث المخزون ضمن معاملة واحدة في قاعدة البيانات، مع مفتاح يضمن عدم إنشاء أكثر من طلب عند تكرار الإرسال. |
| Project: pop-shelf | result | A working local demo with a recorded walkthrough, plus 79 API and unit tests and 33 browser journeys documented in its README. No payment is taken, nothing ships, and it is not deployed, so there is no public link. | نموذج محلي قابل للتجربة مع عرض مصوّر، ويوثّق ملف README الخاص بالمشروع 79 اختباراً للوحدات وواجهات برمجة التطبيقات، و33 سيناريو اختبار عبر المتصفح. لا تُحصّل مدفوعات ولا تُشحن منتجات، والمشروع غير منشور على الإنترنت. |
| Project: pop-shelf | visual 1 tab | Hero shelf | الرف الرئيسي |
| Project: pop-shelf | visual 1 alt text | POP Shelf hero with six designer-toy figures on one shelf | الواجهة الرئيسية في POP Shelf مع ستة مجسّمات على رفّ واحد |
| Project: pop-shelf | visual 2 tab | Shop | المتجر |
| Project: pop-shelf | visual 2 alt text | POP Shelf shop page listing the figures | صفحة المتجر في POP Shelf تعرض المجسّمات |
| Project: pop-shelf | visual 3 tab | 3D product | منتج ثلاثي الأبعاد |
| Project: pop-shelf | visual 3 alt text | POP Shelf product page with a live 3D figure and turn buttons | صفحة منتج في POP Shelf تضم مجسّماً تفاعلياً ثلاثي الأبعاد وأزراراً لتدويره |
| Project: pop-shelf | visual 4 tab | Box (cart) | الصندوق (السلة) |
| Project: pop-shelf | visual 4 alt text | POP Shelf cart drawer showing a figure, subtotal and checkout | لوحة سلة التسوق في POP Shelf، وتعرض مجسّماً والمجموع الفرعي وزر إتمام الطلب |
| Project: sahra | badge | Public preview · recommendations still being refined | نسخة منشورة للمعاينة · الاقتراحات قيد التحسين |
| Project: sahra | status | Public preview live · newer local recommendation engine still being refined | نسخة المعاينة العامة متاحة · محرّك الاقتراحات المحلي الأحدث قيد التحسين |
| Project: sahra | decision | Separate eligibility from ranking. Keep a shorter list when the evidence is weak, and make mood rules explicit enough to test. | فصلت شروط اختيار الأفلام عن ترتيب الاقتراحات. وعندما لا تتوفر معلومات كافية، أفضّل قائمة أقصر على اقتراحات ضعيفة، مع قواعد واضحة لملاءمة الأجواء يمكن اختبارها. |
| Project: sahra | result | The interface and recommendation rules are implemented. A newer local recommendation engine is still being refined, and its mood-fit validation has not yet reached its own target, so no accuracy figure is claimed. | نُفّذت الواجهة وقواعد اقتراح الأفلام. ولا يزال محرّك الاقتراحات المحلي الأحدث قيد التحسين؛ إذ لم تصل نتائج تقييم ملاءمة الأفلام للأجواء المطلوبة إلى المستوى المستهدف بعد، لذلك لا أقدّم نسبة دقة محددة. |
| Project: sahra | visual 1 alt text | Sahra landing page, English version | الصفحة الرئيسية لسهرة، النسخة الإنجليزية |
| Project: sahra | visual 2 alt text | Sahra landing page, Arabic right-to-left version | الصفحة الرئيسية لسهرة، النسخة العربية من اليمين إلى اليسار |
| Project: knightlight | category | Personal product · Chess learning | منتج شخصي · تعلّم الشطرنج |
| Project: knightlight | line | Chess practice that suits a beginner and a classroom. | تدريب على الشطرنج يناسب المبتدئ والصف الدراسي. |
| Project: knightlight | badge | In development · live app available | قيد التطوير · التطبيق متاح |
| Project: knightlight | status | In development · live app available · courses still being reviewed | قيد التطوير · التطبيق متاح · الدورات قيد المراجعة |
| Project: knightlight | problem | Beginners need regular, structured practice, and teachers need something they can use in a lesson without setting up accounts for every student. | يحتاج المبتدئون إلى تدريب منتظم ومنظَّم، ويحتاج المعلّمون إلى أداة يستخدمونها في الدرس دون إنشاء حسابات لكل طالب. |
| Project: knightlight | role | Product direction, React and TypeScript development, the practice engine and the lesson-content format. | توجيه المنتج، وتطوير React وTypeScript، ومحرّك التدريب، وصيغة محتوى الدروس. |
| Project: knightlight | solution | A static web app with local player profiles, a puzzle trainer, courses and lessons, spaced review, XP and streaks, a teacher analysis board, play against a bot and a local students area, plus a PGN-based lesson format for authoring courses. | تطبيق ويب ثابت يضم ملفات لاعبين محفوظة محلياً، وتدريبات على الألغاز، ودورات ودروساً، ومراجعة على فترات متباعدة، ونقاط خبرة وتتبعاً لأيام التدريب المتتالية، ولوحة تحليل للمعلّم، واللعب ضد الحاسوب، وقسماً محلياً للطلاب. ويستخدم تنسيق PGN لإعداد محتوى الدروس. |
| Project: knightlight | decision | Keep profiles, progress and backups on the device. Classroom use then needs no account service, and no student records have to leave the machine. | إبقاء الملفات الشخصية والتقدّم والنسخ الاحتياطية على الجهاز. فلا يحتاج استخدام الصف إلى خدمة حسابات، ولا تغادر سجلات الطلاب الجهاز. |
| Project: knightlight | result | Checked read-only on 26 October 2026, the live app opens puzzles, courses, a teacher analysis board, bot play and a local students area. The courses are marked as still being checked, and an internal audit on 19 October 2026 listed issues to fix before any classroom release; which of those are resolved in the live version has not been verified. Knightlight is therefore shown as in development, not as a finished classroom product. Puzzles come from the Lichess open database (CC0). | عند فحصه للقراءة فقط في 26 أكتوبر 2026، كان التطبيق المنشور يفتح الألغاز والدورات ولوحة تحليل المعلّم واللعب ضد روبوت ومنطقة طلاب محلية. الدورات معلَّمة بأنها ما زالت قيد المراجعة، وقد سجّلت مراجعة داخلية في 19 أكتوبر 2026 مشكلات يجب إصلاحها قبل أي إصدار للصفوف الدراسية؛ ولم يُتحقق ممّا حُلّ منها في النسخة المنشورة. لذلك يُعرض Knightlight قيد التطوير، لا كمنتج صفّي مكتمل. الألغاز من قاعدة بيانات Lichess المفتوحة (CC0). |
| Project: knightlight | link 1 | Open the live app | افتح التطبيق المنشور |
| Project: knightlight | visual 1 tab | Home | الرئيسية |
| Project: knightlight | visual 1 alt text | Knightlight home screen with level, streak and review cards | الشاشة الرئيسية في Knightlight مع بطاقات المستوى وسلسلة الأيام والمراجعة |
| Project: agentcheck | line | An agent score should come with an explanation. | تقييم الوكيل لا يكتمل دون تفسير النتيجة. |
| Project: agentcheck | status | Open source · v0.1.0 · fictional example traces | مفتوح المصدر · v0.1.0 · سجلات أمثلة افتراضية (محاكاة) |
| Project: agentcheck | visual 1 tab | Dashboard | لوحة العرض |
| Project: agentcheck | visual 1 alt text | AgentCheck dashboard showing a fictional delayed-parcel scenario with 100 of 100 score | لوحة AgentCheck تعرض سيناريو افتراضياً لطرد متأخر بنتيجة 100 من 100 |
| Project: datasentry | badge | Open source · in development | مفتوح المصدر · قيد التطوير |
| Project: datasentry | role | Built the ingestion and profiling engine, dataset comparison, CLI, local dashboard and adversarial validation fixtures. | طوّرت قراءة البيانات وتحليل جودتها، ومقارنة مجموعات البيانات، وأداة سطر الأوامر، ولوحة متابعة محلية، وحالات اختبار مصممة لكشف الأخطاء في الظروف غير المعتادة. |
| Project: datasentry | visual 1 tab | Comparison | المقارنة |
| Project: datasentry | visual 1 alt text | DataSentry dashboard comparing two fictional CSV files | لوحة DataSentry تقارن بين ملفَّي CSV افتراضيين |
| Experiment: vetease | label | Academic collaboration | تعاون أكاديمي |
| Experiment: vetease | status | University project · built with Omar Anouti | مشروع جامعي · بالتعاون مع Omar Anouti |
| Experiment: vetease | text | Appointments, pet health histories, adoption workflows and preliminary symptom support in one experience, built together with Omar Anouti. It explores how software can make pet care easier to manage. It is an academic project: not a deployed clinic system, and no diagnostic reliability is claimed. | يجمع المواعيد والسجل الصحي للحيوانات وإجراءات التبنّي والدعم الأولي لفهم الأعراض في تجربة واحدة. طوّرت هذا المشروع بالتعاون مع Omar Anouti. يستكشف كيف يمكن للبرمجيات أن تجعل رعاية الحيوانات الأليفة أسهل في الإدارة. هو مشروع أكاديمي: ليس نظاماً مطبّقاً في عيادة، ولا يُدّعى له أي موثوقية تشخيصية. |
| Experiment: vetease | stack 2 | Separate AI-related services | خدمات منفصلة متعلقة بالذكاء الاصطناعي |
| Experiment: whatsapp-agent | name | AI WhatsApp Business Agent | وكيل واتساب للأعمال بالذكاء الاصطناعي |
| Experiment: whatsapp-agent | label | Prototype | نموذج أولي |
| Experiment: whatsapp-agent | status | Local demo · no live providers | نموذج توضيحي محلي · دون ربط فعلي بالخدمات الخارجية |
| Experiment: whatsapp-agent | text | A demonstration of business messaging automation: a bilingual WhatsApp-style chat simulator, deterministic mock replies, knowledge matching, lead capture and a human-handoff queue over seeded Qatar cosmetics data. The WhatsApp, database and model providers are scaffolds, so the demo runs without credentials. It is separate from the Top Vision work. | نموذج توضيحي لأتمتة رسائل الأعمال، يضم محاكي محادثات بأسلوب واتساب بالعربية والإنجليزية، وردوداً محاكاة وفق قواعد ثابتة، ومطابقة الأسئلة بالمعلومات المتاحة، وتسجيل بيانات العملاء المحتملين، وقائمة انتظار لتحويل المحادثات إلى موظف عند الحاجة. يستخدم بيانات تجريبية معدّة مسبقاً لمتجر مستحضرات تجميل قطري. الربط بواتساب وقاعدة البيانات ونماذج الذكاء الاصطناعي ما زال هيكلاً أولياً غير مفعّل، لذلك يعمل العرض دون بيانات اعتماد. هذا مشروع منفصل عن توب فيجن. |
| Experiment: doc-explainer | name | AI Document Explainer | شارح المستندات بالذكاء الاصطناعي |
| Experiment: doc-explainer | label | Prototype | نموذج أولي |
| Experiment: doc-explainer | status | Local prototype · mock AI mode | نموذج أولي محلي · استجابات محاكاة دون نموذج ذكاء اصطناعي فعلي |
| Experiment: doc-explainer | text | Fictional rental, insurance and university documents, or pasted and uploaded .txt text, become plain-language summaries with dates, fees, obligations and red flags, plus questions answered with citations to the source passage. It runs in a mock AI mode; PDF upload is a scaffold, and it is not legal or official advice. | نموذج توضيحي يستخدم مستندات افتراضية للإيجار والتأمين والجامعة، أو نصوصاً ملصقة وملفات TXT، لعرض ملخصات مبسطة للمواعيد والرسوم والالتزامات والنقاط التي تستدعي الانتباه، مع إجابات مرتبطة بمقاطع من المصدر. الاستجابات في هذه النسخة محاكاة وليست ناتجة عن نموذج ذكاء اصطناعي فعلي. رفع ملفات PDF ما زال جزءاً أولياً غير مكتمل، والمخرجات ليست استشارة قانونية أو رأياً رسمياً. |
| Experiment: build-checkpoint | label | Personal tool | أداة شخصية |
| Experiment: build-checkpoint | status | In development | قيد التطوير |
| Experiment: build-checkpoint | text | A personal local tool for AI-assisted coding that works from explicit intent, phased plans, review and resumable checkpoints. It is in active development and not a finished product. | أداة شخصية تعمل محلياً لتنظيم البرمجة بمساعدة الذكاء الاصطناعي، انطلاقاً من هدف واضح وخطة على مراحل، مع مراجعة العمل وحفظ نقاط يمكن استئنافه منها. الأداة ما زالت قيد التطوير وليست منتجاً مكتملاً. |
| Experiment: build-checkpoint | stack 1 | Local workflow tooling | أدوات سير عمل محلية |
| Experiment: dashboard-demo | name | Spreadsheet dashboard demo | نموذج لوحة متابعة لجدول بيانات |
| Experiment: dashboard-demo | label | Small experiment | تجربة صغيرة |
| Experiment: dashboard-demo | status | Fictional data · embedded snapshot | بيانات تجريبية · نسخة ثابتة من البيانات |
| Experiment: dashboard-demo | text | A small experiment that turns 15 fictional inquiries into a self-contained dashboard snapshot: 6 new, 5 follow-up and 4 booked. The data is embedded, with no live sync and no client outcome behind it. | تجربة تحوّل جدولاً يضم 15 استفساراً افتراضياً إلى لوحة متابعة مستقلة: 6 استفسارات جديدة، و5 تحتاج إلى متابعة، و4 حالات حجز مؤكدة. البيانات محفوظة داخل الصفحة ولا تتزامن مع مصدر خارجي، والمثال لا يمثل نتائج فعلية لعميل. |
| Capability 1 | tag | Web products & commerce | منتجات الويب والتجارة |
| Capability 1 | title | Storefronts that run on solid ground | متاجر تقوم على أساس متين |
| Capability 1 | text | Bilingual shops, admin tools and checkout flows, built with the data and operations behind them in mind. | متاجر بالعربية والإنجليزية، وأدوات إدارة، وخطوات واضحة لإتمام الطلب، مع مراعاة إدارة البيانات ومتطلبات التشغيل. |
| Capability 2 | tag | AI tools & assistants | أدوات ومساعدات الذكاء الاصطناعي |
| Capability 2 | title | Assistants with clear boundaries | مساعدون بحدود واضحة |
| Capability 2 | text | Tools that say what they know and hand off when they should. These are demonstrations, not production deployments. | أدوات تعمل ضمن المعلومات المتاحة لها وتحوّل المحادثة إلى موظف عند الحاجة. المشاريع المعروضة هنا نماذج توضيحية وليست أنظمة منشورة للاستخدام الفعلي. |
| Capability 2 | chip 1 | Document Explainer | شارح المستندات |
| Capability 2 | chip 2 | WhatsApp agent demo | عرض وكيل واتساب |
| Capability 3 | title | Connected systems that handle exceptions | أنظمة مترابطة تراعي الحالات الاستثنائية |
| Capability 3 | chip 1 | Top Vision data cutover | نقل بيانات توب فيجن |
| Capability 3 | chip 2 | Sahra catalog integration | ربط كتالوج سهرة |
| Capability 4 | tag | Data & evaluation | البيانات والتقييم |
| Capability 4 | title | Results you can inspect | نتائج يمكن فحصها |
| Capability 4 | text | Explainable evaluation, data profiling and explicit rules that can be tested. | تقييم قابل للتفسير، وتحليل للبيانات، وقواعد صريحة يمكن اختبارها. |
| Approach step 1 | title | Understand the problem | فهم المشكلة |
| Approach step 1 | practice | Top Vision: bilingual shoppers, shop administrators, and the data that had to survive a move. | توب فيجن: تجربة تسوق بالعربية والإنجليزية، وأدوات لإدارة المتجر، ونقل البيانات دون فقدانها. |
| Approach step 2 | title | Design the experience | تصميم التجربة |
| Approach step 2 | practice | Sahra: eligibility separated from ranking before any interface polish. | سهرة: فصل شروط اختيار الأفلام عن طريقة ترتيب الاقتراحات، قبل تحسين الواجهة. |
| Approach step 3 | title | Build and integrate | البناء والتكامل |
| Approach step 3 | practice | POP Shelf: server-owned prices and a single-transaction checkout. | POP Shelf: أسعار يحددها الخادم، وإتمام طلب في معاملة واحدة. |
| Approach step 4 | title | Test and refine | الاختبار والتحسين |
| Approach step 4 | practice | DataSentry: adversarial CSV fixtures, and a release held until export checks pass. | DataSentry: اختبارات بملفات CSV تتضمن حالات صعبة، وتأجيل الإصدار إلى حين التحقق من تصدير التقارير. |

## Part B: reused from the original (already approved)

| Area | Key | Arabic |
|---|---|---|
| Interface | skip | انتقل إلى المحتوى |
| Interface | nav.about | نبذة عني |
| Interface | nav.capabilities | ماذا أبني |
| Interface | nav.work | أعمالي |
| Interface | nav.approach | منهجي |
| Interface | nav.contact | تواصل |
| Interface | nav.talk | لنتحدث |
| Interface | nav.primary | التنقل الرئيسي |
| Interface | menu.close | أغلق القائمة |
| Interface | menu.aria | القائمة |
| Interface | hero.eyebrow | الدوحة، قطر |
| Interface | hero.lede | أبني أنظمة ذكاء اصطناعي وأتمتة وتطبيقات ويب تجعل العمل اليومي أسهل وأكثر سلاسة. |
| Interface | hero.cta1 | استعرض أعمالي |
| Interface | hero.alt | عمران خماش، مهندس ذكاء اصطناعي وأتمتة |
| Interface | about.eyebrow | نبذة عني |
| Interface | about.p1 | أنا عمران خماش، مهندس ذكاء اصطناعي وأتمتة مقيم في الدوحة. أصمم وأبني أنظمة ذكاء اصطناعي ووكلاء أذكياء، وأتمتة للأعمال، وتطبيقات ويب متكاملة من الواجهة إلى الخادم. |
| Interface | about.p2 | أربط الواجهات والخدمات والبيانات في حلول عملية، من المواقع ثنائية اللغة إلى مسارات العمل المؤتمتة. أعمل على المشروع من فهم المشكلة وتصميم الحل إلى التنفيذ والاختبار، مع التركيز على قرارات واضحة، وتجربة استخدام سهلة، وأنظمة يمكن الاعتماد عليها. |
| Interface | cap.eyebrow | ماذا أبني |
| Interface | work.eyebrow | أعمال مختارة |
| Interface | work.title | كل مشروع يبدأ بمشكلة حقيقية. |
| Interface | work.lede | أعمال لعملاء، ومنتجات شخصية، وأدوات مفتوحة المصدر. القرارات وراء الواجهة تستحق الاهتمام بقدر الواجهة نفسها. |
| Interface | scene.problem | المشكلة |
| Interface | scene.part | مساهمتي |
| Interface | scene.read | اقرأ تفاصيل المشروع |
| Interface | stack.aria | التقنيات |
| Interface | approach.eyebrow | من السؤال إلى برنامج يعمل |
| Interface | approach.title | طريق واضح وسط التعقيد. |
| Interface | contact.eyebrow | تواصل |
| Interface | contact.email | راسل عمران |
| Interface | contact.github | حسابي على GitHub |
| Interface | foot.top | إلى أعلى الصفحة ↑ |
| Interface | case.problem | المشكلة |
| Interface | case.role | مساهمتي |
| Interface | case.built | التنفيذ |
| Interface | case.decision | قرار هندسي مهم |
| Interface | case.result | النتيجة والحالة الحالية |
| Project: top-vision | name | توب فيجن |
| Project: top-vision | category | عمل لعميل · تجارة إلكترونية |
| Project: top-vision | problem | احتاجت شركة قطرية لمنتجات العناية إلى تجربة تسوّق بالعربية والإنجليزية، وإدارة عملية، ومسار واضح لحماية بياناتها. |
| Project: top-vision | role | تطوير واجهات المتجر والإدارة، وربط خدمات التجارة، والعمل على نقل قاعدة البيانات واستعادتها. |
| Project: top-vision | decision | تعاملت مع نقل قاعدة البيانات كتغيير تشغيلي: مطابقة البيانات، وتحديد جهة واحدة للكتابة، والتحقق من الاستعادة قبل التسليم. |
| Project: top-vision | result | يوثّق تسليم 18 أكتوبر 2026 قبول الموقع وإتمام الانتقال إلى الخادم الخاص. لم أعد اختبار الدفع وتسجيل الدخول ضمن هذا المعرض، ومساعد واتساب مشروع منفصل. |
| Project: sahra | name | سهرة |
| Project: sahra | category | منتج شخصي · اقتراحات أفلام |
| Project: sahra | line | بحث أقل، وقائمة أفلام مختارة بعناية لسهرتك. |
| Project: sahra | problem | اختيار فيلم يتحوّل بسهولة إلى تصفّح طويل. بعض المشاهدين يبدأون بجوّ السهرة، وآخرون يعرفون الأنواع والشروط التي يريدونها. |
| Project: sahra | role | تصميم المنتج، وتطوير واجهة بلغتين، وربط الكتالوج، وبناء قواعد الاقتراح والتحقق منها. |
| Project: sahra | solution | طوّرت مسارات بالعربية والإنجليزية لاكتشاف الأفلام حسب الجوّ أو تحديد الأنواع مباشرة، مع قائمة قصيرة تراعي الوقت ورفقة المشاهدة وبيانات الكتالوج. |
| Project: sahra | link 1 | استعرض النسخة المنشورة |
| Project: agentcheck | name | AgentCheck |
| Project: agentcheck | category | مفتوح المصدر · تقييم الوكلاء |
| Project: agentcheck | badge | مفتوح المصدر · v0.1.0 |
| Project: agentcheck | problem | قد تبدو الإجابة مقنعة رغم غياب استدعاء أداة أو خطأ معاملاته أو عدم السماح به. والنتيجة الإجمالية وحدها لا تشرح السبب. |
| Project: agentcheck | role | صمّمت وبنيت محرّك التقييم الحتمي، ونماذج المدخلات، وأداة سطر الأوامر، ولوحة العرض، والسيناريوهات الافتراضية والاختبارات. |
| Project: agentcheck | solution | يقارن سجلات التنفيذ بسيناريوهات محددة: اختيار الأداة، وأنواع المعاملات، والترتيب، والاستدعاءات الناقصة وغير المتوقعة، والعبارات المطلوبة. ويعرض تفسير كل فحص في JSON ولوحة تفاعلية. |
| Project: agentcheck | decision | أبقيت السجلات بيانات لا تُنفّذ، والتقييم محليًا. القواعد الدقيقة تجعل النتيجة قابلة للتكرار، والحدود الموثّقة توضّح أنها ليست مقياسًا لذكاء النموذج. |
| Project: agentcheck | result | يوفّر الإصدار 0.1.0 تقارير مفسّرة وشروط نجاح عبر سطر الأوامر. الأمثلة المرفقة محاكاة افتراضية؛ ولا يتضمن تقييم نموذج حي أو تنفيذ أدوات. |
| Project: agentcheck | link 1 | تصفّح الشيفرة |
| Project: datasentry | name | DataSentry |
| Project: datasentry | category | مفتوح المصدر · جودة البيانات |
| Project: datasentry | line | افهم بياناتك قبل أن تقرّر ما الذي يحتاج إلى تغيير. |
| Project: datasentry | status | مفتوح المصدر · التحقق من الإصدار معلّق |
| Project: datasentry | problem | قد تخفي ملفات CSV قيمًا ناقصة وتكرارًا وصيغًا غير متسقة. وقد يفسد التنظيف التلقائي المعرّفات أو يمحو فروقًا مهمة. |
| Project: datasentry | solution | يفحص النواقص والتكرار المطابق وأنواع القيم بحذر، ويرصد الشذوذ بطريقة IQR والاختلافات النصية. ويقارن البنية ومعدلات الجودة، مع أدلة وتقارير JSON إجمالية. |
| Project: datasentry | decision | حافظت على النصوص الأصلية وفصلت الحقائق المرصودة عن التحذيرات الاستدلالية. يفحص البيانات دون تعديل صامت، ويستبعد قيم الحقول الأصلية من التقارير المصدّرة. |
| Project: datasentry | result | صحّحت المراجعة حساب فروق النقاط المئوية ووسّعت تغطية الحالات الحدّية. يبقى الإصدار معلّقًا لحين التحقق من حفظ تقارير المتصفح في بيئة معتمدة، دون وسم إصدار منشور. |
| Project: datasentry | link 1 | تصفّح الشيفرة |
| Capability 3 | tag | الأتمتة والتكاملات |
| Capability 3 | text | ربط الأدوات التي يستخدمها العمل بالفعل، مع العناية بالحالات الاستثنائية بقدر المسار المعتاد. |
| Approach step 1 | text | أبدأ بالأشخاص وسير العمل والنتيجة المفيدة لهم. أحدد المشكلة قبل اختيار الأدوات. |
| Approach step 2 | text | أرسم أبسط نظام يحقق الهدف، وأوضح حدوده وتدفق البيانات والمفاضلات قبل التنفيذ. |
| Approach step 3 | text | أربط الأجزاء في منتج يعمل، بتنفيذ مركز وكود واضح يسهل فهمه وصيانته. |
| Approach step 4 | text | أختبر القرارات على سلوك فعلي. أفحص الحالات الطرفية وتجربة الاستخدام، وأوثق ما لم يُحسم بعد. |
