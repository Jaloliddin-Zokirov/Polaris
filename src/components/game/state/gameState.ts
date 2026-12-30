// What the game remembers during one play. About the answers it holds ids only: axes are looked up
// at the very end (toAnswers.ts), and the counters are worked out from the picks (resources.ts).
import { TRIADS } from "@/engine/design";
import type { MiniGameResult } from "@/engine/types";
import type { EmblemDesign } from "../minigames/emblem/flagDesign";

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
  // The flag made in the emblem mini-game, shown in the HUD.
  emblem?: EmblemDesign;
};

// Six ways to order three actions, for each of the ten decisions.
export const SHUFFLE_COUNT = 6 ** TRIADS.length;

export function randomShuffle(): number {
  return Math.floor(Math.random() * SHUFFLE_COUNT);
}

export function newGame(shuffle: number): GameState {
  return { sceneIndex: 0, shuffle, picks: {}, results: {} };
}
