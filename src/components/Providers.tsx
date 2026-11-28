"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { useStillMotion } from "@/lib/motion";

export default function Providers({ children }: { children: ReactNode }) {
  const still = useStillMotion();

  useEffect(() => {
    if (still) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -80 }, autoRaf: true });
    return () => lenis.destroy();
  }, [still]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
