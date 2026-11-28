"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ComponentPropsWithoutRef, type PointerEvent, type ReactNode } from "react";
import { useFinePointer, useStillMotion } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* short fade-up on scroll */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Section with a sticky code-style label on the left (desktop) */
export function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line/70 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[230px_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-[13px] text-muted">
            <span className="text-accent">{"//"}</span> {index} · {label}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">{title}</h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/* spotlight helper: writes cursor position into --mx/--my */
export function trackSpotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Card({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" }) {
  const Tag = as;
  return (
    <Tag
      onPointerMove={trackSpotlight}
      className={`spotlight rounded-[12px] border border-line bg-surface/80 transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-accent/60 ${className}`}
    >
      {children}
    </Tag>
  );
}

export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const still = useStillMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (!fine || still || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

type BtnProps = ComponentPropsWithoutRef<"a"> & { variant?: "solid" | "outline"; external?: boolean };

export function Button({ variant = "solid", external, className = "", children, ...rest }: BtnProps) {
  const base =
    "inline-flex items-center gap-2 rounded-[10px] px-5 py-2.5 text-sm font-medium transition-colors duration-300";
  const look =
    variant === "solid"
      ? "bg-accent text-[#0a0a0b] hover:bg-[#5ee0b0]"
      : "btn-fill border border-line text-fg hover:border-fg";
  return (
    <Magnetic>
      <a
        className={`${base} ${look} ${className}`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    </Magnetic>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-line bg-bg/60 px-2 py-0.5 font-mono text-[11px] text-muted">{children}</span>
  );
}
