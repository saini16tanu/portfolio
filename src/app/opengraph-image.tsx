import { ImageResponse } from "next/og";
import { prLabel, solvedLabel } from "@/data/portfolio";
import { getMergedPRs, getSolvedTotal } from "@/lib/live";
import { TsLogo, ogFonts } from "@/lib/og";

export const alt = "Tanu Saini · Full-Stack & AI Developer · Open Source Contributor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const [solved, prs] = await Promise.all([getSolvedTotal(), getMergedPRs()]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0c0a0e",
          backgroundImage: "radial-gradient(rgba(239,234,242,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          color: "#efeaf2",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <TsLogo size={88} />
          <div style={{ fontFamily: "GeistMono", fontSize: 26, color: "#9b91a3" }}>tanusaini.online</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "GeistMono", fontSize: 28, color: "#b9a6ff" }}>{"> hello, I'm"}</div>
          <div style={{ fontSize: 112, fontWeight: 600, letterSpacing: -5, lineHeight: 1.05, marginTop: 10 }}>Tanu Saini</div>
          <div style={{ fontSize: 38, fontWeight: 400, color: "#d9d1de", marginTop: 18 }}>
            Full-Stack & AI Developer · Open Source Contributor
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "GeistMono", fontSize: 22, color: "#9b91a3" }}>
          <div style={{ width: 60, height: 3, backgroundImage: "linear-gradient(90deg, #b9a6ff, #ffb59e)" }} />
          {`${solvedLabel(solved)}+ problems solved  ·  ${prLabel(prs.count)}+ merged PRs  ·  Google BigCode Top 15K`}
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
