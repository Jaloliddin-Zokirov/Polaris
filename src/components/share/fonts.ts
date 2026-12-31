import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The two typefaces of the site as files, for ImageResponse (next/font does not hand out its
// files, and ImageResponse cannot read woff2). Each subset is a font of its own; a letter that one
// lacks is taken from the next: "latin-ext" has Ğ and Ş, "latin" has Ö, Ç and the tutuq belgisi.
const SUBSETS = ["latin", "latin-ext", "cyrillic"];

type Weight = 400 | 600;

async function loadSubsets(family: "onest" | "cormorant", weight: Weight) {
  return Promise.all(
    SUBSETS.map(async (subset) => ({
      name: `${family}-${subset}`,
      weight,
      style: "normal" as const,
      data: await readFile(
        join(
          process.cwd(),
          `node_modules/@fontsource/${family}/files/${family}-${subset}-${weight}-normal.woff`,
        ),
      ),
    })),
  );
}

function fontFamily(family: string): string {
  return SUBSETS.map((subset) => `${family}-${subset}`).join(", ");
}

export const BODY_FONT = fontFamily("onest");
export const DISPLAY_FONT = fontFamily("cormorant");

export async function loadShareFonts() {
  const fonts = await Promise.all([
    loadSubsets("onest", 400),
    loadSubsets("onest", 600),
    loadSubsets("cormorant", 600),
  ]);
  return fonts.flat();
}
