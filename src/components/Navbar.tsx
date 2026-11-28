"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { FileText, Menu, Pause, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/portfolio";
import { setMotionPaused, useMotionPaused } from "@/lib/motion";
import { LogoMark } from "./icons";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const paused = useMotionPaused();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-brand"
        style={{ scaleX: progress }}
      />
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
        <nav
          aria-label="Main"
          className={`flex w-full max-w-6xl items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4 ${
            scrolled || open ? "glass" : "border border-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 rounded-xl" aria-label="Tanu Saini, back to top">
            <LogoMark size={30} />
            <span className="font-display text-[15px] font-semibold tracking-tight">Tanu Saini</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {l.label}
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
              className="flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full border border-white/10 text-muted transition-all duration-300 hover:scale-105 hover:border-lav/50 hover:text-lav sm:px-3"
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
              <span className="hidden font-mono text-[11px] sm:inline">{paused ? "Play" : "Pause"} motion</span>
            </button>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-105 sm:inline-flex"
            >
              <FileText size={15} /> Resume
            </a>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
            transition={{ duration: 0.25 }}
            className="glass fixed inset-x-3 top-[76px] z-40 rounded-2xl p-3 lg:hidden"
          >
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base text-fg/90 transition-colors hover:bg-white/5"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 font-semibold text-ink"
                >
                  <FileText size={16} /> Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
