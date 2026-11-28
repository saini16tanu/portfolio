"use client";

import { Binary, Gamepad2, Layers, Sparkles, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { about, profile, stats, traits, type Stat } from "@/data/portfolio";
import { Card, CountUp, Reveal, Section } from "../ui";

const ICONS: Record<(typeof traits)[number]["icon"], LucideIcon> = {
  layers: Layers,
  binary: Binary,
  sparkles: Sparkles,
  gamepad: Gamepad2,
};

const fill = (t: string, solved: number) => t.replace("{solved}", String(solved));

function StatCell({ s, solved }: { s: Stat; solved: number }) {
  const value = s.key === "solved" ? solved : s.value;
  const inner = (
    <>
      <span className="block font-mono text-2xl font-medium tracking-tight text-peach sm:text-3xl">
        {s.prefix}
        <CountUp value={value} />
        {s.suffix}
      </span>
      <span className="mt-1.5 block font-mono text-[11px] leading-snug text-muted">
        {s.label}
        {s.href && <span className="text-accent"> ↗</span>}
      </span>
    </>
  );
  const cls = "block h-full bg-bg/70 p-5 transition-colors duration-200";
  return s.href ? (
    <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-surface`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function About({ solved }: { solved: number }) {
  return (
    <Section id="about" index="01" label="about" title="About">
      <div className="grid gap-4 sm:grid-cols-2">
        {/* profile card */}
        <Reveal className="sm:col-span-2">
          <Card className="group flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:p-7">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[14px] border border-accent/40 bg-[radial-gradient(circle_at_50%_40%,rgb(140_47_85/0.7),#0c0a0e_75%)]">
              <Image
                src={profile.photo}
                alt="Tanu Saini"
                fill
                sizes="112px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div className="max-w-[65ch] space-y-4 text-[16px] leading-[1.75] text-fg/80">
              {about.map((p, i) => (
                <p key={i}>{fill(p, solved)}</p>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* four trait cards */}
        {traits.map((t, i) => {
          const Icon = ICONS[t.icon];
          return (
            <Reveal key={t.title} delay={0.06 * i} className="h-full">
              <Card className="group h-full p-5">
                <span className="grid h-9 w-9 place-items-center rounded-[9px] border border-line bg-bg/70 text-accent transition-colors group-hover:text-peach">
                  <Icon size={17} />
                </span>
                <h3 className="mt-4 font-semibold tracking-[-0.01em] text-fg">{t.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{fill(t.text, solved)}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.15} className="mt-4">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-line bg-line md:grid-cols-4">
          {stats.map((s) => (
            <StatCell key={s.label} s={s} solved={solved} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
