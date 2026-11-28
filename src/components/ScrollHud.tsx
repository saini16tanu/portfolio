"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";

const IDS = navLinks.map((l) => l.href.slice(1));

/** Bottom-left progress pill ("02 / 06 · PROJECTS 31%") + thin section rail on the right. */
export default function ScrollHud() {
  const [state, setState] = useState({ i: -1, pct: 0 });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.scrollY + window.innerHeight * 0.5;
      let i = -1;
      IDS.forEach((id, k) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) i = k;
      });
      let pct = 0;
      if (i >= 0) {
        const el = document.getElementById(IDS[i])!;
        pct = Math.round(Math.min(Math.max((mid - el.offsetTop) / el.offsetHeight, 0), 1) * 100);
      }
      setState((s) => (s.i === i && s.pct === pct ? s : { i, pct }));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const { i, pct } = state;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <div
        aria-hidden
        className={`pointer-events-none fixed bottom-5 left-5 z-40 rounded-full border border-line bg-bg/75 px-3.5 py-1.5 font-mono text-[11px] text-muted backdrop-blur-md transition-all duration-500 ${
          i >= 0 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <span className="text-accent">{pad(i + 1)}</span> / {pad(IDS.length)} · {i >= 0 ? navLinks[i].label.toUpperCase() : ""}{" "}
        <span className="text-peach">{pct}%</span>
      </div>
      <nav aria-label="Section rail" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2.5 md:flex">
        {navLinks.map((l, k) => (
          <a key={l.href} href={l.href} aria-label={l.label} className="group flex items-center justify-end gap-2 py-0.5">
            <span className="font-mono text-[10px] text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {l.label.toLowerCase()}
            </span>
            <span
              className={`block w-[2px] rounded-full transition-all duration-300 ${
                k === i ? "h-7 bg-gradient-to-b from-accent to-peach" : "h-3.5 bg-line group-hover:bg-muted"
              }`}
            />
          </a>
        ))}
      </nav>
    </>
  );
}
