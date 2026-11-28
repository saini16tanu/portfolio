"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { useMotionPaused, useStillMotion } from "@/lib/motion";

export default function Providers({ children }: { children: ReactNode }) {
  const paused = useMotionPaused();
  const still = useStillMotion();

  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
  }, [paused]);

  // Smooth scroll (off when motion is paused / reduced)
  useEffect(() => {
    if (still) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -80 }, autoRaf: true });
    return () => lenis.destroy();
  }, [still]);

  return <MotionConfig reducedMotion={still ? "always" : "never"}>{children}</MotionConfig>;
}
