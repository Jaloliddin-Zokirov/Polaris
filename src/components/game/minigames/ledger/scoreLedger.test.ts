import { describe, expect, it } from "vitest";
import { EXTRA_ROW, MAIN_ROWS } from "./rows";
import { scoreLedger } from "./scoreLedger";

const nothing = { correct: 0, tookExtra: false, solvedExtra: false };

describe("scoreLedger", () => {
  it("gives 0 when nothing was solved or tried", () => {
    expect(scoreLedger(nothing)).toBe(0);
  });

  it("rewards correct main rows", () => {
    expect(scoreLedger({ ...nothing, correct: 1 })).toBe(1);
    expect(scoreLedger({ ...nothing, correct: 3 })).toBe(2);
  });

  it("rewards taking the extra row, and more for solving it", () => {
    expect(scoreLedger({ ...nothing, tookExtra: true })).toBe(1);
    expect(scoreLedger({ correct: 3, tookExtra: true, solvedExtra: true })).toBe(4);
  });
});

describe("ledger rows", () => {
  it.each([...MAIN_ROWS, EXTRA_ROW])("offer the right answer once: $next", ({ next, options }) => {
    expect(options.filter((option) => option === next)).toHaveLength(1);
  });
});
