import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #b9a6ff, #ffb59e)",
          position: "relative",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 800, color: "#fff", letterSpacing: -4, marginTop: 6 }}>TS</div>
        <svg width="34" height="34" viewBox="0 0 24 24" style={{ position: "absolute", top: 20, right: 20 }}>
          <path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}
