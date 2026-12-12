import Link from "next/link";
import { Github } from "lucide-react";
import type { Project } from "@/types";
import Reveal from "@/components/motion/Reveal";

const summaries: Record<number, string> = {
  1: "Query MySQL and SQLite databases using natural language.",
  2: "Ask questions about YouTube videos using retrieval-augmented generation.",
  3: "A responsive, accessible portfolio built with Next.js and TypeScript.",
  4: "Automated log classification with embeddings and machine learning.",
  5: "Control presentations with touch-free hand gestures.",
  6: "Automate webpage-to-PDF conversion with Selenium.",
  7: "A Pinterest-style app with boards, pins, and personalized feeds.",
};

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id}>
          <Reveal delay={0.03}>
            <article className="flex h-full flex-col rounded-xl border border-border bg-card/20 p-5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-base font-bold leading-snug text-foreground">
                  {project.title}
                </h3>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {summaries[project.id] ?? project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.technologies.slice(0, 4).map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs text-foreground/80"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </li>
      ))}
      <li className="sm:col-span-2">
        <Link
          href="/projects"
          className="inline-block text-sm font-normal text-foreground underline-offset-4 hover:underline"
        >
          All projects →
        </Link>
      </li>
    </ul>
  );
}
