"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useFinePointer, useStillMotion } from "@/lib/motion";

type Mode = "arrow" | "link" | "text" | "field" | "hidden";

const LABEL: Record<"arrow" | "link" | "text", string> = { arrow: "</>", link: "{ }", text: "|" };

/** Arrow cursor with a small mono tag badge: </> → { } on links, blinking | over text. */
export default function Cursor() {
  const fine = useFinePointer();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [mode, setMode] = useState<Mode>("hidden");
  // invert blob: only over big headings (hero name h1 + section titles h2)
  const [onHeading, setOnHeading] = useState(false);
  const bx = useSpring(x, { stiffness: 350, damping: 32, mass: 0.5 });
  const by = useSpring(y, { stiffness: 350, damping: 32, mass: 0.5 });
  const still = useStillMotion();
  const trail = useRef<HTMLDivElement>(null);

  // subtle trail of tiny twinkling stars (lavender / peach) that fade out
  useEffect(() => {
    const box = trail.current;
    if (!fine || still || !box) return;
    let last = 0;
    let lx = 0;
    let ly = 0;
    const spawn = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 45 || Math.hypot(e.clientX - lx, e.clientY - ly) < 14) return;
      last = now;
      lx = e.clientX;
      ly = e.clientY;
      const star = document.createElement("span");
      const size = 5 + Math.random() * 6;
      star.className = "trail-star";
      star.style.left = `${e.clientX + (Math.random() - 0.5) * 10}px`;
      star.style.top = `${e.clientY + (Math.random() - 0.5) * 10}px`;
      star.style.width = star.style.height = `${size}px`;
      star.style.color = Math.random() < 0.55 ? "#b9a6ff" : "#ffb59e";
      box.appendChild(star);
      if (box.childElementCount > 16) box.firstElementChild?.remove();
      setTimeout(() => star.remove(), 900);
    };
    window.addEventListener("pointermove", spawn, { passive: true });
    return () => window.removeEventListener("pointermove", spawn);
  }, [fine, still]);

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setMode((m) => (m === "hidden" ? "arrow" : m));
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      setOnHeading(Boolean(t.closest("h1, h2")));
      if (t.closest("input, textarea")) setMode("field");
      else if (t.closest("a, button, [role='button'], label, select")) setMode("link");
      else if (t.closest("p, h1, h2, h3, h4, li, td, code, figcaption")) setMode("text");
      else setMode("arrow");
    };
    const leave = () => {
      setMode("hidden");
      setOnHeading(false);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", leave);
    };
  }, [fine, x, y]);

  if (!fine) return null;
  const visible = mode !== "hidden" && mode !== "field";
  const label = LABEL[mode === "link" || mode === "text" ? mode : "arrow"];

  return (
    <>
      <div ref={trail} aria-hidden className="pointer-events-none fixed inset-0 z-[99]" />
      {/* round blob that inverts heading colours under it (like the template cursor) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[98] h-24 w-24 rounded-full bg-white mix-blend-difference"
        style={{ x: bx, y: by, translateX: "-50%", translateY: "-50%" }}
        initial={false}
        animate={{ scale: onHeading && mode !== "hidden" ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      />
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100]" style={{ x, y, opacity: visible ? 1 : 0 }}>
        <motion.svg
          width="22"
          height="26"
          viewBox="0 0 22 26"
          className="absolute -left-[2px] -top-[2px] overflow-visible"
          style={{ originX: "2px", originY: "2px" }}
          animate={{ rotate: mode === "link" ? -14 : 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
        >
          <path
            d="M2 2 L2 19.5 L6.6 15.2 L9.8 22.3 L12.7 21 L9.6 14.1 L15.9 13.9 Z"
            fill="#efeaf2"
            stroke="#0c0a0e"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </motion.svg>
        <motion.span
          layout
          transition={{ layout: { duration: 0.2, ease: "easeOut" } }}
          className={`absolute left-[13px] top-[19px] flex h-[15px] items-center whitespace-nowrap rounded-[4px] border px-[5px] font-mono text-[9.5px] font-semibold leading-none ${
            mode === "link" ? "border-peach/70 bg-[#1d1720] text-peach" : "border-lav/60 bg-[#141117] text-lav"
          }`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={label}
              className={label === "|" ? "cursor-caret" : undefined}
              initial={{ opacity: 0, y: 4, filter: "blur(2px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -4, filter: "blur(2px)" }}
              transition={{ duration: 0.16 }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </motion.span>
      </motion.div>
    </>
  );
}
