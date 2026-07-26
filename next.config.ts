import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content-Security-Policy. `script-src` keeps 'unsafe-inline' because
 * next-themes' anti-flash snippet and Next's hydration bootstrap are inline;
 * `style-src` keeps it because React inline `style={}` attributes and next/font
 * can't be nonced. Everything else is locked down. Dev adds 'unsafe-eval' + ws:
 * for Turbopack HMR; upgrade-insecure-requests is production-only (localhost is
 * served over http).
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com",
  // The /cv page embeds the CV PDF (stored in Vercel Blob) in an <iframe>.
  "frame-src 'self' https://*.public.blob.vercel-storage.com",
  "font-src 'self'",
  `connect-src 'self' https://*.vercel-insights.com https://va.vercel-scripts.com${isDev ? " ws:" : ""}`,
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
  // Baseline security headers, including a Content-Security-Policy (see `csp`).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
