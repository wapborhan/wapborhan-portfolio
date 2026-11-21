"use client";

import React, { useEffect, useState } from "react";
import { FaArrowUp, FaWhatsapp } from "react-icons/fa";

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 print:hidden select-none"
      aria-label="Floating quick actions"
    >
      {/* Back to Top Button (Left side of WhatsApp) */}
      <div className="relative group">
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`cursor-pointer w-11 h-11 md:w-12 md:h-12 rounded-full border border-border bg-surface/90 backdrop-blur-md text-foreground shadow-lg flex items-center justify-center transition-all duration-300 hover:border-primary/50 hover:text-primary hover:shadow-xl active:scale-90 ${
            showBackToTop
              ? "opacity-100 scale-100 translate-x-0 pointer-events-auto"
              : "opacity-0 scale-75 translate-x-4 pointer-events-none"
          }`}
        >
          <FaArrowUp size={16} />
        </button>

        {/* Tooltip */}
        <span className="hidden md:block pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-foreground text-background text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
          Back to top
        </span>
      </div>

      {/* WhatsApp Button (Bottom Right) */}
      <div className="relative group">
        <a
          href="https://wa.me/+8801620557840"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="cursor-pointer relative w-12 h-12 md:w-13 md:h-13 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-[#25D366]/40 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        >
          <FaWhatsapp size={26} />

          {/* Online status indicator */}
          <span className="absolute top-0 right-0 flex size-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex size-3.5 rounded-full bg-emerald-300 border-2 border-[#25D366]"></span>
          </span>
        </a>

        {/* Tooltip */}
        <span className="hidden md:block pointer-events-none absolute -top-9 right-0 px-2.5 py-1 rounded-md bg-foreground text-background text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
          Chat on WhatsApp
        </span>
      </div>
    </div>
  );
}
