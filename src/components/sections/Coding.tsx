"use client";

import { ArrowUpRight, Flame } from "lucide-react";
import { useMemo } from "react";
import type { CodingStats } from "@/lib/live";
import { LeetCodeIcon } from "../icons";
import { Card, CountUp, LiveBadge, Reveal, Section } from "../ui";

const LC_URL = "https://leetcode.com/u/Sai_nu/";
const DAY = 86400;
const WEEKS = 26;

function level(n: number) {
  if (!n) return "#1d1922";
  if (n <= 2) return "#3b3159";
  if (n <= 5) return "#6a5aa8";
  if (n <= 9) return "#b9a6ff";
  return "#ffb59e";
}

/** Easy / medium / hard donut. */
function Donut({ easy, medium, hard }: { easy: number; medium: number; hard: number }) {
  const total = easy + medium + hard || 1;
  const R = 52;
  const C = 2 * Math.PI * R;
  const parts = [
    { n: easy, color: "#b9a6ff", label: "easy" },
    { n: medium, color: "#ffb59e", label: "medium" },
    { n: hard, color: "#8c2f55", label: "hard" },
  ];
  let offset = 0;
  return (
    <div className="flex items-center gap-6">
      <svg width="132" height="132" viewBox="0 0 132 132" className="shrink-0 -rotate-90" aria-hidden>
        <circle cx="66" cy="66" r={R} fill="none" stroke="#1d1922" strokeWidth="12" />
        {parts.map((p) => {
          const len = (p.n / total) * C;
          const el = (
            <circle
              key={p.label}
              cx="66"
              cy="66"
              r={R}
              fill="none"
              stroke={p.color}
              strokeWidth="12"
              strokeDasharray={`${Math.max(len - 3, 0)} ${C}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <ul className="space-y-2 font-mono text-[12px]">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-2 text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
            <span className="w-14">{p.label}</span>
            <span className="text-fg">
              <CountUp value={p.n} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Last 26 weeks of LeetCode submissions. */
function Heatmap({ calendar, updatedAt }: { calendar: Record<string, number>; updatedAt: string }) {
  const weeks = useMemo(() => {
    const byDay = new Map<number, number>();
    for (const [ts, n] of Object.entries(calendar)) byDay.set(Math.floor(Number(ts) / DAY), n);
    const today = Math.floor(new Date(updatedAt).getTime() / 1000 / DAY);
    const weekday = (today + 4) % 7; // 1970-01-01 was a Thursday; 0 = Sunday
    const start = today - weekday - (WEEKS - 1) * 7;
    return Array.from({ length: WEEKS }, (_, w) =>
      Array.from({ length: 7 }, (_, d) => {
        const day = start + w * 7 + d;
        return day > today ? null : { day, n: byDay.get(day) ?? 0 };
      }),
    );
  }, [calendar, updatedAt]);

  return (
    <div className="cal-wave in-view overflow-x-auto">
      <div className="flex gap-[3px]">
        {weeks.map((col, w) => (
          <div key={w} className="flex flex-col gap-[3px]">
            {col.map((c, d) =>
              c ? (
                <span
                  key={d}
                  title={`${c.n} submission${c.n === 1 ? "" : "s"} · ${new Date(c.day * DAY * 1000).toISOString().slice(0, 10)}`}
                  className="cal-cell block h-[11px] w-[11px] rounded-[2px] transition-transform hover:scale-125"
                  style={{ background: level(c.n), animationDelay: `${w * 18}ms` }}
                />
              ) : (
                <span key={d} className="block h-[11px] w-[11px]" />
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Coding({ stats }: { stats: CodingStats }) {
  const lc = stats.leetcode.data;
  return (
    <Section id="coding" index="02" label="coding" title="Coding">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] [&>*]:min-w-0">
        <div className="grid gap-4">
          <Reveal>
            <Card className="h-full p-6">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[12px] text-muted">problems solved</p>
                <LiveBadge live={stats.totalLive} />
              </div>
              <p className="mt-4 w-fit bg-brand bg-clip-text font-mono text-6xl font-medium tracking-tight text-transparent sm:text-7xl">
                <CountUp value={stats.total} duration={1.8} />+
              </p>
              <p className="mt-2 text-sm text-muted">across coding platforms, mostly in C++</p>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full p-6">
              <div className="flex items-center gap-2 font-mono text-[12px] text-muted">
                <Flame size={14} className="text-peach" /> leetcode streak
              </div>
              <p className="mt-3 font-mono text-4xl font-medium text-fg">
                <CountUp value={lc.streak} /> <span className="text-lg text-muted">days</span>
              </p>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a href={LC_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-fg">
                <LeetCodeIcon size={18} className="text-peach" />
                <span className="font-semibold">LeetCode</span>
                <span className="link-u font-mono text-[12px] text-muted group-hover:text-fg">u/Sai_nu</span>
                <ArrowUpRight size={14} className="text-muted group-hover:text-accent" />
              </a>
              <LiveBadge live={stats.leetcode.live} />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
              <Donut easy={lc.easy} medium={lc.medium} hard={lc.hard} />
              <div className="font-mono">
                <p className="text-[12px] text-muted">solved on leetcode</p>
                <p className="mt-1 text-4xl text-fg">
                  <CountUp value={lc.solved} />
                </p>
              </div>
            </div>
            <p className="mb-2 mt-7 font-mono text-[11px] text-muted">submissions · last 6 months</p>
            <Heatmap calendar={lc.calendar} updatedAt={stats.updatedAt} />
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
