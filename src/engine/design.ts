import { AXES, type Answers, type Axis } from "./types";

// Three axes that compete in one decision scene.
export type Triad = readonly [Axis, Axis, Axis];

// The ten decision scenes. In this set every pair of axes meets exactly twice and every axis appears
// five times, so no axis gets more chances to be picked than another (design.test.ts proves it).
//
// The order inside a triad is NOT a display order: R is written first in five triads, so a world must
// shuffle or balance the on-screen position of the three actions.
export const TRIADS: readonly Triad[] = [
  ["R", "I", "A"],
  ["R", "A", "S"],
  ["R", "S", "E"],
  ["R", "E", "C"],
  ["R", "C", "I"],
  ["I", "A", "E"],
  ["A", "S", "C"],
  ["S", "E", "I"],
  ["E", "C", "A"],
  ["C", "I", "S"],
];

// Throws when the answers do not fit the design. That is always a bug in the caller, never bad input
// from a player, so it is an exception and not an error value.
export function assertValidAnswers(answers: Answers): void {
  if (answers.choices.length !== TRIADS.length) {
    throw new Error(`Expected ${TRIADS.length} choices, got ${answers.choices.length}.`);
  }

  answers.choices.forEach((choice, index) => {
    const triad = TRIADS[index];
    const bothOffered = triad.includes(choice.first) && triad.includes(choice.second);
    if (!bothOffered || choice.first === choice.second) {
      throw new Error(
        `Choice ${index} (${choice.first}, ${choice.second}) does not fit triad ${triad.join("")}.`,
      );
    }
  });

  for (const axis of AXES) {
    const result = answers.miniGames[axis];
    if (!Number.isInteger(result) || result < 0 || result > 4) {
      throw new Error(`Mini-game result for ${axis} must be a whole number from 0 to 4.`);
    }
  }
}
