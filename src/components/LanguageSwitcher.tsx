"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage, Language } from "@/context/LanguageContext";
import { FaGlobe, FaCheck } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

interface LanguageOption {
  id: Language;
  label: string;
  nativeLabel: string;
  badge: string;
}

const languageOptions: LanguageOption[] = [
  {
    id: "en",
    label: "English",
    nativeLabel: "English",
    badge: "EN",
  },
  {
    id: "bn",
    label: "Bangla",
    nativeLabel: "বাংলা",
    badge: "বাং",
  },
];

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  if (!mounted) {
    return <span className="inline-block w-8 h-8" />;
  }

  const headerTitle = language === "bn" ? "ভাষা নির্বাচন" : "Language";

  return (
    <div className="relative inline-block select-none" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer p-2 rounded-full hover:bg-muted transition-all duration-200 ease-in-out active:scale-95 flex items-center justify-center relative group"
        aria-label="Toggle language menu"
        title={headerTitle}
      >
        <FaGlobe
          size={16}
          className="text-secondary group-hover:text-primary transition-colors"
        />

        {/* Current language mini badge */}
        <span className="absolute -bottom-0.5 -right-0.5 text-[9px] font-mono font-bold px-1 rounded-sm bg-muted border border-border text-primary scale-90">
          {language === "en" ? "EN" : "বাং"}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 mt-2 p-2 bg-surface border border-border rounded-xl shadow-xl z-50 min-w-[160px]"
          >
            <p className="text-[10px] font-semibold text-secondary uppercase tracking-wider px-2 py-1 mb-1 font-mono">
              {headerTitle}
            </p>
            <div className="space-y-1">
              {languageOptions.map((opt) => {
                const isSelected = language === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setLanguage(opt.id);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? "bg-muted text-foreground font-semibold"
                        : "text-secondary hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 text-[10px] font-mono font-bold text-primary px-1 py-0.5 rounded bg-surface border border-border/70 text-center">
                        {opt.badge}
                      </span>
                      <span className={opt.id === "bn" ? "font-sans" : ""}>
                        {opt.nativeLabel}
                      </span>
                    </div>

                    {isSelected && (
                      <FaCheck size={11} className="text-primary" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
