import { ImageResponse } from "next/og";

export const alt = "Notion CSP Test";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#fef9c3",
          color: "#111827",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 24 }}>⚠️ CSP Test</div>
        <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.1 }}>
          Notion CSP Test
        </div>
        <div style={{ fontSize: 32, marginTop: 32, color: "#374151" }}>
          frame-ancestors allowlist for embedding in Notion
        </div>
      </div>
    ),
    { ...size }
  );
}
