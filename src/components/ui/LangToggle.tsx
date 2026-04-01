"use client";

import { motion } from "framer-motion";
import { useThemeLang } from "@/lib/ThemeLanguageContext";

export default function LangToggle() {
  const { lang, toggleLang } = useThemeLang();

  return (
    <motion.button
      onClick={toggleLang}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-1 ghost-border px-2.5 py-1 rounded-sm text-on-surface-variant hover:text-primary transition-colors duration-300"
      aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
      title={lang === "en" ? "العربية" : "English"}
    >
      <span className="text-xs font-label tracking-wider uppercase leading-none">
        {lang === "en" ? "ع" : "EN"}
      </span>
    </motion.button>
  );
}
