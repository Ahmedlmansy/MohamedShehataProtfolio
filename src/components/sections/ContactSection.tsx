"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { Send, Mail, Instagram, Linkedin } from "lucide-react";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

const contactInfo = [
  { icon: Mail,      labelKey: "Email",     value: "hello@mohamedshehata.com", href: "mailto:hello@mohamedshehata.com" },
  { icon: Instagram, labelKey: "Instagram", value: "@mohamedshehata",           href: "https://instagram.com/mohamedshehata" },
  { icon: Linkedin,  labelKey: "LinkedIn",  value: "Mohamed Shehata",           href: "https://linkedin.com/in/mohamedshehata" },
];

export default function ContactSection() {
  const { t, lang } = useThemeLang();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: "", email: "", projectType: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const isRtl = lang === "ar";

  const projectTypes = t("contact.services").split(",");

  const borderColor = (field: string) =>
    focused === field ? "var(--primary)" : "rgba(209, 197, 180, 0.5)";

  const inputClass = `w-full bg-transparent focus:outline-none px-0 py-3 text-lg font-headline italic text-on-surface placeholder:text-on-surface-variant/30 transition-colors duration-300 ${isRtl ? "font-arabic text-right" : ""}`;

  return (
    <section
      id="contact"
      className="py-32 px-8 bg-surface"
      aria-labelledby="contact-heading"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-screen-2xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 max-w-3xl"
        >
          <span className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-px bg-tertiary/60" aria-hidden="true" />
            <span className="text-tertiary font-label tracking-[0.22em] uppercase text-xs font-semibold">
              {t("contact.eyebrow")}
            </span>
          </span>
          <h2
            id="contact-heading"
            className={`text-5xl md:text-6xl lg:text-7xl font-headline font-light leading-[1.05] ${isRtl ? "font-arabic" : ""}`}
          >
            {isRtl ? (
              <>{t("contact.heading1")}{" "}<span className="serif-italic">{t("contact.heading2")}</span></>
            ) : (
              <>Start a{" "}<span className="serif-italic">Conversation</span></>
            )}
          </h2>
          <p className={`text-on-surface-variant text-lg mt-6 max-w-xl leading-relaxed ${isRtl ? "font-arabic" : ""}`}>
            {t("contact.sub")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* ── Form ── */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-20 text-center space-y-4"
                role="status"
                aria-live="polite"
              >
                <div className="w-16 h-16 rounded-full glass-gold-cta flex items-center justify-center mx-auto mb-6" aria-hidden="true">
                  <Send size={20} className="text-white" />
                </div>
                <h3 className={`text-3xl font-headline font-light ${isRtl ? "font-arabic" : ""}`}>
                  {isRtl ? t("contact.received.title") : <>Message <span className="serif-italic">Received</span></>}
                </h3>
                <p className={`text-on-surface-variant ${isRtl ? "font-arabic" : ""}`}>
                  {t("contact.received.sub")}
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-10"
                aria-label={isRtl ? "نموذج التواصل" : "Contact form"}
                noValidate
              >
                {/* Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant block">
                      {t("contact.name")}
                    </label>
                    <input
                      id="name" type="text" required aria-required="true"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      placeholder={t("contact.name.ph")}
                      className={inputClass}
                      style={{ borderBottom: `1px solid ${borderColor("name")}` }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant block">
                      {t("contact.email")}
                    </label>
                    <input
                      id="email" type="email" required aria-required="true"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      placeholder={t("contact.email.ph")}
                      className={inputClass}
                      style={{ borderBottom: `1px solid ${borderColor("email")}` }}
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label htmlFor="projectType" className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant block">
                    {t("contact.type")}
                  </label>
                  <select
                    id="projectType"
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    onFocus={() => setFocused("projectType")}
                    onBlur={() => setFocused(null)}
                    className={`${inputClass} appearance-none cursor-pointer`}
                    style={{ borderBottom: `1px solid ${borderColor("projectType")}` }}
                  >
                    <option value="" disabled>{t("contact.type.ph")}</option>
                    {projectTypes.map((pt) => (
                      <option key={pt} value={pt}>{pt}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant block">
                    {t("contact.msg")}
                  </label>
                  <textarea
                    id="message" rows={4} required aria-required="true"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    placeholder={t("contact.msg.ph")}
                    className={`${inputClass} resize-none`}
                    style={{ borderBottom: `1px solid ${borderColor("message")}` }}
                  />
                </div>

                {/* Submit */}
                <div className="pt-4">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`glass-gold-cta text-white px-10 py-4 rounded-sm font-label text-xs tracking-[0.18em] uppercase shadow-xl shadow-primary/15 flex items-center gap-3 ${isRtl ? "font-arabic flex-row-reverse" : ""}`}
                  >
                    {t("contact.send")}
                    <Send size={14} aria-hidden="true" />
                  </motion.button>
                </div>
              </form>
            )}
          </motion.div>

          {/* ── Contact Info sidebar ── */}
          <motion.div
            className="lg:col-span-5 space-y-10"
            initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Availability badge */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
              <span className={`text-xs font-label tracking-wider uppercase text-on-surface-variant ${isRtl ? "font-arabic" : ""}`}>
                {t("contact.available")}
              </span>
            </div>

            {/* Contact links */}
            <div className="space-y-6" aria-label={isRtl ? "معلومات التواصل" : "Contact information"}>
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.labelKey}
                    href={info.href}
                    target={info.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={info.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="group flex items-center gap-4 text-on-surface-variant hover:text-primary transition-colors duration-300"
                  >
                    <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors duration-300">
                      <Icon size={16} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-label tracking-wider uppercase opacity-60">{info.labelKey}</p>
                      <p className="text-sm font-body">{info.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Quote card */}
            <div className="p-6 bg-surface-container-low rounded-sm relative overflow-hidden">
              <div
                className="absolute top-3 right-3 text-6xl font-headline text-primary/10 leading-none select-none pointer-events-none"
                aria-hidden="true"
              >
                {isRtl ? "،،" : '"'}
              </div>
              <p className={`text-on-surface-variant text-sm leading-relaxed italic font-headline relative z-10 ${isRtl ? "font-arabic text-right" : ""}`}>
                {t("contact.quote")}
              </p>
              <p className={`text-xs font-label tracking-wider text-primary mt-3 ${isRtl ? "font-arabic" : ""}`}>
                — Mohamed Shehata
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
