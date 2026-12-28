import { education } from "@/content/education";
import ExperienceList from "@/components/sections/ExperienceList";

function Subheading({ children }: { children: string }) {
  return (
    <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground">
      {children}
    </h3>
  );
}

export default function ExperienceSection({
  pageTitle = false,
}: {
  pageTitle?: boolean;
}) {
  const Title = pageTitle ? "h1" : "h2";

  return (
    <section id="history" className="py-section">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Title
          className={`mb-8 font-bold text-foreground ${
            pageTitle ? "text-h1" : "text-h2"
          }`}
        >
          Experience & Education
        </Title>
        <Subheading>Experience</Subheading>
        <ExperienceList expandAll={pageTitle} />
        <div className="mt-10">
          <Subheading>Education</Subheading>
          <ul className="flex flex-col gap-4">
            {education.map((item) => (
              <li key={item.id} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                <div>
                  <p className="font-bold text-foreground">{item.degree}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                </div>
                <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{item.duration}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
