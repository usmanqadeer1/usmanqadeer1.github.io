import { ArrowUpRight, FileText } from "lucide-react";
import { Counter, Reveal, Section, SectionLabel } from "./primitives";
import {
  featuredPublication,
  profile,
  publicationMetrics,
  researchInterests,
  otherPublications,
} from "@/lib/portfolio-data";

export function Research() {
  return (
    <Section id="research">
      <Reveal>
        <SectionLabel>Research</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          Research &amp; Publications
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          My academic journey blends research thinking with production
          engineering — transforming published ideas into deployable systems.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <article className="flex h-full flex-col rounded-lg border border-border bg-card p-8">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
              <FileText className="h-4 w-4" />
              Featured Publication
            </div>
            <h3 className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight">
              {featuredPublication.title}
            </h3>
            <p className="mt-3 font-mono text-xs text-muted-foreground">
              {featuredPublication.authors} · {featuredPublication.venue} ·{" "}
              {featuredPublication.year}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {featuredPublication.summary}
            </p>

            <div className="mt-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Key Contributions
              </p>
              <ul className="mt-3 space-y-2">
                {featuredPublication.contributions.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-px w-4 shrink-0 bg-border" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {featuredPublication.areas.map((a) => (
                <span
                  key={a}
                  className="rounded-sm bg-secondary px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-secondary-foreground"
                >
                  {a}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
              <a
                href={profile.scholar}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
              >
                View Paper <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.scholar}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-accent"
              >
                Google Scholar <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={0.05}>
            <div className="rounded-lg border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Also Published
              </p>
              <ul className="mt-4 space-y-5">
                {otherPublications.map((pub) => (
                  <li key={pub.title}>
                    <h4 className="font-display text-base font-medium leading-snug">
                      {pub.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {pub.venue} · {pub.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                Research Interests
              </p>
              <ul className="mt-4 space-y-2.5">
                {researchInterests.map((r) => (
                  <li
                    key={r}
                    className="flex items-center gap-3 text-sm text-foreground"
                  >
                    <span className="h-1 w-1 rounded-full bg-foreground" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
        {publicationMetrics.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.05}>
            <div className="bg-card p-6">
              <div className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                <Counter value={m.value} suffix={m.suffix} />
              </div>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                {m.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
