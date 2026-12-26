"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme, ThemeMode, ColorPreference } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Sun, Moon, Monitor, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ThemeOption {
  id: ThemeMode;
  labels: Record<"en" | "bn" | "hi" | "ar", string>;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accentColor: string;
}

const themeOptions: ThemeOption[] = [
  {
    id: "light",
    labels: { en: "Light", bn: "লাইট", hi: "लाइट", ar: "فاتح" },
    icon: Sun,
    accentColor: "text-amber-500",
  },
  {
    id: "dark",
    labels: { en: "Dark", bn: "ডার্ক", hi: "डार्क", ar: "داكن" },
    icon: Moon,
    accentColor: "text-indigo-400",
  },
  {
    id: "system",
    labels: { en: "System", bn: "সিস্টেম", hi: "सिस्टम", ar: "النظام" },
    icon: Monitor,
    accentColor: "text-secondary",
  },
];

interface ThemeSwitcherProps {
  direction?: "down" | "up";
  align?: "left" | "right";
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  direction = "down",
  align = "right",
}) => {
  const { theme, themeMode, setTheme, color, setColor, colors } = useTheme();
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

  const currentColorObj = colors.find((c) => c.id === color) ?? colors[0];

  // Active trigger icon
  const getTriggerIcon = () => {
    if (themeMode === "system") {
      return (
        <Monitor
          size={16}
          className="text-secondary group-hover:text-primary transition-colors"
        />
      );
    }
    if (theme === "dark") {
      return (
        <Moon
          size={16}
          className="text-indigo-400 group-hover:text-primary transition-colors"
        />
      );
    }
    return (
      <Sun
        size={16}
        className="text-amber-500 group-hover:text-primary transition-colors"
      />
    );
  };

  const themeHeaderTitles = {
    en: "Theme",
    bn: "থিম মোড",
    hi: "थीम मोड",
    ar: "المظهر",
  };
  const colorHeaderTitles = {
    en: "Color Preference",
    bn: "কালার প্রিফারেন্স",
    hi: "रंग प्राथमिकता",
    ar: "تفضيل اللون",
  };
  const themeHeaderTitle = themeHeaderTitles[language];
  const colorHeaderTitle = colorHeaderTitles[language];

  return (
    <div className="relative inline-block select-none" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer p-2 rounded-full hover:bg-muted transition-all duration-200 ease-in-out active:scale-95 flex items-center justify-center relative group"
        aria-label="Toggle theme and color preferences"
        title={`${themeHeaderTitle} & ${colorHeaderTitle}`}
      >
        {getTriggerIcon()}

        {/* Active Color Preference indicator dot */}
        <span
          className="absolute bottom-1 right-1 w-2 h-2 rounded-full border border-background shadow-xs transition-colors duration-300"
          style={{ backgroundColor: currentColorObj.hex }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: direction === "up" ? 4 : -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: direction === "up" ? 4 : -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute p-2.5 bg-surface border border-border rounded-xl shadow-xl z-50 min-w-[220px] ${
              direction === "up" ? "bottom-full mb-2" : "mt-2"
            } ${align === "left" ? "left-0" : "right-0"}`}
          >
            {/* Theme Mode Section */}
            <p className="text-[10px] font-semibold text-secondary uppercase tracking-wider px-1.5 pb-1.5 font-mono">
              {themeHeaderTitle}
            </p>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-muted/60 border border-border/60">
              {themeOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = themeMode === opt.id;
                const label = opt.labels[language];

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTheme(opt.id)}
                    className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-md text-[11px] font-medium cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? "bg-surface text-foreground font-semibold shadow-xs border border-border/80"
                        : "text-secondary hover:text-foreground hover:bg-surface/40"
                    }`}
                  >
                    <Icon size={14} className={opt.accentColor} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <div className="border-t border-border/70 my-2.5" />

            {/* Color Preference Section */}
            <p className="text-[10px] font-semibold text-secondary uppercase tracking-wider px-1.5 pb-1.5 font-mono">
              {colorHeaderTitle}
            </p>
            <div className="space-y-1">
              {colors.map((c) => {
                const isSelected = color === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setColor(c.id as ColorPreference);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? "bg-muted text-foreground font-semibold"
                        : "text-secondary hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-border/80 shadow-xs shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </div>

                    {isSelected && <Check size={13} className="text-primary" />}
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
