// What an emblem is made of. The finished design is saved with the game, so the HUD can show it.

export const COLOURS = {
  indigo: {
    label: "colourIndigo",
    fill: "fill-flag-indigo",
    ink: "text-flag-indigo",
    swatch: "bg-flag-indigo",
  },
  crimson: {
    label: "colourCrimson",
    fill: "fill-flag-crimson",
    ink: "text-flag-crimson",
    swatch: "bg-flag-crimson",
  },
  saffron: {
    label: "colourSaffron",
    fill: "fill-flag-saffron",
    ink: "text-flag-saffron",
    swatch: "bg-flag-saffron",
  },
  emerald: {
    label: "colourEmerald",
    fill: "fill-flag-emerald",
    ink: "text-flag-emerald",
    swatch: "bg-flag-emerald",
  },
  ivory: {
    label: "colourIvory",
    fill: "fill-flag-ivory",
    ink: "text-flag-ivory",
    swatch: "bg-flag-ivory",
  },
  black: {
    label: "colourBlack",
    fill: "fill-flag-black",
    ink: "text-flag-black",
    swatch: "bg-flag-black",
  },
} as const;

// The drawings of the symbols and borders are in EmblemFlag.tsx.
export const SYMBOLS = {
  star: "symbolStar",
  mountain: "symbolMountain",
  waves: "symbolWaves",
  flame: "symbolFlame",
  sun: "symbolSun",
  leaf: "symbolLeaf",
} as const;

export const EDGES = {
  none: "edgeNone",
  frame: "edgeFrame",
  bands: "edgeBands",
} as const;

export type FlagColour = keyof typeof COLOURS;
export type FlagSymbol = keyof typeof SYMBOLS;
export type FlagEdge = keyof typeof EDGES;

export type EmblemDesign = {
  field: FlagColour;
  symbol: FlagSymbol;
  symbolColour: FlagColour;
  edge: FlagEdge;
  // Empty when the player kept the world's default name, so it follows the language.
  name: string;
  motto: string;
};

export const PLAIN_EMBLEM: EmblemDesign = {
  field: "indigo",
  symbol: "star",
  symbolColour: "ivory",
  edge: "none",
  name: "",
  motto: "",
};

export const NAME_LIMIT = 24;
export const MOTTO_LIMIT = 40;

// The cloth and the symbol never share a colour, or the symbol would vanish: picking the colour of
// the other one swaps the two.
export function paintFlag(
  design: EmblemDesign,
  part: "field" | "symbolColour",
  colour: FlagColour,
): EmblemDesign {
  const other = part === "field" ? "symbolColour" : "field";
  const next = { ...design, [part]: colour };
  if (next[other] === colour) next[other] = design[part];
  return next;
}

// A saved emblem can be damaged, or name a colour that no longer exists.
export function isEmblemDesign(value: unknown): value is EmblemDesign {
  if (typeof value !== "object" || value === null) return false;
  const { field, symbol, symbolColour, edge, name, motto } = value as EmblemDesign;
  return (
    Object.hasOwn(COLOURS, field) &&
    Object.hasOwn(COLOURS, symbolColour) &&
    Object.hasOwn(SYMBOLS, symbol) &&
    Object.hasOwn(EDGES, edge) &&
    typeof name === "string" &&
    typeof motto === "string"
  );
}
