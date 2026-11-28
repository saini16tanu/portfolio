"use client";

import { animate, useInView } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import { about, profile, stats, type Stat } from "@/data/portfolio";
import { useStillMotion } from "@/lib/motion";
import { Reveal, SectionHeading, TiltCard } from "../ui";

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const still = useStillMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    if (still) {
      el.textContent = String(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value, still]);

  return <span ref={ref}>{value}</span>;
}

function StatCard({ s, i }: { s: Stat; i: number }) {
  const body = (
    <>
      <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        <span className="text-gradient">
          {s.prefix}
          {s.value !== undefined ? <CountUp value={s.value} /> : s.display}
          {s.suffix}
        </span>
      </p>
      <p className="mt-3 font-medium text-fg">{s.label}</p>
      <p className="mt-1 text-sm text-muted">{s.sub}</p>
      {s.href && (
        <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-lav">
          <span className="link-underline">{s.linkLabel}</span>
          <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      )}
    </>
  );
  return (
    <Reveal delay={i * 0.08} className="h-full">
      <TiltCard className="h-full" max={6}>
        {s.href ? (
          <a href={s.href} target="_blank" rel="noopener noreferrer" className="block h-full rounded-3xl p-6" aria-label={`${s.label}: ${s.linkLabel}`}>
            {body}
          </a>
        ) : (
          <div className="h-full p-6">{body}</div>
        )}
      </TiltCard>
    </Reveal>
  );
}

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading kicker="About me" title={<>From C++ loops to <span className="text-gradient">AI products</span></>} />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="space-y-5 text-base leading-relaxed text-fg/80 sm:text-lg">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 font-mono text-xs text-muted sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-peach" /> {profile.location}
                </span>
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
            {stats.map((s, i) => (
              <StatCard key={s.label} s={s} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
