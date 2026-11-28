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

/** "<TS/>" logo block for ImageResponse; `size` is the square's side in px. */
export function LogoBox({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.19,
        background: "#141117",
        border: `${Math.max(1, size / 64)}px solid #2a2230`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "GeistMono",
        fontWeight: 600,
        fontSize: size * 0.25,
        letterSpacing: -size * 0.01,
        color: "#fff",
      }}
    >
      {"<TS"}
      <span style={{ color: "#b9a6ff" }}>/</span>
      {">"}
    </div>
  );
}

/** Favicon-style mark: bold "TS" with a lavender→peach underline. */
export function TsMark({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: "#141117",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ fontFamily: "GeistMono", fontWeight: 600, fontSize: size * 0.56, letterSpacing: -size * 0.05, color: "#fff", lineHeight: 1 }}>
        TS
      </div>
      <div
        style={{
          width: size * 0.6,
          height: size * 0.065,
          borderRadius: size,
          marginTop: size * 0.06,
          backgroundImage: "linear-gradient(90deg, #b9a6ff, #ffb59e)",
        }}
      />
    </div>
  );
}
