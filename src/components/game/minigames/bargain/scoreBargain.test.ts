import { describe, expect, it } from "vitest";
import { BUYER_OFFER, OPENINGS } from "./prices";
import { scoreBargain } from "./scoreBargain";

const nothing = { tookLead: false, opening: null, pushes: 0 };

describe("scoreBargain", () => {
  it("gives 0 for leaving at once, and for the most careful way through", () => {
    expect(scoreBargain(nothing)).toBe(0);
    expect(scoreBargain({ ...nothing, opening: "modest" })).toBe(0);
  });

  it("rewards leading and asking for more than the lowest price", () => {
    expect(scoreBargain({ ...nothing, tookLead: true })).toBe(1);
    expect(scoreBargain({ ...nothing, opening: "fair" })).toBe(1);
    expect(scoreBargain({ ...nothing, opening: "bold" })).toBe(1);
    expect(scoreBargain({ tookLead: true, opening: "bold", pushes: 0 })).toBe(2);
  });

  it("rewards each time the player holds out", () => {
    expect(scoreBargain({ ...nothing, opening: "modest", pushes: 1 })).toBe(1);
    expect(scoreBargain({ tookLead: true, opening: "fair", pushes: 1 })).toBe(3);
    expect(scoreBargain({ tookLead: true, opening: "fair", pushes: 2 })).toBe(4);
  });
});

describe("prices", () => {
  it("always end in a better sale than the buyer's own opening", () => {
    for (const { ask, counter, raised, final } of OPENINGS) {
      expect(counter).toBeGreaterThan(BUYER_OFFER);
      expect(raised).toBeGreaterThan(counter);
      expect(final).toBeGreaterThan(raised);
      expect(ask).toBeGreaterThanOrEqual(final);
    }
  });
});
