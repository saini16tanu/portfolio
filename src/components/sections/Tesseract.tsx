"use client";

import { useEffect, useRef } from "react";
import { useStillMotion } from "@/lib/motion";

/* 16 vertices of a 4D hypercube and the 32 edges between vertices that differ in one coordinate */
const V: number[][] = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map((b) => ((i >> b) & 1 ? 1 : -1)));
const E: [number, number][] = [];
for (let i = 0; i < 16; i++) for (let b = 0; b < 4; b++) if (i < (i ^ (1 << b))) E.push([i, i ^ (1 << b)]);

/** Slowly rotating wireframe tesseract on a 2D canvas. Pauses off-screen. */
export default function Tesseract() {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useStillMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let visible = false;
    let t = 0.6;
    let last = performance.now();

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const s = Math.min(w, h) * 0.2;
      const a = t * 0.5;
      const b = t * 0.33;
      const pts = V.map(([x, y, z, wv]) => {
        // rotate in XW and ZW planes, then a little in XY
        let x1 = x * Math.cos(a) - wv * Math.sin(a);
        const w1 = x * Math.sin(a) + wv * Math.cos(a);
        const z1 = z * Math.cos(b) - w1 * Math.sin(b);
        const w2 = z * Math.sin(b) + w1 * Math.cos(b);
        const y1 = y * Math.cos(0.35) - x1 * Math.sin(0.35);
        x1 = y * Math.sin(0.35) + x1 * Math.cos(0.35);
        const k4 = 2.4 / (3 - w2); // 4D → 3D
        const X = x1 * k4,
          Y = y1 * k4,
          Z = z1 * k4;
        const k3 = 3.2 / (4.2 - Z); // 3D → 2D
        return [w / 2 + X * k3 * s, h / 2 + Y * k3 * s, w2];
      });
      ctx.lineWidth = 1;
      for (const [i, j] of E) {
        const depth = (pts[i][2] + pts[j][2] + 2) / 4;
        ctx.strokeStyle = `rgba(239,234,242,${0.18 + depth * 0.5})`;
        ctx.beginPath();
        ctx.moveTo(pts[i][0], pts[i][1]);
        ctx.lineTo(pts[j][0], pts[j][1]);
        ctx.stroke();
      }
      ctx.fillStyle = "#b9a6ff";
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p[0], p[1], 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      t += Math.min((now - last) / 1000, 0.05) * 0.5;
      last = now;
      draw();
      if (visible && !still) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      } else draw();
    });
    io.observe(canvas);
    draw();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [still]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}
