import { describe, expect, it } from "vitest";
import { isEmblemDesign, paintFlag, PLAIN_EMBLEM } from "./flagDesign";
import { scoreEmblem } from "./scoreEmblem";

const nothing = { changes: 0, seconds: 0, ownName: false, hasMotto: false };

describe("scoreEmblem", () => {
  it("gives 0 for keeping the plain flag, however long it stayed open", () => {
    expect(scoreEmblem(nothing)).toBe(0);
    expect(scoreEmblem({ ...nothing, seconds: 600, changes: 2 })).toBe(0);
  });

  it("rewards trying looks and working on them", () => {
    expect(scoreEmblem({ ...nothing, changes: 3 })).toBe(1);
    expect(scoreEmblem({ ...nothing, changes: 8 })).toBe(2);
    expect(scoreEmblem({ ...nothing, changes: 3, seconds: 25 })).toBe(2);
  });

  it("rewards an own name and a motto", () => {
    expect(scoreEmblem({ ...nothing, ownName: true })).toBe(1);
    expect(scoreEmblem({ changes: 8, seconds: 40, ownName: true, hasMotto: true })).toBe(4);
  });
});

describe("paintFlag", () => {
  it("never gives the cloth and the symbol the same colour", () => {
    const painted = paintFlag(PLAIN_EMBLEM, "field", PLAIN_EMBLEM.symbolColour);
    expect(painted.field).toBe(PLAIN_EMBLEM.symbolColour);
    expect(painted.symbolColour).toBe(PLAIN_EMBLEM.field);
  });
});

describe("isEmblemDesign", () => {
  it("refuses a damaged design", () => {
    expect(isEmblemDesign(PLAIN_EMBLEM)).toBe(true);
    expect(isEmblemDesign({ ...PLAIN_EMBLEM, field: "toString" })).toBe(false);
    expect(isEmblemDesign({ ...PLAIN_EMBLEM, name: 5 })).toBe(false);
    expect(isEmblemDesign(null)).toBe(false);
  });
});
