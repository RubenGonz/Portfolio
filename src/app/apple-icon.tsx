import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

// iOS home-screen icon. Kept SOLID (opaque tile + white mark) — Apple composites
// the icon opaquely and rounds the corners itself, so the transparent knockout
// used for the browser favicon (icon.svg) would render poorly here.
export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const display = readFileSync(
    join(process.cwd(), "src/config/fonts/og/space-grotesk-latin-700-normal.woff"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#8b5cf6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "SpaceGrotesk",
          fontSize: 92,
          letterSpacing: "-0.04em",
          color: "#ffffff",
        }}
      >
        RG
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "SpaceGrotesk", data: display, style: "normal", weight: 700 }],
    },
  );
}
