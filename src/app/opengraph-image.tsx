import { ImageResponse } from "next/og";

export const alt = "Hoizon — AI & Software Development Agency";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0B",
          color: "#F2F2F0",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg width="56" height="22" viewBox="0 0 40 16" fill="none">
            <path d="M8 12 A12 12 0 0 1 32 12 Z" fill="#FF6A2B" />
            <line x1="1" y1="13.5" x2="39" y2="13.5" stroke="#F2F2F0" strokeWidth="1" />
          </svg>
          <span style={{ fontSize: "28px", fontWeight: 500, letterSpacing: "0.03em" }}>
            Hoizon
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
          <div style={{ fontSize: "64px", fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Intelligent software and practical AI built for real operations.
          </div>
          <div style={{ fontSize: "24px", color: "#94949B" }}>
            AI-First Engineering · Custom Software · Workflow Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#717178",
          }}
        >
          <span>Serving clients worldwide</span>
          <span style={{ color: "#FF6A2B" }}>shanmukh@hoizonai.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
