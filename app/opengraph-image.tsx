import { ImageResponse } from "next/og"

import { components } from "./_site/catalog"

// The picture a link to the site shows on X, LinkedIn, Slack and the like.
// Colors are the Denim fabric's (registry/threadcn/fabrics/denim.ts).
export const alt = "threadcn: stitched, fabric-style components for shadcn/ui"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: 40, background: "#2b4a74" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
          padding: "0 72px",
          borderRadius: 28,
          border: "4px dashed #f7b866",
          color: "#eef3fb",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -3 }}>threadcn</div>
        <div style={{ fontSize: 44, marginTop: 12 }}>shadcn/ui, stitched.</div>
        <div style={{ display: "flex", marginTop: 48 }}>
          <div style={{ padding: "14px 28px", borderRadius: 16, background: "#e1a73e", color: "#3a2a1a", fontSize: 30, fontWeight: 700 }}>
            {`${components.length} components · Base UI · Tailwind v4`}
          </div>
        </div>
      </div>
    </div>,
    size,
  )
}
