"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Flame, GitMerge } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { about, openSource, profile, socials } from "@/data/portfolio";
import type { CodingStats, MergedPRs } from "@/lib/live";
import { Donut, Heatmap } from "../coding-widgets";
import { LeetCodeIcon } from "../icons";
import { Card, CountUp, LiveBadge, Reveal } from "../kit";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const fill = (t: string, solved: number) => t.replace("{solved}", String(solved));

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
    <div className="mx-auto w-full max-w-[320px] [perspective:900px]">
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
        <Image src={profile.photo} alt="Tanu Saini" fill sizes="320px" className="object-cover" />
      </motion.div>
      <p className="mt-4 text-center font-mono text-xs text-muted-foreground">
        <span className="text-lav">tanu@portfolio</span>:~$ <span className="cursor-caret">▍</span>
      </p>
    </div>
  );
}

export default function AboutSection({ coding, prs }: { coding: CodingStats; prs: MergedPRs }) {
  const lc = coding.leetcode.data;
  return (
    <SectionWrapper id="about" className="pointer-events-auto relative z-10 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeader id="about" title="About me" desc={profile.location} className="static mb-14" />

      <div className="grid items-center gap-10 md:grid-cols-[320px_1fr]">
        <Reveal>
          <Photo />
        </Reveal>
        <div className="space-y-4 text-base leading-relaxed text-foreground/85 md:text-lg">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p>{fill(p, coding.total)}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] [&>*]:min-w-0">
        <div className="grid gap-4">
          <Reveal>
            <Card className="h-full p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs text-muted-foreground">problems solved</p>
                <LiveBadge live={coding.totalLive} />
              </div>
              <p className="mt-4 w-fit bg-brand bg-clip-text font-mono text-6xl font-semibold tracking-tight text-transparent">
                <CountUp value={coding.total} duration={1.8} />+
              </p>
              <p className="mt-2 text-sm text-muted-foreground">across coding platforms, mostly in C++</p>
            </Card>
          </Reveal>
          <Reveal delay={0.06}>
            <Card className="h-full p-6">
              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <Flame size={14} className="text-peach" /> leetcode streak
              </div>
              <p className="mt-3 font-mono text-4xl font-semibold">
                <CountUp value={lc.streak} /> <span className="text-lg text-muted-foreground">days</span>
              </p>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a href={socials.leetcode} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2">
                <LeetCodeIcon size={18} className="text-peach" />
                <span className="font-semibold">LeetCode</span>
                <span className="link-u font-mono text-xs text-muted-foreground group-hover:text-foreground">u/Sai_nu</span>
                <ArrowUpRight size={14} className="text-muted-foreground group-hover:text-lav" />
              </a>
              <LiveBadge live={coding.leetcode.live} />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
              <Donut easy={lc.easy} medium={lc.medium} hard={lc.hard} />
              <div className="font-mono">
                <p className="text-xs text-muted-foreground">solved on leetcode</p>
                <p className="mt-1 text-4xl">
                  <CountUp value={lc.solved} />
                </p>
              </div>
            </div>
            <p className="mb-2 mt-7 font-mono text-[11px] text-muted-foreground">submissions · last 6 months</p>
            <Heatmap calendar={lc.calendar} updatedAt={coding.updatedAt} />
          </Card>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-4">
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="text-foreground">
                <CountUp value={prs.prs.length} />
              </span>
              merged pull requests
              <LiveBadge live={prs.live} />
            </span>
            <a href={openSource.nowHref} target="_blank" rel="noopener noreferrer" className="link-u hover:text-foreground">
              now: {openSource.now} ↗
            </a>
          </div>
          <ul>
            {prs.prs.map((pr) => (
              <li key={pr.url} className="border-b border-border/70 last:border-0">
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-background/60"
                >
                  <GitMerge size={15} className="mt-0.5 shrink-0 text-lav" aria-hidden />
                  <span className="min-w-0 flex-1 text-sm leading-snug text-foreground/85">
                    {pr.title.replace(/`/g, "")}
                    <span className="mt-1 block font-mono text-[11px] text-muted-foreground">
                      {pr.repo} #{pr.number} · merged {pr.date}
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-muted-foreground transition-colors group-hover:text-peach" />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
      </div>
    </SectionWrapper>
  );
}
