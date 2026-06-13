import { Reveal, Section, SectionLabel } from "./primitives";
import { lifecycle, profile } from "@/lib/portfolio-data";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <Reveal>
          <div className="md:sticky md:top-28">
            <div className="relative overflow-hidden rounded-lg border border-border">
              <img
                src={profile.photo}
                alt="Portrait of Muhammad Usman Qadeer, Senior AI Engineer"
                className="aspect-[4/5] w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/10" />
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {profile.name}
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionLabel>About</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
              Engineering Intelligence Into Real Products.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                I'm a Senior AI Engineer with 7+ years building software and
                shipping production AI. My background combines research thinking,
                machine learning, and software engineering — a unique
                combination that lets me transform research concepts into
                scalable products and deployable AI solutions.
              </p>
              <p>
                I've built agentic systems, real-time voice agents, LLM
                applications, and enterprise RAG platforms across roles at
                Traversaal.ai, Impulxor, and LUMS. I care about systems that are
                not just intelligent, but reliable, observable, and ready for
                real users.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Full AI Lifecycle
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {lifecycle.map((step) => (
                  <span
                    key={step}
                    className="rounded-sm border border-border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                  >
                    {step}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
