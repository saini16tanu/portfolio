"use client";

import { useSyncExternalStore } from "react";

/** Key sounds on/off. ON by default; the choice is saved in localStorage. */
const KEY = "ts-sound";
const listeners = new Set<() => void>();
let on: boolean | null = null;

export function isSoundOn() {
  if (on === null) {
    try {
      on = localStorage.getItem(KEY) !== "off";
    } catch {
      on = true;
    }
  }
  return on;
}

export function setSoundOn(value: boolean) {
  on = value;
  try {
    localStorage.setItem(KEY, value ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
}

export function useSoundOn() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    isSoundOn,
    () => true,
  );
}
