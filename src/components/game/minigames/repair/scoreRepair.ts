import type { MiniGameResult } from "@/engine/types";

export type RepairPlay = {
  // Lever pulls on the small box.
  presses: number;
  openedFirst: boolean;
  tookSecond: boolean;
  // Presses on the lamps of the second box.
  secondPresses: number;
  openedSecond: boolean;
};

// This many pulls count as a real try, even when the box stays shut.
export const PERSISTENT_PRESSES = 3;

// The same for the second box: one press for each of its nine lamps. The second box is harder, and
// the point is for staying with it, not for being good at this kind of puzzle.
export const PERSISTENT_SECOND_PRESSES = 9;

// One point each: a real try, opening the box, taking the bigger box, and opening it or really
// trying to.
export function scoreRepair(play: RepairPlay): MiniGameResult {
  const points = [
    play.openedFirst || play.presses >= PERSISTENT_PRESSES,
    play.openedFirst,
    play.tookSecond,
    play.openedSecond || play.secondPresses >= PERSISTENT_SECOND_PRESSES,
  ].filter(Boolean).length;

  return points as MiniGameResult;
}
