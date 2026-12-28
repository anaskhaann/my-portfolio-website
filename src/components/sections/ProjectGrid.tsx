import Link from "next/link";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import type { Project } from "@/types";
import Reveal from "@/components/motion/Reveal";

interface ProjectGridProps {
  projects: Project[];
  moreHref?: string;
}

export default function ProjectGrid({ projects, moreHref }: ProjectGridProps) {
  return (
    <ul className="grid gap-4">
      {projects.map((project, index) => (
        <li key={project.id}>
          <Reveal delay={0.03}>
            <article className="relative rounded-xl border border-border bg-card/20 transition-colors hover:border-foreground/30">
              <details className="disclosure group" open={index === 0}>
                <summary className="block rounded-xl p-5">
                  <span className={`block font-bold leading-snug text-foreground ${project.liveUrl ? "pr-24" : "pr-16"}`}>
                    {project.title}
                  </span>
                  <ChevronDown aria-hidden="true" className="absolute right-5 top-6 size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs text-foreground/80">
                        {tech}
                      </span>
                    ))}
                  </span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </details>
              <div className="absolute right-11 top-3 flex">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="p-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live ${project.title}`}
                    className="p-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        </li>
      ))}
      {moreHref && (
        <li>
          <Link
            href={moreHref}
            className="inline-block text-sm font-normal text-foreground underline-offset-4 hover:underline"
          >
            All projects →
          </Link>
        </li>
      )}
    </ul>
  );
}
