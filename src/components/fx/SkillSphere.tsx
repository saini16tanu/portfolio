"use client";

import { useEffect, useMemo, useRef } from "react";
import { skillGroups } from "@/data/portfolio";
import { useIsMobile, useStillMotion } from "@/lib/motion";

/** Rotating 3D sphere of skill labels; drag to spin it. */
export default function SkillSphere() {
  const words = useMemo(() => skillGroups.flatMap((g) => g.skills), []);
  const mobile = useIsMobile();
  const still = useStillMotion();
  const R = mobile ? 115 : 135;
  const box = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLSpanElement | null)[]>([]);

  // fibonacci points on a unit sphere
  const pts = useMemo(
    () =>
      words.map((_, i) => {
        const y = 1 - (i / (words.length - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const t = i * Math.PI * (3 - Math.sqrt(5));
        return [Math.cos(t) * r, y, Math.sin(t) * r];
      }),
    [words],
  );

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let ax = 0.3,
      ay = 0,
      vx = 0.0015,
      vy = 0.004;
    let raf = 0,
      visible = false,
      drag: { x: number; y: number } | null = null;

    const render = () => {
      const cx = Math.cos(ax),
        sx = Math.sin(ax),
        cy = Math.cos(ay),
        sy = Math.sin(ay);
      pts.forEach(([x, y, z], i) => {
        const node = items.current[i];
        if (!node) return;
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const s = 0.62 + (z2 + 1) * 0.28;
        node.style.transform = `translate(-50%,-50%) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${s})`;
        node.style.opacity = String(0.25 + ((z2 + 1) / 2) * 0.75);
        node.style.zIndex = String(Math.round((z2 + 1) * 50));
        node.style.color = z2 > 0.55 ? "#ffb59e" : z2 > -0.2 ? "#efeaf2" : "#b9a6ff";
      });
    };
    const tick = () => {
      if (!drag) {
        vy += (0.004 - vy) * 0.02;
        vx += (0.0015 - vx) * 0.02;
      }
      ay += vy;
      ax += vx;
      render();
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !still;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
      else render();
    });
    io.observe(el);

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      vy = (e.clientX - drag.x) * 0.0025;
      vx = -(e.clientY - drag.y) * 0.0025;
      drag = { x: e.clientX, y: e.clientY };
      if (still) {
        ay += vy;
        ax += vx;
        render();
      }
    };
    const up = () => (drag = null);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    render();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [pts, R, still]);

  return (
    <div
      ref={box}
      className="relative mx-auto touch-none select-none"
      style={{ width: R * 2 + 70, height: R * 2 + 40 }}
      aria-label="3D sphere of skills, drag to rotate"
      role="img"
    >
      <div
        className="absolute inset-[12%] rounded-full"
        style={{ background: "radial-gradient(circle at 40% 35%, rgb(140 47 85 / 0.22), transparent 65%)" }}
      />
      {words.map((w, i) => (
        <span
          key={w}
          ref={(n) => {
            items.current[i] = n;
          }}
          className="absolute left-1/2 top-1/2 whitespace-nowrap font-mono text-[12px] will-change-transform"
        >
          {w}
        </span>
      ))}
    </div>
  );
}
