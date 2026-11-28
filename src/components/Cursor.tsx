"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer, useStillMotion } from "@/lib/motion";

type Mode = "arrow" | "hand" | "text" | "hidden";

function Badge({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="13" height="8" rx="2" fill="#34d399" stroke="#0a0a0b" strokeWidth="0.8" />
      <text x="6.5" y="5.9" textAnchor="middle" fontSize="5.4" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#0a0a0b">
        {"</>"}
      </text>
    </g>
  );
}

function Arrow() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" style={{ overflow: "visible" }}>
      <path
        d="M2 2 L2 19.5 L6.6 15.2 L9.8 22.3 L12.7 21 L9.6 14.1 L15.9 13.9 Z"
        fill="#fff"
        stroke="#000"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <Badge x={12} y={19} />
    </svg>
  );
}

function Hand() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" style={{ overflow: "visible" }}>
      <path
        d="M9 2.5c.9 0 1.6.7 1.6 1.6V10l.6-.1c.9 0 1.6.6 1.7 1.4l.1.2.4-.1c.9 0 1.6.6 1.7 1.4l.5-.1c.9 0 1.6.7 1.6 1.6v3.2c0 2.6-2.1 4.7-4.7 4.7h-2.2c-1.5 0-2.9-.7-3.8-1.9L3.6 15.6c-.5-.7-.4-1.6.2-2.1.6-.5 1.5-.5 2 .1l1.6 1.8V4.1c0-.9.7-1.6 1.6-1.6Z"
        fill="#fff"
        stroke="#000"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <Badge x={15} y={20} />
    </svg>
  );
}

/** Original chibi coder sticker: ponytail, round glasses, maroon blazer, tiny laptop. */
function Chibi() {
  return (
    <svg width="40" height="47" viewBox="0 0 48 56" aria-hidden>
      {/* ponytail (behind head) */}
      <path d="M32 13 C43 15 44 31 37 40 C35.5 32 34 25 30.5 19 Z" fill="#1d1a1f" />
      {/* blazer */}
      <path d="M11 52 C11 41 16.5 35 24 35 C31.5 35 37 41 37 52 Z" fill="#7a1f3d" />
      <path d="M20.6 35.4 L24 41.5 L27.4 35.4 Z" fill="#eef0f5" />
      {/* head */}
      <circle cx="24" cy="21" r="12" fill="#f2c9a8" />
      {/* hair with centre parting */}
      <path
        d="M11.8 23 C10.6 12.5 17 7.3 24 7.3 C31 7.3 37.4 12.5 36.2 23 C34.6 17.4 30.6 13.6 24.7 13.1 L24 11.4 L23.3 13.1 C17.4 13.6 13.4 17.4 11.8 23 Z"
        fill="#1d1a1f"
      />
      {/* eyes */}
      <circle cx="19.6" cy="22.9" r="1.25" fill="#2a1d18" />
      <circle cx="28.4" cy="22.9" r="1.25" fill="#2a1d18" />
      {/* round thin glasses */}
      <circle cx="19.6" cy="22.6" r="3.5" fill="none" stroke="#3a3a40" strokeWidth="0.85" />
      <circle cx="28.4" cy="22.6" r="3.5" fill="none" stroke="#3a3a40" strokeWidth="0.85" />
      <path d="M23.1 22.4 H24.9" stroke="#3a3a40" strokeWidth="0.85" />
      {/* blush + smile */}
      <ellipse cx="16.6" cy="27.2" rx="1.6" ry="0.9" fill="#ef9a9a" opacity="0.55" />
      <ellipse cx="31.4" cy="27.2" rx="1.6" ry="0.9" fill="#ef9a9a" opacity="0.55" />
      <path d="M22.4 28.1 Q24 29.7 25.6 28.1" stroke="#8a3b3b" strokeWidth="0.9" fill="none" strokeLinecap="round" />
      {/* tiny laptop (lid facing us) + hands */}
      <rect x="14" y="41.5" width="20" height="12.5" rx="1.6" fill="#d4d5db" stroke="#8f8f98" strokeWidth="0.6" />
      <circle cx="24" cy="47.7" r="1.5" fill="#34d399" />
      <circle cx="14.3" cy="44.6" r="1.9" fill="#f2c9a8" />
      <circle cx="33.7" cy="44.6" r="1.9" fill="#f2c9a8" />
    </svg>
  );
}

export default function Cursor() {
  const fine = useFinePointer();
  const still = useStillMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const cx = useSpring(x, { stiffness: 140, damping: 20, mass: 0.7 });
  const cy = useSpring(y, { stiffness: 140, damping: 20, mass: 0.7 });
  const [mode, setMode] = useState<Mode>("hidden");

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
      if (t.closest("input, textarea")) setMode("text");
      else if (t.closest("a, button, [role='button'], label, select")) setMode("hand");
      else setMode("arrow");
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
  const visible = mode === "arrow" || mode === "hand";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0 }}>
      {/* chibi sticker, trailing with a soft spring */}
      <motion.div className="absolute left-0 top-0" style={{ x: cx, y: cy }}>
        <motion.div
          key={mode === "hand" ? "happy" : "idle"}
          style={{ translateX: 20, translateY: 22, filter: "drop-shadow(0 2px 4px rgba(0,0,0,.5))" }}
          animate={mode === "hand" && !still ? { y: [0, -7, 0, -3, 0] } : { y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <Chibi />
        </motion.div>
      </motion.div>
      {/* pointer, exactly at the mouse */}
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <div style={{ transform: mode === "hand" ? "translate(-9px,-2.5px)" : "translate(-2px,-2px)" }}>
          {mode === "hand" ? <Hand /> : <Arrow />}
        </div>
      </motion.div>
    </div>
  );
}
