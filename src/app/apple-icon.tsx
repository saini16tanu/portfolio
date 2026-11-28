import { ImageResponse } from "next/og";
import { ZeroMark, ogFonts } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#141117" }}>
        <ZeroMark size={180} />
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
