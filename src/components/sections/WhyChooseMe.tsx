"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Flame,
  Headphones,
  Award,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Zap,
  MailCheck,
} from "lucide-react";
import BlockSection from "../block/BlockSection";
import SectionHeader from "../block/SectionHeader";
import { useLanguage } from "@/context/LanguageContext";

const featureIcons = [
  Clock,
  Flame,
  Headphones,
  Award,
  ShieldCheck,
  CheckCircle2,
  HeartHandshake,
  Zap,
  MailCheck,
];

const getBorderClasses = (index: number) => {
  const isLastMobile = index === 8;
  const isRightCol = index % 3 === 2;
  const isBottomRow = index >= 6;

  let classes = "";
  if (!isLastMobile) {
    classes += "border-b ";
  }
  if (!isRightCol) {
    classes += "md:border-r ";
  }
  if (isBottomRow) {
    classes += "md:border-b-0 ";
  } else {
    classes += "md:border-b ";
  }

  return classes + "border-border";
};

const WhyChooseMe: FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <div id="why-choose-me"></div>
      <SectionHeader title={t.whyChooseMe.sectionTitle} />
      <BlockSection>
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {t.whyChooseMe.features.map((item, index) => {
              const Icon = featureIcons[index] || Award;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    delay: (index % 3) * 0.1,
                    duration: 0.45,
                    ease: "easeOut",
                  }}
                  className={`p-6 md:p-8 flex flex-col justify-between group hover:bg-surface/30 transition-all duration-300 relative overflow-hidden ${getBorderClasses(
                    index,
                  )} ${index % 2 === 0 ? "bg-surface/80" : "bg-surface/50"}`}
                >
                  {/* Subtle top indicator bar on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Badge & Icon header */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-muted border border-border text-primary inline-flex items-center gap-2 tracking-wider">
                        <span>{item.id}</span>
                        <span className="text-[10px] text-secondary font-sans uppercase tracking-wider">
                          {t.whyChooseMe.featureBadge}
                        </span>
                      </span>

                      <div className="w-9 h-9 rounded-md border border-border/70 bg-muted/50 text-secondary group-hover:text-primary group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center transition-all duration-300 shrink-0">
                        <Icon size={16} />
                      </div>
                    </div>

                    {/* Feature Title */}
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors mb-3">
                      {item.title}
                    </h3>

                    {/* Feature Description */}
                    <p className="text-xs md:text-sm text-secondary leading-relaxed text-justify">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </BlockSection>
    </>
  );
};

export default WhyChooseMe;
