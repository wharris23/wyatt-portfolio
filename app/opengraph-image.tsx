import { ImageResponse } from "next/og";

export const alt = "Wyatt Harris — Computer Engineer & Builder";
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
          alignItems: "center",
          justifyContent: "center",
          background: "#070810",
          color: "#F5F5F7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 32, color: "#0A84FF", marginBottom: 16 }}>
          WH
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>
          Wyatt Harris
        </div>
        <div style={{ fontSize: 30, color: "#86868B", marginTop: 20 }}>
          Computer Engineer & Builder
        </div>
      </div>
    ),
    { ...size }
  );
}
