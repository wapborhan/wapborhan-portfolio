import ProjectCard from "@/components/ProjectCard";
import { ProjectType } from "@/types/project";
import { promises as fs } from "fs";
import SectionHeader from "../block/SectionHeader";
import SingleBlockSection from "../block/SingleBlockSection";

const Project = async () => {
  const file = await fs.readFile(
    process.cwd() + "/src/data/project.json",
    "utf8",
  );
  const projects: ProjectType[] = JSON.parse(file);

  return (
    <>
      <div id="projects"></div>
      <SectionHeader title="Projects I Contribute" />
      <SingleBlockSection>
        <div className="w-full grid md:grid-cols-2 grid-cols-1 gap-0">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </SingleBlockSection>
    </>
  );
};

export default Project;
