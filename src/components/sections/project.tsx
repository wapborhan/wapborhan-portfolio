"use client";

import ProjectCard from "@/components/ProjectCard";
import { ProjectType } from "@/types/project";
import projectsData from "@/data/project.json";
import SectionHeader from "../block/SectionHeader";
import SingleBlockSection from "../block/SingleBlockSection";
import { useLanguage } from "@/context/LanguageContext";

const Project = () => {
  const { t } = useLanguage();
  const projects = projectsData as ProjectType[];

  return (
    <>
      <div id="projects"></div>
      <SectionHeader title={t.projects.sectionTitle} />
      <SingleBlockSection>
        <div className="w-full grid md:grid-cols-2 grid-cols-1 gap-5 md:gap-6 p-2 md:p-4 items-stretch">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </SingleBlockSection>
    </>
  );
};

export default Project;
