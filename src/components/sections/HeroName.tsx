"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/** Huge outlined name behind the hero text; drifts with scroll. */
export default function HeroName() {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 900], [0, -140]);
  const y = useTransform(scrollY, [0, 900], [0, 120]);
  const opacity = useTransform(scrollY, [0, 700], [1, 0]);
  return (
    <motion.p
      aria-hidden
      style={{ x, y, opacity, WebkitTextStroke: "1px rgb(239 234 242 / 0.09)" }}
      className="pointer-events-none absolute left-1/2 top-[54%] -z-[1] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-sans text-[19vw] font-bold leading-none tracking-[-0.04em] text-transparent lg:text-[15vw]"
    >
      TANU SAINI
    </motion.p>
  );
}
