"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

/** Photo on a soft wine → dark gradient; on hover: gentle zoom + slight 3D tilt toward the mouse. */
export default function PhotoCard({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const s = useMotionValue(1);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const ss = useSpring(s, { stiffness: 200, damping: 22 });

  return (
    <div className="p3d mx-auto aspect-square w-full max-w-[340px]">
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          const r = ref.current?.getBoundingClientRect();
          if (!r) return;
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
          s.set(1.03);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
          s.set(1);
        }}
        style={{
          rotateX: srx,
          rotateY: sry,
          scale: ss,
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgb(140 47 85 / 0.75), rgb(60 22 42 / 0.6) 45%, #0c0a0e 80%), radial-gradient(circle at 80% 15%, rgb(185 166 255 / 0.25), transparent 50%)",
        }}
        className="relative h-full w-full overflow-hidden rounded-[18px] border border-accent/40 bg-[#0c0a0e]"
      >
        <Image src={src} alt={alt} fill priority sizes="340px" className="object-cover" />
      </motion.div>
    </div>
  );
}
