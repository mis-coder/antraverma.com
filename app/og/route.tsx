import { ImageResponse } from "next/og";
import { metaData } from "app/lib/config";

export const runtime = "nodejs";

const GROUND = "#f1f0ee";
const CARD = "#ffffff";
const INK = "#16161a";
const MUTED = "#6e6e73";
const CORAL = "#f2654e";

// Renders the share card in the site's own look: cream ground, white card,
// 2px ink border and the hard offset shadow. Pass ?title= and ?subtitle=
// to override; the defaults describe the site itself.
export function GET(request: Request): ImageResponse {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || metaData.title).slice(0, 90);
  const subtitle = (searchParams.get("subtitle") || metaData.description).slice(
    0,
    140,
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: GROUND,
          // Asymmetric so the hard shadow below the card has room to read.
          padding: "60px 72px 84px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            background: CARD,
            border: `4px solid ${INK}`,
            borderRadius: 28,
            boxShadow: `0 10px 0 ${INK}`,
            padding: 56,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: MUTED,
              fontWeight: 600,
            }}
          >
            {metaData.baseUrl.replace(/^https?:\/\/(www\.)?/, "")}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                display: "flex",
                fontSize: 68,
                lineHeight: 1.1,
                fontWeight: 700,
                color: INK,
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 30,
                lineHeight: 1.35,
                color: MUTED,
              }}
            >
              {subtitle}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                height: 18,
                width: 120,
                background: CORAL,
                borderRadius: 999,
              }}
            />
            <div style={{ display: "flex", fontSize: 24, color: INK }}>
              {metaData.title}
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
