"use client";

import { FC, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

interface WhatsAppChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PHONE_NUMBER = "8801620557840";

export const openWhatsApp = (message?: string) => {
  const text = message?.trim();
  const url = text
    ? `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${PHONE_NUMBER}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

const WhatsAppChatModal: FC<WhatsAppChatModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { t, language } = useLanguage();
  const [customMessage, setCustomMessage] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isOpen &&
        modalRef.current &&
        !modalRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    const timer = setTimeout(() => {
      window.addEventListener("click", handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleSelectQuestion = (text: string) => {
    openWhatsApp(text);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const fallbackMessages = {
      en: "Hi Borhan! Reaching out from your portfolio.",
      bn: "হ্যালো বোরহান! আপনার পোর্টফোলিও থেকে যোগাযোগ করছি।",
      hi: "नमस्ते बोरहान! मैं आपके पोर्टफोलियो से संपर्क कर रहा हूँ।",
      ar: "مرحباً برهان! أتواصل معك من خلال معرض أعمالك.",
    };
    const text = customMessage.trim() || fallbackMessages[language];
    openWhatsApp(text);
    setCustomMessage("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-22 sm:bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] max-w-[400px] rounded-2xl overflow-hidden shadow-2xl border border-border bg-surface text-foreground font-sans flex flex-col"
          style={{ maxHeight: "calc(100vh - 7rem)" }}
          role="dialog"
          aria-label="WhatsApp Chat Window"
        >
          {/* Header */}
          <div className="bg-[#075E54] text-white p-3.5 sm:p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-white/20 border-2 border-white/40 flex items-center justify-center">
                  <Image
                    src="/wb-logo.png"
                    alt="Borhan Uddin"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Active indicator */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#075E54] rounded-full"></span>
              </div>

              <div>
                <h4 className="font-semibold text-sm leading-tight text-white flex items-center gap-1.5">
                  {t.whatsAppModal.name}
                  <WhatsAppIcon className="text-[#25D366]" size={14} />
                </h4>
                <p className="text-[11px] text-white/80 leading-tight mt-0.5">
                  {t.whatsAppModal.subtext}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close chat"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 overflow-y-auto space-y-3.5 bg-surface/90 max-h-[340px]">
            {/* Timestamp tag */}
            <div className="text-center">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted text-secondary border border-border">
                {t.whatsAppModal.instantChat}
              </span>
            </div>

            {/* Welcome message bubble */}
            <div className="flex gap-2 items-start">
              <div className="bg-muted text-foreground border border-border rounded-2xl rounded-tl-xs p-3 text-xs md:text-sm leading-relaxed shadow-xs max-w-[88%]">
                <p className="font-medium text-foreground mb-1">
                  {t.whatsAppModal.welcomeTitle}
                </p>
                <p className="text-secondary text-xs leading-normal">
                  {t.whatsAppModal.welcomeSub}
                </p>
              </div>
            </div>

            {/* Quick Question List */}
            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] font-medium text-secondary uppercase tracking-wider px-1">
                {t.whatsAppModal.frequentQuestions}
              </p>
              {t.whatsAppModal.questions.map((q) => (
                <button
                  key={q.id}
                  onClick={() => handleSelectQuestion(q.text)}
                  className="w-full text-left p-2.5 px-3 rounded-xl border border-border/80 bg-surface/60 hover:bg-primary/10 hover:border-primary/40 text-secondary hover:text-foreground text-xs leading-snug transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {q.label}
                  </span>
                  <WhatsAppIcon
                    size={14}
                    className="text-[#25D366] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all shrink-0 ml-2"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Message Input Footer */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 border-t border-border bg-surface flex items-center gap-2"
          >
            <input
              type="text"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder={t.whatsAppModal.placeholder}
              className="flex-1 text-xs md:text-sm bg-muted text-foreground placeholder:text-secondary/70 border border-border focus:border-primary px-3.5 py-2 rounded-full outline-hidden transition-colors"
            />
            <button
              type="submit"
              aria-label="Send message on WhatsApp"
              className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 hover:bg-[#20ba59] active:scale-95 transition-all shadow-md cursor-pointer"
            >
              <Send size={13} className="translate-x-[-0.5px]" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WhatsAppChatModal;
