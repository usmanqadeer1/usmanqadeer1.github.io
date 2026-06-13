import { Reveal, Section, SectionLabel } from "./primitives";
import { stack } from "@/lib/portfolio-data";

export function TechStack() {
  return (
    <Section id="stack">
      <Reveal>
        <SectionLabel>Toolkit</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          Technical Stack
        </h2>
      </Reveal>

      <div className="mt-12 space-y-px overflow-hidden rounded-lg border border-border bg-border">
        {stack.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.04}>
            <div className="grid gap-4 bg-card p-6 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-8 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {group.group}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-border px-3 py-1.5 font-mono text-xs text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
