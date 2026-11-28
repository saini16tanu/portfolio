"use client";

import { useSyncExternalStore } from "react";

/* ---------- media queries ---------- */

export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");

/* ---------- "Pause motion" toggle (persisted) ---------- */

const KEY = "ts-motion-paused";
const listeners = new Set<() => void>();
let paused: boolean | null = null;

function read() {
  if (paused === null) {
    try {
      paused = localStorage.getItem(KEY) === "1";
    } catch {
      paused = false;
    }
  }
  return paused;
}

export function setMotionPaused(value: boolean) {
  paused = value;
  try {
    localStorage.setItem(KEY, value ? "1" : "0");
  } catch {}
  document.documentElement.classList.toggle("motion-paused", value);
  listeners.forEach((l) => l());
}

export function useMotionPaused() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => false,
  );
}

/** True when animations should be still: user paused them or prefers reduced motion. */
export function useStillMotion() {
  const p = useMotionPaused();
  const r = useReducedMotion();
  return p || r;
}
