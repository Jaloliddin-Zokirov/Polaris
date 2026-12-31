import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { WORLDS } from "@/worlds";
import { SHARE_COLOURS, WORLD_ACCENTS } from "./palette";

function readStyles(name: string): string {
  return readFileSync(new URL(`../../styles/${name}`, import.meta.url), "utf8");
}

describe("share image colours", () => {
  it("are the colours of tokens.css", () => {
    const tokens = readStyles("tokens.css");

    for (const [name, hex] of Object.entries(SHARE_COLOURS)) {
      expect(tokens).toContain(`--color-${name}: ${hex};`);
    }
  });

  it("have the accent of every world, as in worlds.css", () => {
    const css = readStyles("worlds.css");

    for (const { theme } of WORLDS) {
      const block = css.split(`[data-world="${theme}"],`)[1]?.split("}")[0];
      for (const [name, hex] of Object.entries(WORLD_ACCENTS[theme])) {
        expect(block).toContain(`--color-${name}: ${hex};`);
      }
    }
  });
});
