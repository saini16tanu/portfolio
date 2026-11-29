"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, GitMerge } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { about, MERGED_PRS_URL, openSource, profile, socials, stats } from "@/data/portfolio";
import type { MergedPRs } from "@/lib/live";
import { LeetCodeIcon } from "../icons";
import { Card, CountUp, LiveBadge, Reveal } from "../kit";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

/** Solid background + centred column, so the 3D scene never shows behind the text. */
function Panel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <SectionWrapper id={id} className="pointer-events-auto relative z-10 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24">{children}</div>
    </SectionWrapper>
  );
}

/** Photo on a wine → dark backdrop; gentle zoom + tilt toward the mouse on hover. */
function Photo() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const s = useMotionValue(1);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const ss = useSpring(s, { stiffness: 200, damping: 22 });
  return (
    <div className="mx-auto w-full max-w-[240px] [perspective:900px]">
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          const r = ref.current?.getBoundingClientRect();
          if (!r) return;
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
          s.set(1.03);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
          s.set(1);
        }}
        style={{
          rotateX: srx,
          rotateY: sry,
          scale: ss,
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgb(140 47 85 / 0.75), rgb(60 22 42 / 0.6) 45%, #0c0a0e 80%), radial-gradient(circle at 80% 15%, rgb(185 166 255 / 0.25), transparent 50%)",
        }}
        className="relative aspect-square overflow-hidden rounded-2xl border border-lav/40 bg-background"
      >
        <Image src={profile.photo} alt="Tanu Saini" fill sizes="240px" className="object-cover" />
      </motion.div>
      <p className="mt-4 text-center font-code text-xs text-muted-foreground">
        <span className="text-lav">tanu@portfolio</span>:~$ <span className="cursor-caret">▍</span>
      </p>
    </div>
  );
}

const fill = (t: string, solved: number, prs: number) => t.replace("{solved}", String(solved)).replace("{prs}", String(prs));

export function AboutSection({ solved, prs }: { solved: number; prs: number }) {
  return (
    <Panel id="about">
      <SectionHeader id="about" title="About me" accent="me" desc={profile.location} className="static mb-14" />
      <div className="grid items-center gap-10 md:grid-cols-[240px_1fr]">
        <Reveal>
          <Photo />
        </Reveal>
        <div className="space-y-4 text-base leading-relaxed text-foreground/85 md:text-lg">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p>{fill(p, solved, prs)}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal delay={0.1} className="mt-14">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
          {stats.map((s) => {
            const inner = (
              <>
                <span className="block font-code text-2xl font-medium tracking-tight text-peach sm:text-3xl">
                  {s.prefix}
                  <CountUp value={s.key === "solved" ? solved : s.key === "prs" ? prs : s.value} />
                  {s.suffix}
                </span>
                <span className="mt-1.5 block text-xs leading-snug text-muted-foreground">
                  {s.label}
                  {s.href && <span className="text-lav"> ↗</span>}
                </span>
              </>
            );
            return s.href ? (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="block bg-card p-5 transition-colors hover:bg-secondary">
                {inner}
              </a>
            ) : (
              <div key={s.label} className="bg-card p-5">
                {inner}
              </div>
            );
          })}
        </div>
      </Reveal>
    </Panel>
  );
}

export function CodingSection({ solved }: { solved: number }) {
  return (
    <Panel id="coding">
      <SectionHeader id="coding" title="Coding practice" accent="practice" desc="C++ and data structures, every day." className="static mb-14" />
      <Reveal>
        <Card className="mx-auto max-w-xl p-8 text-center">
          <p className="w-full bg-brand bg-clip-text font-code text-7xl font-semibold tracking-tight text-transparent sm:text-8xl">
            <CountUp value={solved} duration={1.8} />+
          </p>
          <p className="mt-3 text-base text-muted-foreground">problems solved across coding platforms, mostly in C++</p>
          <a
            href={socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-peach/60 hover:text-peach"
          >
            <LeetCodeIcon size={16} className="text-peach" /> LeetCode profile <ArrowUpRight size={14} />
          </a>
        </Card>
      </Reveal>
    </Panel>
  );
}

export function OpenSourceSection({ prs, count }: { prs: MergedPRs; count: number }) {
  const stdlib = prs.prs.filter((p) => p.repo === "stdlib-js/stdlib");
  return (
    <Panel id="open-source">
      <SectionHeader id="open-source" title="Open source" accent="source" desc={openSource.summary} className="static mb-14" />
      <Reveal>
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <a href={MERGED_PRS_URL} target="_blank" rel="noopener noreferrer" className="link-u font-code text-foreground">
                {count}+ merged PRs ↗
              </a>
              <LiveBadge live={prs.live} />
            </span>
            <a href={openSource.nowHref} target="_blank" rel="noopener noreferrer" className="link-u text-xs hover:text-foreground">
              now: {openSource.now} ↗
            </a>
          </div>
          <ul>
            {stdlib.map((pr) => (
              <li key={pr.url} className="border-b border-border/70 last:border-0">
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-secondary/60"
                >
                  <GitMerge size={15} className="mt-0.5 shrink-0 text-lav" aria-hidden />
                  <span className="min-w-0 flex-1 text-sm leading-snug text-foreground/85">
                    {pr.title.replace(/`/g, "")}
                    <span className="mt-1 block font-code text-[11px] text-muted-foreground">
                      #{pr.number} · merged {pr.date}
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-muted-foreground transition-colors group-hover:text-peach" />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </Panel>
  );
}
