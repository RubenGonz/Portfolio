"use client";

import { useEffect } from "react";

/* Self-contained styles — global-error replaces a broken root layout, so no
   app CSS (tokens, fonts) is available. Colors mirror the dark theme; system
   font stacks stand in for Space Grotesk / JetBrains Mono. */
const C = { bg: "#0b0d0d", fg: "#f9f9f9", muted: "#9ba3af", brand: "#b799ff", onAccent: "#0b0d0d" };
const displayStack = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const monoStack = "Consolas, 'Courier New', monospace";

// Catches errors that break the root layout itself — must provide its own html/body.
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, background: C.bg, color: C.fg, fontFamily: monoStack }}>
        <div style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.5rem", textAlign: "center" }}>
          {/* Dot pattern */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              backgroundImage: "radial-gradient(rgba(183,153,255,0.10) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Content */}
          <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span
              aria-hidden="true"
              style={{
                fontFamily: displayStack,
                fontWeight: 700,
                fontSize: 15,
                letterSpacing: "0.05em",
                background: C.brand,
                color: C.onAccent,
                padding: "4px 8px",
                marginBottom: "1.5rem",
              }}
            >
              RG
            </span>
            <span
              style={{
                fontFamily: displayStack,
                fontSize: "clamp(5rem,18vw,9rem)",
                lineHeight: 1,
                fontWeight: 700,
                color: C.brand,
              }}
            >
              500
            </span>
            <h1 style={{ fontFamily: displayStack, fontSize: "1.25rem", margin: "0.75rem 0 0.5rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.02em" }}>
              Something went wrong
            </h1>
            <p style={{ fontSize: "0.875rem", color: C.muted, maxWidth: "24rem", marginBottom: "2rem" }}>
              An unexpected error occurred. Try refreshing the page.
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                onClick={reset}
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: C.bg,
                  background: C.fg,
                  border: `2px solid ${C.fg}`,
                  padding: "0.625rem 1.25rem",
                  cursor: "pointer",
                  fontFamily: monoStack,
                }}
              >
                Try again
              </button>
              {/* Full page reload is intentional here: global-error replaces a
                  broken root layout, so we want a hard navigation, not a client
                  transition. next/link would keep the corrupted tree mounted. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/en"
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: C.fg,
                  textDecoration: "none",
                  border: `2px solid ${C.fg}`,
                  padding: "0.625rem 1.25rem",
                  fontFamily: monoStack,
                }}
              >
                ← Back to home
              </a>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
