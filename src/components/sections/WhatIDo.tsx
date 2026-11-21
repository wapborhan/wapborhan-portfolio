"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import BlockSection from "../block/BlockSection";
import SectionHeader from "../block/SectionHeader";
import { FaComments, FaLayerGroup, FaRocket, FaArrowRight } from "react-icons/fa6";

interface ProcessStep {
  step: string;
  hasArrow: boolean;
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  description: string;
}

const steps: ProcessStep[] = [
  {
    step: "01",
    hasArrow: true,
    title: "Project Introduction",
    icon: FaComments,
    description:
      "I explore your expectations and the ideas (if any) you have. Assist you to make a clean brief, then dig deeper to identify the achievable best solution. Email is the preferred communication method at this stage. When you decide to work with us, we get together to create a detailed brief with assumptions and constraints.",
  },
  {
    step: "02",
    hasArrow: true,
    title: "Research & Concept",
    icon: FaLayerGroup,
    description:
      "The objective of this stage is to define the project scope, technical requirements, and milestones. Your project starts to get a face based on your information. I will create the visual(s) and design guidelines for your approval, and start working on approved visual(s) to ensure it looks as expected based on your review feedback.",
  },
  {
    step: "03",
    hasArrow: false,
    title: "Project Termination",
    icon: FaRocket,
    description:
      "I will work through the checklist before it goes live. After making it live, we will be there for any urgent bug fixes. We will share documentation, including video instructions so that you can reference them for any updates/fixes. I’ll be here for any help and advice.",
  },
];

const WhatIDo: FC = () => {
  return (
    <>
      <div id="what-i-do"></div>
      <SectionHeader title="What I Do" />
      <BlockSection>
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.45,
                    ease: "easeOut",
                  }}
                  className="p-6 md:p-8 flex flex-col justify-between group hover:bg-surface/30 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Subtle top indicator bar on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Step badge & icon header */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-muted border border-border text-primary inline-flex items-center gap-2 tracking-wider">
                        <span>{item.step}</span>
                        {item.hasArrow ? (
                          <FaArrowRight
                            size={10}
                            className="text-secondary group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200"
                          />
                        ) : (
                          <span className="text-[10px] text-secondary font-sans uppercase tracking-wider">
                            Live
                          </span>
                        )}
                      </span>

                      <div className="w-9 h-9 rounded-md border border-border/70 bg-muted/50 text-secondary group-hover:text-primary group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center transition-all duration-300 shrink-0">
                        <Icon size={16} />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors mb-3">
                      {item.title}
                    </h3>

                    {/* Step Description */}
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

export default WhatIDo;
