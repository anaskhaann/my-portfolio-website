import Reveal from "@/components/motion/Reveal";
import ProjectGrid from "@/components/sections/ProjectGrid";
import { projects } from "@/content/projects";

export default function ProjectsSection({
  preview = false,
}: {
  preview?: boolean;
}) {
  const Title = preview ? "h2" : "h1";

  return (
    <section id="projects" className="py-section">
      <div
        className={`mx-auto max-w-content px-4 lg:px-8 ${preview ? "sm:px-6" : ""}`}
      >
        <Reveal>
          <Title
            className={`mb-8 font-bold text-foreground ${
              preview ? "text-h2" : "text-h1"
            }`}
          >
            {"Projects"}
          </Title>
        </Reveal>
        <ProjectGrid
          projects={preview ? projects.slice(0, 4) : projects}
          moreHref={preview ? "/projects" : undefined}
        />
      </div>
    </section>
  );
}
