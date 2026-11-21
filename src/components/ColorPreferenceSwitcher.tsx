"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme, ColorPreference } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { FaPalette, FaCheck } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

export default function ColorPreferenceSwitcher() {
  const { color, setColor, colors } = useTheme();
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
  const headerTitle =
    language === "bn" ? "কালার প্রিফারেন্স" : "Color Preference";

  return (
    <div className="relative inline-block select-none" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer p-2 rounded-full hover:bg-muted transition-all duration-200 ease-in-out active:scale-95 flex items-center justify-center relative group"
        aria-label="Choose color preference"
        title={headerTitle}
      >
        <FaPalette
          size={16}
          className="text-secondary group-hover:text-primary transition-colors"
        />
        <span
          className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border border-background shadow-xs transition-colors duration-300"
          style={{ backgroundColor: currentColorObj.hex }}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 mt-2 p-2 bg-surface border border-border rounded-xl shadow-xl z-50 min-w-[190px]"
          >
            <p className="text-[10px] font-semibold text-secondary uppercase tracking-wider px-2 py-1 mb-1 font-mono">
              {headerTitle}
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
}
