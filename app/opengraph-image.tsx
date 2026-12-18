import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site";

/**
 * Shared social preview image (1200×630) for every page, drawn in the site's
 * colours. Pages inherit it automatically from this root segment.
 */
export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0b1f3a",
          color: "#fbf8f2",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -160,
            fontSize: 620,
            lineHeight: 1,
            color: "rgba(251,248,242,0.05)",
          }}
        >
          §
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              border: "2px solid rgba(197,155,39,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#c59b27",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            L
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#c59b27",
            }}
          >
            {SITE.name}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 68,
            lineHeight: 1.08,
            maxWidth: 960,
          }}
        >
          <span>Finding a path</span>
          <span style={{ color: "#dfb847" }}>into corporate law,</span>
          <span>one honest step at a time.</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(251,248,242,0.15)",
            paddingTop: 28,
            fontSize: 24,
            color: "rgba(251,248,242,0.7)",
          }}
        >
          <span>By {SITE.founder}, law student and founder of Lawgically</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
