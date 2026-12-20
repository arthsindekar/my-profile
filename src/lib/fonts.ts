/**
 * ─── Fonts: swap them here ────────────────────────────────────────────
 * Change an import + call below and the whole site follows. Each font
 * exposes a CSS variable that globals.css maps to Tailwind's
 * `font-sans`, `font-serif` and `font-mono` utilities.
 *
 * Reference site (best guess): a tightly-tracked neo-grotesk such as
 * Neue Haas Grotesk Display, plus a bold high-contrast display italic
 * (PP Editorial New / GT Super style). Free stand-ins:
 *   sans  → Inter Tight   (alternatives: Geist, Hanken Grotesk)
 *   serif → Instrument Serif italic
 *           (heavier, closer match: Playfair_Display with
 *            weight: "600", style: "italic")
 */
import { Geist_Mono, Instrument_Serif, Inter_Tight } from "next/font/google";

export const fontSans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-family-sans",
  display: "swap",
});

export const fontSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-family-serif",
  display: "swap",
});

export const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-family-mono",
  display: "swap",
});

export const fontVariables = [fontSans, fontSerif, fontMono]
  .map((f) => f.variable)
  .join(" ");
