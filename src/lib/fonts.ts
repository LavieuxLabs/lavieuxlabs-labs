import localFont from "next/font/local";

// Shared by both root layouts and the global 404 so every document loads the same font files.
// Roles: sans = body and cards, serif = hero and section titles, mono = numbers that are data.
export const fontSans = localFont({
  src: [
    { path: "../app/fonts/IBMPlexSans-Regular.woff", weight: "400", style: "normal" },
    { path: "../app/fonts/IBMPlexSans-SemiBold.woff", weight: "600", style: "normal" },
  ],
  variable: "--font-brand-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

// The repository contains the 72 pt display cut at medium weight; heavier headings use browser synthesis.
export const fontSerif = localFont({
  src: "../app/fonts/Newsreader72pt-Medium.ttf",
  weight: "500",
  style: "normal",
  variable: "--font-brand-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

// The local Plex Mono asset is the medium cut used for tabular data throughout the site.
export const fontMono = localFont({
  src: "../app/fonts/IBMPlexMono-Medium.woff",
  weight: "500",
  style: "normal",
  variable: "--font-brand-mono",
  display: "swap",
  fallback: ["Consolas", "monospace"],
});

export const fontVariables = `${fontSans.variable} ${fontSerif.variable} ${fontMono.variable}`;
