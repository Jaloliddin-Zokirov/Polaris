import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Guards the promise of the design system: text keeps WCAG AA contrast when someone changes a
// colour in tokens.css or adds a world to worlds.css.

const TEXT_MIN_RATIO = 4.5; // WCAG AA for normal text
const CONTROL_MIN_RATIO = 3; // WCAG AA for the edge of a control

const BACKGROUNDS = ["night", "surface", "raised"];
const TEXT_COLOURS = ["star", "star-soft", "star-muted", "accent", "accent-strong", "polar"];
const STATUS_COLOURS = ["success", "danger"];

type Colours = Record<string, string>;

function readFile(name: string): string {
  return readFileSync(new URL(name, import.meta.url), "utf8");
}

// Collects "--color-name: #rrggbb;" lines as { name: "#rrggbb" }.
function readColours(css: string): Colours {
  const matches = css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6});/g);
  return Object.fromEntries([...matches].map(([, name, hex]) => [name, hex]));
}

// Each `[data-world="id"] { ... }` block of worlds.css as { id: its colours }.
function readWorlds(css: string): Record<string, Colours> {
  const blocks = css.matchAll(/\[data-world="([a-z-]+)"\][^{]*\{([^}]*)\}/g);
  return Object.fromEntries([...blocks].map(([, id, body]) => [id, readColours(body)]));
}

// Relative luminance and contrast ratio as defined by WCAG 2.
function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(first: string, second: string): number {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

const siteColours = readColours(readFile("./tokens.css"));
const worlds = readWorlds(readFile("./worlds.css"));

// The site's own palette, then the same palette with each world's accent on top.
const palettes: [string, Colours][] = [
  ["site", siteColours],
  ...Object.entries(worlds).map(([id, colours]): [string, Colours] => [
    id,
    { ...siteColours, ...colours },
  ]),
];

describe.each(palettes)("colour contrast: %s", (_name, colours) => {
  it.each(BACKGROUNDS)("text colours are readable on %s", (background) => {
    for (const text of [...TEXT_COLOURS, ...STATUS_COLOURS]) {
      const ratio = contrast(colours[text], colours[background]);
      expect(ratio, `${text} on ${background}`).toBeGreaterThanOrEqual(TEXT_MIN_RATIO);
    }
  });

  it("text on the accent is readable, also on hover", () => {
    for (const accent of ["accent", "accent-strong"]) {
      const ratio = contrast(colours["on-accent"], colours[accent]);
      expect(ratio, `on-accent on ${accent}`).toBeGreaterThanOrEqual(TEXT_MIN_RATIO);
    }
  });

  it.each(BACKGROUNDS)("control edges and the focus ring stand out on %s", (background) => {
    for (const edge of ["line-strong", "polar"]) {
      const ratio = contrast(colours[edge], colours[background]);
      expect(ratio, `${edge} on ${background}`).toBeGreaterThanOrEqual(CONTROL_MIN_RATIO);
    }
  });
});

it("finds the Caravan world in worlds.css", () => {
  expect(Object.keys(worlds)).toContain("caravan");
});
