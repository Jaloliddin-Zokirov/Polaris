import type { MiniGameResult } from "@/engine/types";
import { MAX_DIFFERENCE } from "./loads";

export type CargoPlay = {
  // Difference of the loads at departure, or null when the player never set off.
  difference: number | null;
  // False seals spotted (0-3).
  sealsFound: number;
};

// By number of false seals spotted. A single lucky guess is worth little.
const SEAL_POINTS = [0, 1, 1, 2];

// 2 points for exactly even loads, 1 for nearly even ones.
function balancePoints(difference: number): number {
  if (difference === 0) return 2;
  return difference <= MAX_DIFFERENCE / 2 ? 1 : 0;
}

// Up to 2 points for the balance and 2 for the seals.
export function scoreCargo({ difference, sealsFound }: CargoPlay): MiniGameResult {
  if (difference === null) return 0;
  return (balancePoints(difference) + SEAL_POINTS[sealsFound]) as MiniGameResult;
}
