import type { MiniGameResult } from "@/engine/types";
import type { OpeningId } from "./prices";

export type BargainPlay = {
  // Named a price before the buyer did.
  tookLead: boolean;
  // Null when the player left before asking.
  opening: OpeningId | null;
  // How many times the player held out for more instead of shaking hands (0-2).
  pushes: number;
};

// Asking for more than the lowest price. A bolder ask is one press like any other, so it is not
// worth more than a fair one.
const ASKED_MORE: Record<OpeningId, number> = { modest: 0, fair: 1, bold: 1 };

// The sale itself gives up to 2: taking the lead and asking for more than the lowest price.
// Holding out, which nobody has to do, gives 1 each time.
export function scoreBargain({ tookLead, opening, pushes }: BargainPlay): MiniGameResult {
  const askedMore = opening ? ASKED_MORE[opening] : 0;
  return (Number(tookLead) + askedMore + pushes) as MiniGameResult;
}
