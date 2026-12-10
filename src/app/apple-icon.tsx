import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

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
          backgroundColor: "#0A0A0B",
        }}
      >
        <svg width="120" height="48" viewBox="0 0 40 16" fill="none">
          <path d="M8 12 A12 12 0 0 1 32 12 Z" fill="#FF6A2B" />
          <line x1="1" y1="13.5" x2="39" y2="13.5" stroke="#F2F2F0" strokeWidth="1" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
