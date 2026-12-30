import type { MiniGameResult } from "@/engine/types";
import type { MiniGameId, MiniGameTexts } from "@/worlds/types";
import type { EmblemDesign } from "./emblem/flagDesign";

// The whole contract between the game and a mini-game.
export type MiniGameProps<Id extends MiniGameId = MiniGameId> = {
  // The world's words for this mini-game.
  texts: Id extends keyof MiniGameTexts ? MiniGameTexts[Id] : undefined;
  // Move the keyboard focus to the title when the mini-game appears.
  takeFocus: boolean;
  // Call once, when the player is finished or gives up. Only the emblem game passes an emblem.
  onComplete: (result: MiniGameResult, emblem?: EmblemDesign) => void;
};
