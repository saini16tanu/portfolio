"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Brush,
  CalendarDays,
  ChartColumn,
  Gamepad2,
  Microscope,
  Orbit,
  Smile,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { featuredProjects, moreProjects, type Project, type ProjectCategory } from "@/data/portfolio";
import { GitHubIcon } from "../icons";
import { Chip, Reveal, SectionHeading, TiltCard } from "../ui";

const ICONS: Record<Project["icon"], LucideIcon> = {
  chart: ChartColumn,
  orbit: Orbit,
  calendar: CalendarDays,
  cell: Microscope,
  game: Gamepad2,
  brush: Brush,
  mood: Smile,
  portal: Sparkles,
};

const FILTERS: ("All" | ProjectCategory)[] = ["All", "AI-ML", "Full Stack", "Web"];

function Cover({ p, sizes, priority }: { p: Project; sizes: string; priority?: boolean }) {
  const Icon = ICONS[p.icon];
  if (p.image) {
    return (
      <Image
        src={p.image}
        alt={`Screenshot of ${p.title}: ${p.tagline}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${p.title} cover`}
      className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
      style={{
        background: `radial-gradient(120% 90% at 15% 10%, ${p.accent[0]}55, transparent 55%), radial-gradient(90% 90% at 90% 100%, ${p.accent[1]}55, transparent 60%), #15101f`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(70% 70% at 50% 50%, #000, transparent)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <div className="glass grid h-20 w-20 place-items-center rounded-3xl">
          <Icon size={36} className="text-fg" strokeWidth={1.5} />
        </div>
        <p className="font-display text-2xl font-semibold tracking-tight text-fg">{p.title}</p>
        <p className="font-mono text-xs text-fg/70">{p.tagline}</p>
      </div>
    </div>
  );
}

function ActionLinks({ p, small }: { p: Project; small?: boolean }) {
  const cls = `inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 hover:border-lav/60 hover:bg-lav/10 ${
    small ? "px-3 py-1.5 text-xs" : ""
  }`;
  return (
    <div className="flex flex-wrap gap-2">
      <a href={p.repo} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`${p.title} source code on GitHub`}>
        <GitHubIcon size={small ? 13 : 15} /> Code
      </a>
      {p.live && (
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${cls} border-transparent bg-brand text-ink hover:bg-brand`}
          aria-label={`${p.title} live demo`}
        >
          Live <ArrowUpRight size={small ? 13 : 15} />
        </a>
      )}
    </div>
  );
}

function FeaturedCard({ p, index }: { p: Project; index: number }) {
  return (
    <TiltCard className="flex h-full flex-col overflow-hidden" max={5}>
      <a
        href={p.live ?? p.repo}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="view"
        tabIndex={-1}
        aria-hidden
        className="relative block aspect-[16/10] overflow-hidden rounded-t-3xl border-b border-white/5"
      >
        <Cover p={p} sizes="(min-width: 1024px) 560px, 100vw" priority={index < 2} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-[11px] text-fg/90 backdrop-blur">
          0{index + 1} · {p.categories.join(" / ")}
        </span>
      </a>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
          <span className="shrink-0 font-mono text-xs text-peach">{p.tagline}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          <span className="text-fg/90">Problem: </span>
          {p.problem}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-fg/80">
          <span className="text-mint">Solution: </span>
          {p.solution}
        </p>
        {p.highlights && (
          <ul className="mt-4 space-y-1.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-fg/75">
                <span className="mt-[3px] text-lav" aria-hidden>
                  ✦
                </span>
                {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
        <div className="mt-auto pt-6">
          <ActionLinks p={p} />
        </div>
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = filter === "All" ? featuredProjects : featuredProjects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          kicker="Featured projects"
          title={
            <>
              Things I&apos;ve <span className="text-gradient">built &amp; shipped</span>
            </>
          }
          sub="Real problems, working code. The best ones first."
        />

        <Reveal className="mb-8">
          <div role="group" aria-label="Filter projects" className="glass inline-flex flex-wrap gap-1 rounded-full p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                  filter === f ? "text-ink" : "text-muted hover:text-fg"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-brand"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <FeaturedCard p={p} index={featuredProjects.indexOf(p)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* More projects */}
        <div className="mt-24">
          <Reveal className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-lav">
                <span className="text-peach">✦</span> More projects
              </p>
              <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Smaller builds &amp; experiments</h3>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {moreProjects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.07} className="h-full">
                <TiltCard className="flex h-full flex-col overflow-hidden" max={8}>
                  <a
                    href={p.live ?? p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="view"
                    tabIndex={-1}
                    aria-hidden
                    className="relative block aspect-[16/10] overflow-hidden rounded-t-3xl border-b border-white/5"
                  >
                    <Cover p={p} sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" />
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-display text-lg font-semibold tracking-tight">{p.title}</h4>
                    <p className="font-mono text-[11px] text-peach">{p.tagline}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.solution}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <Chip key={t} className="text-[10px]">
                          {t}
                        </Chip>
                      ))}
                    </div>
                    <div className="mt-auto pt-4">
                      <ActionLinks p={p} small />
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
