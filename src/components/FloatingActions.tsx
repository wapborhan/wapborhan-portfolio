"use client";

import React, { useEffect, useState } from "react";
import { FaArrowUp, FaWhatsapp } from "react-icons/fa6";
import WhatsAppChatModal from "./WhatsAppChatModal";
import { useLanguage } from "@/context/LanguageContext";

export default function FloatingActions() {
  const { t } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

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

  // Listen to open-whatsapp-chat custom events from anywhere in the app (e.g. Footer)
  useEffect(() => {
    const handleOpenChat = () => {
      setIsChatOpen(true);
    };

    window.addEventListener("open-whatsapp-chat", handleOpenChat);
    return () => {
      window.removeEventListener("open-whatsapp-chat", handleOpenChat);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div
        className="fixed bottom-6 right-6 z-40 flex items-center gap-3 print:hidden select-none"
        aria-label="Floating quick actions"
      >
        {/* Back to Top Button */}
        <div className="relative group">
          <button
            onClick={scrollToTop}
            aria-label={t.floating.backToTop}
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
            {t.floating.backToTop}
          </span>
        </div>

        {/* WhatsApp Button (Toggles Popup Chat) */}
        <div className="relative group">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsChatOpen((prev) => !prev);
            }}
            aria-label={t.floating.chatOnWhatsApp}
            className={`cursor-pointer relative w-12 h-12 md:w-13 md:h-13 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-[#25D366]/40 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
              isChatOpen ? "ring-4 ring-[#25D366]/40 scale-105" : ""
            }`}
          >
            <FaWhatsapp size={26} />

            {/* Online status indicator */}
            <span className="absolute top-0 right-0 flex size-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex size-3.5 rounded-full bg-emerald-300 border-2 border-[#25D366]"></span>
            </span>
          </button>

          {/* Tooltip */}
          <span className="hidden md:block pointer-events-none absolute -top-9 right-0 px-2.5 py-1 rounded-md bg-foreground text-background text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md">
            {isChatOpen ? t.floating.closeChat : t.floating.chatOnWhatsApp}
          </span>
        </div>
      </div>

      {/* WhatsApp Chat Popup Modal */}
      <WhatsAppChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </>
  );
}
