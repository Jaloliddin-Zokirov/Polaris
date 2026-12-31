// How far this browser has got in a world, read from the saved play.
import type { GameState } from "@/components/game/state/gameState";
import { loadGame } from "@/components/game/state/gameStorage";
import { toAnswers } from "@/components/game/state/toAnswers";
import { encode } from "@/engine/codec";
import type { World } from "@/worlds/types";

// A plain string, so React can compare two readings. A finished journey carries its result code.
export type Journey = "new" | "underway" | `finished:${string}`;

export function journeyOf(world: World, game: GameState | null): Journey {
  // A play that is still on its first scene has nothing to continue ("play again" saves one).
  if (!game || game.sceneIndex === 0) return "new";
  if (world.scenes[game.sceneIndex].type !== "finale") return "underway";

  return `finished:${encode(toAnswers(world, game), world.number)}`;
}

export function readJourney(world: World): Journey {
  return journeyOf(world, loadGame(world));
}
