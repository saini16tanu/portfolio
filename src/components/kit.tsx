"use client";

import { animate, motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, type ComponentPropsWithoutRef, type PointerEvent, type ReactNode } from "react";
import { useFinePointer, useStillMotion } from "@/lib/motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* short fade-up on scroll */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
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
    <section id={id} className="scroll-mt-20 border-t border-border/70 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[230px_1fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.p
            className="font-mono text-[13px] text-muted-foreground"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <span className="text-lav">{"//"}</span> {index} · {label}
          </motion.p>
          <h2 className="mt-3 overflow-hidden pb-1 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            >
              {title}
            </motion.span>
          </h2>
          <motion.span
            aria-hidden
            className="mt-4 block h-px w-16 origin-left bg-gradient-to-r from-lav to-peach"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          />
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

/** Card that tilts toward the mouse, zooms slightly and lights its border (spotlight follows the cursor). */
export function Card({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" }) {
  const fine = useFinePointer();
  const still = useStillMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20 });
  const Tag = as === "article" ? motion.article : motion.div;
  return (
    <Tag
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      whileHover={fine && !still ? { scale: 1.015 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      onPointerMove={(e) => {
        trackSpotlight(e);
        if (!fine || still) return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className={`spotlight border-light rounded-[12px] border border-border bg-surface/80 backdrop-blur-[2px] transition-[border-color,box-shadow] duration-300 ease-out hover:border-peach/50 hover:shadow-[0_20px_60px_-30px_rgba(185,166,255,0.45)] ${className}`}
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
      ? "bg-brand text-[#0c0a0e] hover:brightness-110"
      : "btn-fill border border-border text-foreground hover:border-foreground";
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
    <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{children}</span>
  );
}

/** Number that counts up once when scrolled into view. */
export function CountUp({ value, duration = 1.4 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const still = useStillMotion();
  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || still) return;
    const c = animate(0, value, { duration, ease: "easeOut", onUpdate: (v) => (el.textContent = String(Math.round(v))) });
    return () => c.stop();
  }, [inView, value, still, duration]);
  return <span ref={ref}>{value}</span>;
}

/** Small green "live" badge (or "cached" when the last fetch used fallback values). */
export function LiveBadge({ live }: { live: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
      <span className={`relative inline-block h-1.5 w-1.5 rounded-full ${live ? "pulse-live bg-[#4ade80]" : "bg-muted-foreground"}`} />
      {live ? "live" : "cached"}
    </span>
  );
}
