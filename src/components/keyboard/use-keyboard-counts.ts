"use client";

/**
 * The original template synced global key-press counts over a private realtime server.
 * This site is fully static, so the counter is simply turned off.
 */
const noop = () => {};

export function useKeyboardCounts() {
  return { counts: {} as Record<string, number>, total: 0, available: false, recordPress: noop as (skill: string) => void };
}
