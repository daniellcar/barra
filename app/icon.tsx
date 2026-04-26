import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const runtime = "edge";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#d4ff00",
          fontFamily: "Arial Black, sans-serif",
          fontSize: 38,
          fontWeight: 900,
          letterSpacing: -2,
          borderRadius: 0,
        }}
      >
        B<span style={{ color: "#f5f3ee" }}>·</span>
      </div>
    ),
    size,
  );
}
