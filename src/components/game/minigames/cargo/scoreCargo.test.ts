import { describe, expect, it } from "vitest";
import { difference, loadTotals, MAX_DIFFERENCE, START_PLACES, WEIGHTS } from "./loads";
import { scoreCargo } from "./scoreCargo";
import { FALSE_SEALS, TRUE_SEAL } from "./seals";

describe("scoreCargo", () => {
  it("gives 0 for leaving before setting off", () => {
    expect(scoreCargo({ difference: null, sealsFound: 0 })).toBe(0);
  });

  it("rewards exactness of the balance", () => {
    expect(scoreCargo({ difference: 0, sealsFound: 0 })).toBe(2);
    expect(scoreCargo({ difference: 2, sealsFound: 0 })).toBe(1);
    expect(scoreCargo({ difference: 3, sealsFound: 0 })).toBe(0);
  });

  it("rewards spotted seals", () => {
    expect(scoreCargo({ difference: 4, sealsFound: 1 })).toBe(1);
    expect(scoreCargo({ difference: 0, sealsFound: 3 })).toBe(4);
  });
});

describe("cargo puzzle", () => {
  it("starts too uneven to set off", () => {
    expect(difference(START_PLACES)).toBeGreaterThan(MAX_DIFFERENCE);
  });

  it("can be balanced exactly", () => {
    // 9+6, 8+7 and 5+4+3+3
    const places = [0, 1, 1, 0, 2, 2, 2, 2];
    expect(places).toHaveLength(WEIGHTS.length);
    expect(loadTotals(places)).toEqual([15, 15, 15]);
  });

  it("has false seals that all differ from the true one", () => {
    for (const seal of FALSE_SEALS) expect(seal).not.toEqual(TRUE_SEAL);
  });
});
