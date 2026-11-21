"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { FaCode, FaServer, FaDatabase, FaWrench } from "react-icons/fa6";
import BlockSection from "../block/BlockSection";
import SectionHeader from "../block/SectionHeader";
import { useLanguage } from "@/context/LanguageContext";

interface SkillCategory {
  key: "frontend" | "backend" | "databases" | "devops";
  icon: React.ComponentType<{ size?: number; className?: string }>;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    key: "frontend",
    icon: FaCode,
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Shadcn UI",
      "Bootstrap",
    ],
  },
  {
    key: "backend",
    icon: FaServer,
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "GraphQL",
      "Apollo Client",
    ],
  },
  {
    key: "databases",
    icon: FaDatabase,
    skills: ["MongoDB", "MongoDB Atlas", "MySQL", "Firebase"],
  },
  {
    key: "devops",
    icon: FaWrench,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Figma",
      "Vercel",
      "WordPress",
    ],
  },
];

const getBorderClasses = (index: number) => {
  switch (index) {
    case 0:
      return "border-b md:border-r md:border-b lg:border-r lg:border-b-0 border-border";
    case 1:
      return "border-b md:border-b lg:border-r lg:border-b-0 border-border";
    case 2:
      return "border-b md:border-r md:border-b-0 lg:border-r lg:border-b-0 border-border";
    case 3:
      return "border-border";
    default:
      return "";
  }
};

const Skills: FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <div id="skills"></div>
      <SectionHeader title={t.skills.sectionTitle} />
      <BlockSection>
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              const categoryTitle = t.skills.categories[category.key];
              const stepNumber = `0${index + 1}`;

              return (
                <motion.div
                  key={category.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: index * 0.12,
                    duration: 0.45,
                    ease: "easeOut",
                  }}
                  className={`p-6 md:p-8 flex flex-col justify-between group hover:bg-surface/30 transition-all duration-300 relative overflow-hidden ${getBorderClasses(
                    index,
                  )}`}
                >
                  {/* Subtle top indicator bar on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Category badge & icon header */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-muted border border-border text-primary inline-flex items-center gap-2 tracking-wider">
                        <span>{stepNumber}</span>
                        <span className="text-[10px] text-secondary font-sans uppercase tracking-wider">
                          {category.skills.length} {t.skills.techsBadge}
                        </span>
                      </span>

                      <div className="w-9 h-9 rounded-md border border-border/70 bg-muted/50 text-secondary group-hover:text-primary group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center transition-all duration-300 shrink-0">
                        <Icon size={16} />
                      </div>
                    </div>

                    {/* Category Title */}
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors mb-4">
                      {categoryTitle}
                    </h3>

                    {/* Skills badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex text-xs font-medium px-2.5 py-1 bg-muted/70 text-secondary hover:text-foreground hover:border-primary/40 hover:bg-primary/5 rounded-md border border-border transition-all duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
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

export default Skills;
