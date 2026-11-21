"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import { FaCode, FaServer, FaDatabase, FaWrench } from "react-icons/fa6";
import SectionHeader from "../block/SectionHeader";
import SingleBlockSection from "../block/SingleBlockSection";
import CardBlockSection from "../block/CardBlockSection";

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Stack",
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
    title: "Backend Stack",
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
    title: "Databases & Cloud",
    icon: FaDatabase,
    skills: ["MongoDB", "MongoDB Atlas", "MySQL", "Firebase"],
  },
  {
    title: "DevOps & Tools",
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

const Skills: FC = () => {
  return (
    <>
      <div id="skills"></div>
      <SectionHeader title="Skills & Tech Stack" />
      <SingleBlockSection>
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-1 md:gap-2">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <CardBlockSection key={category.title}>
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="p-4 md:p-5  bg-surface/40 hover:bg-surface/70 hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-border/60">
                      <h3 className="font-semibold text-foreground text-sm md:text-base tracking-tight group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                      <div className="p-1.5 rounded-md bg-muted text-secondary group-hover:text-primary transition-colors shrink-0">
                        <Icon size={14} />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex text-xs font-medium px-2.5 py-1 bg-muted text-secondary hover:text-foreground hover:border-primary/40 rounded-md border border-border transition-all duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </CardBlockSection>
              );
            })}
          </div>
        </div>
      </SingleBlockSection>
    </>
  );
};

export default Skills;
