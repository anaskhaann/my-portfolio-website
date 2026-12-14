import ExperienceSection from "@/components/sections/ExperienceSection";
import AboutSection from "@/components/sections/AboutSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectGrid from "@/components/sections/ProjectGrid";
import Reveal from "@/components/motion/Reveal";
import SkillsSection from "@/components/sections/SkillsSection";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { routeMetadata } from "@/lib/seo";

export const metadata = routeMetadata(
  "/",
  `${siteConfig.name} — ${siteConfig.role[0]}`,
  siteConfig.description,
);

export default function Home() {
  return (
    <div className="">
      <HeroSection />
      <AboutSection preview />
      <ExperienceSection />
      <section id="projects" className="py-section">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-8 text-h2 font-bold text-foreground">
              Selected projects
            </h2>
          </Reveal>
          <ProjectGrid projects={projects.slice(0, 4)} moreHref="/projects" />
        </div>
      </section>
      <SkillsSection />
    </div>
  );
}
