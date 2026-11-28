"use client";

import { Brain, Code2, LayoutTemplate, Server, Sprout, Wrench, type LucideIcon } from "lucide-react";
import { learning, skillGroups, type SkillGroup } from "@/data/portfolio";
import { Reveal, SectionHeading, TiltCard } from "../ui";

const ICONS: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  brain: Brain,
  wrench: Wrench,
};

const ACCENTS = ["#b9a6ff", "#ffb59e", "#7ee8c7", "#b9a6ff", "#ffb59e"];

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          kicker="Skills"
          title={
            <>
              My <span className="text-gradient">toolkit</span>
            </>
          }
          sub="What I use to go from idea to deployed product."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = ICONS[g.icon];
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <Reveal key={g.title} delay={i * 0.06} className={`h-full ${i === 3 ? "lg:col-span-2" : ""}`}>
                <TiltCard className="h-full p-6" max={4}>
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/10"
                      style={{ background: `${accent}1f`, color: accent }}
                    >
                      <Icon size={19} />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{g.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <li
                        key={s}
                        className="cursor-default rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-fg/85 transition-all duration-300 hover:-translate-y-1 hover:border-lav/50 hover:bg-lav/10 hover:text-fg hover:shadow-[0_8px_20px_-8px_rgba(185,166,255,0.6)]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-mint">
              <Sprout size={15} /> Currently learning
            </span>
            {learning.map((l) => (
              <span
                key={l}
                className="rounded-full border border-dashed border-mint/40 px-3.5 py-1.5 text-sm text-fg/80 transition-all duration-300 hover:-translate-y-1 hover:border-mint hover:text-fg"
              >
                {l}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
