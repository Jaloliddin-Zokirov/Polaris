import { describe, expect, it } from "vitest";
import { assertValidAnswers, TRIADS } from "./design";
import { listedOrderAnswers } from "./simulation";
import { AXES, type MiniGameResult } from "./types";

describe("the ten decision scenes", () => {
  it("are ten", () => {
    expect(TRIADS).toHaveLength(10);
  });

  it("offer three different axes each", () => {
    for (const triad of TRIADS) {
      expect(new Set(triad).size).toBe(3);
    }
  });

  it("show every axis exactly five times", () => {
    for (const axis of AXES) {
      const appearances = TRIADS.filter((triad) => triad.includes(axis)).length;
      expect(appearances, `axis ${axis}`).toBe(5);
    }
  });

  it("let every pair of axes meet exactly twice", () => {
    for (const axis of AXES) {
      for (const other of AXES) {
        if (axis >= other) continue; // each pair once, and no axis with itself
        const meetings = TRIADS.filter(
          (triad) => triad.includes(axis) && triad.includes(other),
        ).length;
        expect(meetings, `pair ${axis}${other}`).toBe(2);
      }
    }
  });
});

describe("answers must fit the design", () => {
  it("accepts two different actions of the scene", () => {
    expect(() => assertValidAnswers(listedOrderAnswers())).not.toThrow();
  });

  it("rejects an action the scene did not offer", () => {
    const answers = listedOrderAnswers();
    answers.choices[0] = { first: "R", second: "C" }; // scene 0 offers R, I and A
    expect(() => assertValidAnswers(answers)).toThrow("does not fit triad RIA");
  });

  it("rejects the same action picked twice", () => {
    const answers = listedOrderAnswers();
    answers.choices[0] = { first: "R", second: "R" };
    expect(() => assertValidAnswers(answers)).toThrow("does not fit triad RIA");
  });

  it("rejects a missing scene", () => {
    const answers = listedOrderAnswers();
    answers.choices.pop();
    expect(() => assertValidAnswers(answers)).toThrow("Expected 10 choices, got 9");
  });

  it("rejects a mini-game result outside 0-4", () => {
    const answers = listedOrderAnswers();
    answers.miniGames.S = 5 as MiniGameResult;
    expect(() => assertValidAnswers(answers)).toThrow("Mini-game result for S");
  });
});
