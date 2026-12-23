"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import {
  WhatsAppIcon,
  LinkedinIcon,
  GithubIcon,
  TwitterIcon,
  FacebookIcon,
} from "@/components/icons/BrandIcons";
import BlockSection from "../block/BlockSection";
import SectionHeader from "../block/SectionHeader";
import { useLanguage } from "@/context/LanguageContext";

interface SocialItem {
  id: string;
  name: string;
  handle: string;
  link: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  actionKey:
    | "email"
    | "whatsapp"
    | "linkedin"
    | "github"
    | "twitter"
    | "facebook";
  isWhatsApp?: boolean;
}

const socialLinks: SocialItem[] = [
  {
    id: "01",
    name: "Email",
    handle: "borhaninfos@gmail.com",
    link: "mailto:borhaninfos@gmail.com",
    icon: Mail,
    actionKey: "email",
  },
  {
    id: "02",
    name: "WhatsApp",
    handle: "+880 1620-557840",
    link: "#whatsapp-chat",
    icon: WhatsAppIcon,
    actionKey: "whatsapp",
    isWhatsApp: true,
  },
  {
    id: "03",
    name: "LinkedIn",
    handle: "linkedin.com/in/wapborhan",
    link: "https://www.linkedin.com/in/wapborhan",
    icon: LinkedinIcon,
    actionKey: "linkedin",
  },
  {
    id: "04",
    name: "GitHub",
    handle: "github.com/wapborhan",
    link: "https://github.com/wapborhan",
    icon: GithubIcon,
    actionKey: "github",
  },
  {
    id: "05",
    name: "Twitter / X",
    handle: "@wapborhan",
    link: "https://twitter.com/wapborhan",
    icon: TwitterIcon,
    actionKey: "twitter",
  },
  {
    id: "06",
    name: "Facebook",
    handle: "borhaninfos",
    link: "https://www.facebook.com/wapborhan",
    icon: FacebookIcon,
    actionKey: "facebook",
  },
];

const Footer: FC = () => {
  const { t } = useLanguage();

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: SocialItem,
  ) => {
    if (item.isWhatsApp) {
      e.preventDefault();
      e.stopPropagation();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("open-whatsapp-chat"));
      }
    }
  };

  return (
    <>
      <div id="contact"></div>
      <SectionHeader title={t.footer.sectionTitle} />

      <BlockSection>
        <div className="w-full">
          {/* Welcoming Message Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="border-b border-border px-5 py-4 md:px-8 md:py-5 text-center bg-surface/20"
          >
            <p className="text-secondary text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
              {t.footer.welcomeMessage}
            </p>
          </motion.div>

          {/* Compact Modern Social / Contact Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4 md:p-5">
            {socialLinks.map((item, index) => {
              const Icon = item.icon;
              const actionText = t.footer.actions[item.actionKey];

              return (
                <motion.a
                  key={item.id}
                  href={item.link}
                  onClick={(e) => handleSocialClick(e, item)}
                  target={
                    item.isWhatsApp || item.link.startsWith("mailto:")
                      ? undefined
                      : "_blank"
                  }
                  rel={item.isWhatsApp ? undefined : "noopener noreferrer"}
                  title={actionText}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: (index % 3) * 0.06,
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                  className={`group relative flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border/80 bg-surface/30 backdrop-blur-xs hover:bg-surface/60 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer ${
                    item.isWhatsApp
                      ? "hover:border-[#25D366]/50"
                      : "hover:border-primary/50"
                  }`}
                >
                  {/* Subtle top shimmer line on hover */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      item.isWhatsApp ? "via-[#25D366]/70" : "via-primary/70"
                    }`}
                  />

                  {/* Subtle corner radial glow */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                      item.isWhatsApp ? "from-[#25D366]/8" : "from-primary/8"
                    }`}
                  />

                  {/* Left: Icon + Platform & Handle */}
                  <div className="flex items-center gap-3 min-w-0 relative z-10">
                    <div
                      className={`relative w-10 h-10 rounded-lg border border-border/80 bg-muted/60 text-secondary flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105 ${
                        item.isWhatsApp
                          ? "group-hover:border-[#25D366]/40 group-hover:bg-[#25D366]/10 group-hover:text-[#25D366]"
                          : "group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary"
                      }`}
                    >
                      <Icon size={17} />
                      {item.isWhatsApp && (
                        <span className="absolute -top-1 -right-1 flex size-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
                          <span className="relative inline-flex rounded-full size-2.5 bg-[#25D366] border border-background" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3
                          className={`text-sm font-semibold tracking-tight text-foreground transition-colors truncate ${
                            item.isWhatsApp
                              ? "group-hover:text-[#25D366]"
                              : "group-hover:text-primary"
                          }`}
                        >
                          {item.name}
                        </h3>
                        <span className="font-mono text-[10px] text-secondary/60 px-1.5 py-0.2 rounded bg-muted/70 border border-border/50">
                          {item.id}
                        </span>
                      </div>

                      <p className="text-xs text-secondary font-mono truncate mt-0.5">
                        {item.handle}
                      </p>
                    </div>
                  </div>

                  {/* Right: Compact Circular Arrow Action */}
                  <div
                    className={`w-7 h-7 rounded-full border border-border/70 bg-muted/50 text-secondary flex items-center justify-center shrink-0 transition-all duration-300 relative z-10 ${
                      item.isWhatsApp
                        ? "group-hover:bg-[#25D366] group-hover:text-white group-hover:border-[#25D366]"
                        : "group-hover:bg-primary group-hover:text-background group-hover:border-primary"
                    }`}
                  >
                    {item.isWhatsApp ? (
                      <MessageCircle
                        size={13}
                        className="group-hover:scale-110 transition-transform duration-200"
                      />
                    ) : (
                      <ArrowUpRight
                        size={13}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                      />
                    )}
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </BlockSection>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="px-4 py-6 border-y border-border text-center text-secondary text-sm bg-surface/80"
      >
        © {new Date().getFullYear()} {t.footer.copyright}
      </motion.footer>
    </>
  );
};

export default Footer;
