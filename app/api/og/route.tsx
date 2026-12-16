import { ImageResponse } from "@vercel/og"

export const runtime = "edge"

// Matches the site's light theme tokens in styles/globals.css
const canvas = "#FAFAF9"
const ink = "#1C1917"
const muted = "#716C67"
const line = "#E7E5E4"
const accent = "#C2410C"

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: canvas,
          padding: "72px 88px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: ink, display: "flex" }}>
            Jasif Shameem
          </div>
          <div style={{ fontSize: 22, color: muted, display: "flex" }}>
            Tech Lead at Winmore
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 68,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            color: ink,
            maxWidth: 960,
          }}
        >
          Backend tech lead building the systems behind&nbsp;
          <span style={{ color: accent }}>global logistics pricing.</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${line}`,
            paddingTop: 24,
            fontSize: 20,
            color: muted,
          }}
        >
          <span>Node.js · TypeScript · AWS · PostgreSQL</span>
          <span>jasif.me</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
