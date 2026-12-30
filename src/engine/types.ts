// The six interest types of Holland's RIASEC model, always in this order.
export const AXES = ["R", "I", "A", "S", "E", "C"] as const;

export type Axis = (typeof AXES)[number];

// What the player did in one decision scene: three actions were offered, there was time for two.
export type TriadAnswer = {
  first: Axis;
  second: Axis;
};

// How one mini-game went, from 0 (skipped or gave up) to 4 (full effort and care).
export type MiniGameResult = 0 | 1 | 2 | 3 | 4;

// Everything the game records about one play. Nothing else is needed to rebuild the result.
export type Answers = {
  // One answer per decision scene: choices[i] answers TRIADS[i] from design.ts.
  choices: TriadAnswer[];
  // One result per axis: each axis has its own mini-game.
  miniGames: Record<Axis, MiniGameResult>;
};

// Points per axis, from 0 to 13.
export type AxisTotals = Record<Axis, number>;

// Axis totals minus their mean: positive = above the player's own average. The six values sum to 0.
export type Profile = Record<Axis, number>;
