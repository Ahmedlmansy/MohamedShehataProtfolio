"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const arabicGlyphs = ["ب", "خ", "ط", "ع", "ق", "م", "ن", "ل", "و", "ر"];

export default function HeroSection() {
  const { t, lang } = useThemeLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y       = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const isRtl   = lang === "ar";

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label={t("hero.eyebrow")}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="absolute inset-0 bg-surface" />

      {/* Floating Arabic glyphs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        {arabicGlyphs.map((glyph, i) => (
          <motion.span
            key={i}
            className="absolute font-headline text-primary/[0.04] font-light"
            style={{ fontSize: `${80 + (i % 5) * 40}px`, left: `${(i * 11) % 100}%`, top: `${(i * 17 + 10) % 90}%` }}
            animate={{ y: [0, -20, 0], rotate: [0, i % 2 === 0 ? 5 : -5, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          >{glyph}</motion.span>
        ))}
      </div>

      {/* Gold circle */}
      <motion.div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(circle, #c5a059 0%, #775a19 50%, transparent 100%)" }}
        animate={{ scale: [1, 1.05, 1], rotate: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute -bottom-48 -left-24 w-80 h-80 rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: "radial-gradient(circle, #4c56af 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        aria-hidden="true"
      />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent" aria-hidden="true" />

      <motion.div className="relative z-10 max-w-screen-2xl mx-auto px-8 pt-32 pb-24 w-full" style={{ y, opacity }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            className="lg:col-span-7 space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <span className="block w-8 h-px bg-tertiary/60" aria-hidden="true" />
              <span className="text-tertiary font-label tracking-[0.22em] uppercase text-xs font-semibold">
                {t("hero.eyebrow")}
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-headline font-light leading-[1.08] tracking-tight"
            >
              {t("hero.line1")}{" "}
              <span className="serif-italic text-primary">{t("hero.line2")}</span>
              <br />
              {t("hero.line3")}{" "}
              <span className="serif-italic">{isRtl ? "" : "Modern"}</span>
              <br />
              <span className="relative inline-block">
                {t("hero.line4")}
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/60 to-transparent" aria-hidden="true" />
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={itemVariants} className="text-on-surface-variant max-w-lg text-lg leading-relaxed font-body">
              {t("hero.sub").split(/(brand identity|logo design|bespoke Arabic script|الهوية البصرية|تصميم الشعارات|الخط العربي المخصص)/gi).map((part, i) =>
                /brand identity|logo design|bespoke Arabic script|الهوية البصرية|تصميم الشعارات|الخط العربي المخصص/i.test(part)
                  ? <span key={i} className="text-on-surface font-medium">{part}</span>
                  : part
              )}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" }); }}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="glass-gold-cta text-white px-8 py-4 rounded-sm font-label text-xs tracking-[0.18em] uppercase shadow-xl shadow-primary/15 text-center"
              >
                {t("hero.cta1")}
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(245,243,238,0.8)" }} whileTap={{ scale: 0.98 }}
                className="ghost-border text-on-surface px-8 py-4 rounded-sm font-label text-xs tracking-[0.18em] uppercase transition-colors duration-300 text-center"
              >
                {t("hero.cta2")}
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="flex gap-10 pt-6 border-t border-outline-variant/20"
            >
              {[
                { v: "hero.stat1v", l: "hero.stat1l" },
                { v: "hero.stat2v", l: "hero.stat2l" },
                { v: "hero.stat3v", l: "hero.stat3l" },
              ].map((s) => (
                <div key={s.v}>
                  <p className="text-2xl font-headline font-light text-primary">{t(s.v)}</p>
                  <p className="text-xs font-label text-on-surface-variant uppercase tracking-wider mt-0.5">{t(s.l)}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            className="lg:col-span-5 relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full border border-primary/15 spin-slow" style={{ borderStyle: "dashed" }} />
              <div className="absolute inset-6 rounded-full border border-primary/10" style={{ animation: "spinSlow 30s linear infinite reverse" }} />
              <div className="absolute inset-10 rounded-full bg-surface-container-lowest shadow-ambient flex items-center justify-center overflow-hidden">
                <div className="text-center p-6">
                  <motion.p
                    className="text-8xl font-headline text-primary/20 leading-none select-none font-arabic"
                    dir="rtl"
                    animate={{ rotate: [0, 2, -2, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  >م</motion.p>
                  <p className="text-xs font-label tracking-[0.2em] uppercase text-on-surface-variant mt-2">Mohamed</p>
                  <p className="text-xs font-label tracking-[0.2em] uppercase text-primary mt-0.5">Shehata</p>
                </div>
              </div>
              <motion.div
                className="absolute -top-4 -right-4 bg-surface-container-lowest rounded-full px-3 py-1.5 shadow-ambient ghost-border"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-xs font-label text-tertiary tracking-wider">{t("hero.badge1")}</span>
              </motion.div>
              <motion.div
                className="absolute -bottom-2 -left-6 bg-surface-container-lowest rounded-full px-3 py-1.5 shadow-ambient ghost-border"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <span className="text-xs font-label text-primary tracking-wider">{t("hero.badge2")}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        aria-hidden="true"
      >
        <span className="text-xs font-label tracking-[0.2em] uppercase text-on-surface-variant/40">{t("hero.scroll")}</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={14} className="text-on-surface-variant/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
