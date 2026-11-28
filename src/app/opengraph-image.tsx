import { ImageResponse } from "next/og";

export const alt = "Tanu Saini · Full-Stack & AI Developer · Open Source Contributor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          color: "#f3effc",
          background:
            "radial-gradient(700px 420px at 90% 0%, rgba(185,166,255,0.35), transparent 70%), radial-gradient(600px 380px at 0% 100%, rgba(255,181,158,0.25), transparent 70%), #0b0912",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 26,
              background: "linear-gradient(135deg, #b9a6ff, #ffb59e)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              fontSize: 42,
              fontWeight: 800,
              color: "#fff",
              letterSpacing: -2,
            }}
          >
            TS
            <svg width="20" height="20" viewBox="0 0 24 24" style={{ position: "absolute", top: 9, right: 9 }}>
              <path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="#fff" />
            </svg>
          </div>
          <div style={{ fontSize: 28, color: "#b9a6ff", letterSpacing: 2 }}>tanusaini.online</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>Tanu Saini</div>
          <div
            style={{
              marginTop: 22,
              fontSize: 40,
              fontWeight: 600,
              backgroundImage: "linear-gradient(90deg, #b9a6ff, #ffb59e)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Full-Stack & AI Developer · Open Source Contributor
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 24 }}>
          {["5 merged PRs in stdlib-js", "175+ LeetCode", "Google BigCode Top 15K"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.06)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
