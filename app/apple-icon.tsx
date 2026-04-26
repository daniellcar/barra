import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export const runtime = "edge";

export default function AppleIcon() {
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
          background: "#0a0a0a",
          color: "#f5f3ee",
          fontFamily: "Arial Black, sans-serif",
          fontWeight: 900,
          letterSpacing: -3,
        }}
      >
        <div style={{ fontSize: 64, lineHeight: 1, display: "flex" }}>
          BARRA<span style={{ color: "#d4ff00" }}>.</span>
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 14,
            color: "#8a8a8a",
            letterSpacing: 6,
            textTransform: "uppercase",
            fontWeight: 400,
            fontFamily: "Helvetica, Arial, sans-serif",
          }}
        >
          ferro · suor · dados
        </div>
      </div>
    ),
    size,
  );
}
