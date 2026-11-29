"use client";

import { useEffect, useState } from "react";
import { useMounted, useStillMotion } from "@/lib/motion";

/** Types each phrase, waits, deletes it, moves to the next. */
export default function Typing({ phrases }: { phrases: string[] }) {
  const still = useStillMotion();
  const mounted = useMounted();
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!mounted) return; // start typing only after mount
    const word = phrases[i];
    let t: ReturnType<typeof setTimeout>;
    if (still) {
      t = setTimeout(() => {
        setI((v) => (v + 1) % phrases.length);
        setN(phrases[(i + 1) % phrases.length].length);
      }, 2600);
    } else if (!deleting && n < word.length) {
      t = setTimeout(() => setN(n + 1), 55);
    } else if (!deleting) {
      t = setTimeout(() => setDeleting(true), 1600);
    } else if (n > 0) {
      t = setTimeout(() => setN(n - 1), 28);
    } else {
      t = setTimeout(() => {
        setDeleting(false);
        setI((v) => (v + 1) % phrases.length);
      }, 250);
    }
    return () => clearTimeout(t);
  }, [i, n, deleting, still, phrases, mounted]);

  const text = !mounted ? "" : still ? phrases[i] : phrases[i].slice(0, n);
  return (
    <span>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden>
        {text}
        <span className="caret ml-0.5" />
      </span>
    </span>
  );
}
