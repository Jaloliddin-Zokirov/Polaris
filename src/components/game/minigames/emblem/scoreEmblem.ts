import type { MiniGameResult } from "@/engine/types";

export type EmblemPlay = {
  // How many times a colour, symbol or border was changed.
  changes: number;
  // Time spent on the designer.
  seconds: number;
  ownName: boolean;
  hasMotto: boolean;
};

export const SOME_CHANGES = 3;
export const MANY_CHANGES = 8;
export const LINGERING_SECONDS = 25;

// One point each: trying a few looks, working on it (many changes or a long while), an own name,
// a motto. Time alone earns nothing: an open tab is not effort.
export function scoreEmblem(play: EmblemPlay): MiniGameResult {
  const triedLooks = play.changes >= SOME_CHANGES;
  const points = [
    triedLooks,
    play.changes >= MANY_CHANGES || (triedLooks && play.seconds >= LINGERING_SECONDS),
    play.ownName,
    play.hasMotto,
  ].filter(Boolean).length;

  return points as MiniGameResult;
}
