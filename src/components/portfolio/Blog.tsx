import { Reveal, Section, SectionLabel } from "./primitives";
import { blogPosts } from "@/lib/portfolio-data";

export function Blog() {
  return (
    <Section id="blog">
      <Reveal>
        <SectionLabel>Writing</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight text-balance sm:text-4xl">
          Thoughts on AI Engineering
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {blogPosts.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.05}>
            <article className="flex h-full flex-col rounded-lg border border-dashed border-border bg-card/40 p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-sm bg-secondary px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-secondary-foreground">
                  {post.tag}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  Coming Soon
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-medium leading-snug tracking-tight">
                {post.title}
              </h3>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
