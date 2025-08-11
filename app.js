// =======================
// Config
// =======================
const WA_NUMBER = "249906933335";
const WA_DEFAULT_EN = `https://wa.me/${WA_NUMBER}?text=Hello%20MPH%2C%20I%E2%80%99m%20interested%20in%20%5BService/Course%5D.%20Please%20share%20pricing%20and%20payment%20options.`;
const WA_DEFAULT_AR = `https://wa.me/${WA_NUMBER}?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%20MPH%D8%8C%20%D9%84%D8%AF%D9%8A%20%D8%A7%D9%87%D8%AA%D9%85%D8%A7%D9%85%20%D8%A8%D9%80%20%5B%D8%AE%D8%AF%D9%85%D8%A9/%D9%83%D9%88%D8%B1%D8%B3%5D.%20%D8%A3%D8%B1%D8%AC%D9%88%20%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B3%D8%B9%D8%A7%D8%B1%20%D9%88%D8%AE%D9%8A%D8%A7%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AF%D9%81%D8%B9.`;
const WA_ATS_EN = `https://wa.me/${WA_NUMBER}?text=Hello%20MPH%2C%20I%E2%80%99d%20like%20the%20free%20ATS%20CV%20review.%20Here%20is%20my%20CV%20and%20role%20of%20interest%3A%20%E2%80%A6`;
const WA_ATS_AR = `https://wa.me/${WA_NUMBER}?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%D8%8C%20%D8%A3%D9%88%D8%AF%20%D9%81%D8%AD%D8%B5%20ATS%20%D8%A7%D9%84%D9%85%D8%AC%D8%A7%D9%86%D9%8A%20%D9%84%D9%84%D8%B3%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9.%20%D9%87%D8%B0%D9%87%20%D8%B3%D9%8A%D8%B1%D8%AA%D9%8A%20%D9%88%D8%A7%D9%84%D9%88%D8%B8%D9%8A%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%87%D8%AF%D9%81%D8%A9%3A%20%E2%80%A6`;

// =======================
// Storage helpers
// =======================
const storage = {
  get lang(){ try{ return localStorage.getItem('mph_lang') || null; }catch{ return null; } },
  set lang(v){ try{ localStorage.setItem('mph_lang', v); }catch{} },
  get consent(){ try{ return localStorage.getItem('mph_consent') === 'true'; }catch{ return false; } },
  set consent(v){ try{ localStorage.setItem('mph_consent', v ? 'true' : 'false'); }catch{} }
};

// =======================
// Language detection
// =======================
function initialLang(){
  const saved = storage.lang;
  if(saved) return saved;
  if(typeof location !== 'undefined' && location.hash.includes('en')) return 'en';
  return 'ar';
}
let LANG = initialLang();

// =======================
// i18n dictionary
// =======================
const i18n = {
  ar: {
    skip: "تجاوز إلى المحتوى الرئيسي",
    brand_aria: "العودة إلى بداية الصفحة - MedProHub (MPH)",
    nav_main: "التنقل الرئيسي",
    lang_switch: "مبدّل اللغة",
    tagline: "خدمات مهنية طبية متميزة بقيادة نخبة من الأطباء والكوادر الصحية",
    "nav.about":"من نحن",
    "nav.services":"خدماتنا",
    "nav.courses":"الكورسات",
    "nav.ats":"مراجعة ATS المجانية للسيرة الذاتية",
    "nav.institutions":"للمؤسسات الصحية",
    "nav.resources":"موارد",
    "nav.faq":"الأسئلة الشائعة",
    "nav.contact":"تواصل معنا",

    "hero.headline":"ارتقِ بمسيرتك الطبية مع خدمات مهنية يقودها أطباء",
    "hero.sub":"تقدّم MedProHub (MPH) سير ذاتية متوافقة مع ATS، وتحسين حساب LinkedIn، وسياسات وإجراءات وفق معايير WHO، واستشارات الذكاء الاصطناعي في الرعاية الصحية، وكورسات عملية للعاملين في القطاع الصحي في السودان والشرق الأوسط وأفريقيا.",
    "hero.cta1":"اطلب الأسعار عبر واتساب",
    "hero.cta2":"عرض كتالوج واتساب",
    trust_badges: "شارات الثقة",
    hero_illustration_alt: "رسم توضيحي مجرد للرعاية الصحية",

    "badges.b1":"يقوده أطباء",
    "badges.b2":"متوافق مع إرشادات WHO",
    "badges.b3":"ثنائي اللغة عربي/إنجليزي",

    "about.title":"من نحن",
    "about.body":"نحن في MedProHub (MPH) فريق تقوده كوادر طبية لتقديم دعم مهني متخصّص للعاملين في القطاع الصحي. نُعدّ سيرًا ذاتية متوافقة مع أنظمة ATS، ونطوّر الحسابات المهنية، ونكتب بروتوكولات وسياسات طبية متوافقة مع معايير WHO، ونقدّم استشارات لدمج الذكاء الاصطناعي في الرعاية الصحية. نعمل بمعايير عالمية ونتائج ملموسة وباللغتين العربية والإنجليزية، ونخدم السودان والشرق الأوسط وأفريقيا مع قابلية للتوسع عالميًا.",
    "about.who.method":"منهجية “متوافق مع WHO”",
    "about.who.note":"نعني بالمواءمة مع WHO الاعتماد على وثائق عامة وإرشادات منشورة لمنظمة الصحة العالمية عند تطوير السياسات وSOPs (مثل: WHO Guidelines on Digital Health وTelemedicine وPatient Safety). لسنا جهة معتمِدة ولا نقدم اعتماد WHO.",

    "services.title":"خدماتنا",
    "services.s1.title":"كتابة سيرة ذاتية متوافقة مع ATS",
    "services.s1.desc":"نُنشئ سيرًا احترافية صديقة لأنظمة التتبع ATS ومتوافقة مع معايير التوظيف الحديثة.",
    "services.s2.title":"تحسين حساب LinkedIn المهني",
    "services.s2.desc":"تطوير الملف المهني لزيادة فرص الظهور والتواصل والتوظيف.",
    "services.s3.title":"كتابة خطابات التغطية والتوصية",
    "services.s3.desc":"خطابات تغطية وتوصية مقنعة تُبرز نقاط قوّتك وخبراتك.",
    "services.s4.title":"كتابة بروتوكولات وسياسات وفق WHO",
    "services.s4.desc":"سياسات وإجراءات تشغيلية قياسية مخصّصة ومتوافقة مع إرشادات WHO.",
    "services.s5.title":"مراجعة ATS المجانية للسيرة الذاتية",
    "services.s5.desc":"فحص سريع مع توصيات عملية لتحسين سيرتك الذاتية.",
    "services.s6.title":"استشارات مهنية مخصّصة",
    "services.s6.desc":"إرشاد فردي حول السيرة وLinkedIn والتحضير للمقابلات.",
    "services.s7.title":"ترجمة محتوى طبي (عربي/إنجليزي)",
    "services.s7.desc":"ترجمة دقيقة للسير والمقالات والأبحاث الطبية.",
    "services.s8.title":"استشارات سياسات وإجراءات للمؤسسات الصحية",
    "services.s8.desc":"تطوير الحوكمة السريرية والسياسات والإجراءات للمؤسسات.",
    "services.s9.title":"دمج الذكاء الاصطناعي في الرعاية الصحية",
    "services.s9.desc":"استراتيجية وتطبيق لدمج الذكاء الاصطناعي في المسارات السريرية والإدارية.",
    "services.s10.title":"تدريب على التكنولوجيا الصحية المتقدمة",
    "services.s10.desc":"ورش عمل مخصّصة حول أدوات الذكاء الاصطناعي وتقنيات الصحة الحديثة.",
    "services.s11.title":"كورسات وورش عمل في الذكاء الاصطناعي الطبي",
    "services.s11.desc":"تدريب محدث حول تطبيقات الذكاء الاصطناعي والممارسات البيانية.",
    "services.s12.title":"تفعيل وخدمات الطب عن بُعد",
    "services.s12.desc":"إطلاق وتحسين خدمات الرعاية الافتراضية من البداية للنضج.",

    "courses.title":"الكورسات (صوت + PDF)",
    "courses.intro":"كورسات عملية بصيغة صوتية مع كتيّبات مختصرة وشهادات إتمام. للتسجيل والأسعار تواصل عبر واتساب.",
    "courses.acc":"حالة الاعتماد: شهادة إتمام غير معتمدة CME/CPD.",
    "courses.c1.title":"الذكاء الاصطناعي في الطب (Audio + PDF)",
    "courses.c1.copy":"دورة تطبيقية تغطي الأساسيات والبيانات والخصوصية، استخدام نماذج اللغة الكبيرة في سير العمل السريري، الـPrompting للأطباء، الأخلاقيات والحوكمة وقياس الأثر، وخطة تبنٍّ لمدة 30 يومًا. تشمل شهادة ودعم عبر واتساب.",
    "courses.c1.cta":"اطلب السعر وسجّل عبر واتساب",
    "courses.c2.title":"أساسيات الطب عن بُعد (Audio + PDF)",
    "courses.c2.copy":"أطلق عيادتك الافتراضية أو حسّنها: نماذج الرعاية، سير العمل والفرز، التوثيق والجودة، سياسات وإجراءات متوافقة مع WHO، مؤشرات الأداء، وخطة إطلاق خلال 14 يومًا. تتضمن قوالب قابلة للتعديل وشهادة.",
    "courses.c2.cta":"اطلب السعر وسجّل عبر واتساب",

    "ats.title":"مراجعة ATS المجانية للسيرة الذاتية (رد خلال 24 ساعة)",
    "ats.body":"أرسل سيرتك الذاتية عبر واتساب لتحصل على فحص ATS سريع مع توصيات عملية خلال 24 ساعة. سيرة واحدة لكل شخص. لإعادة الصياغة الكاملة، تواصل معنا.",
    "ats.region":"طلب مراجعة ATS",
    "ats.banner":"احصل على فحص سريع وتوصيات عملية عبر واتساب.",
    "ats.cta":"أرسل سيرتك لفحص ATS الآن",

    "inst.title":"للمؤسسات الصحية",
    "inst.body":"نساعد المستشفيات والمراكز والمنظمات الصحية في تطوير سياسات وإجراءات متوافقة مع WHO، وتقييم الجاهزية للذكاء الاصطناعي، ودمجه في سير العمل، وتدريب الكوادر. تواصلوا معنا لمناقشة النطاق والجدول الزمني.",
    "inst.cta":"ناقشنا احتياجاتكم عبر واتساب",

    "why.title":"لماذا MedProHub؟",
    "why.l1":"فريق يقوده أطباء ويفهم السياق السريري",
    "why.l2":"التزام بمعايير WHO وأفضل الممارسات",
    "why.l3":"تسليم باللغتين العربية والإنجليزية",
    "why.l4":"تركيز على النتائج وسرعة الإنجاز",
    "why.l5":"ثقة العاملين في السودان والمنطقة",
    "why.c1.t":"لقطة حالة -- سيرة ذاتية",
    "why.c1.d":"قبل: سيرة 6 صفحات غير مُهيكلة. بعد: 2 صفحة متوافقة مع ATS مع كلمات مفتاحية. نتيجة: مقابلات خلال 4--8 أسابيع.",
    "why.c2.t":"لقطة حالة -- سياسات Telemedicine",
    "why.c2.d":"تطوير SOPs وKPI لمركز افتراضي. نتيجة: زمن انتظار أقل 32% خلال شهرين.",
    "why.c3.t":"شهادات مختصرة",
    "why.c3.d1":"“مراجعة السيرة وفق ATS أوصلتني لمقابلات سريعًا.” -- د. م. أ.، السودان",
    "why.c3.d2":"“سياسات واضحة وسهلة التطبيق.” -- مديرة جودة، السعودية",

    "res.title":"موارد",
    "res.r1.t":"نموذج SOP للطب عن بُعد (مجاني)",
    "res.r1.d":"قالب مختصر قابل للتعديل لبدء SOP في عيادتك الافتراضية.",
    "res.r1.btn":"حمّل نموذج SOP مجاني",
    "res.r1.btn_aria":"حمّل نموذج SOP مجاني",
    "res.r2.t":"نموذج تقرير مراجعة ATS (مجاني)",
    "res.r2.d":"مثال لتقرير مراجعة يُظهر الملاحظات العامة ومؤشرات القابلية للقراءة.",
    "res.r2.btn":"حمّل نموذج تقرير ATS",
    "res.r2.btn_aria":"حمّل نموذج تقرير ATS",
    "res.r3.t":"حزمة أوامر الذكاء الاصطناعي للأطباء",
    "res.r3.d":"قريبًا",

    "gl.title":"مصطلحات فنية",
    "gl.ats":"نظام تتبّع المتقدمين: برامج تفحص السير ذاتيًا وتستخرج الكلمات المفتاحية وتقيّم الملاءمة.",
    "gl.llm":"نموذج لغة كبير: نماذج ذكاء اصطناعي تتعامل مع النصوص وتدعم مهامًا مثل التلخيص والتوثيق.",
    "gl.sop":"إجراءات التشغيل القياسية: خطوات معتمدة لتنفيذ المهام لضمان الجودة والاتساق.",
    "gl.kpi":"مؤشرات الأداء الرئيسية: مقاييس لقياس جودة الخدمة، مثل زمن الانتظار ومعدل الرضا.",
    "gl.tm":"الطب عن بُعد: تقديم الرعاية الصحية باستخدام الاتصال المرئي/الهاتفي والمنصات الرقمية.",
    "gl.who.t":"مواءمة WHO",
    "gl.who.d":"اتباع الإرشادات العامة المنشورة لمنظمة الصحة العالمية عند إعداد السياسات والإجراءات.",

    "req.title":"نموذج طلب سريع",
    "req.body":"اختر الخدمة وقدّم طلبًا مختصرًا. يمكنك الإرسال عبر واتساب أو البريد الإلكتروني. سياسات الخصوصية تنطبق.",
    "req.name":"الاسم",
    "req.name_ph":"اسمك الكامل",
    "req.email":"البريد الإلكتروني (اختياري)",
    "req.email_ph":"you@example.com",
    "req.service":"الخدمة",
    "req.choose":"اختر خدمة",
    "req.prefer":"طريقة التواصل المفضلة",
    "req.pref.wa":"واتساب",
    "req.pref.mail":"البريد الإلكتروني",
    "req.msg":"رسالتك",
    "req.msg_ph":"نبذة عن احتياجك أو رابط ملفك الشخصي",
    "req.help":"لن نطلب منك معلومات صحية محمية. يُرجى عدم إرسال بيانات مرضى.",
    "req.consent":"أوافق على <a href=\"#privacy\">سياسة الخصوصية</a> واستخدام واتساب/البريد لمعالجة طلبي.",
    "req.send_wa":"إرسال عبر واتساب",
    "req.send_wa_aria":"إرسال الطلب عبر واتساب",
    "req.send_mail":"إرسال عبر البريد",
    "req.send_mail_aria":"إرسال الطلب عبر البريد الإلكتروني",
    "req.book_15":"احجز استشارة 15 دقيقة",
    "req.book_15_aria":"احجز استشارة 15 دقيقة",
    "req.ics":"ملف تقويم (ICS)",
    "req.ics_aria":"حمّل ملف تقويم لجدولة استشارة",

    "faq.title":"الأسئلة الشائعة",
    "faq.q1":"كيف أحصل على الأسعار؟",
    "faq.a1":"تواصل عبر واتساب وسنشارك الأسعار وخيارات الدفع حسب احتياجك.",
    "faq.q2":"ما اللغات المتاحة؟",
    "faq.a2":"العربية والإنجليزية. يمكن تسليم المخرجات بأيٍّ منهما أو كليهما.",
    "faq.q3":"هل تشمل الكورسات شهادة؟",
    "faq.a3":"نعم، شهادة إتمام لكل كورس (غير معتمدة CME/CPD حاليًا).",
    "faq.q4":"هل مراجعة ATS مجانية؟",
    "faq.a4":"نعم -- سيرة واحدة للشخص مع رد خلال 24 ساعة.",
    "faq.q5":"كيف يتم تسليم المواد؟",
    "faq.a5":"روابط تنزيل آمنة تُرسل عبر واتساب والبريد بعد التأكيد.",
    "faq.q6":"هل تقدمون تدريبًا للمؤسسات؟",
    "faq.a6":"نعم -- ورش عمل مخصّصة وتطوير سياسات وإجراءات.",

    "contact.title":"تواصل معنا",
    "contact.whatsapp":"واتساب",
    "contact.chat_wa":"تواصل عبر واتساب",
    "contact.chat_wa_aria":"تواصل عبر واتساب مع MedProHub",
    "contact.catalog":"كتالوج واتساب",
    "contact.catalog_desc":"استعرض الخدمات على واتساب",
    "contact.view_catalog":"عرض كتالوج واتساب",
    "contact.view_catalog_aria":"عرض كتالوج واتساب MedProHub",
    "contact.email":"البريد الإلكتروني",
    "contact.call_label":"اتصال: +249 90 693 3335",
    "contact.call_aria":"الاتصال عبر الهاتف",
    "contact.mailto":"إرسال بريد إلى MedProHub",
    "contact.sla":"نحاول الرد خلال 24--48 ساعة.",

    "legal.disclaimer":"المحتوى للتعليم والتطوير المهني فقط، وليس نصيحة طبية فردية.",
    "legal.privacy":"الخصوصية",
    "legal.terms":"الشروط",
    "privacy.body1":"نجمع أقل قدر من البيانات اللازمة لمعالجة طلباتكم (الاسم، معلومات الاتصال، تفاصيل مهنية). لا نطلب معلومات صحية محمية (PHI) ولا بيانات مرضى. تُخزّن المراسلات على مزودات البريد/واتساب وتُستخدم لإنجاز الخدمة ثم تُحذف دوريًا خلال 90 يومًا ما لم يتطلب القانون الاحتفاظ. لا نبيع بياناتكم ولا نشاركها إلا عند الحاجة التشغيلية (مثل مزودي البريد). لديك حق الوصول والتصحيح والحذف عبر التواصل معنا.",
    "privacy.body2":"عند إرسال سيرتك عبر واتساب/البريد فإنك توافق على معالجة البيانات لهذا الغرض. يمكنك طلب حذف بياناتك في أي وقت عبر البريد: <a href=\"mailto:medprohub.mph@gmail.com\">medprohub.mph@gmail.com</a>.",
    "terms.body":"المحتوى لأغراض التعليم والتطوير المهني. لا توجد مدفوعات عبر الموقع. كل الاتفاقات والتوريد تتم عبر واتساب/البريد. الالتزام بالمعايير يتم وفق وثائق عامة صادرة عن WHO ولا يُعد اعتمادًا رسميًا.",

    "consent.title":"موافقة خصوصية",
    "consent.copy":"قبل إرسال سيرتك أو طلبك عبر واتساب/البريد، نحتاج موافقتك على معالجة البيانات وفق <a href=\"#privacy\">سياسة الخصوصية</a>. لا ترسل معلومات صحية محمية.",
    "consent.check":"أوافق على سياسة الخصوصية.",
    "consent.approve":"متابعة",
    "consent.cancel":"إلغاء"
  },
  en: {
    skip: "Skip to main content",
    brand_aria: "Back to top - MedProHub (MPH)",
    nav_main: "Main navigation",
    lang_switch: "Language switch",
    tagline: "Physician-led professional services for healthcare",
    "nav.about":"About",
    "nav.services":"Services",
    "nav.courses":"Courses",
    "nav.ats":"Free ATS CV Review",
    "nav.institutions":"For Institutions",
    "nav.resources":"Resources",
    "nav.faq":"FAQ",
    "nav.contact":"Contact",

    "hero.headline":"Advance your medical career with physician-led services",
    "hero.sub":"MedProHub (MPH) provides ATS-ready CVs, LinkedIn optimization, WHO-aligned policies & SOPs, AI-in-healthcare consulting, and practical courses for healthcare professionals in Sudan, the Middle East, and Africa.",
    "hero.cta1":"Get pricing on WhatsApp",
    "hero.cta2":"View WhatsApp catalog",
    trust_badges: "Trust badges",
    hero_illustration_alt: "Abstract healthcare illustration",

    "badges.b1":"Physician-led",
    "badges.b2":"WHO-aligned",
    "badges.b3":"Bilingual AR/EN",

    "about.title":"About",
    "about.body":"At MedProHub (MPH), a clinician-led team supports healthcare professionals with ATS-ready CVs, professional branding, WHO-aligned clinical policies and SOPs, and AI-in-healthcare integration. We deliver to global standards in Arabic and English across Sudan, the Middle East, and Africa.",
    "about.who.method":"“WHO-aligned” Methodology",
    "about.who.note":"WHO alignment means using publicly available WHO documentation and guidance when developing policies and SOPs (e.g., WHO guidelines on Digital Health, Telemedicine, Patient Safety). We are not a WHO accreditor and do not offer WHO accreditation.",

    "services.title":"Services",
    "services.s1.title":"ATS-ready medical CV writing",
    "services.s1.desc":"We craft modern, ATS-friendly CVs aligned with current hiring practices.",
    "services.s2.title":"Professional LinkedIn optimization",
    "services.s2.desc":"Enhance visibility, networking, and recruiting outcomes.",
    "services.s3.title":"Cover letters and recommendation letters",
    "services.s3.desc":"Persuasive letters highlighting your strengths and experience.",
    "services.s4.title":"WHO-aligned protocols and policies",
    "services.s4.desc":"Customized SOPs and policies aligned with WHO guidance.",
    "services.s5.title":"Free ATS CV review",
    "services.s5.desc":"Quick check with actionable recommendations.",
    "services.s6.title":"Personalized career consultations",
    "services.s6.desc":"Tailored guidance for CVs, LinkedIn, and interview prep.",
    "services.s7.title":"Medical content translation (AR/EN)",
    "services.s7.desc":"Accurate translation of CVs, articles, and medical papers.",
    "services.s8.title":"Policies & procedures for healthcare institutions",
    "services.s8.desc":"Clinical governance and institutional policy development.",
    "services.s9.title":"AI integration in healthcare",
    "services.s9.desc":"Strategy and implementation across clinical/admin workflows.",
    "services.s10.title":"Advanced digital health training",
    "services.s10.desc":"Custom workshops on AI tools and modern health tech.",
    "services.s11.title":"AI in medicine courses and workshops",
    "services.s11.desc":"Up-to-date training on AI applications and data practices.",
    "services.s12.title":"Telemedicine enablement and services",
    "services.s12.desc":"Launch and mature virtual care services end-to-end.",

    "courses.title":"Courses (Audio + PDF)",
    "courses.intro":"Hands-on audio courses with concise booklets and completion certificates. Contact us on WhatsApp for pricing and registration.",
    "courses.acc":"Accreditation: non‑CME/CPD completion certificate.",
    "courses.c1.title":"AI in Medicine (Audio + PDF)",
    "courses.c1.copy":"Applied course: fundamentals, data/privacy, LLMs in clinical workflows, clinician prompting, ethics/governance, impact measurement, and a 30‑day adoption plan. Includes certificate and WhatsApp support.",
    "courses.c1.cta":"Get price and register on WhatsApp",
    "courses.c2.title":"Telemedicine Fundamentals (Audio + PDF)",
    "courses.c2.copy":"Launch/improve your virtual clinic: care models, workflows/triage, documentation/quality, WHO‑aligned policies & SOPs, KPIs, and a 14‑day rollout plan. Includes editable templates and certificate.",
    "courses.c2.cta":"Get price and register on WhatsApp",

    "ats.title":"Free ATS CV Review (reply within 24h)",
    "ats.body":"Send your CV via WhatsApp to get a quick ATS check and actionable recommendations within 24 hours. One CV per person. For full rewrites, contact us.",
    "ats.region":"Request ATS review",
    "ats.banner":"Get a quick check and practical tips via WhatsApp.",
    "ats.cta":"Send your CV for ATS review now",

    "inst.title":"For Healthcare Institutions",
    "inst.body":"We support hospitals, centers, and health NGOs with WHO‑aligned policies, AI readiness assessments, AI integration, and workforce training. Contact us to discuss scope and timeline.",
    "inst.cta":"Discuss your needs on WhatsApp",

    "why.title":"Why MedProHub?",
    "why.l1":"Physician-led team with clinical context",
    "why.l2":"Committed to WHO standards and best practices",
    "why.l3":"Delivery in Arabic and English",
    "why.l4":"Outcome-focused and fast turnaround",
    "why.l5":"Trusted by professionals in Sudan and the region",
    "why.c1.t":"Case snapshot — CV",
    "why.c1.d":"Before: 6-page unstructured CV. After: 2-page ATS-ready CV with keywords. Result: interviews in 4–8 weeks.",
    "why.c2.t":"Case snapshot — Telemedicine policies",
    "why.c2.d":"SOPs and KPIs for a virtual center. Result: 32% lower wait times in two months.",
    "why.c3.t":"Short testimonials",
    "why.c3.d1":"“ATS-aligned CV review got me interviews quickly.” — Dr. M. A., Sudan",
    "why.c3.d2":"“Clear, easy-to-apply policies.” — Quality Manager, KSA",

    "res.title":"Resources",
    "res.r1.t":"Telemedicine SOP template (Free)",
    "res.r1.d":"Editable starter template for your virtual clinic SOP.",
    "res.r1.btn":"Download SOP template",
    "res.r1.btn_aria":"Download free SOP template",
    "res.r2.t":"ATS CV review report sample (Free)",
    "res.r2.d":"Sample review showing general notes and readability indicators.",
    "res.r2.btn":"Download ATS report sample",
    "res.r2.btn_aria":"Download ATS report sample",
    "res.r3.t":"AI prompts pack for clinicians",
    "res.r3.d":"Coming soon",

    "gl.title":"Technical Glossary",
    "gl.ats":"Applicant Tracking System: software that parses CVs, extracts keywords, and assesses fit.",
    "gl.llm":"Large Language Model: AI models for text tasks like summarization and documentation.",
    "gl.sop":"Standard Operating Procedures: approved steps ensuring quality and consistency.",
    "gl.kpi":"Key Performance Indicators: service quality metrics like wait time and satisfaction.",
    "gl.tm":"Telemedicine: providing care via video/phone and digital platforms.",
    "gl.who.t":"WHO alignment",
    "gl.who.d":"Following publicly available WHO guidance when preparing policies and procedures.",

    "req.title":"Quick Request Form",
    "req.body":"Choose a service and submit a short request. You can send via WhatsApp or email. Privacy policy applies.",
    "req.name":"Name",
    "req.name_ph":"Your full name",
    "req.email":"Email (optional)",
    "req.email_ph":"you@example.com",
    "req.service":"Service",
    "req.choose":"Choose a service",
    "req.prefer":"Preferred contact method",
    "req.pref.wa":"WhatsApp",
    "req.pref.mail":"Email",
    "req.msg":"Message",
    "req.msg_ph":"Brief need or your profile link",
    "req.help":"Please do not send protected health information (PHI) or patient data.",
    "req.consent":"I agree to the <a href=\"#privacy\">Privacy Policy</a> and the use of WhatsApp/email to process my request.",
    "req.send_wa":"Send via WhatsApp",
    "req.send_wa_aria":"Send request on WhatsApp",
    "req.send_mail":"Send via Email",
    "req.send_mail_aria":"Send request via email",
    "req.book_15":"Book a 15‑min consult",
    "req.book_15_aria":"Book a 15‑minute consultation",
    "req.ics":"Calendar file (ICS)",
    "req.ics_aria":"Download calendar file to schedule a consult",

    "faq.title":"Frequently Asked Questions",
    "faq.q1":"How do I get pricing?",
    "faq.a1":"Contact us on WhatsApp and we’ll share pricing and payment options based on your needs.",
    "faq.q2":"Which languages are available?",
    "faq.a2":"Arabic and English. Deliverables can be in either or both.",
    "faq.q3":"Do courses include a certificate?",
    "faq.a3":"Yes, a completion certificate for each course (not CME/CPD‑accredited currently).",
    "faq.q4":"Is the ATS review free?",
    "faq.a4":"Yes — one CV per person with a response within 24 hours.",
    "faq.q5":"How are materials delivered?",
    "faq.a5":"Secure download links via WhatsApp and email after confirmation.",
    "faq.q6":"Do you provide institutional training?",
    "faq.a6":"Yes — custom workshops plus policies and procedures development.",

    "contact.title":"Contact us",
    "contact.whatsapp":"WhatsApp",
    "contact.chat_wa":"Chat on WhatsApp",
    "contact.chat_wa_aria":"Chat with MedProHub on WhatsApp",
    "contact.catalog":"WhatsApp Catalog",
    "contact.catalog_desc":"Browse services on WhatsApp",
    "contact.view_catalog":"View WhatsApp catalog",
    "contact.view_catalog_aria":"View MedProHub WhatsApp catalog",
    "contact.email":"Email",
    "contact.call_label":"Call: +249 90 693 3335",
    "contact.call_aria":"Call by phone",
    "contact.mailto":"Send email to MedProHub",
    "contact.sla":"We try to respond within 24–48 hours.",

    "legal.disclaimer":"Content is for education and professional development, not individualized medical advice.",
    "legal.privacy":"Privacy",
    "legal.terms":"Terms",
    "privacy.body1":"We collect the minimum data needed (name, contact, professional details). We do not request PHI or patient data. Correspondence is stored by email/WhatsApp providers and used to deliver services, then deleted within ~90 days unless retention is required by law. We do not sell your data and only share operationally (e.g., email providers). You have the right to access, correct, and delete by contacting us.",
    "privacy.body2":"By sending your CV via WhatsApp/email, you consent to data processing for this purpose. Request deletion anytime at: <a href=\"mailto:medprohub.mph@gmail.com\">medprohub.mph@gmail.com</a>.",
    "terms.body":"Content is for education and professional development. No on-site payments. Agreements and delivery via WhatsApp/email. WHO alignment relies on public WHO documents and is not official accreditation.",

    "consent.title":"Privacy consent",
    "consent.copy":"Before sending your CV/request via WhatsApp/email, we need your consent to process data under the <a href=\"#privacy\">Privacy Policy</a>. Do not send PHI.",
    "consent.check":"I agree to the Privacy Policy.",
    "consent.approve":"Continue",
    "consent.cancel":"Cancel"
  }
};

// =======================
// i18n engine
// =======================
function applyI18n(lang){
  const dict = i18n[lang] || i18n.ar;

  // Text nodes
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(dict[key] !== undefined){
      el.innerHTML = dict[key];
    }
  });

  // aria-label attributes
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el=>{
    const key = el.getAttribute('data-i18n-aria-label');
    if(dict[key] !== undefined){
      el.setAttribute('aria-label', stripHTML(dict[key]));
    }
  });

  // placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if(dict[key] !== undefined){
      el.setAttribute('placeholder', stripHTML(dict[key]));
    }
  });
}

function stripHTML(html){
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

// =======================
// Language setter
// =======================
function setLang(lang){
  LANG = lang;
  storage.lang = lang;

  // dir/lang
  document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
  document.documentElement.dir  = lang === 'ar' ? 'rtl' : 'ltr';

  // SEO meta
  if(lang==='ar'){
    document.title = "MedProHub (MPH) -- خدمات مهنية طبية يقودها أطباء: سير ذاتية، سياسات WHO، تدريب الذكاء الاصطناعي والطب عن بُعد";
    setMeta('description', "خدمات يقودها أطباء للعاملين في القطاع الصحي: سير ذاتية متوافقة مع ATS، تحسين LinkedIn، سياسات وفق WHO، دمج الذكاء الاصطناعي، وكورسات صوتية في الذكاء الاصطناعي والطب عن بُعد. تواصل عبر واتساب.");
    setOg('og:locale', 'ar_AR');
  }else{
    document.title = "MedProHub (MPH) -- Physician‑led CVs, WHO‑aligned policies, AI & Telemedicine training";
    setMeta('description', "Physician‑led services for healthcare professionals: ATS‑ready CVs, LinkedIn optimization, WHO‑aligned policies, AI integration, and audio courses in AI in Medicine and Telemedicine. Contact via WhatsApp.");
    setOg('og:locale', 'en_US');
  }

  // Toggle lang buttons
  document.getElementById('btn-ar').classList.toggle('active', lang==='ar');
  document.getElementById('btn-en').classList.toggle('active', lang==='en');
  document.getElementById('btn-ar').setAttribute('aria-pressed', lang==='ar'?'true':'false');
  document.getElementById('btn-en').setAttribute('aria-pressed', lang==='en'?'true':'false');

  // i18n text update
  applyI18n(lang);

  // WhatsApp HREFs
  const defaultHref = lang==='ar' ? WA_DEFAULT_AR : WA_DEFAULT_EN;
  const atsHref = lang==='ar' ? WA_ATS_AR : WA_ATS_EN;

  const headerCta = document.getElementById('header-cta');
  if(headerCta) headerCta.href = defaultHref;

  document.querySelectorAll('a[data-role="cta-default"]').forEach(a => { a.href = defaultHref; });
  document.querySelectorAll('a[data-role="cta-ats"]').forEach(a => { a.href = atsHref; });

  // ARIA labels for CTAs by service
  document.querySelectorAll('[data-service]').forEach(card => {
    const titleEl = card.querySelector('h3');
    const serviceTitle = titleEl ? titleEl.textContent.trim() : card.getAttribute('data-service') || '';
    card.querySelectorAll('a.btn, button.btn').forEach(btn=>{
      const isAts = btn.matches('[data-role="cta-ats"]');
      const base = (lang==='ar')
        ? (isAts ? 'أرسل سيرتك لفحص ATS -- ' : 'اطلب عبر واتساب -- ')
        : (isAts ? 'Send your CV for ATS review -- ' : 'Request via WhatsApp -- ');
      btn.setAttribute('aria-label', base + serviceTitle);
    });
  });

  // hreflang alternates update
  const path = location.pathname || './';
  const arAlt = document.querySelector('link[hreflang="ar"]');
  const enAlt = document.querySelector('link[hreflang="en"]');
  if(arAlt) arAlt.setAttribute('href', path + '#ar');
  if(enAlt) enAlt.setAttribute('href', path + '#en');

  // Hash sync
  if(!location.hash || !location.hash.includes(lang)){ location.hash = '#'+lang; }
}

function setMeta(name, content){
  const el = document.querySelector(`meta[name="${name}"]`);
  if(el) el.setAttribute('content', content);
}
function setOg(prop, content){
  const el = document.querySelector(`meta[property="${prop}"]`);
  if(el) el.setAttribute('content', content);
}

// =======================
// Nav active via IntersectionObserver
// =======================
function setupActiveNav(){
  const sectionIds = ['about','services','courses','ats','institutions','resources','glossary','request','faq','contact'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
  const navMap = Object.fromEntries(Array.from(document.querySelectorAll('.nav-link')).map(a => [a.getAttribute('data-nav'), a]));
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id = entry.target.id;
        document.querySelectorAll('.nav-link').forEach(a=>a.classList.remove('active-link'));
        if(navMap[id]) navMap[id].classList.add('active-link');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });
  sections.forEach(sec => io.observe(sec));
}

// =======================
// JSON-LD injectors
// =======================
function injectLD(){
  const siteUrl = (location.origin || '') + (location.pathname || '/');
  const orgLD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MedProHub (MPH)",
    "url": siteUrl,
    "logo": "data:image/svg+xml;utf8,<?xml version='1.0' encoding='UTF-8'?><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect rx='8' width='64' height='64' fill='%230F766E'/><text x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-size='26' fill='%23FFFFFF'>MPH</text></svg>",
    "sameAs": [`https://wa.me/c/${WA_NUMBER}`],
    "contactPoint": [{
      "@type": "ContactPoint",
      "contactType": "customer support",
      "telephone": `+${WA_NUMBER}`,
      "availableLanguage": ["ar","en"],
      "email": "medprohub.mph@gmail.com",
      "url": `https://wa.me/${WA_NUMBER}`,
      "areaServed": ["SD","MEA","AF"]
    }]
  };
  document.getElementById('ld-org').textContent = JSON.stringify(orgLD, null, 2);

  const coursesLD = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "name": "AI in Medicine (Audio + PDF)",
        "description": "Applied course covering fundamentals, data/privacy, LLMs in clinical workflows, prompting, ethics/governance, impact, 30‑day adoption plan. Includes certificate and WhatsApp support.",
        "provider": { "@type": "Organization", "name": "MedProHub (MPH)", "sameAs": siteUrl }
      },
      {
        "@type": "Course",
        "name": "Telemedicine Fundamentals (Audio + PDF)",
        "description": "Virtual clinic launch/improvement: care models, workflows/triage, documentation/quality, WHO‑aligned policies & SOPs, KPIs, 14‑day rollout plan. Templates and certificate included.",
        "provider": { "@type": "Organization", "name": "MedProHub (MPH)", "sameAs": siteUrl }
      }
    ]
  };
  document.getElementById('ld-courses').textContent = JSON.stringify(coursesLD, null, 2);

  const servicesLD = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "serviceType": "ATS‑ready medical CV writing",
        "provider": { "@type": "Organization", "name": "MedProHub (MPH)", "url": siteUrl },
        "areaServed": ["Sudan","Middle East","Africa"],
        "availableLanguage": ["ar","en"]
      },
      {
        "@type": "Service",
        "serviceType": "WHO‑aligned protocols and policies",
        "provider": { "@type": "Organization", "name": "MedProHub (MPH)", "url": siteUrl },
        "areaServed": ["Sudan","Middle East","Africa"],
        "availableLanguage": ["ar","en"]
      },
      {
        "@type": "Service",
        "serviceType": "Telemedicine enablement",
        "provider": { "@type": "Organization", "name": "MedProHub (MPH)", "url": siteUrl },
        "areaServed": ["Sudan","Middle East","Africa"],
        "availableLanguage": ["ar","en"]
      }
    ]
  };
  document.getElementById('ld-services').textContent = JSON.stringify(servicesLD, null, 2);
}

// =======================
// Resources downloads
// =======================
function downloadText(filename, content){
  const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(url); a.remove(); }, 0);
}
function setupDownloads(){
  const btnSop = document.getElementById('dl-sop');
  const btnAts = document.getElementById('dl-ats');
  if(btnSop) btnSop.addEventListener('click', ()=>{
    const txt = `Telemedicine SOP (Sample) - MedProHub (MPH)
Purpose: Standardize virtual care workflows.
Scope: Outpatient teleconsultations.

1. Eligibility & Triage
 - Verify patient identity; assess tele-eligibility; route emergencies to ER.

2. Consent & Privacy
 - Obtain explicit consent; follow WHO digital health guidance; no recording unless authorized.

3. Clinical Workflow
 - Pre-visit intake; video/voice consult; documentation in EHR; e-prescription.

4. Quality & KPI
 - Track wait time, resolution rate, follow-up needs, patient satisfaction.

5. Security
 - Approved platforms; role-based access; incident reporting.

References: WHO guidelines on digital health & telemedicine (public documents).`;
    downloadText('telemedicine_sop_sample.txt', txt);
  });
  if(btnAts) btnAts.addEventListener('click', ()=>{
    const txt = `ATS CV Review (Sample) - MedProHub (MPH)
Overall Readability: Good
Keyword Match (target role): 73%
Parsing Issues: 1 (table-based layout)

Recommendations:
 - Use simple headings (Experience, Education, Licensure).
 - Replace tables with bullet lists.
 - Add role-specific keywords (ICU, triage, EMR).
 - Keep to 1--2 pages; quantify outcomes (e.g., reduced wait time by 25%).`;
    downloadText('ats_review_sample.txt', txt);
  });
}

// =======================
// Quick form handlers
// =======================
function buildWhatsAppMessage(name, service, message){
  if(LANG==='ar'){
    return `مرحبًا MPH، لدي اهتمام بـ [${service}]. أرجو مشاركة الأسعار وخيارات الدفع.%0Aالاسم: ${encodeURIComponent(name)}%0Aملاحظة: ${encodeURIComponent(message||'')}`;
  } else {
    return `Hello MPH, I’m interested in [${service}]. Please share pricing and payment options.%0AName: ${encodeURIComponent(name)}%0ANote: ${encodeURIComponent(message||'')}`;
  }
}
function openWhatsAppWith(form){
  const name = form.querySelector('#q-name').value.trim();
  const service = form.querySelector('#q-service').value;
  const msg = form.querySelector('#q-msg').value.trim();
  if(!name || !service){
    alert(LANG==='ar'?'يرجى استكمال الاسم والخدمة.':'Please complete name and service.');
    return;
  }
  const text = buildWhatsAppMessage(name, service, msg);
  const href = `https://wa.me/${WA_NUMBER}?text=${encodeURI(text)}`;
  window.open(href, '_blank', 'noopener');
}
function openMailtoWith(form){
  const name = form.querySelector('#q-name').value.trim();
  const email = form.querySelector('#q-email').value.trim();
  const service = form.querySelector('#q-service').value;
  const msg = form.querySelector('#q-msg').value.trim();
  if(!name || !service){
    alert(LANG==='ar'?'يرجى استكمال الاسم والخدمة.':'Please complete name and service.');
    return;
  }
  const subject = (LANG==='ar'?'طلب خدمة -- ':'Service Request -- ') + service;
  const body = (LANG==='ar'
    ? `الاسم: ${name}%0Aالبريد: ${email||'-'}%0Aالخدمة: ${service}%0Aالرسالة:%0A${msg||'-'}`
    : `Name: ${name}%0AEmail: ${email||'-'}%0AService: ${service}%0AMessage:%0A${msg||'-'}`);
  const mailto = `mailto:medprohub.mph@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  window.location.href = mailto;
}
function setupForm(){
  const form = document.getElementById('quick-form');
  if(!form) return;
  document.getElementById('send-whatsapp').addEventListener('click', ()=>{
    if(!document.getElementById('q-consent').checked){ showConsent(()=> openWhatsAppWith(form)); return; }
    openWhatsAppWith(form);
  });
  document.getElementById('send-email').addEventListener('click', ()=>{
    if(!document.getElementById('q-consent').checked){ showConsent(()=> openMailtoWith(form)); return; }
    openMailtoWith(form);
  });
}

// =======================
// Booking links
// =======================
function buildGCalLink(){
  const dates = new Date();
  const start = new Date(dates.getTime() + 3*24*60*60*1000); // +3 days
  const end = new Date(start.getTime() + 15*60*1000); // 15 min
  function fmt(d){ return d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'; }
  const text = encodeURIComponent('15‑min Consultation -- MedProHub (MPH)');
  const details = encodeURIComponent(LANG==='ar'
    ? 'استشارة تعريفية عبر مكالمة/فيديو. الرجاء تأكيد الموعد عبر واتساب: +'+WA_NUMBER
    : 'Intro consultation via call/video. Please confirm via WhatsApp: +'+WA_NUMBER);
  const location = encodeURIComponent('Online -- WhatsApp/Phone');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${location}`;
}
function setupBooking(){
  const bookLink = document.getElementById('book-15');
  if(bookLink) bookLink.href = buildGCalLink();
  const ics = document.getElementById('ics-15');
  if(ics) ics.addEventListener('click', (e)=>{
    const data = buildICS();
    const blob = new Blob([data], {type:'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    e.currentTarget.href = url;
    setTimeout(()=>URL.revokeObjectURL(url), 10000);
  });
}
function buildICS(){
  const dt = new Date();
  const start = new Date(dt.getTime() + 3*24*60*60*1000);
  const end = new Date(start.getTime() + 15*60*1000);
  const fmt = d => d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//MedProHub//Consultation//EN
BEGIN:VEVENT
UID:${Date.now()}@medprohub
DTSTAMP:${fmt(new Date())}
DTSTART:${fmt(start)}
DTEND:${fmt(end)}
SUMMARY:15‑min Consultation -- MedProHub (MPH)
DESCRIPTION:${LANG==='ar'
? 'استشارة تعريفية عبر مكالمة/فيديو. لتأكيد الموعد راسلنا عبر واتساب: +'+WA_NUMBER
: 'Intro consultation via call/video. Confirm via WhatsApp: +'+WA_NUMBER}
LOCATION:Online -- WhatsApp/Phone
END:VEVENT
END:VCALENDAR`;
}

// =======================
// Consent modal
// =======================
function showConsent(onApprove){
  const modal = document.getElementById('consent-modal');
  const check = document.getElementById('consent-check');
  const approve = document.getElementById('consent-approve');
  const cancel = document.getElementById('consent-cancel');
  if(!modal) return;
  check.checked = false;
  modal.style.display = 'flex';

  function close(){
    modal.style.display = 'none';
    approve.removeEventListener('click', approveHandler);
    cancel.removeEventListener('click', close);
  }
  function approveHandler(){
    if(!check.checked){
      alert(LANG==='ar'?'يجب الموافقة للمتابعة.':'You must accept to proceed.');
      return;
    }
    storage.consent = true; close(); onApprove && onApprove();
  }
  approve.addEventListener('click', approveHandler);
  cancel.addEventListener('click', close);
}

// =======================
// CTA consent guards
// =======================
function setupCtaConsent(){
  document.querySelectorAll('a[data-role="cta-ats"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      if(storage.consent) return;
      e.preventDefault();
      const targetHref = a.href;
      showConsent(()=> window.open(targetHref, '_blank', 'noopener'));
    });
  });
  document.querySelectorAll('a[data-role="cta-default"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      if(storage.consent) return;
      e.preventDefault();
      const targetHref = a.href;
      showConsent(()=> window.open(targetHref, '_blank', 'noopener'));
    });
  });
}

// =======================
// Global ARIA tweaks
// =======================
function setGlobalAria(){
  const headerCta = document.getElementById('header-cta');
  if(headerCta){
    headerCta.setAttribute('aria-label', LANG==='ar' ? 'اطلب الأسعار عبر واتساب -- MedProHub' : 'Get pricing on WhatsApp -- MedProHub');
  }
  document.querySelectorAll('[data-role="cta-ats"]').forEach(el=>{
    el.setAttribute('aria-label', LANG==='ar' ? 'أرسل سيرتك لفحص ATS المجاني' : 'Send your CV for free ATS review');
  });
}

// =======================
// Init
// =======================
function init(){
  // Language switchers
  document.getElementById('btn-en').addEventListener('click', ()=> {
    setLang('en'); setGlobalAria(); setupBooking();
  });
  document.getElementById('btn-ar').addEventListener('click', ()=> {
    setLang('ar'); setGlobalAria(); setupBooking();
  });

  // First-time language set
  setLang(LANG);

  // Nav active
  setupActiveNav();

  // JSON-LD
  injectLD();

  // Downloads
  setupDownloads();

  // Form
  setupForm();

  // Booking
  setupBooking();

  // CTAs consent
  setupCtaConsent();

  // ARIA
  setGlobalAria();

  // Re-apply on load to ensure consistency (fonts/dir)
  window.addEventListener('load', ()=> setLang(LANG));
}

document.addEventListener('DOMContentLoaded', init);