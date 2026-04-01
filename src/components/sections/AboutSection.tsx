"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

const skills = [
  { labelKey: "about.skill1", pct: 95 },
  { labelKey: "about.skill2", pct: 90 },
  { labelKey: "about.skill3", pct: 92 },
  { labelKey: "about.skill4", pct: 88 },
];

const processSteps = [
  { num: "01", titleKey: "about.step1.title", descKey: "about.step1.desc" },
  { num: "02", titleKey: "about.step2.title", descKey: "about.step2.desc" },
  { num: "03", titleKey: "about.step3.title", descKey: "about.step3.desc" },
  { num: "04", titleKey: "about.step4.title", descKey: "about.step4.desc" },
];

function SkillBar({ labelKey, pct, index }: { labelKey: string; pct: number; index: number }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const { t } = useThemeLang();

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-label tracking-wider uppercase text-on-surface-variant">
          {t(labelKey)}
        </span>
        <span className="text-xs font-label text-primary">{pct}%</span>
      </div>
      <div
        className="h-px bg-outline-variant/30 relative overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${t(labelKey)}: ${pct}%`}
      >
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-primary-container"
          initial={{ width: "0%" }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function AboutSection() {
  const { t, lang } = useThemeLang();
  const [ref, inView]               = useInView({ threshold: 0.1, triggerOnce: true });
  const [processRef, processInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const isRtl = lang === "ar";

  return (
    <section
      id="about"
      className="py-32 px-8 bg-surface-container-low"
      aria-labelledby="about-heading"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-screen-2xl mx-auto">
        {/* ── Main About ── */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-32">

          {/* Visual — Spinning Ring */}
          <motion.div
            className="lg:col-span-5 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              {/* Outer dashed ring */}
              <div
                className="absolute inset-0 rounded-full border border-dashed border-primary/20 spin-slow"
                style={{ animationDuration: "25s" }}
              />
              {/* Inner ring (reverse) */}
              <div
                className="absolute inset-6 rounded-full border border-primary/10"
                style={{ animation: "spinSlow 18s linear infinite reverse" }}
              />

              {/* Monogram center */}
              <div className="absolute inset-12 rounded-full bg-surface-container-highest overflow-hidden shadow-ambient flex items-center justify-center">
                <div className="text-center">
                  <p className="text-5xl font-arabic font-light text-primary/30 select-none leading-none" dir="rtl">
                    م ش
                  </p>
                  <p className="text-xs font-label tracking-[0.15em] uppercase text-on-surface-variant/50 mt-2">MS</p>
                </div>
              </div>

              {/* Dot accents */}
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-1.5 h-1.5 rounded-full bg-primary/30"
                  style={{
                    top: "50%", left: "50%",
                    transform: `rotate(${deg}deg) translateY(-140px) translateX(-50%)`,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, x: isRtl ? -40 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <span className="flex items-center gap-3 mb-4">
                <span className="block w-8 h-px bg-tertiary/60" aria-hidden="true" />
                <span className="text-tertiary font-label tracking-[0.22em] uppercase text-xs font-semibold">
                  {t("about.eyebrow")}
                </span>
              </span>
              <h2
                id="about-heading"
                className={`text-4xl md:text-5xl font-headline font-light leading-tight ${isRtl ? "font-arabic" : ""}`}
              >
                {isRtl ? (
                  t("about.heading")
                ) : (
                  <>Where{" "}<span className="serif-italic">Ink</span>{" "}Meets{" "}<span className="serif-italic">Pixel</span></>
                )}
              </h2>
            </div>

            <div className={`space-y-5 text-on-surface-variant leading-relaxed ${isRtl ? "font-arabic text-base" : ""}`}>
              <p>
                {isRtl ? t("about.p1") : (
                  <>I&apos;m{" "}<strong className="text-on-surface font-medium">Mohamed Shehata</strong>,{" "}{t("about.p1").replace("I'm Mohamed Shehata, ", "")}</>
                )}
              </p>
              <p>{t("about.p2")}</p>
              <p>
                {isRtl ? t("about.p3") : (
                  <>Every dot, stroke, and curve is deliberate. Whether I&apos;m defining the grid of a brand identity or measuring the proportions of a Thuluth composition, my process is rooted in the ancient principle of{" "}<em className="text-on-surface italic font-headline">mizan</em>{" "}— balance.</>
                )}
              </p>
            </div>

            {/* Skill bars */}
            <div className="space-y-5 pt-4" aria-label={isRtl ? "المهارات الأساسية" : "Core skills"}>
              {skills.map((skill, i) => (
                <SkillBar key={skill.labelKey} labelKey={skill.labelKey} pct={skill.pct} index={i} />
              ))}
            </div>

            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`inline-block ghost-border text-on-surface px-8 py-4 rounded-sm font-label text-xs tracking-[0.18em] uppercase hover:bg-surface-container-lowest/60 transition-colors duration-300 ${isRtl ? "font-arabic" : ""}`}
            >
              {t("about.cta")}
            </motion.a>
          </motion.div>
        </div>

        {/* ── Process ── */}
        <div ref={processRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h3 className={`text-3xl font-headline font-light ${isRtl ? "font-arabic" : ""}`}>
              {isRtl ? (
                t("about.process.heading")
              ) : (
                <>The <span className="serif-italic">Process</span></>
              )}
            </h3>
            <p className={`text-on-surface-variant text-sm mt-3 ${isRtl ? "font-arabic" : ""}`}>
              {t("about.process.sub")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="text-5xl font-headline font-light text-primary/10 block mb-4 leading-none">
                  {step.num}
                </span>
                <h4 className={`text-lg font-headline text-on-surface mb-2 ${isRtl ? "font-arabic" : ""}`}>
                  {t(step.titleKey)}
                </h4>
                <p className={`text-sm text-on-surface-variant leading-relaxed ${isRtl ? "font-arabic" : ""}`}>
                  {t(step.descKey)}
                </p>
                {/* Connector line (LTR only) */}
                {!isRtl && i < processSteps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 -right-4 w-8 h-px bg-gradient-to-r from-outline-variant/30 to-transparent"
                    aria-hidden="true"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
