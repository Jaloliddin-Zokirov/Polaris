// What the game remembers during one play. It holds scene and option ids only: axes are looked up
// at the very end (toAnswers.ts), and the counters are worked out from the picks (resources.ts).
import { TRIADS } from "@/engine/design";
import type { MiniGameResult } from "@/engine/types";

// The two actions of a decision scene, by option id.
export type Pick = {
  first: string;
  second: string;
};

export type GameState = {
  // Position in world.scenes.
  sceneIndex: number;
  // Random number that fixes the on-screen order of the actions for this play (optionOrder.ts).
  shuffle: number;
  // By scene id.
  picks: Record<string, Pick>;
  results: Record<string, MiniGameResult>;
};

// Six ways to order three actions, for each of the ten decisions.
export const SHUFFLE_COUNT = 6 ** TRIADS.length;

export function randomShuffle(): number {
  return Math.floor(Math.random() * SHUFFLE_COUNT);
}

export function newGame(shuffle: number): GameState {
  return { sceneIndex: 0, shuffle, picks: {}, results: {} };
}
