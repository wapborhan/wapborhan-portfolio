"use client";

import { ProjectType } from "@/types/project";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import CardBlockSection from "./block/CardBlockSection";
import { useLanguage } from "@/context/LanguageContext";

type ProjectCardProps = {
  project: ProjectType;
  index?: number;
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { t } = useLanguage();
  const isDev = Boolean(project?.underDevelopment);
  const badgeIndex = String(index + 1).padStart(2, "0");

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
        className="h-full w-full flex flex-col"
      >
        <div
          className={`h-full w-full flex flex-col justify-between p-5 md:p-6 bg-surface/30 backdrop-blur-xs hover:bg-surface/50 hover:border-primary/50 transition-all duration-300 relative group overflow-hidden shadow-xs hover:shadow-xl ${
            isDev ? "opacity-85 hover:opacity-100" : ""
          }`}
        >
          {/* Subtle top primary highlight on hover */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top Body Content */}
          <div className="space-y-3.5 relative z-10">
            <div className="flex gap-2 justify-between items-center">
              {/* Title: ALWAYS in Color Preference color (text-primary) */}
              <h3 className="text-lg md:text-xl font-bold tracking-tight text-primary transition-colors flex items-center gap-2">
                <span>{project.title}</span>
              </h3>
              {isDev ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  {t.projects.underDevelopment}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-500/90 dark:text-emerald-400">
                  <span className="relative flex size-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
                  </span>
                  <span>Live</span>
                </span>
              )}
            </div>

            {/* Header: Badge & Status */}
            <div className="flex items-center justify-between gap-3">
              {/* <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-muted/80 text-secondary border border-border/80 inline-flex items-center gap-1.5 tracking-wider">
                <span className="text-primary font-bold">{badgeIndex}</span>
                <span className="text-[10px] text-secondary/70 uppercase">
                  Project
                </span>
              </span> */}
              {/* Source Code Links */}
              <div className="flex items-center gap-1.5">
                {project.frontendUrl && (
                  <Link
                    href={project.frontendUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${project.title} Frontend Source`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md bg-muted/70 hover:bg-primary hover:text-background border border-border/80 hover:border-primary text-secondary transition-all duration-200 active:scale-95 shadow-2xs"
                  >
                    <GithubIcon size={13} />
                    <span>{t.projects.frontendCode}</span>
                  </Link>
                )}

                {project.backendUrl && (
                  <Link
                    href={project.backendUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${project.title} Backend Source`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md bg-muted/70 hover:bg-primary hover:text-background border border-border/80 hover:border-primary text-secondary transition-all duration-200 active:scale-95 shadow-2xs"
                  >
                    <GithubIcon size={13} />
                    <span>{t.projects.backendCode}</span>
                  </Link>
                )}

                {!project.frontendUrl && !project.backendUrl && (
                  <Link
                    href="https://github.com/wapborhan"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md bg-muted/70 hover:bg-primary hover:text-background border border-border/80 hover:border-primary text-secondary transition-all duration-200 active:scale-95 shadow-2xs"
                  >
                    <Code2 size={13} />
                    <span>{t.projects.sourceCode}</span>
                  </Link>
                )}
              </div>

              {/* Live Preview Button */}
              {isDev ? (
                ""
              ) : (
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-md bg-primary/10 hover:bg-primary text-primary hover:text-background border border-primary/30 hover:border-primary transition-all duration-200 active:scale-95 shadow-2xs ml-auto group/btn"
                >
                  <span>{t.projects.livePreview}</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </Link>
              )}
            </div>

            {/* Description: clamped to 3 lines with consistent min-height for equal card height */}
            <p className="text-xs md:text-sm text-secondary/90 leading-relaxed line-clamp-3 min-h-[3.8rem]">
              {project.description}
            </p>
          </div>

          {/* Bottom Area: Tags + Actions */}
          <div className="mt-auto pt-3.5 space-y-3 relative z-10">
            {/* Tech Tags */}
            {project.tags && project.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 min-h-[1.75rem] items-center border-t border-border/40 pt-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-md bg-muted/60 text-secondary border border-border/70 group-hover:border-primary/20 hover:!border-primary/50 hover:!text-primary transition-all duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : (
              <div className="min-h-[1.75rem] border-t border-border/40 pt-3" />
            )}

            {/* Action Buttons: Source Code (Frontend, Backend) & Live Preview */}
            <div className="pt-3 border-t border-border/50 flex flex-wrap items-center justify-between gap-2"></div>
          </div>
        </div>
      </motion.div>
    </CardBlockSection>
  );
}
