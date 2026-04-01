"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

type Lang = "en" | "ar";

interface ThemeLanguageContextType {
  isDark: boolean;
  lang: Lang;
  toggleTheme: () => void;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Nav
  "nav.home":      { en: "Home",      ar: "الرئيسية" },
  "nav.portfolio": { en: "Portfolio", ar: "الأعمال" },
  "nav.services":  { en: "Services",  ar: "الخدمات" },
  "nav.about":     { en: "About",     ar: "عني" },
  "nav.contact":   { en: "Contact",   ar: "تواصل" },
  "nav.hire":      { en: "Begin a Project", ar: "ابدأ مشروعك" },

  // Hero
  "hero.eyebrow":  { en: "Arabic Calligraphy & Brand Identity", ar: "الخط العربي والهوية البصرية" },
  "hero.line1":    { en: "Where", ar: "حيث" },
  "hero.line2":    { en: "Ancient Ink", ar: "الحبر الأصيل" },
  "hero.line3":    { en: "Meets Modern", ar: "يلتقي الحاضر" },
  "hero.line4":    { en: "Vision.", ar: "بالرؤية." },
  "hero.sub":      {
    en: "Hand-crafted Arabic calligraphy and graphic design for brands that demand the extraordinary. Specializing in brand identity, logo design, and bespoke Arabic script.",
    ar: "خط عربي يدوي وتصميم جرافيك للعلامات التجارية التي تسعى للتميز. متخصص في الهوية البصرية، تصميم الشعارات، والخط العربي المخصص.",
  },
  "hero.cta1":     { en: "View My Work",     ar: "استعرض الأعمال" },
  "hero.cta2":     { en: "Start a Project",  ar: "ابدأ مشروعك" },
  "hero.stat1v":   { en: "150+", ar: "+١٥٠" },
  "hero.stat1l":   { en: "Projects Delivered", ar: "مشروع منجز" },
  "hero.stat2v":   { en: "8+",   ar: "+٨" },
  "hero.stat2l":   { en: "Years Experience",   ar: "سنوات خبرة" },
  "hero.stat3v":   { en: "40+",  ar: "+٤٠" },
  "hero.stat3l":   { en: "Happy Clients",       ar: "عميل راضٍ" },
  "hero.scroll":   { en: "Scroll", ar: "انزل" },
  "hero.badge1":   { en: "Arabic Script",   ar: "الخط العربي" },
  "hero.badge2":   { en: "Brand Identity",  ar: "هوية بصرية" },

  // Portfolio
  "portfolio.eyebrow": { en: "Selected Works",  ar: "أعمال مختارة" },
  "portfolio.heading": { en: "The Portfolio",    ar: "معرض الأعمال" },
  "portfolio.sub":     {
    en: "A curated selection of brand identity systems, Arabic calligraphy commissions, and logo design projects.",
    ar: "مجموعة مختارة من أنظمة الهوية البصرية، أعمال الخط العربي، ومشاريع تصميم الشعارات.",
  },
  "portfolio.behance": { en: "View Full Portfolio on Behance", ar: "شاهد كل الأعمال على بيهانس" },

  // Services
  "services.eyebrow": { en: "What I Offer",    ar: "ماذا أقدم" },
  "services.heading": { en: "My Disciplines",  ar: "تخصصاتي" },
  "services.sub":     {
    en: "A bespoke design practice bridging classical Arabic craftsmanship and contemporary visual communication.",
    ar: "ممارسة تصميمية مخصصة تجمع بين الحرفية العربية الكلاسيكية والتواصل البصري المعاصر.",
  },
  "services.quote.ar":   { en: "الخط هو هندسة الروح", ar: "الخط هو هندسة الروح" },
  "services.quote.en":   {
    en: '"Calligraphy is the geometry of the soul." — Ibn Muqlah',
    ar: '"الخط هندسة الروح المُعبَّر عنها بالجسد." — ابن مقلة',
  },
  "services.cta":        { en: "Commission a Piece", ar: "اطلب قطعة خطية" },
  "services.s1.title":   { en: "Custom Arabic Calligraphy",         ar: "الخط العربي المخصص" },
  "services.s1.desc":    {
    en: "Hand-lettered bespoke pieces in classical scripts — Thuluth, Diwani, and Naskh. Ideal for luxury branding, fine art, and architectural integration.",
    ar: "قطع خطية يدوية مخصصة بأساليب كلاسيكية — الثلث والديواني والنسخ. مثالية للعلامات التجارية الفاخرة والفن الرفيع والتكامل المعماري.",
  },
  "services.s2.title":   { en: "Brand Identity & Logo Design",      ar: "الهوية البصرية وتصميم الشعار" },
  "services.s2.desc":    {
    en: "End-to-end visual identity systems: strategy, logo design, typography, color systems, and comprehensive brand guidelines.",
    ar: "أنظمة هوية بصرية متكاملة: الاستراتيجية، تصميم الشعار، الطباعة، منظومة الألوان، ودليل العلامة التجارية.",
  },
  "services.s3.title":   { en: "Visual Identity for Businesses",    ar: "الهوية البصرية للشركات" },
  "services.s3.desc":    {
    en: "Complete brand rollout across all touchpoints — packaging, signage, digital assets, and social media templates.",
    ar: "إطلاق كامل للعلامة عبر كل نقاط التواصل — التغليف، اللافتات، الأصول الرقمية، وقوالب السوشيال ميديا.",
  },
  "services.s4.title":   { en: "Bilingual Design Systems",          ar: "أنظمة التصميم ثنائية اللغة" },
  "services.s4.desc":    {
    en: "Harmonizing Arabic and Latin typography in a single coherent system. For brands that operate across languages and cultures.",
    ar: "تناسق الطباعة العربية واللاتينية في نظام متسق واحد. للعلامات التجارية التي تعمل عبر اللغات والثقافات.",
  },

  // About
  "about.eyebrow":  { en: "About",                ar: "عني" },
  "about.heading":  { en: "Where Ink Meets Pixel", ar: "حيث يلتقي الحبر بالبكسل" },
  "about.p1":       {
    en: "I'm Mohamed Shehata, a graphic designer and Arabic calligrapher with a passion for work that carries meaning. My practice sits at the intersection of classical penmanship and contemporary visual strategy.",
    ar: "أنا محمد شحاتة، مصمم جرافيك وخطاط عربي شغوف بالعمل الذي يحمل معنى. ممارستي تقع عند تقاطع الخط الكلاسيكي والاستراتيجية البصرية المعاصرة.",
  },
  "about.p2":       {
    en: "With a deep respect for the Ottoman and classical Arabic calligraphic traditions, I craft visual identities for businesses that want to communicate authenticity, heritage, and modernity — simultaneously.",
    ar: "باحترام عميق للتقاليد الخطية العثمانية والعربية الكلاسيكية، أصنع هويات بصرية للشركات التي تريد التعبير عن الأصالة والتراث والحداثة — في آنٍ واحد.",
  },
  "about.p3":       {
    en: "Every dot, stroke, and curve is deliberate. Whether I'm defining the grid of a brand identity or measuring a Thuluth composition, my process is rooted in the ancient principle of mizan — balance.",
    ar: "كل نقطة وحرف ومنحنى له قصد. سواء كنت أحدد شبكة الهوية البصرية أو أقيس تكوين الثلث، تجذّرت ممارستي في مبدأ الميزان الأصيل.",
  },
  "about.skill1":   { en: "Arabic Calligraphy",    ar: "الخط العربي" },
  "about.skill2":   { en: "Brand Identity Design", ar: "تصميم الهوية البصرية" },
  "about.skill3":   { en: "Logo Design",           ar: "تصميم الشعارات" },
  "about.skill4":   { en: "Typography",            ar: "الطباعة" },
  "about.cta":      { en: "Let's Work Together",   ar: "لنتعاون معاً" },
  "about.process.heading": { en: "The Process",    ar: "منهجية العمل" },
  "about.process.sub":     {
    en: "A structured, collaborative approach to every project.",
    ar: "نهج منظم وتعاوني لكل مشروع.",
  },
  "about.step1.title": { en: "Discovery",   ar: "الاستكشاف" },
  "about.step1.desc":  {
    en: "Deep-dive into your brand, audience, and vision. Understanding the story before crafting the script.",
    ar: "غوص عميق في علامتك التجارية وجمهورك ورؤيتك. فهم القصة قبل صياغة الخط.",
  },
  "about.step2.title": { en: "Concept",     ar: "التصور" },
  "about.step2.desc":  {
    en: "Initial concepts exploring form, script style, and visual direction — presented with rationale.",
    ar: "مفاهيم أولية تستكشف الشكل وأسلوب الخط والتوجه البصري — مع مبرراتها.",
  },
  "about.step3.title": { en: "Refinement",  ar: "التحسين" },
  "about.step3.desc":  {
    en: "Iterative refinement through feedback cycles until the piece achieves perfect balance.",
    ar: "تحسين تكراري من خلال دورات التغذية الراجعة حتى يحقق العمل توازناً مثالياً.",
  },
  "about.step4.title": { en: "Delivery",    ar: "التسليم" },
  "about.step4.desc":  {
    en: "Final artwork delivered in all formats required — print-ready, digital, and archival files.",
    ar: "تسليم العمل النهائي بجميع الصيغ المطلوبة — جاهز للطباعة ورقمي وأرشيفي.",
  },

  // Contact
  "contact.eyebrow":   { en: "Let's Talk",           ar: "لنتحدث" },
  "contact.heading1":  { en: "Begin a",               ar: "ابدأ" },
  "contact.heading2":  { en: "Conversation",          ar: "محادثة" },
  "contact.sub":       {
    en: "Whether you have a project in mind or simply want to explore possibilities — I'd love to hear from you.",
    ar: "سواء كان لديك مشروع في ذهنك أو تريد فقط استكشاف الإمكانيات — يسعدني سماعك.",
  },
  "contact.name":      { en: "Name",              ar: "الاسم" },
  "contact.name.ph":   { en: "Your Name",         ar: "اسمك" },
  "contact.email":     { en: "Email",             ar: "البريد الإلكتروني" },
  "contact.email.ph":  { en: "email@example.com", ar: "example@email.com" },
  "contact.type":      { en: "Project Type",      ar: "نوع المشروع" },
  "contact.type.ph":   { en: "Select a service...", ar: "اختر خدمة..." },
  "contact.msg":       { en: "Message",           ar: "الرسالة" },
  "contact.msg.ph":    { en: "Tell me about your project...", ar: "أخبرني عن مشروعك..." },
  "contact.send":      { en: "Send Inquiry",      ar: "أرسل الاستفسار" },
  "contact.available": { en: "Currently available for projects", ar: "متاح حالياً للمشاريع" },
  "contact.received.title": { en: "Message Received",     ar: "تم استلام رسالتك" },
  "contact.received.sub":   {
    en: "Thank you for reaching out. I'll be in touch within 24 hours.",
    ar: "شكراً للتواصل. سأرد عليك خلال ٢٤ ساعة.",
  },
  "contact.quote": {
    en: "Every great project begins with a single question: What story do you want to tell?",
    ar: "كل مشروع عظيم يبدأ بسؤال واحد: ما القصة التي تريد أن ترويها؟",
  },
  "contact.services": {
    en: "Brand Identity Design,Logo Design,Arabic Calligraphy Commission,Visual Identity System,Bilingual Design,Other Collaboration",
    ar: "تصميم الهوية البصرية,تصميم الشعار,طلب خط عربي,نظام الهوية البصرية,تصميم ثنائي اللغة,تعاون آخر",
  },

  // Footer
  "footer.desc":    {
    en: "Arabic Calligrapher & Graphic Designer specializing in brand identity and bespoke Arabic script.",
    ar: "خطاط عربي ومصمم جرافيك متخصص في الهوية البصرية والخط العربي المخصص.",
  },
  "footer.nav":     { en: "Navigation",      ar: "التنقل" },
  "footer.follow":  { en: "Follow the Work", ar: "تابع الأعمال" },
  "footer.rights":  { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "footer.top":     { en: "Back to Top ↑",   ar: "↑ العودة للأعلى" },
};

const ThemeLanguageContext = createContext<ThemeLanguageContextType | null>(null);

export function ThemeLanguageProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<Lang>("en");

  // On mount: read saved preferences
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const savedLang = localStorage.getItem("lang") as Lang | null;
    if (savedTheme === "dark") setIsDark(true);
    if (savedLang === "ar") setLang("ar");
  }, []);

  // Apply dark class & dir to <html>
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const html = document.documentElement;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    html.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  const toggleTheme = useCallback(() => setIsDark((d) => !d), []);
  const toggleLang  = useCallback(() => setLang((l) => (l === "en" ? "ar" : "en")), []);

  const t = useCallback(
    (key: string): string => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[lang] ?? entry["en"] ?? key;
    },
    [lang]
  );

  return (
    <ThemeLanguageContext.Provider value={{ isDark, lang, toggleTheme, toggleLang, t }}>
      {children}
    </ThemeLanguageContext.Provider>
  );
}

export function useThemeLang() {
  const ctx = useContext(ThemeLanguageContext);
  if (!ctx) throw new Error("useThemeLang must be used inside ThemeLanguageProvider");
  return ctx;
}
