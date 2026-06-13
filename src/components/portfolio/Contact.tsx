import { ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";
import { Reveal, Section, SectionLabel } from "./primitives";
import { profile } from "@/lib/portfolio-data";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "LinkedIn", value: "in/eemuq", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "usmanqadeer1", href: profile.github, Icon: Github },
  { label: "Resume", value: "Download PDF", href: profile.resume, Icon: FileText },
];

export function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <SectionLabel>Get in Touch</SectionLabel>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
          Let's Build Something Intelligent.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          Whether it's an agentic system, a voice AI product, or a production
          RAG platform — I'd love to hear what you're building.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.05}>
            <a
              href={c.href}
              target={c.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 bg-card p-8 transition-colors hover:bg-accent"
            >
              <div className="flex items-center gap-4">
                <c.Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    {c.label}
                  </p>
                  <p className="mt-1 font-display text-lg">{c.value}</p>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
