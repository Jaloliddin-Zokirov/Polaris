import { describe, expect, it } from "vitest";
import { isFlat, scoreAnswers, toProfile } from "./scoring";
import { createRandom, favouriteAnswers, listedOrderAnswers, randomAnswers } from "./simulation";
import { AXES, type Axis, type AxisTotals } from "./types";

const RANDOM_BOTS = 10_000;
// A random bot expects 1 point per scene an axis appears in (5 scenes) plus 2 * 0.75 from its mini-game.
const EXPECTED_MEAN_TOTAL = 6.5;
// With 10,000 bots an honest mean lands within about 0.02 of the expected value; 0.1 leaves room.
const MEAN_TOLERANCE = 0.1;

// The axes that share the highest total (more than one when there is a tie).
function topAxes(totals: AxisTotals): Axis[] {
  const highest = Math.max(...AXES.map((axis) => totals[axis]));
  return AXES.filter((axis) => totals[axis] === highest);
}

describe.each(AXES)("a bot that always prefers %s", (favourite) => {
  it("ends with that axis alone on top", () => {
    const random = createRandom(100);
    for (let bot = 0; bot < 500; bot += 1) {
      const totals = scoreAnswers(favouriteAnswers(favourite, random));
      expect(topAxes(totals)).toEqual([favourite]);
    }
  });

  it("is on top from its choices alone, when every mini-game went the same", () => {
    const random = createRandom(200);
    for (let bot = 0; bot < 500; bot += 1) {
      const answers = favouriteAnswers(favourite, random);
      answers.miniGames = { R: 2, I: 2, A: 2, S: 2, E: 2, C: 2 };
      expect(topAxes(scoreAnswers(answers))).toEqual([favourite]);
    }
  });
});

describe(`${RANDOM_BOTS} bots that pick at random`, () => {
  const random = createRandom(300);
  const allTotals = Array.from({ length: RANDOM_BOTS }, () => scoreAnswers(randomAnswers(random)));

  it("give every axis the same mean total: no axis is easier to score on", () => {
    for (const axis of AXES) {
      const mean = allTotals.reduce((sum, totals) => sum + totals[axis], 0) / RANDOM_BOTS;
      expect(Math.abs(mean - EXPECTED_MEAN_TOTAL), `axis ${axis}`).toBeLessThan(MEAN_TOLERANCE);
    }
  });

  it("put every axis on top about equally often", () => {
    const winShares = AXES.map(
      (axis) => allTotals.filter((totals) => topAxes(totals).includes(axis)).length / RANDOM_BOTS,
    );
    expect(Math.max(...winShares) - Math.min(...winShares)).toBeLessThan(0.03);
  });

  it("rarely look balanced by accident: about 1 in 20 gets a flat profile", () => {
    const flatShare = allTotals.filter((totals) => isFlat(toProfile(totals))).length / RANDOM_BOTS;
    expect(flatShare).toBeGreaterThan(0.02);
    expect(flatShare).toBeLessThan(0.08);
  });
});

describe("a bot that picks by position on the screen", () => {
  it("would always get R if actions were shown in triad order, so worlds must shuffle them", () => {
    expect(topAxes(scoreAnswers(listedOrderAnswers()))).toEqual(["R"]);
  });
});
