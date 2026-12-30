import type { MiniGameResult } from "@/engine/types";

// The whole contract between the game and a mini-game.
export type MiniGameProps = {
  // Call once, when the player is finished or gives up (0).
  onComplete: (result: MiniGameResult) => void;
};
