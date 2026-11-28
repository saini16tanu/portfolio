"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Mounts its children the first time they come near the viewport; pauses CSS animations while off-screen. */
export default function LazyFx({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setOn(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { rootMargin: "250px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} aria-hidden className={`${className} ${on ? "" : "fx-off"}`}>
      {seen ? children : null}
    </div>
  );
}
