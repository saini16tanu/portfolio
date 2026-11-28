"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitPullRequest, GraduationCap, Trophy, Users, type LucideIcon } from "lucide-react";
import { timeline, type TimelineItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "../ui";

const ICONS: Record<TimelineItem["kind"], LucideIcon> = {
  education: GraduationCap,
  leadership: Users,
  opensource: GitPullRequest,
  award: Trophy,
};

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          kicker="Experience & leadership"
          title={
            <>
              The <span className="text-gradient">journey</span> so far
            </>
          }
        />
        <ol className="relative ml-4 sm:ml-6">
          <motion.span
            aria-hidden
            className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-lav via-peach/60 to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {timeline.map((t, i) => {
            const Icon = ICONS[t.kind];
            return (
              <li key={t.title} className="relative pb-10 pl-10 last:pb-0 sm:pl-14">
                <span className="absolute -left-[18px] top-0 grid h-9 w-9 place-items-center rounded-full border border-lav/40 bg-ink text-lav shadow-[0_0_20px_rgba(185,166,255,0.35)]">
                  <Icon size={16} />
                </span>
                <Reveal delay={i * 0.06}>
                  <div className="glass glow-border group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-lg font-semibold sm:text-xl">{t.title}</h3>
                      <span className="font-mono text-xs text-peach">{t.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-lav">{t.org}</p>
                    <ul className="mt-3 space-y-1.5">
                      {t.points.map((p) => (
                        <li key={p} className="flex gap-2 text-sm leading-relaxed text-fg/75">
                          <span className="text-mint" aria-hidden>
                            ›
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    {t.href && (
                      <a
                        href={t.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-lav"
                      >
                        <span className="link-underline">See proof</span> <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
