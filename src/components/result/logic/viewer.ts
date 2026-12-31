// Who is looking at a result: the player who made it, or a visitor with a shared link. Only the
// browser can tell, from the play saved in localStorage. Without storage everyone is a visitor,
// and the page still shows the whole result.
import type { EmblemDesign } from "@/components/game/minigames/emblem/flagDesign";
import type { GameState } from "@/components/game/state/gameState";
import { loadGame } from "@/components/game/state/gameStorage";
import { toAnswers } from "@/components/game/state/toAnswers";
import { encode } from "@/engine/codec";
import type { World } from "@/worlds/types";

export type Viewer = {
  // True when this browser holds the finished play that made the code.
  isOwner: boolean;
  // True until the owner has seen the reveal of this code once.
  needsReveal: boolean;
  // The owner's flag from the emblem mini-game. It is not part of the code.
  emblem?: EmblemDesign;
};

export const VISITOR: Viewer = { isOwner: false, needsReveal: false };

// Remembers the last code whose reveal was shown, one per world.
function revealKey(worldId: string): string {
  return `polaris:revealed:v1:${worldId}`;
}

export function readViewer(world: World, code: string): Viewer {
  const game = loadGame(world);
  if (!game || !madeThisCode(world, game, code)) return VISITOR;

  return { isOwner: true, needsReveal: !hasSeenReveal(world.id, code), emblem: game.emblem };
}

export function markRevealSeen(worldId: string, code: string): void {
  try {
    window.localStorage.setItem(revealKey(worldId), code);
  } catch {
    // Not saving is fine: the reveal is shown once more after a reload.
  }
}

// True when the saved play is finished and gives exactly this code.
function madeThisCode(world: World, game: GameState, code: string): boolean {
  if (world.scenes[game.sceneIndex].type !== "finale") return false;

  try {
    return encode(toAnswers(world, game), world.number) === code;
  } catch {
    return false;
  }
}

function hasSeenReveal(worldId: string, code: string): boolean {
  try {
    return window.localStorage.getItem(revealKey(worldId)) === code;
  } catch {
    return false;
  }
}
