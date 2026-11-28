"use client";

import { useInView } from "framer-motion";
import { ArrowUpRight, GitMerge } from "lucide-react";
import { cloneElement, useRef, type CSSProperties } from "react";
import type { Activity } from "react-github-calendar";
import dynamic from "next/dynamic";
import Image from "next/image";
import { openSource, profile, socials } from "@/data/portfolio";
import GitGraph from "../fx/GitGraph";
import LazyFx from "../fx/LazyFx";
import type { MergedPRs } from "@/lib/live";
import { Card, CountUp, LiveBadge, Reveal, Section } from "../ui";

const GitHubCalendar = dynamic(() => import("react-github-calendar").then((m) => m.GitHubCalendar), {
  ssr: false,
  loading: () => <div className="h-[128px] w-full rounded-lg bg-surface" />,
});

function prTitle(t: string) {
  return t.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="font-mono text-[0.88em] text-accent">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

type IndexedActivity = Activity & { i?: number };

function fmtDate(d: string) {
  return new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function OpenSource({ data }: { data: MergedPRs }) {
  const { prs, live } = data;
  const calRef = useRef<HTMLDivElement>(null);
  const calInView = useInView(calRef, { once: true, margin: "-10% 0px" });
  const prsUrl = `https://github.com/search?q=author%3A${openSource.githubUser}+is%3Apr+is%3Amerged&type=pullrequests`;
  return (
    <Section id="open-source" index="04" label="open source" title="Open source">
      <div className="grid items-center gap-8 xl:grid-cols-[1fr_300px]">
        <Reveal>
          <div className="flex flex-wrap items-center gap-4">
            <Image
              src={profile.photo}
              alt="Tanu Saini"
              width={56}
              height={56}
              className="h-14 w-14 rounded-[10px] border border-line object-cover"
            />
            <div className="min-w-0">
              <p className="font-medium text-fg">
                <a href={socials.github} target="_blank" rel="noopener noreferrer" className="link-u">
                  github.com/{openSource.githubUser}
                </a>
              </p>
              <p className="mt-0.5 text-sm text-muted">{openSource.summary}</p>
            </div>
          </div>
          <a
            href={openSource.nowHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-[10px] border border-line bg-surface/70 px-3 py-2 font-mono text-[12px] text-fg/90 transition-colors hover:border-peach/50"
          >
            <span className="pulse relative inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            <span className="text-accent">now:</span> {openSource.now}
          </a>
        </Reveal>
        <LazyFx className="min-h-[200px]">
          <GitGraph prs={prs.slice(0, 5).map((p) => p.number).reverse()} />
        </LazyFx>
      </div>

      <Reveal delay={0.08} className="mt-8">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[12px] text-muted">
            <span className="flex items-center gap-2">
              <span className="text-fg">
                <CountUp value={prs.length} />
              </span>{" "}
              merged PRs · {new Set(prs.map((p) => p.repo)).size} repo{new Set(prs.map((p) => p.repo)).size === 1 ? "" : "s"}
              <LiveBadge live={live} />
            </span>
            <a href={prsUrl} target="_blank" rel="noopener noreferrer" className="link-u hover:text-fg">
              all PRs ↗
            </a>
          </div>
          <ul>
            {prs.map((pr) => (
              <li key={pr.url} className="border-b border-line/70 last:border-0">
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-bg/60"
                >
                  <GitMerge size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <span className="min-w-0 flex-1 text-sm leading-snug text-fg/85">
                    {prTitle(pr.title)}
                    <span className="mt-1 block font-mono text-[11px] text-muted">
                      {pr.repo} #{pr.number} · merged {pr.date}
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-peach" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>

      <Reveal delay={0.1} className="mt-6">
        <div className="rounded-[12px] border border-line bg-surface/70 p-5">
          <p className="mb-4 font-mono text-[12px] text-muted">contributions · last 12 months</p>
          <div ref={calRef} className={`cal-wave overflow-x-auto font-mono text-muted ${calInView ? "in-view" : ""}`}>
            <GitHubCalendar
              username={openSource.githubUser}
              colorScheme="dark"
              blockSize={11}
              blockMargin={4}
              blockRadius={2}
              fontSize={11}
              theme={{ dark: ["#1d1922", "#3b3159", "#6a5aa8", "#b9a6ff", "#ffb59e"] }}
              transformData={(data) => data.map((a, i) => ({ ...a, i }))}
              renderBlock={(block, activity) =>
                cloneElement(block, {
                  className: "cal-cell",
                  style: {
                    ...(block.props.style as CSSProperties),
                    animationDelay: `${Math.floor(((activity as IndexedActivity).i ?? 0) / 7) * 14}ms`,
                  },
                })
              }
              tooltips={{
                activity: {
                  text: (a) => `${a.count} contribution${a.count === 1 ? "" : "s"} · ${fmtDate(a.date)}`,
                  placement: "top",
                  hoverRestMs: 60,
                },
              }}
              errorMessage="Could not load the contribution calendar."
            />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
