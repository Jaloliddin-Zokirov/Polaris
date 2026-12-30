import { describe, expect, it } from "vitest";
import { BUYER_OFFER, OPENINGS } from "./prices";
import { scoreBargain } from "./scoreBargain";

const nothing = { tookLead: false, opening: null, pushed: false };

describe("scoreBargain", () => {
  it("gives 0 for leaving at once, and for the most careful way through", () => {
    expect(scoreBargain(nothing)).toBe(0);
    expect(scoreBargain({ ...nothing, opening: "modest" })).toBe(0);
  });

  it("rewards leading, asking high and holding out", () => {
    expect(scoreBargain({ ...nothing, tookLead: true })).toBe(1);
    expect(scoreBargain({ ...nothing, opening: "fair" })).toBe(1);
    expect(scoreBargain({ ...nothing, opening: "bold" })).toBe(2);
    expect(scoreBargain({ tookLead: true, opening: "bold", pushed: true })).toBe(4);
  });
});

describe("prices", () => {
  it("always end in a better sale than the buyer's own opening", () => {
    for (const { ask, counter, raised } of OPENINGS) {
      expect(counter).toBeGreaterThan(BUYER_OFFER);
      expect(raised).toBeGreaterThan(counter);
      expect(ask).toBeGreaterThan(raised);
    }
  });
});
