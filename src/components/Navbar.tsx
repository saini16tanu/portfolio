"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, Pause, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/portfolio";
import { setMotionPaused, useMotionPaused } from "@/lib/motion";
import { Logo } from "./icons";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const paused = useMotionPaused();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 16));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-brand" style={{ scaleX: progress }} />
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled || open ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Tanu Saini, back to top">
            <Logo size={30} />
            <span className="font-mono text-sm text-fg">tanu saini</span>
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {navLinks.map((l, i) => {
              const on = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={on ? "true" : undefined}
                    className={`font-mono text-[13px] transition-colors duration-200 ${on ? "text-accent" : "text-muted hover:text-fg"}`}
                  >
                    <span className={on ? "text-accent" : "text-muted/60"}>0{i + 1}.</span> {l.label.toLowerCase()}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMotionPaused(!paused)}
              aria-pressed={paused}
              aria-label={paused ? "Play motion" : "Pause motion"}
              title={paused ? "Play motion" : "Pause motion"}
              className="grid h-9 w-9 place-items-center rounded-[10px] border border-line text-muted transition-colors hover:border-fg hover:text-fg"
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fill hidden rounded-[10px] border border-line px-4 py-2 font-mono text-[13px] text-fg transition-colors hover:border-fg sm:inline-block"
            >
              resume ↗
            </a>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-[10px] border border-line lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-line bg-bg/95 backdrop-blur-md lg:hidden"
          >
            <ul className="mx-auto max-w-6xl px-5 py-3">
              {navLinks.map((l, i) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-mono text-sm text-fg">
                    <span className="text-accent">0{i + 1}.</span> {l.label.toLowerCase()}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className="block py-3 font-mono text-sm text-accent">
                  resume ↗
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
