"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import {
  FaClock,
  FaFire,
  FaHeadset,
  FaAward,
  FaShieldHalved,
  FaCircleCheck,
  FaHandshakeAngle,
  FaBolt,
  FaEnvelopeOpenText,
} from "react-icons/fa6";
import BlockSection from "../block/BlockSection";
import SectionHeader from "../block/SectionHeader";

interface FeatureItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  description: string;
}

const features: FeatureItem[] = [
  {
    id: "01",
    title: "Always On Time",
    icon: FaClock,
    description:
      "I will deliver your project on time so that you can start your business with your previous plan.",
  },
  {
    id: "02",
    title: "Hard Working",
    icon: FaFire,
    description:
      "I am a hard working person who always works hard for his clients. So, there is no way to delay.",
  },
  {
    id: "03",
    title: "24/7 Availability",
    icon: FaHeadset,
    description:
      "I am here to help you always. If you are facing any kind of problem then you can contact me 24/7.",
  },
  {
    id: "04",
    title: "Professional Work",
    icon: FaAward,
    description:
      "I am a Professional Web Designer and Developer. So, I always here to design your website professionally.",
  },
  {
    id: "05",
    title: "High Security",
    icon: FaShieldHalved,
    description:
      "Security is one of the most important issues for a website. So, I always work carefully to protect your website properly.",
  },
  {
    id: "06",
    title: "100% Satisfaction",
    icon: FaCircleCheck,
    description:
      "I always take corrections from clients before submitting project and work as a way of the most satisfaction.",
  },
  {
    id: "07",
    title: "After Selling Support",
    icon: FaHandshakeAngle,
    description:
      "I will provide after selling support. The support will not be paid but if there is any big issue you may charge for solution.",
  },
  {
    id: "08",
    title: "Speed Optimization",
    icon: FaBolt,
    description:
      "I will optimize speed of your website around 90 in all page speed tools with plugins or manually.",
  },
  {
    id: "09",
    title: "Contact Form Setup",
    icon: FaEnvelopeOpenText,
    description:
      "I will set your contact form so that people can reach you via Email. I will use Contact form 7 or WP form.",
  },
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
  return (
    <>
      <div id="why-choose-me"></div>
      <SectionHeader title="Why Choose Me" />
      <BlockSection>
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {features.map((item, index) => {
              const Icon = item.icon;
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
                    index
                  )}`}
                >
                  {/* Subtle top indicator bar on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Badge & Icon header */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-muted border border-border text-primary inline-flex items-center gap-2 tracking-wider">
                        <span>{item.id}</span>
                        <span className="text-[10px] text-secondary font-sans uppercase tracking-wider">
                          Feature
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
