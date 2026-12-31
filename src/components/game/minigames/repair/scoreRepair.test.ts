import { describe, expect, it } from "vitest";
import { allLit, flip, GRID_SIDE, gridTargets, LEVERS } from "./puzzles";
import { scoreRepair } from "./scoreRepair";

const nothing = {
  presses: 0,
  openedFirst: false,
  tookSecond: false,
  secondPresses: 0,
  openedSecond: false,
};

describe("scoreRepair", () => {
  it("gives 0 for leaving without a real try", () => {
    expect(scoreRepair(nothing)).toBe(0);
    expect(scoreRepair({ ...nothing, presses: 2 })).toBe(0);
  });

  it("rewards persistence without success", () => {
    expect(scoreRepair({ ...nothing, presses: 3 })).toBe(1);
  });

  it("rewards opening, taking the second box and opening it", () => {
    const opened = { ...nothing, presses: 2, openedFirst: true };
    expect(scoreRepair(opened)).toBe(2);
    expect(scoreRepair({ ...opened, tookSecond: true })).toBe(3);
    expect(scoreRepair({ ...opened, tookSecond: true, openedSecond: true })).toBe(4);
  });

  it("rewards a real try at the second box, even when it stays shut", () => {
    const second = { ...nothing, presses: 2, openedFirst: true, tookSecond: true };
    expect(scoreRepair({ ...second, secondPresses: 8 })).toBe(3);
    expect(scoreRepair({ ...second, secondPresses: 9 })).toBe(4);
  });
});

// True when some set of presses (each control at most once) lights every lamp.
function isSolvable(size: number, controls: readonly (readonly number[])[]): boolean {
  return Array.from({ length: 2 ** controls.length }, (_, set) =>
    controls.reduce<boolean[]>(
      (lamps, targets, index) => (set & (1 << index) ? flip(lamps, targets) : lamps),
      Array<boolean>(size).fill(false),
    ),
  ).some(allLit);
}

describe("repair puzzles", () => {
  it("can both be solved", () => {
    const cells = GRID_SIDE * GRID_SIDE;
    const gridButtons = Array.from({ length: cells }, (_, index) => gridTargets(index));

    expect(isSolvable(LEVERS.length, LEVERS)).toBe(true);
    expect(isSolvable(cells, gridButtons)).toBe(true);
  });
});
