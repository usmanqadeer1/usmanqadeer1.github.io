import { Reveal, Section, SectionLabel } from "./primitives";
import { expertise } from "@/lib/portfolio-data";

export function Expertise() {
  return (
    <Section id="expertise">
      <Reveal>
        <SectionLabel>Capabilities</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          Areas of Expertise
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05}>
            <div className="group flex h-full flex-col bg-card p-8 transition-colors hover:bg-accent">
              <span className="font-mono text-xs text-muted-foreground">
                {item.index}
              </span>
              <h3 className="mt-4 font-display text-xl font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm bg-secondary px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-secondary-foreground"
                  >
                    {tag}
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
