import type { MiniGameResult } from "@/engine/types";
import type { OpeningId } from "./prices";

export type BargainPlay = {
  // Named a price before the buyer did.
  tookLead: boolean;
  // Null when the player left before asking.
  opening: OpeningId | null;
  // Held out for more instead of taking the first answer.
  pushed: boolean;
};

const AMBITION: Record<OpeningId, number> = { modest: 0, fair: 1, bold: 2 };

// Up to 2 for the ambition of the opening, 1 for taking the lead, 1 for pushing on.
export function scoreBargain({ tookLead, opening, pushed }: BargainPlay): MiniGameResult {
  const ambition = opening ? AMBITION[opening] : 0;
  return (ambition + Number(tookLead) + Number(pushed)) as MiniGameResult;
}
