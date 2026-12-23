"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FileCode2,
  Wind,
  LayoutGrid,
  Webhook,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  ReactIcon,
  NextjsIcon,
  MongodbIcon,
  ExpressIcon,
  NodejsIcon,
} from "@/components/icons/BrandIcons";
import SectionHeader from "../block/SectionHeader";
import BlockSection from "../block/BlockSection";
import { useLanguage } from "@/context/LanguageContext";

interface TechBadgeConfig {
  label?: string;
  icon: React.ReactNode;
}

const TECH_BADGES: Record<string, TechBadgeConfig> = {
  "react.js": {
    icon: <ReactIcon size={13} color="#61dafb" className="shrink-0" />,
  },
  "next.js": {
    icon: <NextjsIcon size={13} className="text-foreground shrink-0" />,
  },
  mongodb: {
    icon: <MongodbIcon size={13} color="#1f6f1d" className="shrink-0" />,
  },
  "express.js": {
    icon: <ExpressIcon size={13} className="text-foreground shrink-0" />,
  },
  "node.js": {
    icon: <NodejsIcon size={13} color="#41873f" className="shrink-0" />,
  },
  javascript: {
    icon: <FileCode2 size={13} className="text-amber-400 shrink-0" />,
  },
  "tailwind css": {
    icon: <Wind size={13} className="text-sky-400 shrink-0" />,
  },
  bootstrap: {
    icon: <LayoutGrid size={13} className="text-purple-500 shrink-0" />,
  },
  "restful apis": {
    icon: <Webhook size={13} className="text-primary shrink-0" />,
  },
  "restful api": {
    icon: <Webhook size={13} className="text-primary shrink-0" />,
  },
  "mern stack": {
    icon: <Layers size={13} className="text-primary shrink-0" />,
  },
  "authentication system": {
    icon: <ShieldCheck size={13} className="text-emerald-500 shrink-0" />,
  },
};

const TECH_REGEX =
  /(Tailwind CSS|Authentication System|RESTful APIs|RESTful API|Express\.js|JavaScript|MERN Stack|Bootstrap|React\.js|Next\.js|MongoDB|Node\.js)/gi;

function renderTextWithTechBadges(text: string): React.ReactNode {
  const parts = text.split(TECH_REGEX);
  return parts.map((part, idx) => {
    const config = TECH_BADGES[part.toLowerCase()];
    if (!config) {
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    }
    return (
      <span
        key={idx}
        className="inline-flex items-center gap-1.5 px-2 py-0.5 mx-0.5 rounded-md border border-border bg-muted/70 text-foreground text-xs md:text-[13px] font-medium align-middle hover:border-primary/50 hover:bg-primary/5 transition-colors duration-200"
      >
        {config.icon}
        <span>{config.label ?? part}</span>
      </span>
    );
  });
}

const About = () => {
  const { t } = useLanguage();

  return (
    <>
      <div id="about"></div>
      <SectionHeader title={t.about.sectionTitle} />
      <BlockSection>
        <div className="w-full px-3 md:px-8 py-4 md:py-8 bg-surface/80 h-full">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="w-full space-y-4"
          >
            <h3 className="text-justify text-base md:text-lg font-medium leading-loose text-foreground">
              {renderTextWithTechBadges(t.about.tagline)}
            </h3>
            <p className="text-justify text-secondary leading-loose text-sm md:text-base">
              {renderTextWithTechBadges(t.about.p1)}
            </p>
            <p className="text-justify text-secondary leading-loose text-sm md:text-base">
              {renderTextWithTechBadges(t.about.p2)}
            </p>
            <p className="text-justify text-secondary leading-loose text-sm md:text-base">
              {t.about.p3}
            </p>
            <p className="text-justify font-semibold text-foreground leading-relaxed text-sm md:text-base pt-1">
              {t.about.goal}
            </p>
          </motion.div>
        </div>
      </BlockSection>
    </>
  );
};

export default About;
