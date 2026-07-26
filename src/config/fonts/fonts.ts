import { Space_Grotesk, JetBrains_Mono } from "next/font/google";

/* Display face — geometric grotesk, used uppercase for all headings/CTAs */
export const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sg",
  display: "swap",
});

/* Mono face — labels, body copy, data */
export const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jbm",
  display: "swap",
});
