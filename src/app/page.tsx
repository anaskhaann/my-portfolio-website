import ExperienceSection from "@/components/sections/ExperienceSection";
import AboutSection from "@/components/sections/AboutSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import { siteConfig } from "@/content/site";
import { routeMetadata } from "@/lib/seo";

export const metadata = routeMetadata(
  "/",
  `${siteConfig.name} — ${siteConfig.role[0]}`,
  siteConfig.description,
);

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection preview />
      <ExperienceSection />
      <ProjectsSection preview />
      <SkillsSection />
    </div>
  );
}
