import { Counter, Reveal, Section, SectionLabel } from "./primitives";
import { stats } from "@/lib/portfolio-data";

export function Stats() {
  return (
    <Section id="stats">
      <Reveal>
        <SectionLabel>By the Numbers</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          Impact in Production
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.05}>
            <div className="bg-card p-8">
              <div className="font-display text-5xl font-medium tracking-tight sm:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
