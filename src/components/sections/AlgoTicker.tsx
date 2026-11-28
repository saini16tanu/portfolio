"use client";

import { useEffect, useState } from "react";

/** Shows the current step of the background graph algorithm (sent by the 3D scene). */
export default function AlgoTicker() {
  const [text, setText] = useState("bfs(0) → ready");
  useEffect(() => {
    const on = (e: Event) => setText((e as CustomEvent<string>).detail);
    window.addEventListener("algo-step", on);
    return () => window.removeEventListener("algo-step", on);
  }, []);
  return (
    <p
      aria-hidden
      className="pointer-events-none absolute bottom-6 left-5 right-5 truncate font-mono text-[11px] text-muted/80 sm:left-8"
    >
      <span className="text-accent">▸</span> {text}
    </p>
  );
}
