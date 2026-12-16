import { ImageResponse } from "@vercel/og"

export const runtime = "edge"

// Matches the site's light theme tokens in styles/globals.css
const canvas = "#FAFAF9"
const ink = "#1C1917"
const muted = "#716C67"
const line = "#E7E5E4"
const accent = "#C2410C"

const clip = (value: string | null, max: number) =>
  value ? value.slice(0, max) : null

/**
 * GET /api/og                         → home card
 * GET /api/og?title=X&subtitle=Y      → case study card
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = clip(searchParams.get("title"), 60)
  const subtitle = clip(searchParams.get("subtitle"), 140)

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
            {title ? "Case study" : "Tech Lead at Winmore"}
          </div>
        </div>

        {title ? (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 92,
                lineHeight: 1,
                letterSpacing: "-3px",
                color: ink,
                display: "flex",
              }}
            >
              {title}
              <span style={{ color: accent }}>.</span>
            </div>
            {subtitle && (
              <div
                style={{
                  marginTop: 24,
                  fontSize: 32,
                  lineHeight: 1.35,
                  color: muted,
                  maxWidth: 940,
                  display: "flex",
                }}
              >
                {subtitle}
              </div>
            )}
          </div>
        ) : (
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
        )}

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
