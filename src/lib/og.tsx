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

/** "TS" mark for ImageResponse (same as the favicon). */
export function TsLogo({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: "#141117",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: "Geist",
          fontWeight: 600,
          fontSize: size * 0.6,
          letterSpacing: -size * 0.035,
          lineHeight: 1,
          marginTop: -size * 0.04,
          backgroundImage: "linear-gradient(135deg, #b9a6ff, #ffb59e)",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        TS
      </div>
    </div>
  );
}
