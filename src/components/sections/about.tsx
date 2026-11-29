"use client";

import { ArrowUpRight, GitMerge } from "lucide-react";
import Image from "next/image";
import { about, MERGED_PRS_URL, openSource, profile, stats } from "@/data/portfolio";
import type { MergedPRs } from "@/lib/live";
import { Card, CountUp, LiveBadge, Reveal } from "../kit";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

/** Solid background + centred column, so the 3D scene never shows behind the text. */
function Panel({ id, tight, children }: { id: string; tight?: boolean; children: React.ReactNode }) {
  return (
    <SectionWrapper id={id} className="pointer-events-auto relative z-10 bg-background">
      <div className={`mx-auto max-w-6xl px-4 ${tight ? "py-14" : "py-24"}`}>{children}</div>
    </SectionWrapper>
  );
}

/** Small profile card: circular 140px photo with a soft lavender ring/glow + short details. Photo sits above the text on mobile. */
function ProfileCard() {
  return (
    <Card className="mx-auto flex max-w-[640px] flex-col items-center gap-5 p-5 text-center sm:flex-row sm:text-left">
      <div className="relative shrink-0">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-3 rounded-full bg-lav/25 blur-xl"
        />
        <Image
          src={profile.photo}
          alt="Tanu Saini"
          width={140}
          height={140}
          sizes="140px"
          className="relative h-[140px] w-[140px] rounded-full border border-lav/70 object-cover object-[50%_28%]"
          style={{ backgroundImage: "radial-gradient(circle at 50% 42%, rgb(140 47 85 / 0.75), rgb(60 22 42 / 0.6) 45%, #0c0a0e 80%)" }}
        />
      </div>
      <div className="space-y-1.5">
        <p className="text-lg font-semibold text-foreground">Tanu Saini</p>
        <p className="text-sm text-muted-foreground">B.Tech CSE (AI &amp; ML) · Mirai School of Technology</p>
        <p className="text-sm text-muted-foreground">Delhi NCR, India</p>
        <p className="text-sm text-foreground/85">Open to SWE / Full-Stack internships</p>
      </div>
    </Card>
  );
}

const fill = (t: string, solved: number, prs: number) => t.replace("{solved}", String(solved)).replace("{prs}", String(prs));

export function AboutSection({ solved, prs }: { solved: number; prs: number }) {
  return (
    <Panel id="about">
      <SectionHeader id="about" title="About me" accent="me" className="static mb-14" />
      <Reveal>
        <ProfileCard />
      </Reveal>
      <div className="mx-auto mt-10 max-w-3xl space-y-4 text-base leading-relaxed text-foreground/85 md:text-lg">
        {about.map((p, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <p>{fill(p, solved, prs)}</p>
          </Reveal>
        ))}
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

const TOPICS = ["Arrays", "Strings", "Recursion", "Trees", "Graphs", "Dynamic Programming"];

export function CodingSection({ solved }: { solved: number }) {
  return (
    <Panel id="coding" tight>
      <SectionHeader id="coding" title="Coding practice" accent="practice" desc="C++ and data structures, every day." className="static mb-8" />
      <Reveal>
        <Card className="mx-auto max-w-xl px-8 py-7 text-center">
          <p className="w-full bg-brand bg-clip-text font-code text-7xl font-semibold tracking-tight text-transparent sm:text-8xl">
            <CountUp value={solved} duration={1.8} />+
          </p>
          <p className="mt-3 text-base text-muted-foreground">problems solved across coding platforms, mostly in C++</p>
          <p className="mt-2 text-sm text-muted-foreground/80">Solved on LeetCode · Codeforces · CodeChef</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {TOPICS.map((t) => (
              <li key={t} className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-foreground/80 transition-colors hover:border-lav/50">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 font-code text-xs text-muted-foreground">
            Current focus: <span className="text-peach">Graphs in C++</span>
          </p>
        </Card>
      </Reveal>
    </Panel>
  );
}

export function OpenSourceSection({ prs, count }: { prs: MergedPRs; count: number }) {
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
              <span className="font-code text-xs">
                · {prs.repos} {prs.repos === 1 ? "repo" : "repos"}
              </span>
              <LiveBadge live={prs.live} />
            </span>
            <a href={openSource.nowHref} target="_blank" rel="noopener noreferrer" className="link-u text-xs hover:text-foreground">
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
                  className="group flex items-start gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-secondary/60"
                >
                  <GitMerge size={15} className="mt-0.5 shrink-0 text-lav" aria-hidden />
                  <span className="min-w-0 flex-1 text-sm leading-snug text-foreground/85">
                    {pr.title.replace(/`/g, "")}
                    <span className="mt-1 block font-code text-[11px] text-muted-foreground">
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
    </Panel>
  );
}
