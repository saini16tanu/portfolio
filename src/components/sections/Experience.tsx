"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/data/portfolio";
import { Section } from "../ui";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Vertical timeline: the line draws itself on scroll, items fade in from the side. */
export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <Section id="experience" index="05" label="experience" title="Experience">
      <ol ref={ref} className="relative">
        {/* track + self-drawing lavender line */}
        <span aria-hidden className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-line" />
        <motion.span
          aria-hidden
          className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px origin-top bg-gradient-to-b from-accent via-accent to-peach"
          style={{ scaleY: draw }}
        />
        {timeline.map((t, i) => (
          <li key={t.title + t.org} className="relative pb-10 pl-8 last:pb-0">
            <motion.span
              aria-hidden
              className="absolute -left-[4.5px] top-[7px] h-[10px] w-[10px] rounded-full border border-accent bg-bg"
              initial={{ scale: 0, boxShadow: "0 0 0px rgba(185,166,255,0)" }}
              whileInView={{
                scale: 1,
                backgroundColor: i === 0 ? "#b9a6ff" : "#0c0a0e",
                boxShadow: "0 0 12px rgba(185,166,255,0.55)",
              }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.5, ease: EASE }}
            />
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            >
              <p className="font-mono text-[12px] text-muted">{t.period}</p>
              <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.01em] text-fg">
                {t.title} <span className="font-normal text-muted">· {t.org}</span>
              </h3>
              {t.note && <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-fg/75">{t.note}</p>}
              {t.href && (
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="link-u mt-2 inline-block font-mono text-[12px] text-accent">
                  view PRs ↗
                </a>
              )}
            </motion.div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
