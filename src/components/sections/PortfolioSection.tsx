"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

const portfolioItems = [
  { id: 1, categoryKey: "Brand Identity",   titleKey: "Al-Noor Fragrance House",      descKey: "Complete visual identity system for a luxury oud fragrance brand. Arabic calligraphy integrated into the logo mark.",              span: "lg:col-span-7", aspect: "aspect-[4/3]",  accent: "text-primary",  tags: ["Logo Design","Brand Guidelines","Packaging"], image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" },
  { id: 2, categoryKey: "Arabic Calligraphy", titleKey: "Thuluth Verse Commission",   descKey: "Hand-lettered Quranic verse in the classical Thuluth style.",                                                                        span: "lg:col-span-5", aspect: "aspect-[3/4]",  accent: "text-tertiary", tags: ["Thuluth","Fine Art","Commission"],              image: "https://images.unsplash.com/photo-1579541814924-49fef17c5be5?w=600&q=80" },
  { id: 3, categoryKey: "Logo Design",      titleKey: "Mizan Legal Group",             descKey: "A bilingual logo system combining Arabic typographic balance with modern geometric form.",                                            span: "lg:col-span-4", aspect: "aspect-square", accent: "text-primary",  tags: ["Bilingual","Corporate","Logo"],                image: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=600&q=80" },
  { id: 4, categoryKey: "Visual Identity",  titleKey: "Waraq Coffee Roasters",         descKey: "Full brand identity — Arabic logotype, brand colors, packaging, and collateral.",                                                    span: "lg:col-span-8", aspect: "aspect-[16/9]", accent: "text-tertiary", tags: ["F&B","Packaging","Identity System"],           image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=900&q=80" },
  { id: 5, categoryKey: "Arabic Calligraphy", titleKey: "Diwani Poetry Series",        descKey: "A series of Diwani script pieces commissioned for a private poetry collection.",                                                     span: "lg:col-span-6", aspect: "aspect-[4/3]",  accent: "text-primary",  tags: ["Diwani","Poetry","Series"],                   image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=700&q=80" },
  { id: 6, categoryKey: "Brand Identity",   titleKey: "Hayat Wellness Center",         descKey: "Holistic wellness brand with a calligraphic wordmark and earthy palette.",                                                           span: "lg:col-span-6", aspect: "aspect-[4/3]",  accent: "text-tertiary", tags: ["Wellness","Wordmark","Identity"],              image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=700&q=80" },
];

const arTitles: Record<string, string> = {
  "Al-Noor Fragrance House": "دار النور للعطور",
  "Thuluth Verse Commission": "لوحة خط الثلث",
  "Mizan Legal Group":        "مجموعة ميزان القانونية",
  "Waraq Coffee Roasters":    "ورق لتحميص القهوة",
  "Diwani Poetry Series":     "سلسلة الخط الديواني",
  "Hayat Wellness Center":    "مركز حياة للعافية",
};
const arCategories: Record<string, string> = {
  "Brand Identity":    "هوية بصرية",
  "Arabic Calligraphy":"خط عربي",
  "Logo Design":       "تصميم شعار",
  "Visual Identity":   "هوية مرئية",
};

function PortfolioCard({ item, index }: { item: typeof portfolioItems[0]; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });
  const { lang } = useThemeLang();
  const isAr = lang === "ar";

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`${item.span} group cursor-pointer`}
    >
      <div className={`${item.aspect} overflow-hidden bg-surface-container-high rounded-sm mb-5 relative`}>
        <Image
          src={item.image}
          alt={`${isAr ? arTitles[item.titleKey] : item.titleKey} — ${isAr ? arCategories[item.categoryKey] : item.categoryKey}`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading={index < 2 ? "eager" : "lazy"}
        />
        <div className="absolute inset-0 bg-on-surface/0 group-hover:bg-on-surface/10 transition-colors duration-500 flex items-end p-6">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="text-xs font-label bg-surface/90 text-on-surface px-2 py-1 rounded-sm tracking-wider">{tag}</span>
            ))}
          </div>
        </div>
      </div>
      <p className={`text-xs font-label ${item.accent} uppercase tracking-[0.2em] mb-2`}>
        {isAr ? arCategories[item.categoryKey] : item.categoryKey}
      </p>
      <h3 className="text-xl font-headline text-on-surface group-hover:text-primary transition-colors duration-300">
        {isAr ? arTitles[item.titleKey] : item.titleKey}
      </h3>
      <p className="text-sm text-on-surface-variant mt-1 leading-relaxed max-w-sm">{item.descKey}</p>
    </motion.article>
  );
}

export default function PortfolioSection() {
  const { t, lang } = useThemeLang();
  const [headerRef, headerInView] = useInView({ threshold: 0.2, triggerOnce: true });
  const isRtl = lang === "ar";

  return (
    <section id="portfolio" className="py-32 px-8 bg-surface-container-low" aria-labelledby="portfolio-heading" dir={isRtl ? "rtl" : "ltr"}>
      <div className="max-w-screen-2xl mx-auto">
        <motion.div ref={headerRef} className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-tertiary/60" aria-hidden="true" />
              <span className="text-tertiary font-label tracking-[0.22em] uppercase text-xs font-semibold">{t("portfolio.eyebrow")}</span>
            </span>
            <h2 id="portfolio-heading" className="text-5xl md:text-6xl font-headline font-light leading-tight">
              {t("portfolio.heading").split("Portfolio").map((part, i, arr) =>
                i < arr.length - 1 ? <span key={i}>{part}<span className="serif-italic">Portfolio</span></span> : part
              )}
              {isRtl && <span className="serif-italic"> {t("portfolio.heading")}</span>}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-on-surface-variant max-w-xs text-sm leading-relaxed"
          >
            {t("portfolio.sub")}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-16">
          {portfolioItems.map((item, i) => <PortfolioCard key={item.id} item={item} index={i} />)}
        </div>

        <motion.div className="mt-20 text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <a
            href="https://behance.net/mohamedshehata"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-label text-xs tracking-[0.2em] uppercase text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            <span className="block w-8 h-px bg-current" aria-hidden="true" />
            {t("portfolio.behance")}
            <span className="block w-8 h-px bg-current" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
