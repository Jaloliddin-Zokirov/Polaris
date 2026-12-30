import type { MiniGameResult } from "@/engine/types";

export type LedgerPlay = {
  // Correct answers among the three main rows.
  correct: number;
  tookExtra: boolean;
  solvedExtra: boolean;
};

// By number of correct main rows. A single lucky guess is worth little.
const MAIN_POINTS = [0, 1, 1, 2];

// Up to 2 points for the main rows, 1 for taking the extra row and 1 for solving it.
export function scoreLedger({ correct, tookExtra, solvedExtra }: LedgerPlay): MiniGameResult {
  return (MAIN_POINTS[correct] + Number(tookExtra) + Number(solvedExtra)) as MiniGameResult;
}
