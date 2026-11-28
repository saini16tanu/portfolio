import { readFile } from "node:fs/promises";
import path from "node:path";

const dir = path.join(process.cwd(), "node_modules/geist/dist/fonts");

async function fontBytes() {
  "use cache";
  const files = ["geist-mono/GeistMono-SemiBold.ttf", "geist-sans/Geist-SemiBold.ttf", "geist-sans/Geist-Regular.ttf"];
  const bufs = await Promise.all(files.map((f) => readFile(path.join(dir, f))));
  return bufs.map((b) => new Uint8Array(b));
}

const toAB = (u: Uint8Array) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer;

export async function ogFonts() {
  const [mono, sans, sansReg] = (await fontBytes()).map(toAB);
  return [
    { name: "GeistMono", data: mono, weight: 600 as const, style: "normal" as const },
    { name: "Geist", data: sans, weight: 600 as const, style: "normal" as const },
    { name: "Geist", data: sansReg, weight: 400 as const, style: "normal" as const },
  ];
}

/** Slashed-zero mark for ImageResponse (same as the favicon). */
export function ZeroMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <defs>
        <linearGradient id="g" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#b9a6ff" />
          <stop offset="1" stopColor="#ffb59e" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#141117" />
      <ellipse cx="32" cy="32" rx="13.5" ry="19.5" fill="none" stroke="url(#g)" strokeWidth="7.5" />
      <line x1="22.5" y1="45.5" x2="41.5" y2="18.5" stroke="url(#g)" strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  );
}
