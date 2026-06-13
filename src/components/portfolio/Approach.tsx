import { Reveal, Section, SectionLabel } from "./primitives";
import { approach } from "@/lib/portfolio-data";

export function Approach() {
  return (
    <Section id="approach">
      <Reveal>
        <SectionLabel>Philosophy</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          My Approach
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Great AI systems are engineered, not improvised. I build around six
          pillars that turn models into dependable products.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {approach.map((pillar, i) => (
          <Reveal key={pillar.title} delay={i * 0.05}>
            <div className="h-full bg-card p-8">
              <p className="font-mono text-xs text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-lg font-medium tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
