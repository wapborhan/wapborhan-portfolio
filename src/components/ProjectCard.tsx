"use client";

import { ProjectType } from "@/types/project";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CardBlockSection from "./block/CardBlockSection";
import { useLanguage } from "@/context/LanguageContext";

type ProjectCardProps = {
  project: ProjectType;
  index?: number;
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { t } = useLanguage();
  const isDev = Boolean(project?.underDevelopment);

  return (
    <CardBlockSection>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.4,
          delay: (index % 4) * 0.08,
          ease: "easeOut",
        }}
        className="h-full"
      >
        <div
          className={`h-full flex flex-col justify-between p-5 md:p-6 cursor-pointer relative group transition-all duration-300 overflow-hidden ${
            isDev ? "opacity-80 hover:opacity-100" : ""
          }`}
        >
          <div className="space-y-3.5 relative z-10">
            {/* Header: Title, Badge, and External Link Arrow */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-base md:text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                  <span>{project.title}</span>
                </h3>

                {isDev && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    {t.projects.underDevelopment}
                  </span>
                )}
              </div>

              {/* Interactive animated corner arrow button */}
              <Link
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-border/80 bg-muted/60 text-secondary group-hover:bg-primary group-hover:text-background group-hover:border-primary group-hover:scale-105 transition-all duration-300 flex items-center justify-center shrink-0"
              >
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* Description */}
            <p className="text-xs md:text-sm text-secondary leading-relaxed line-clamp-3 group-hover:text-foreground/90 transition-colors">
              {project.description}
            </p>
          </div>

          {/* Tags Footer */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-4 mt-auto border-t border-border/40 relative z-10">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-muted/70 text-secondary border border-border/70 group-hover:border-primary/20 hover:!border-primary/50 hover:!text-primary transition-all duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </CardBlockSection>
  );
}
