// The colours of the share images and the manifest. Those cannot read CSS variables, so the values
// are repeated here. palette.test.ts fails when they differ from tokens.css or worlds.css.
export const SHARE_COLOURS = {
  night: "#080b1a",
  surface: "#111831",
  line: "#2b3661",
  star: "#f3efe4",
  "star-soft": "#c5cade",
  "star-muted": "#959dbf",
  accent: "#ead7a4",
  "accent-strong": "#f6ebc9",
};

export type Accent = { accent: string; "accent-strong": string };

// By world theme, like the data-world blocks of worlds.css.
export const WORLD_ACCENTS: Record<string, Accent> = {
  caravan: { accent: "#f2a950", "accent-strong": "#f8c57f" },
};
