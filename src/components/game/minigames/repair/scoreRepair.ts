import type { MiniGameResult } from "@/engine/types";

export type RepairPlay = {
  // Lever pulls on the small box.
  presses: number;
  openedFirst: boolean;
  tookSecond: boolean;
  openedSecond: boolean;
};

// This many pulls count as a real try, even when the box stays shut.
export const PERSISTENT_PRESSES = 3;

// One point each: a real try, opening the box, taking the bigger box, opening it too.
export function scoreRepair(play: RepairPlay): MiniGameResult {
  const points = [
    play.openedFirst || play.presses >= PERSISTENT_PRESSES,
    play.openedFirst,
    play.tookSecond,
    play.openedSecond,
  ].filter(Boolean).length;

  return points as MiniGameResult;
}
