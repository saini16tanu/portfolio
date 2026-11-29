"use client";

import { useEffect, useState } from "react";
import { useMounted, useStillMotion } from "@/lib/motion";

/** "$ whoami" types once, then "→ tanu saini" appears. */
export default function WhoAmI() {
  const still = useStillMotion();
  const mounted = useMounted();
  const cmd = "whoami";
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!mounted || still || n >= cmd.length) return;
    const t = setTimeout(() => setN((v) => v + 1), n === 0 ? 500 : 90);
    return () => clearTimeout(t);
  }, [n, still, mounted]);
  // typing starts only after mount, so server and client HTML match
  const typed = !mounted ? 0 : still ? cmd.length : n;
  const done = typed >= cmd.length;
  return (
    <span className="font-code text-sm text-muted-foreground sm:text-base">
      <span className="text-lav">$</span> {cmd.slice(0, typed)}
      {!done && <span className="caret ml-0.5" />}
      {done && (
        <span className="animate-fade-in">
          {" "}
          <span className="text-peach">→</span> tanu saini
          <span className="caret ml-1" />
        </span>
      )}
    </span>
  );
}
