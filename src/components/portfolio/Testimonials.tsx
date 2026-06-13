import { Quote } from "lucide-react";
import { Reveal, Section, SectionLabel } from "./primitives";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <Reveal>
        <SectionLabel>Words</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          Testimonials
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="flex h-full flex-col rounded-lg border border-dashed border-border bg-card/40 p-8">
              <Quote className="h-6 w-6 text-muted-foreground" />
              <p className="mt-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                Recommendations from collaborators and clients will appear here
                soon.
              </p>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Coming Soon
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
