"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { about, stats, type Stat } from "@/data/portfolio";
import { useStillMotion } from "@/lib/motion";
import CodeCube from "../fx/CodeCube";
import LazyFx from "../fx/LazyFx";
import { Reveal, Section } from "../ui";

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const still = useStillMotion();
  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || still) return;
    const c = animate(0, value, { duration: 1.2, ease: "easeOut", onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    return () => c.stop();
  }, [inView, value, still]);
  return <span ref={ref}>{value}</span>;
}

function StatCell({ s }: { s: Stat }) {
  const inner = (
    <>
      <span className="block font-mono text-2xl font-medium tracking-tight text-peach sm:text-3xl">
        {s.prefix}
        <CountUp value={s.value} />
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

export default function About() {
  return (
    <Section id="about" index="01" label="about" title="About">
      <div className="grid items-center gap-10 xl:grid-cols-[1fr_250px]">
        <div className="max-w-[65ch] space-y-5 text-[17px] leading-[1.75] text-fg/80">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
        <LazyFx className="min-h-[260px] sm:min-h-[300px]">
          <CodeCube size={180} />
        </LazyFx>
      </div>
      <Reveal delay={0.15} className="mt-12">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-line bg-line md:grid-cols-4">
          {stats.map((s) => (
            <StatCell key={s.label} s={s} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
