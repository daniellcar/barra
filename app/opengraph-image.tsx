import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";
export const alt = "BARRA — registre cada repetição";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#f5f3ee",
          fontFamily: "Arial Black, Helvetica, sans-serif",
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 8px)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            letterSpacing: 12,
            color: "#8a8a8a",
            textTransform: "uppercase",
            fontWeight: 400,
          }}
        >
          <div style={{ width: 60, height: 6, background: "#d4ff00" }} />
          Aplicação web
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 280,
            lineHeight: 0.85,
            letterSpacing: -10,
            fontWeight: 900,
            textTransform: "uppercase",
          }}
        >
          BARRA<span style={{ color: "#d4ff00" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              fontSize: 36,
              maxWidth: 700,
              lineHeight: 1.1,
              color: "#c8c8c8",
              fontWeight: 400,
              fontFamily: "Helvetica, Arial, sans-serif",
            }}
          >
            Registre cada repetição. Veja a carga subir.
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 8,
              color: "#d4ff00",
              textTransform: "uppercase",
              fontWeight: 400,
            }}
          >
            ferro · suor · dados
          </div>
        </div>
      </div>
    ),
    size,
  );
}
