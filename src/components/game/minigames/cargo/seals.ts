// What the seals look like. The true one is an eight-pointed star with eight dots around it.
export type SealShape = {
  points: number;
  dots: number;
  // Degrees the star is turned against its dots.
  turn: number;
};

export const TRUE_SEAL: SealShape = { points: 8, dots: 8, turn: 0 };

// One false seal per round, each a little different.
export const FALSE_SEALS: readonly SealShape[] = [
  { ...TRUE_SEAL, dots: 7 },
  { ...TRUE_SEAL, turn: 22.5 },
  { ...TRUE_SEAL, points: 7 },
];

export const SEALS_PER_ROUND = 12;
