"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Brush, ChartColumn, FileSearch, Gamepad2, Orbit, Play, Smile } from "lucide-react";

const MINI_ICONS = { pdf: FileSearch, orbit: Orbit, game: Gamepad2, brush: Brush, mood: Smile };
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { featuredProjects, moreProjects, type Project, type ProjectCategory } from "@/data/portfolio";
import { PaperPulseCover, RagCover } from "./IllustratedCovers";
import Slideshow from "./Slideshow";
import { GitHubIcon } from "../icons";
import { Card, Reveal, Section, Tag } from "../ui";

const Tesseract = dynamic(() => import("./Tesseract"), { ssr: false });
const CalendarCover = dynamic(() => import("./CalendarCover"), { ssr: false });

const FILTERS: ("All" | ProjectCategory)[] = ["All", "AI-ML", "Full Stack", "Game Dev"];
const zoom = "transition-transform duration-[400ms] ease-out group-hover:scale-[1.06]";

function AutoVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className={`h-full w-full object-cover ${zoom}`}
    />
  );
}

function Cover({ p }: { p: Project }) {
  if (p.images?.length)
    return (
      <div className={`absolute inset-0 ${zoom}`}>
        <Slideshow images={p.images} alt={`${p.title} screenshot`} sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw" />
      </div>
    );
  if (p.video) return <AutoVideo src={p.video} label={`${p.title} gameplay video`} />;
  if (p.image)
    return (
      <Image
        src={p.image}
        alt={`Screenshot of ${p.title}`}
        fill
        sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
        className={`object-cover object-top ${zoom}`}
      />
    );
  if (p.cover === "paperpulse")
    return (
      <div className={`absolute inset-0 ${zoom}`}>
        <PaperPulseCover />
      </div>
    );
  if (p.cover === "rag")
    return (
      <div className={`absolute inset-0 ${zoom}`}>
        <RagCover />
      </div>
    );
  if (p.cover === "calendar")
    return (
      <div className={`absolute inset-0 ${zoom}`}>
        <CalendarCover />
      </div>
    );
  if (p.cover === "tesseract")
    return (
      <div className={`absolute inset-0 bg-black ${zoom}`}>
        <Tesseract />
        <p className="absolute bottom-4 right-5 font-mono text-sm tracking-[0.35em] text-fg/90">SHUNYA</p>
      </div>
    );
  return (
    <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black ${zoom}`}>
      <ChartColumn size={26} strokeWidth={1.5} className="text-accent" aria-hidden />
      <p className="font-mono text-lg text-fg">{p.title.toLowerCase()}</p>
    </div>
  );
}

const linkBtn =
  "inline-flex items-center gap-1.5 rounded-[8px] border border-line px-3 py-1.5 font-mono text-[12px] text-fg transition-colors duration-200 hover:border-peach/60 hover:text-peach";

function ProjectCard({ p }: { p: Project }) {
  return (
    <Card as="article" className="group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-black">
        <Cover p={p} />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-line bg-bg/85 px-2 py-1 font-mono text-[11px] text-fg/90 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {p.badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-fg">
          {p.title} <span className="font-normal text-muted">· {p.subtitle}</span>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{p.problem}</p>
        <ul className="mt-4 space-y-2">
          {p.bullets.map((b) => (
            <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-fg/80">
              <span className="mt-[1px] font-mono text-accent" aria-hidden>
                ›
              </span>
              {b}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className={linkBtn} aria-label={`${p.title} code on GitHub`}>
              <GitHubIcon size={13} /> code
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className={linkBtn} aria-label={`${p.title} live site`}>
              live <ArrowUpRight size={13} />
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className={linkBtn} aria-label={`${p.title} demo video`}>
              <Play size={12} /> demo
            </a>
          )}
          {p.comingSoon && <span className="px-1 py-1.5 font-mono text-[12px] text-muted">{"// coming soon"}</span>}
        </div>
      </div>
    </Card>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = filter === "All" ? featuredProjects : featuredProjects.filter((p) => p.categories.includes(filter));

  return (
    <Section id="projects" index="03" label="projects" title="Things I've built">
      <Reveal>
        <div
          role="group"
          aria-label="Filter projects"
          className="mb-6 inline-flex flex-wrap gap-1 rounded-[10px] border border-line bg-surface/60 p-1"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`relative isolate rounded-[7px] px-3 py-1.5 font-mono text-[12px] transition-colors ${
                filter === f ? "text-fg" : "text-muted hover:text-fg"
              }`}
            >
              {filter === f && (
                <motion.span
                  layoutId="filter"
                  className="absolute inset-0 -z-10 rounded-[7px] border border-line bg-bg"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              {f.toLowerCase()}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="mt-16">
        <h3 className="mb-4 font-mono text-[13px] text-muted">
          <span className="text-accent">{"//"}</span> more projects
        </h3>
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((m, k) => {
            const Icon = MINI_ICONS[m.icon];
            return (
              <Reveal key={m.name} delay={k * 0.06} className="h-full">
                <Card className="group flex h-full flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-[9px] border border-line bg-bg/70 text-accent transition-colors group-hover:text-peach">
                      <Icon size={17} />
                    </span>
                    <span className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                      {m.category} · {m.year}
                    </span>
                  </div>
                  <h4 className="mt-4 font-semibold tracking-[-0.01em] text-fg">{m.name}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.line}</p>
                  <p className="mt-3 font-mono text-[11px] text-muted/80">{m.stack.join(" · ")}</p>
                  <div className="mt-auto flex gap-4 pt-4 font-mono text-[12px]">
                    <a href={m.repo} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1.5 text-fg/85 hover:text-fg" aria-label={`${m.name} code on GitHub`}>
                      <GitHubIcon size={13} /> github
                    </a>
                    {m.live && (
                      <a href={m.live} target="_blank" rel="noopener noreferrer" className="link-u text-fg/85 hover:text-fg" aria-label={`${m.name} live site`}>
                        live ↗
                      </a>
                    )}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
