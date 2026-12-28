import { ChevronDown } from "lucide-react";
import { experiences } from "@/content/experience";

export default function ExperienceList({ expandAll }: { expandAll: boolean }) {
  return (
    <ul className="pl-1">
      {experiences.map((item) => {
        const current = item.duration.endsWith("Present");
        return (
          <li key={item.id} className="relative pb-6 pl-5 last:pb-0 before:absolute before:inset-y-0 before:left-0 before:translate-y-3 before:border-l before:border-border last:before:hidden">
            <span aria-hidden="true" className={`absolute left-0 top-2 size-2 -translate-x-1/2 rounded-full ring-4 ring-background ${current ? "bg-emerald-500" : "bg-muted-foreground"}`} />
            <details className="disclosure group" open={expandAll || current}>
              <summary className="flex items-start gap-3">
                <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                  <span>
                    <span className="block font-bold">{item.company}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{item.title}</span>
                  </span>
                  <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{item.duration}</span>
                </span>
                <ChevronDown aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="space-y-3 pt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description.trim().split(/\n\s*\n/).map((paragraph, index) => (
                  <p key={index}>{paragraph.trim()}</p>
                ))}
              </div>
              <ul className="flex flex-wrap gap-2 pt-3">
                {item.technologies.map((tech) => (
                  <li key={tech} className="rounded-lg border border-border bg-secondary px-2 py-1 text-xs text-foreground/80">{tech}</li>
                ))}
              </ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}
