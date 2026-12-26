"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage, Language } from "@/context/LanguageContext";
import { Globe, Check } from "lucide-react";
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
  {
    id: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    badge: "हिं",
  },
  {
    id: "ar",
    label: "Arabic",
    nativeLabel: "العربية",
    badge: "ع",
  },
];

const HEADER_TITLES: Record<Language, string> = {
  en: "Language",
  bn: "ভাষা নির্বাচন",
  hi: "भाषा चुनें",
  ar: "اختيار اللغة",
};

interface SwitcherProps {
  direction?: "down" | "up";
  align?: "left" | "right";
}

const LanguageSwitcher: React.FC<SwitcherProps> = ({
  direction = "down",
  align = "right",
}) => {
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

  const currentOption =
    languageOptions.find((opt) => opt.id === language) ?? languageOptions[0];
  const headerTitle = HEADER_TITLES[language] ?? "Language";

  return (
    <div className="relative inline-block select-none" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer p-2 rounded-full hover:bg-muted transition-all duration-200 ease-in-out active:scale-95 flex items-center justify-center relative group"
        aria-label="Toggle language menu"
        title={headerTitle}
      >
        <Globe
          size={16}
          className="text-secondary group-hover:text-primary transition-colors"
        />

        {/* Current language mini badge */}
        <span className="absolute -bottom-0.5 -right-0.5 text-[9px] font-mono font-bold px-1 rounded-sm bg-muted border border-border text-primary scale-90">
          {currentOption.badge}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: direction === "up" ? 4 : -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: direction === "up" ? 4 : -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute p-2 bg-surface border border-border rounded-xl shadow-xl z-50 min-w-[160px] ${
              direction === "up" ? "bottom-full mb-2" : "mt-2"
            } ${align === "left" ? "left-0" : "right-0"}`}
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
                      <Check size={13} className="text-primary" />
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
