"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme, ThemeMode } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { FaSun, FaMoon, FaDesktop, FaCheck } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

interface ThemeOption {
  id: ThemeMode;
  labelEn: string;
  labelBn: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accentColor: string;
}

const themeOptions: ThemeOption[] = [
  {
    id: "light",
    labelEn: "Light",
    labelBn: "লাইট",
    icon: FaSun,
    accentColor: "text-amber-500",
  },
  {
    id: "dark",
    labelEn: "Dark",
    labelBn: "ডার্ক",
    icon: FaMoon,
    accentColor: "text-indigo-400",
  },
  {
    id: "system",
    labelEn: "System",
    labelBn: "সিস্টেম",
    icon: FaDesktop,
    accentColor: "text-secondary",
  },
];

const ThemeSwitcher: React.FC = () => {
  const { theme, themeMode, setTheme } = useTheme();
  const { language } = useLanguage();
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

  // Active trigger icon
  const getTriggerIcon = () => {
    if (themeMode === "system") {
      return (
        <FaDesktop
          size={16}
          className="text-secondary group-hover:text-primary transition-colors"
        />
      );
    }
    if (theme === "dark") {
      return (
        <FaMoon
          size={16}
          className="text-indigo-400 group-hover:text-primary transition-colors"
        />
      );
    }
    return (
      <FaSun
        size={16}
        className="text-amber-500 group-hover:text-primary transition-colors"
      />
    );
  };

  const headerTitle = language === "bn" ? "থিম মোড" : "Theme";

  return (
    <div className="relative inline-block select-none" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer p-2 rounded-full hover:bg-muted transition-all duration-200 ease-in-out active:scale-95 flex items-center justify-center relative group"
        aria-label="Toggle theme menu"
        title={headerTitle}
      >
        {getTriggerIcon()}

        {/* System indicator dot */}
        {themeMode === "system" && (
          <span className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-primary" />
        )}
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
              {themeOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = themeMode === opt.id;
                const label = language === "bn" ? opt.labelBn : opt.labelEn;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setTheme(opt.id);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? "bg-muted text-foreground font-semibold"
                        : "text-secondary hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon size={14} className={opt.accentColor} />
                      <span>{label}</span>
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

export default ThemeSwitcher;
