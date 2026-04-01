"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

const services = [
  {
    icon: "brush",
    number: "01",
    titleKey: "services.s1.title",
    descKey:  "services.s1.desc",
    tags: ["Thuluth", "Diwani", "Naskh", "Fine Art"],
    tagsAr: ["الثلث", "الديواني", "النسخ", "فن رفيع"],
    color: "text-primary",
    bg: "bg-primary/5",
  },
  {
    icon: "token",
    number: "02",
    titleKey: "services.s2.title",
    descKey:  "services.s2.desc",
    tags: ["Logo Design", "Brand Guidelines", "Typography System"],
    tagsAr: ["تصميم شعار", "دليل العلامة", "منظومة طباعية"],
    color: "text-tertiary",
    bg: "bg-tertiary/5",
  },
  {
    icon: "palette",
    number: "03",
    titleKey: "services.s3.title",
    descKey:  "services.s3.desc",
    tags: ["Packaging", "Signage", "Collateral", "Digital"],
    tagsAr: ["تغليف", "لافتات", "مواد ترويجية", "رقمي"],
    color: "text-primary",
    bg: "bg-primary/5",
  },
  {
    icon: "layers",
    number: "04",
    titleKey: "services.s4.title",
    descKey:  "services.s4.desc",
    tags: ["Arabic + Latin", "Bilingual", "Corporate"],
    tagsAr: ["عربي + لاتيني", "ثنائي اللغة", "مؤسسي"],
    color: "text-tertiary",
    bg: "bg-tertiary/5",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });
  const { t, lang } = useThemeLang();
  const isAr = lang === "ar";

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative pb-4"
    >
      <span className="text-xs font-label tracking-[0.25em] text-on-surface-variant/30 uppercase mb-6 block">
        {service.number}
      </span>

      <div
        className={`w-12 h-12 ${service.bg} rounded-sm flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}
        aria-hidden="true"
      >
        <span
          className={`material-symbols-outlined ${service.color} text-2xl`}
          style={{ fontVariationSettings: "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24" }}
        >
          {service.icon}
        </span>
      </div>

      <h3 className={`text-2xl font-headline font-light text-on-surface mb-4 group-hover:text-primary transition-colors duration-300 ${isAr ? "font-arabic" : ""}`}>
        {t(service.titleKey)}
      </h3>

      <p className={`text-on-surface-variant leading-relaxed text-sm mb-6 ${isAr ? "font-arabic" : ""}`}>
        {t(service.descKey)}
      </p>

      <div className="flex flex-wrap gap-2">
        {(isAr ? service.tagsAr : service.tags).map((tag) => (
          <span key={tag} className={`text-xs font-label tracking-wider text-on-surface-variant/60 ghost-border px-2.5 py-1 rounded-sm ${isAr ? "font-arabic" : ""}`}>
            {tag}
          </span>
        ))}
      </div>

      {/* Animated bottom line */}
      <motion.div
        className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${
          service.color === "text-primary"
            ? "from-primary to-primary-container"
            : "from-tertiary to-tertiary-container"
        }`}
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: index * 0.15 + 0.3 }}
      />
    </motion.article>
  );
}

export default function ServicesSection() {
  const { t, lang } = useThemeLang();
  const [headerRef, headerInView] = useInView({ threshold: 0.2, triggerOnce: true });
  const isRtl = lang === "ar";

  return (
    <section
      id="services"
      className="py-32 px-8 bg-surface"
      aria-labelledby="services-heading"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-1"
          >
            <span className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-tertiary/60" aria-hidden="true" />
              <span className="text-tertiary font-label tracking-[0.22em] uppercase text-xs font-semibold">
                {t("services.eyebrow")}
              </span>
            </span>
            <h2
              id="services-heading"
              className={`text-5xl md:text-6xl font-headline font-light leading-tight ${isRtl ? "font-arabic" : ""}`}
            >
              {isRtl ? (
                <span className="serif-italic">{t("services.heading")}</span>
              ) : (
                <>My <br /><span className="serif-italic">Disciplines</span></>
              )}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className={`lg:col-span-2 text-on-surface-variant text-lg leading-relaxed self-end max-w-xl ${isRtl ? "font-arabic" : ""}`}
          >
            {t("services.sub")}
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-10 gap-y-16 pb-2">
          {services.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
        </div>

        {/* Featured Arabic quote banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 p-8 bg-surface-container rounded-sm relative overflow-hidden"
        >
          {/* Background decorative Arabic letter */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none select-none flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="text-[200px] font-headline text-primary leading-none font-arabic" dir="rtl">خ</span>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p
                className="text-2xl font-arabic text-on-surface font-light leading-snug max-w-lg"
                dir="rtl"
              >
                {t("services.quote.ar")}
              </p>
              <p className={`text-sm font-label text-on-surface-variant mt-2 tracking-wide italic ${isRtl ? "font-arabic" : ""}`}>
                {t("services.quote.en")}
              </p>
            </div>
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`glass-gold-cta text-white px-8 py-3.5 rounded-sm font-label text-xs tracking-[0.18em] uppercase flex-shrink-0 ${isRtl ? "font-arabic" : ""}`}
            >
              {t("services.cta")}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
