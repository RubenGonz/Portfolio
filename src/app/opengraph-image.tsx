import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const runtime = "nodejs";
export const alt = "rubengonz — Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Dark-theme tokens, mirrored from globals.css (satori can't read CSS vars) */
const C = {
  bg: "#0b0d0d",
  fg: "#f9f9f9",
  muted: "#9ba3af",
  subtle: "#818c9a",
  brand: "#b799ff",
  onAccent: "#0b0d0d",
};

const asset = (p: string) => readFileSync(join(process.cwd(), "src/config/fonts/og", p));
const dataUri = (svg: Buffer) => `data:image/svg+xml;base64,${svg.toString("base64")}`;

export default async function OGImage() {
  const display = asset("space-grotesk-latin-700-normal.woff");
  const mono = asset("jetbrains-mono-latin-400-normal.woff");

  // Static projection of the hero particle wave (same grid + wave fn + camera,
  // frozen at t=1.5) — the WebGL canvas can't run in image generation.
  const waveUri = dataUri(asset("wave.svg"));
  // "RUBENGONZ" pre-rendered: RUBEN filled, GONZ stroked as vector outlines
  // (satori has no -webkit-text-stroke, so the hero's outline is baked to SVG).
  const nameUri = dataUri(asset("name.svg"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: C.bg,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "56px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Hero particle wave — full-bleed background.
            ImageResponse/satori renders raw <img>; next/image doesn't apply here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={waveUri} alt="" width={size.width} height={size.height} style={{ position: "absolute", top: 0, left: 0 }} />

        {/* Readability scrim — darkens the centre so the mark reads over the wave */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: size.width,
            height: size.height,
            background:
              "radial-gradient(ellipse 60% 52% at 50% 50%, rgba(11,13,13,0.88) 0%, rgba(11,13,13,0.55) 55%, transparent 78%)",
          }}
        />

        {/* Foreground — relative so it paints above the absolute wave, centered */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Brand mark — RG monogram (wordmark dropped to avoid repeating the name) */}
          <div
            style={{
              fontFamily: "SpaceGrotesk",
              fontSize: 26,
              color: C.onAccent,
              background: C.brand,
              padding: "4px 8px",
              marginBottom: 34,
              display: "flex",
            }}
          >
            RG
          </div>

          {/* Role label — solid accent block, like the hero */}
          <div style={{ display: "flex", marginBottom: 30 }}>
            <span
              style={{
                fontFamily: "JetBrainsMono",
                fontSize: 15,
                letterSpacing: "0.25em",
                color: C.onAccent,
                background: C.brand,
                padding: "6px 12px",
              }}
            >
              DESARROLLADOR FRONTEND
            </span>
          </div>

          {/* Brand name — RUBEN solid + GONZ outlined, baked to vector (like the hero) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={nameUri} alt="" width={648} height={90} style={{ marginBottom: 26 }} />

          {/* Full name — the person behind the brand */}
          <div
            style={{
              fontFamily: "JetBrainsMono",
              fontSize: 24,
              color: C.muted,
              display: "flex",
            }}
          >
            Rubén González Rodríguez
          </div>
        </div>

        {/* URL bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 80,
            fontFamily: "JetBrainsMono",
            fontSize: 14,
            color: C.subtle,
            letterSpacing: "0.1em",
            display: "flex",
          }}
        >
          rubengonz.com
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "SpaceGrotesk", data: display, style: "normal", weight: 700 },
        { name: "JetBrainsMono", data: mono, style: "normal", weight: 400 },
      ],
    },
  );
}
