"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer } from "@/lib/motion";

type Mode = "default" | "link" | "view" | "text" | "hidden";

const RING: Record<Mode, number> = { default: 32, link: 52, view: 78, text: 0, hidden: 0 };

/** Glowing dot + spring-trailing ring. Grows with a ✦ on links, says "view" on project images. */
export default function Cursor() {
  const fine = useFinePointer();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });
  const [mode, setMode] = useState<Mode>("hidden");

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || !t.closest) return;
      if (t.closest("input, textarea, select, [contenteditable='true']")) setMode("text");
      else if (t.closest("[data-cursor='view']")) setMode("view");
      else if (t.closest("a, button, [role='button'], label, [data-cursor='link']")) setMode("link");
      else setMode("default");
    };
    const leave = () => setMode("hidden");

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
  const size = RING[mode];
  const hiddenDot = mode === "text" || mode === "hidden";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      {/* trailing ring */}
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className="absolute flex items-center justify-center rounded-full"
          animate={{
            width: size,
            height: size,
            x: -size / 2,
            y: -size / 2,
            opacity: size ? 1 : 0,
            backgroundColor: mode === "view" ? "rgba(185,166,255,0.92)" : mode === "link" ? "rgba(185,166,255,0.12)" : "rgba(185,166,255,0)",
            borderColor: mode === "view" ? "rgba(185,166,255,0)" : "rgba(185,166,255,0.55)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          style={{ borderWidth: 1, borderStyle: "solid", boxShadow: "0 0 24px rgba(185,166,255,0.25)" }}
        >
          <AnimatePresence mode="wait">
            {mode === "link" && (
              <motion.svg
                key="spark"
                viewBox="0 0 24 24"
                width="14"
                height="14"
                initial={{ scale: 0, rotate: -90, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                exit={{ scale: 0, rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="#ffd3c4" />
              </motion.svg>
            )}
            {mode === "view" && (
              <motion.span
                key="view"
                className="font-mono text-[11px] font-semibold tracking-wider text-ink"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
              >
                view
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      {/* dot */}
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <motion.div
          className="absolute -left-[3.5px] -top-[3.5px] h-[7px] w-[7px] rounded-full bg-lav"
          style={{ boxShadow: "0 0 10px 2px rgba(185,166,255,0.8)" }}
          animate={{ scale: hiddenDot ? 0 : mode === "view" ? 0 : 1 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </div>
  );
}
