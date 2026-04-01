"use client";

import { motion } from "framer-motion";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

const footerSocials = [
  { label: "Instagram", href: "https://instagram.com/mohamedshehata" },
  { label: "Behance",   href: "https://behance.net/mohamedshehata" },
  { label: "LinkedIn",  href: "https://linkedin.com/in/mohamedshehata" },
  { label: "Dribbble",  href: "https://dribbble.com/mohamedshehata" },
];

const NAV_KEYS = [
  { key: "nav.portfolio", href: "#portfolio" },
  { key: "nav.services",  href: "#services" },
  { key: "nav.about",     href: "#about" },
  { key: "nav.contact",   href: "#contact" },
];

export default function Footer() {
  const { t, lang } = useThemeLang();
  const isRtl = lang === "ar";
  const year  = new Date().getFullYear();

  const scrollTo = (href: string) =>
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer
      className="w-full py-16 px-8 bg-surface-container-low"
      role="contentinfo"
      aria-label={isRtl ? "تذييل الصفحة" : "Site footer"}
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Top border */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent mb-16" aria-hidden="true" />

      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-4">
            <div>
              <span className="text-2xl font-headline font-light italic text-on-surface block leading-none">
                Mohamed
              </span>
              <span className="text-xs font-label tracking-[0.25em] uppercase text-primary mt-1 block">
                Shehata
              </span>
            </div>
            <p className={`text-sm text-on-surface-variant leading-relaxed max-w-xs ${isRtl ? "font-arabic" : ""}`}>
              {t("footer.desc")}
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label={isRtl ? "تنقل التذييل" : "Footer navigation"}>
            <p className={`font-label text-xs tracking-[0.2em] uppercase text-on-surface-variant/50 mb-4 ${isRtl ? "font-arabic" : ""}`}>
              {t("footer.nav")}
            </p>
            <ul className="space-y-3">
              {NAV_KEYS.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                    className={`text-sm font-label tracking-wide text-on-surface-variant hover:text-primary transition-colors duration-300 ${isRtl ? "font-arabic" : ""}`}
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links */}
          <div>
            <p className={`font-label text-xs tracking-[0.2em] uppercase text-on-surface-variant/50 mb-4 ${isRtl ? "font-arabic" : ""}`}>
              {t("footer.follow")}
            </p>
            <ul className="space-y-3">
              {footerSocials.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-label tracking-wide text-on-surface-variant hover:text-tertiary transition-colors duration-300"
                    aria-label={`Visit Mohamed Shehata on ${label}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-outline-variant/10">
          <p className={`text-xs font-label tracking-widest text-on-surface-variant/40 uppercase ${isRtl ? "font-arabic" : ""}`}>
            © {year} Mohamed Shehata. {t("footer.rights")}
          </p>
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
            className={`text-xs font-label tracking-[0.2em] uppercase text-on-surface-variant/30 hover:text-primary transition-colors duration-300 flex items-center gap-2 ${isRtl ? "font-arabic flex-row-reverse" : ""}`}
            whileHover={{ y: -2 }}
          >
            {t("footer.top")}
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
