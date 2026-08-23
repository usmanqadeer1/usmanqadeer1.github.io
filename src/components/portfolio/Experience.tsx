import { Reveal, Section, SectionLabel } from "./primitives";
import { education, experience } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <SectionLabel>Career</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          Experience
        </h2>
      </Reveal>

      <div className="mt-12 space-y-px overflow-hidden rounded-lg border border-border bg-border">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.05}>
            <div className="grid gap-5 bg-card p-6 sm:grid-cols-[220px_1fr] sm:gap-8 sm:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {job.period}
                </p>
                <p className="mt-2 font-display text-lg font-medium tracking-tight">
                  {job.company}
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-medium tracking-tight">
                  {job.role}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-px w-4 shrink-0 bg-border" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
        {education.map((ed, i) => (
          <Reveal key={ed.degree} delay={i * 0.05}>
            <div className="h-full bg-card p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {ed.year}
              </p>
              <h3 className="mt-3 font-display text-lg font-medium tracking-tight">
                {ed.degree}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{ed.school}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {ed.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
