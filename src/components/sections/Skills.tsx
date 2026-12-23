"use client";

import { FC } from "react";
import { motion } from "framer-motion";
import {
  Code,
  Server,
  Database,
  Wrench,
  FileCode2,
  FileCode,
  Palette,
  Wind,
  Layers,
  LayoutGrid,
  Webhook,
  Hexagon,
  Orbit,
  Cloud,
  Flame,
  GitBranch,
  Send,
  SquareTerminal,
  PenTool,
  Triangle,
} from "lucide-react";
import {
  TypeScriptIcon,
  ReactIcon,
  NextjsIcon,
  NodejsIcon,
  ExpressIcon,
  MongodbIcon,
  GithubIcon,
  WordpressIcon,
} from "@/components/icons/BrandIcons";
import BlockSection from "../block/BlockSection";
import SectionHeader from "../block/SectionHeader";
import { useLanguage } from "@/context/LanguageContext";

interface SkillItem {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  key: "frontend" | "backend" | "databases" | "devops";
  icon: React.ComponentType<{ size?: number; className?: string }>;
  skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
  {
    key: "frontend",
    icon: Code,
    skills: [
      {
        name: "JavaScript (ES6+)",
        icon: <FileCode2 size={13} className="text-amber-400 shrink-0" />,
      },
      {
        name: "TypeScript",
        icon: <TypeScriptIcon size={13} color="#3178c6" className="shrink-0" />,
      },
      {
        name: "React.js",
        icon: <ReactIcon size={13} color="#61dafb" className="shrink-0" />,
      },
      {
        name: "Next.js",
        icon: <NextjsIcon size={13} className="text-foreground shrink-0" />,
      },
      {
        name: "HTML5",
        icon: <FileCode size={13} className="text-orange-500 shrink-0" />,
      },
      {
        name: "CSS3",
        icon: <Palette size={13} className="text-blue-500 shrink-0" />,
      },
      {
        name: "Tailwind CSS",
        icon: <Wind size={13} className="text-sky-400 shrink-0" />,
      },
      {
        name: "Shadcn UI",
        icon: <Layers size={13} className="text-foreground shrink-0" />,
      },
      {
        name: "Bootstrap",
        icon: <LayoutGrid size={13} className="text-purple-500 shrink-0" />,
      },
    ],
  },
  {
    key: "backend",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        icon: <NodejsIcon size={13} color="#41873f" className="shrink-0" />,
      },
      {
        name: "Express.js",
        icon: <ExpressIcon size={13} className="text-foreground shrink-0" />,
      },
      {
        name: "RESTful APIs",
        icon: <Webhook size={13} className="text-primary shrink-0" />,
      },
      {
        name: "GraphQL",
        icon: <Hexagon size={13} className="text-pink-500 shrink-0" />,
      },
      {
        name: "Apollo Client",
        icon: <Orbit size={13} className="text-indigo-400 shrink-0" />,
      },
    ],
  },
  {
    key: "databases",
    icon: Database,
    skills: [
      {
        name: "MongoDB",
        icon: <MongodbIcon size={13} color="#1f6f1d" className="shrink-0" />,
      },
      {
        name: "MongoDB Atlas",
        icon: <Cloud size={13} className="text-emerald-500 shrink-0" />,
      },
      {
        name: "MySQL",
        icon: <Database size={13} className="text-sky-600 shrink-0" />,
      },
      {
        name: "Firebase",
        icon: <Flame size={13} className="text-amber-500 shrink-0" />,
      },
    ],
  },
  {
    key: "devops",
    icon: Wrench,
    skills: [
      {
        name: "Git",
        icon: <GitBranch size={13} className="text-orange-500 shrink-0" />,
      },
      {
        name: "GitHub",
        icon: <GithubIcon size={13} className="text-foreground shrink-0" />,
      },
      {
        name: "Postman",
        icon: <Send size={13} className="text-orange-400 shrink-0" />,
      },
      {
        name: "VS Code",
        icon: <SquareTerminal size={13} className="text-blue-500 shrink-0" />,
      },
      {
        name: "Figma",
        icon: <PenTool size={13} className="text-rose-400 shrink-0" />,
      },
      {
        name: "Vercel",
        icon: (
          <Triangle
            size={12}
            className="text-foreground fill-current shrink-0"
          />
        ),
      },
      {
        name: "WordPress",
        icon: <WordpressIcon size={13} color="#21759b" className="shrink-0" />,
      },
    ],
  },
];

const getBorderClasses = (index: number) => {
  switch (index) {
    case 0:
      return "border-b md:border-r md:border-b lg:border-r lg:border-b-0 border-border bg-surface/80 ";
    case 1:
      return "border-b md:border-b lg:border-r lg:border-b-0 border-border bg-surface/50";
    case 2:
      return "border-b md:border-r md:border-b-0 lg:border-r lg:border-b-0 border-border bg-surface/80 ";
    case 3:
      return "border-border bg-surface/50";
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

                    {/* Skills badges with icons */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {category.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 bg-muted/70 text-secondary hover:text-foreground hover:border-primary/40 hover:bg-primary/5 rounded-md border border-border transition-all duration-200"
                        >
                          {skill.icon}
                          <span>{skill.name}</span>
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
