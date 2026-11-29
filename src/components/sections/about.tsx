"use client";

import { ArrowUpRight, GitMerge } from "lucide-react";
import Image from "next/image";
import { about, MERGED_PRS_URL, openSource, profile, stats } from "@/data/portfolio";
import type { MergedPRs } from "@/lib/live";
import { siCodechef, siCodeforces, siLeetcode } from "simple-icons";
import { Card, CountUp, LiveBadge, Reveal } from "../kit";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

/** Every platform the live "problems solved" total adds up (see src/lib/live.ts). */
const PLATFORMS = [
  { name: "LeetCode", href: "https://leetcode.com/u/Sai_nu/", icon: siLeetcode },
  { name: "Codeforces", href: "https://codeforces.com/profile/saini16tanu", icon: siCodeforces },
  { name: "CodeChef", href: "https://www.codechef.com/users/cast_image_24", icon: siCodechef },
];

/** Solid background + centred column, so the 3D scene never shows behind the text. */
function Panel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <SectionWrapper id={id} className="pointer-events-auto relative z-10 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24">{children}</div>
    </SectionWrapper>
  );
}

/** Small profile card: photo (~136px, lavender border) + short details. Photo sits above the text on mobile. */
function ProfileCard() {
  return (
    <Card className="mx-auto flex max-w-2xl flex-col items-center gap-5 p-5 text-center sm:flex-row sm:items-center sm:text-left">
      <div
        className="relative h-[136px] w-[136px] shrink-0 overflow-hidden rounded-2xl border border-lav/50"
        style={{ backgroundImage: "radial-gradient(circle at 50% 42%, rgb(140 47 85 / 0.75), rgb(60 22 42 / 0.6) 45%, #0c0a0e 80%)" }}
      >
        <Image src={profile.photo} alt="Tanu Saini" fill sizes="136px" className="object-cover transition-transform duration-500 ease-out hover:scale-105" />
      </div>
      <div className="space-y-1.5">
        <p className="text-lg font-semibold text-foreground">{profile.name}</p>
        <p className="text-sm text-muted-foreground">B.Tech CSE (AI &amp; ML), Mirai School of Technology</p>
        <p className="text-sm text-muted-foreground">{profile.location}</p>
        <p className="flex items-center justify-center gap-2 text-sm text-foreground/85 sm:justify-start">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-lav/60 motion-safe:animate-ping" />
            <span className="relative h-2 w-2 rounded-full bg-lav" />
          </span>
          {profile.availability}
        </p>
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
          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {PLATFORMS.map((pl) => (
              <li key={pl.name}>
                <a
                  href={pl.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-lav/60 hover:text-lav"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
                    <path d={pl.icon.path} />
                  </svg>
                  {pl.name} <ArrowUpRight size={13} />
                </a>
              </li>
            ))}
          </ul>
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
