"use client";

import { useEffect, useRef } from "react";
import { useStillMotion } from "@/lib/motion";

/** Rotating double-helix "timeline path" with a glowing point for each item. */
export default function Helix({ labels }: { labels: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useStillMotion();

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    let raf = 0,
      rot = 0,
      visible = false,
      last = performance.now();
    const N = 46;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth,
        h = c.clientHeight;
      if (c.width !== w * dpr) {
        c.width = w * dpr;
        c.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2,
        r = Math.min(w * 0.16, 38),
        top = 18,
        span = h - 36;
      type P = { x: number; y: number; z: number; strand: number; i: number };
      const pts: P[] = [];
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1);
        for (let s = 0; s < 2; s++) {
          const a = t * Math.PI * 4 + rot + s * Math.PI;
          pts.push({ x: cx + Math.cos(a) * r, y: top + t * span, z: Math.sin(a), strand: s, i });
        }
      }
      // rungs
      for (let i = 0; i < N; i += 3) {
        const a = pts[i * 2],
          b = pts[i * 2 + 1];
        ctx.strokeStyle = "rgba(155,145,163,0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      pts
        .sort((p, q) => p.z - q.z)
        .forEach((p) => {
          const k = (p.z + 1) / 2;
          ctx.fillStyle = p.strand ? `rgba(140,47,85,${0.35 + k * 0.6})` : `rgba(185,166,255,${0.25 + k * 0.7})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.2 + k * 1.8, 0, Math.PI * 2);
          ctx.fill();
        });
      // glowing milestones on strand 0
      labels.forEach((label, j) => {
        const i = Math.round(((j + 0.5) / labels.length) * (N - 1));
        const p = { x: 0, y: 0, z: 0 };
        const t = i / (N - 1);
        const a = t * Math.PI * 4 + rot;
        p.x = cx + Math.cos(a) * r;
        p.y = top + t * span;
        p.z = Math.sin(a);
        const k = (p.z + 1) / 2;
        ctx.save();
        ctx.shadowColor = "#ffb59e";
        ctx.shadowBlur = 14;
        ctx.fillStyle = `rgba(255,181,158,${0.55 + k * 0.45})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5 + k * 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = `rgba(239,234,242,${0.35 + k * 0.6})`;
        ctx.font = "10px ui-monospace, monospace";
        ctx.textAlign = p.x > cx ? "left" : "right";
        ctx.fillText(label, p.x + (p.x > cx ? 9 : -9), p.y + 3);
      });
    };
    const loop = (now: number) => {
      rot += Math.min((now - last) / 1000, 0.05) * 0.5;
      last = now;
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !still;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else draw();
    });
    io.observe(c);
    draw();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [labels, still]);

  return <canvas ref={ref} className="h-full w-full" aria-hidden />;
}
