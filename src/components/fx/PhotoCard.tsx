"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { siCplusplus, siGit, siGodotengine, siNextdotjs, siPython, siReact, type SimpleIcon } from "simple-icons";
import { useFinePointer } from "@/lib/motion";
import Cube from "./Cube";

type Tile = { icon: SimpleIcon; left: string; top: string; size: number; depth: number; dur: number; delay: number; front: boolean };

const TILES: Tile[] = [
  { icon: siCplusplus, left: "-9%", top: "10%", size: 46, depth: 26, dur: 16, delay: 0, front: true },
  { icon: siReact, left: "84%", top: "-8%", size: 40, depth: 18, dur: 19, delay: 1.2, front: true },
  { icon: siPython, left: "92%", top: "48%", size: 44, depth: 30, dur: 17, delay: 0.6, front: true },
  { icon: siNextdotjs, left: "-12%", top: "56%", size: 38, depth: 14, dur: 21, delay: 2, front: false },
  { icon: siGit, left: "-7%", top: "80%", size: 36, depth: 22, dur: 15, delay: 0.3, front: true },
  { icon: siGodotengine, left: "84%", top: "74%", size: 42, depth: 34, dur: 18, delay: 1.6, front: true },
];

function Logo({ icon, size }: { icon: SimpleIcon; size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="#efeaf2" aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

function FloatingTile({ t, mx, my }: { t: Tile; mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring> }) {
  const x = useTransform(mx, (v) => v * t.depth);
  const y = useTransform(my, (v) => v * t.depth);
  return (
    <motion.div className={`absolute ${t.front ? "z-20" : "z-0"}`} style={{ left: t.left, top: t.top, x, y }} title={t.icon.title}>
      <div className="floaty p3d" style={{ ["--delay" as string]: `${t.delay}s`, ["--fdur" as string]: `${5 + t.delay}s` }}>
        <Cube size={t.size} duration={t.dur} delay={-t.delay * 3} faces={<Logo icon={t.icon} size={t.size} />} />
      </div>
    </motion.div>
  );
}

export default function PhotoCard({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const hover = useRef(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mx = useSpring(px, { stiffness: 60, damping: 18 });
  const my = useSpring(py, { stiffness: 60, damping: 18 });
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rotY = useSpring(tx, { stiffness: 150, damping: 18 });
  const rotX = useSpring(ty, { stiffness: 150, damping: 18 });

  // parallax follows the mouse anywhere on the page
  useEffect(() => {
    if (!fine) return;
    const move = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      px.set(Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width * 1.2))));
      py.set(Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height * 1.2))));
      tx.set(hover.current ? px.get() * 12 : 0);
      ty.set(hover.current ? -py.get() * 12 : 0);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine, px, py, tx, ty]);

  return (
    <div
      ref={ref}
      className="p3d relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[340px]"
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => {
        hover.current = false;
        tx.set(0);
        ty.set(0);
      }}
    >
      {TILES.map((t) => (
        <FloatingTile key={t.icon.slug} t={t} mx={mx} my={my} />
      ))}
      <motion.div
        className="relative z-10 h-full w-full overflow-hidden rounded-[18px] border border-accent/40 bg-surface"
        style={{
          rotateX: rotX,
          rotateY: rotY,
          backgroundImage: [
            "radial-gradient(circle at 50% 38%, rgb(140 47 85 / 0.55), transparent 62%)",
            "radial-gradient(circle at 85% 95%, rgb(185 166 255 / 0.22), transparent 55%)",
            "linear-gradient(rgb(239 234 242 / 0.05) 1px, transparent 1px)",
            "linear-gradient(90deg, rgb(239 234 242 / 0.05) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "100% 100%, 100% 100%, 26px 26px, 26px 26px",
        }}
      >
        <Image src={src} alt={alt} fill priority sizes="(min-width: 640px) 340px, 300px" className="object-contain object-bottom" />
      </motion.div>
    </div>
  );
}
