import Image from "next/image";
import { skillCategories } from "@/content/skills";
import Reveal from "@/components/motion/Reveal";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-section">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="mb-8 text-h2 font-bold text-foreground">
            Worked with
          </h2>
        </Reveal>
        <div className="space-y-4">
          {skillCategories.map((category) => (
            <div key={category.category}>
              <Reveal>
                <h3 className="mb-4 text-center text-lg font-normal text-muted-foreground">
                  {category.category}
                </h3>
              </Reveal>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card/20 px-3 py-1.5 transition-colors duration-150 hover:border-foreground/30 hover:bg-muted/60"
                  >
                    <Image
                      src={skill.icon}
                      alt=""
                      width={16}
                      height={16}
                      loading="lazy"
                      className="h-4 w-4 object-contain"
                    />
                    <span className="text-sm font-normal text-foreground">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
