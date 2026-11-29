"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStillMotion } from "@/lib/motion";

const LEAVE = [3, 4, 10, 11, 12, 19, 24, 25, 26];
const DAYS = ["m", "t", "w", "t", "f", "s", "s"];
const STEPS = LEAVE.length * 2;

/** Small calendar where leave days go pending → approved one by one. */
export default function CalendarCover() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useStillMotion();
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || still) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setP((v) => (v >= STEPS + 4 ? 0 : v + 1)), 650);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
  }, [still]);

  const phase = still ? STEPS : p;
  const status = (day: number) => {
    const j = LEAVE.indexOf(day);
    if (j < 0) return "none";
    if (phase >= j * 2 + 2) return "approved";
    if (phase === j * 2 + 1) return "pending";
    return "none";
  };
  const approved = LEAVE.filter((d) => status(d) === "approved").length;

  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center bg-[#0c0a0e]">
      <div className="-mt-3 w-[min(56%,230px)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span>dec 2026</span>
          <span>
            approved <span className="text-lav">{approved}</span>/{LEAVE.length}
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {DAYS.map((d, i) => (
            <span key={i} className="text-center font-mono text-[9px] text-muted-foreground/70">
              {d}
            </span>
          ))}
          {Array.from({ length: 28 }, (_, day) => {
            const s = status(day);
            return (
              <span
                key={day}
                className={`flex aspect-square items-center justify-center rounded-[4px] border font-mono text-[9px] transition-all duration-300 ${
                  s === "approved"
                    ? "border-lav/60 bg-lav/20 text-lav"
                    : s === "pending"
                      ? "border-dashed border-peach/80 text-peach"
                      : "border-border text-muted-foreground/60"
                }`}
              >
                {s === "approved" ? <Check size={10} strokeWidth={3} /> : s === "pending" ? "…" : day + 1}
              </span>
            );
          })}
        </div>
      </div>
      <p className="absolute bottom-3 right-4 font-mono text-xs tracking-[0.2em] text-foreground/90">LeaveDesk</p>
    </div>
  );
}
