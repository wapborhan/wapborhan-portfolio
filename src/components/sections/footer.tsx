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
            className="border-b border-border p-6 md:p-8 text-center bg-surface/20"
          >
            <p className="text-secondary text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              {t.footer.welcomeMessage}
            </p>
          </motion.div>

          {/* Social / Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3">
            {socialLinks.map((item, index) => {
              const Icon = item.icon;
              const isLastMobile = index === socialLinks.length - 1;
              const isRightCol = index % 3 === 2;
              const isBottomRow = index >= 3;
              const badgeNumber = item.id;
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
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: (index % 3) * 0.1,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  className={`p-6 md:p-7 flex flex-col justify-between group hover:bg-surface/30 transition-all duration-300 relative overflow-hidden cursor-pointer ${
                    !isLastMobile ? "border-b " : ""
                  }${!isRightCol ? "md:border-r " : ""}${
                    isBottomRow ? "md:border-b-0 " : "md:border-b "
                  }border-border`}
                >
                  {/* Subtle top indicator bar on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Badge & Icon header */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted border border-border text-primary inline-flex items-center gap-1.5 tracking-wider">
                        <span>{badgeNumber}</span>
                        <span className="text-[10px] text-secondary font-sans uppercase tracking-wider">
                          {t.footer.socialBadge}
                        </span>
                      </span>

                      <div
                        className={`w-9 h-9 rounded-md border border-border/70 bg-muted/50 text-secondary group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center transition-all duration-300 shrink-0 ${
                          item.isWhatsApp
                            ? "group-hover:text-[#25D366]"
                            : "group-hover:text-primary"
                        }`}
                      >
                        <Icon size={16} />
                      </div>
                    </div>

                    {/* Platform Name */}
                    <h3 className="text-lg md:text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors mb-1">
                      {item.name}
                    </h3>

                    {/* Handle / Address */}
                    <p className="text-xs md:text-sm text-secondary font-mono truncate">
                      {item.handle}
                    </p>
                  </div>

                  {/* Action Link Row */}
                  <div className="mt-5 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-secondary group-hover:text-primary transition-colors">
                    <span className="flex items-center gap-1.5">
                      {item.isWhatsApp && (
                        <MessageCircle size={13} className="text-[#25D366]" />
                      )}
                      <span>{actionText}</span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                    />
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
        className="px-4 py-6 border-y border-border text-center text-secondary text-sm"
      >
        © {new Date().getFullYear()} {t.footer.copyright}
      </motion.footer>
    </>
  );
};

export default Footer;
