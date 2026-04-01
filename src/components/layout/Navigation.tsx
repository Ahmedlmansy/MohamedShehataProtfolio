"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LangToggle from "@/components/ui/LangToggle";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

const NAV_KEYS = [
  { key: "nav.home",      href: "#home" },
  { key: "nav.portfolio", href: "#portfolio" },
  { key: "nav.services",  href: "#services" },
  { key: "nav.about",     href: "#about" },
  { key: "nav.contact",   href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive]         = useState("home");
  const { t, lang }                 = useThemeLang();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = NAV_KEYS.map((l) => l.href.replace("#", ""));
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  const isRtl = lang === "ar";

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "glass-nav shadow-ambient py-3" : "bg-transparent py-5"
        }`}
        role="navigation"
        aria-label="Main navigation"
        dir={isRtl ? "rtl" : "ltr"}
      >
        <div className="max-w-screen-2xl mx-auto px-8 flex justify-between items-center">
          {/* ── Logo ── */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
            aria-label="Mohamed Shehata — Home"
            className="flex-shrink-0"
          >
            <Image
              src="/msh-logo.svg"
              alt="MSH — Mohamed Shehata"
              width={52}
              height={52}
              className="w-12 h-12 object-contain"
              priority
            />
          </a>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden md:flex gap-7 items-center" role="menubar">
            {NAV_KEYS.map(({ key, href }) => {
              const isActive = active === href.replace("#", "");
              return (
                <a
                  key={key}
                  href={href}
                  onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                  className={`font-headline text-sm tracking-tight transition-all duration-300 relative group ${
                    isActive ? "text-primary" : "text-on-surface/50 hover:text-on-surface"
                  }`}
                >
                  {t(key)}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-primary to-primary-container transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* ── Desktop Right Controls ── */}
          <div className="hidden md:flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass-gold-cta text-white px-5 py-2 rounded-sm font-label text-xs tracking-[0.14em] uppercase hover:opacity-90 transition-opacity duration-300 shadow-lg shadow-primary/20 ms-2"
            >
              {t("nav.hire")}
            </motion.a>
          </div>

          {/* ── Mobile Controls ── */}
          <div className="md:hidden flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="p-2 text-on-surface"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div key="x"
                    initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}
                  ><X size={20} /></motion.div>
                ) : (
                  <motion.div key="m"
                    initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}
                  ><Menu size={20} /></motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 menu-overlay flex flex-col items-center justify-center gap-8"
            role="dialog"
            aria-modal="true"
            dir={isRtl ? "rtl" : "ltr"}
          >
            {NAV_KEYS.map(({ key, href }, i) => (
              <motion.a
                key={key}
                href={href}
                onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="text-4xl font-headline font-light italic text-on-surface hover:text-primary transition-colors duration-300"
              >
                {t(key)}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="glass-gold-cta text-white px-8 py-3 rounded-sm font-label text-sm tracking-widest uppercase mt-4"
            >
              {t("nav.hire")}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
