import { Cormorant, Onest } from "next/font/google";

// Both typefaces are drawn for Latin and Cyrillic, so Uzbek, Russian and English look alike.
// "latin-ext" carries the Uzbek letters Ğ and Ş ("latin" has Ö, Ç and the tutuq belgisi ʼ).
// Next.js downloads them at build time and serves them from our own domain.
// The CSS variables are picked up by --font-display and --font-body in src/styles/tokens.css.

// Headings: an engraved serif, like the lettering of an old star atlas.
export const displayFont = Cormorant({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Body and interface: a calm, open sans-serif.
export const bodyFont = Onest({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-onest",
  display: "swap",
});
