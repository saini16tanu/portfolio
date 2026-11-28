"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { useFinePointer, useStillMotion } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- section reveal: fade + slide + slight blur ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-lav">
        <span className="text-peach">✦</span> {kicker}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
    </Reveal>
  );
}

/* ---------- magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.28 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const still = useStillMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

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

/* ---------- buttons ---------- */
type BtnProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "primary" | "ghost";
  icon?: ReactNode;
  external?: boolean;
};

export function ButtonLink({ variant = "primary", icon, external, className = "", children, ...rest }: BtnProps) {
  const base =
    "group relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[transform,box-shadow,background-color,border-color] duration-300 hover:scale-[1.04] active:scale-[0.98]";
  const styles =
    variant === "primary"
      ? "bg-brand text-ink shadow-[0_8px_30px_-8px_rgba(185,166,255,0.7)] hover:shadow-[0_10px_40px_-6px_rgba(255,181,158,0.75)]"
      : "glass text-fg hover:border-lav/50 hover:bg-white/10";
  return (
    <Magnetic>
      <a
        className={`${base} ${styles} ${className}`}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">{icon}</span>}
      </a>
    </Magnetic>
  );
}

export function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <Magnetic strength={0.35}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="glass grid h-11 w-11 place-items-center rounded-full text-fg/85 transition-all duration-300 hover:scale-110 hover:border-lav/50 hover:text-lav"
      >
        {children}
      </a>
    </Magnetic>
  );
}

/* ---------- 3D tilt card with cursor-following glow border ---------- */
export function TiltCard({
  children,
  className = "",
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const still = useStillMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = e.clientX - r.left;
        const py = e.clientY - r.top;
        el.style.setProperty("--mx", `${px}px`);
        el.style.setProperty("--my", `${py}px`);
        if (!fine || still) return;
        ry.set((px / r.width - 0.5) * max * 2);
        rx.set(-(py / r.height - 0.5) * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className={`glass glow-border group rounded-3xl transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px_rgba(185,166,255,0.45)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-fg/80 ${className}`}
    >
      {children}
    </span>
  );
}
