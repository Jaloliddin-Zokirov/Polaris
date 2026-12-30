// Simulated players ("bots") for the fairness tests. Used by tests only, never by the game.

import { TRIADS } from "./design";
import {
  AXES,
  type Answers,
  type Axis,
  type AxisTotals,
  type MiniGameResult,
  type TriadAnswer,
} from "./types";

// Returns a number from 0 (inclusive) to 1 (exclusive), like Math.random.
export type Random = () => number;

// A seeded random generator (mulberry32), so that a test run sees the same bots every time.
export function createRandom(seed: number): Random {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

// A bot with no preference at all: every choice and every mini-game result is equally likely.
export function randomAnswers(random: Random): Answers {
  return {
    choices: TRIADS.map((triad) => {
      const [first, second] = shuffle(triad, random);
      return { first, second };
    }),
    miniGames: randomMiniGames(random),
  };
}

// A bot that loves one axis: it picks that axis first whenever it is offered and gives its mini-game
// full effort. Everything else is random.
export function favouriteAnswers(favourite: Axis, random: Random): Answers {
  return {
    choices: TRIADS.map((triad): TriadAnswer => {
      const [first, second] = shuffle(triad, random);
      if (!triad.includes(favourite)) return { first, second };
      return { first: favourite, second: first === favourite ? second : first };
    }),
    miniGames: { ...randomMiniGames(random), [favourite]: 4 },
  };
}

// A bot that picks by position: always the action written first in the triad, then the second one.
// It skips every mini-game. Handy as a fixed, easy-to-read set of answers.
export function listedOrderAnswers(): Answers {
  return {
    choices: TRIADS.map(([first, second]) => ({ first, second })),
    miniGames: { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 },
  };
}

// The axes that share the highest total (more than one when there is a tie).
export function topAxes(totals: AxisTotals): Axis[] {
  const highest = Math.max(...AXES.map((axis) => totals[axis]));
  return AXES.filter((axis) => totals[axis] === highest);
}

function randomMiniGames(random: Random): Record<Axis, MiniGameResult> {
  const miniGames = {} as Record<Axis, MiniGameResult>;
  for (const axis of AXES) {
    miniGames[axis] = Math.floor(random() * 5) as MiniGameResult;
  }
  return miniGames;
}

// Returns a shuffled copy (Fisher-Yates).
function shuffle<Item>(items: readonly Item[], random: Random): Item[] {
  const shuffled = [...items];
  for (let last = shuffled.length - 1; last > 0; last -= 1) {
    const other = Math.floor(random() * (last + 1));
    [shuffled[last], shuffled[other]] = [shuffled[other], shuffled[last]];
  }
  return shuffled;
}
