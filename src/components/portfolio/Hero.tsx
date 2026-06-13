import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { NeuralBackground } from "./NeuralBackground";
import { profile } from "@/lib/portfolio-data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <NeuralBackground />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-wrap items-center gap-3"
        >
          <span className="flex h-2 w-2 items-center justify-center">
            <span className="h-2 w-2 animate-ping rounded-full bg-foreground/60" />
            <span className="absolute h-2 w-2 rounded-full bg-foreground" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            {profile.title} — Available for Select Work
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="max-w-4xl font-display text-5xl font-medium leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-7xl"
        >
          Building Intelligent Systems That Think, Reason, and Act.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
        >
          I'm {profile.name} — a Senior AI Engineer specializing in agentic AI,
          LLM applications, voice AI, and production-grade RAG. I turn research
          concepts into scalable products and deployable AI systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            View My Work
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-accent"
          >
            Let's Connect
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
