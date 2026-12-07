import { ImageResponse } from "next/og";

// The favicon (icon.svg) at home-screen size; iOS rounds the corners itself, so the square is full-bleed.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#050507" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d="M14 20H50M34 20V44Q34 49 29 48.5L26 47.5" fill="none" stroke="#f4f2ee" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="47.5" cy="46" r="5" fill="#f5c86a" />
        </svg>
      </div>
    ),
    size,
  );
}
