import { describe, expect, it } from "vitest";
import {
  FLAT_PROFILE_MAX_SPREAD,
  isFlat,
  MAX_AXIS_TOTAL,
  MINI_GAME_WEIGHT,
  profileSpread,
  rankAxes,
  scoreAnswers,
  strongestAxes,
  toProfile,
} from "./scoring";
import { createRandom, favouriteAnswers, listedOrderAnswers, randomAnswers } from "./simulation";
import { AXES, type Profile } from "./types";

describe("axis totals", () => {
  it("give 2 points to the first pick, 1 to the second and 0 to the action left out", () => {
    // Listed order: R is first in five scenes; every other axis is first once and second twice.
    expect(scoreAnswers(listedOrderAnswers())).toEqual({ R: 10, I: 4, A: 4, S: 4, E: 4, C: 4 });
  });

  it("count a mini-game point as 0.75 of a choice point", () => {
    const answers = listedOrderAnswers();
    answers.miniGames = { R: 0, I: 4, A: 2, S: 1, E: 0, C: 0 };

    expect(MINI_GAME_WEIGHT).toBe(0.75);
    expect(scoreAnswers(answers)).toEqual({ R: 10, I: 7, A: 5.5, S: 4.75, E: 4, C: 4 });
  });

  it("hand out 30 choice points in total, whatever the player picks", () => {
    const random = createRandom(1);
    for (let bot = 0; bot < 200; bot += 1) {
      const answers = randomAnswers(random);
      answers.miniGames = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
      const totals = scoreAnswers(answers);
      expect(AXES.reduce((sum, axis) => sum + totals[axis], 0)).toBe(30);
    }
  });

  it("stay between 0 and 13", () => {
    const random = createRandom(2);
    for (let bot = 0; bot < 1000; bot += 1) {
      const totals = scoreAnswers(randomAnswers(random));
      for (const axis of AXES) {
        expect(totals[axis]).toBeGreaterThanOrEqual(0);
        expect(totals[axis]).toBeLessThanOrEqual(13);
      }
    }
  });

  it("reach 13 for an axis that is always picked first and whose mini-game goes perfectly", () => {
    expect(scoreAnswers(favouriteAnswers("S", createRandom(3))).S).toBe(13);
    expect(MAX_AXIS_TOTAL).toBe(13);
  });
});

describe("ranking the axes", () => {
  it("goes from strongest to weakest, and ties keep the order R I A S E C", () => {
    expect(rankAxes({ R: 4, I: 9, A: 4, S: 7, E: 2, C: 4 })).toEqual([
      "I",
      "S",
      "R",
      "A",
      "C",
      "E",
    ]);
  });

  it("names the top two as the strongest", () => {
    expect(strongestAxes({ R: 4, I: 9, A: 4, S: 7, E: 2, C: 4 })).toEqual(["I", "S"]);
  });

  it("adds every axis that ties with the second", () => {
    expect(strongestAxes({ R: 7, I: 9, A: 4, S: 7, E: 2, C: 4 })).toEqual(["I", "R", "S"]);
    expect(strongestAxes({ R: 9, I: 9, A: 9, S: 1, E: 1, C: 1 })).toEqual(["R", "I", "A"]);
  });

  it("names only the clear leaders when the tie with the second is too wide to mean anything", () => {
    expect(strongestAxes({ R: 10, I: 4, A: 4, S: 4, E: 4, C: 4 })).toEqual(["R"]);
    expect(strongestAxes({ R: 9, I: 9, A: 5, S: 5, E: 5, C: 5 })).toEqual(["R", "I"]);
  });

  it("keeps a wide tie at the very top, because nothing stands above it", () => {
    expect(strongestAxes({ R: 7, I: 7, A: 7, S: 7, E: 3, C: 3 })).toEqual(["R", "I", "A", "S"]);
  });
});

describe("profile", () => {
  it("is the totals minus their mean", () => {
    const profile = toProfile({ R: 10, I: 4, A: 4, S: 4, E: 4, C: 4 }); // mean 5
    expect(profile).toEqual({ R: 5, I: -1, A: -1, S: -1, E: -1, C: -1 });
  });

  it("always sums to zero", () => {
    const random = createRandom(4);
    for (let bot = 0; bot < 200; bot += 1) {
      const profile = toProfile(scoreAnswers(randomAnswers(random)));
      expect(AXES.reduce((sum, axis) => sum + profile[axis], 0)).toBeCloseTo(0);
    }
  });

  it("keeps the shape and drops the level: doing every mini-game better changes nothing", () => {
    const relaxed = listedOrderAnswers();
    const diligent = listedOrderAnswers();
    diligent.miniGames = { R: 4, I: 4, A: 4, S: 4, E: 4, C: 4 };

    expect(toProfile(scoreAnswers(diligent))).toEqual(toProfile(scoreAnswers(relaxed)));
  });
});

describe("flat profile", () => {
  const even: Profile = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  it("is one whose strongest and weakest axis are less than 3 points apart", () => {
    expect(FLAT_PROFILE_MAX_SPREAD).toBe(3);
    expect(profileSpread({ ...even, R: 1.25, C: -1.25 })).toBe(2.5);
    expect(isFlat({ ...even, R: 1.25, C: -1.25 })).toBe(true);
    expect(isFlat({ ...even, R: 1.5, C: -1.5 })).toBe(false);
  });

  it("includes a player with no preference at all", () => {
    expect(isFlat(even)).toBe(true);
  });

  it("does not include a player with a clear favourite", () => {
    expect(isFlat(toProfile(scoreAnswers(favouriteAnswers("A", createRandom(5)))))).toBe(false);
  });
});
