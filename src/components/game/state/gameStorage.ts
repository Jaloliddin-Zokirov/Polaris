// Saving and resuming through localStorage. Storage can be missing, full or blocked (private
// windows, embedded browsers): the game then works as usual, it just cannot resume after a reload.
import type { Scene, World } from "@/worlds/types";
import { isEmblemDesign } from "../minigames/emblem/flagDesign";
import { newGame, randomShuffle, SHUFFLE_COUNT, type GameState } from "./gameState";

// Raise this when the shape of GameState changes so that older saves no longer fit.
const SAVE_VERSION = 1;

export function saveKey(worldId: string): string {
  return `polaris:save:v${SAVE_VERSION}:${worldId}`;
}

export function saveGame(worldId: string, state: GameState): void {
  try {
    window.localStorage.setItem(saveKey(worldId), JSON.stringify(state));
  } catch {
    // Not saving is fine.
  }
}

// Replaces the saved play with a fresh one: "play again" on the result page. Removing the save
// would not be enough, because a game page that is still open in memory would keep the old play.
export function resetGame(worldId: string): void {
  saveGame(worldId, newGame(randomShuffle()));
}

// The saved play of this world, or null when there is none that can be continued.
export function loadGame(world: World): GameState | null {
  try {
    const text = window.localStorage.getItem(saveKey(world.id));
    if (!text) return null;

    const state: GameState = JSON.parse(text);
    return fitsWorld(world, state) ? state : null;
  } catch {
    return null;
  }
}

// A save can be damaged or belong to an older version of the world.
function fitsWorld(world: World, state: GameState): boolean {
  const { sceneIndex, shuffle, picks, results, emblem } = state;
  if (!Number.isInteger(sceneIndex) || sceneIndex < 0 || sceneIndex >= world.scenes.length) {
    return false;
  }
  if (!Number.isInteger(shuffle) || shuffle < 0 || shuffle >= SHUFFLE_COUNT) return false;

  if (emblem !== undefined && !isEmblemDesign(emblem)) return false;

  // Every scene behind the player must have left a usable answer.
  return world.scenes.slice(0, sceneIndex).every((scene: Scene) => {
    if (scene.type === "minigame") return [0, 1, 2, 3, 4].includes(results[scene.id]);
    if (scene.type !== "triad") return true;

    const pick = picks[scene.id];
    const offered = scene.options.map((option) => option.id);
    return (
      offered.includes(pick?.first) && offered.includes(pick?.second) && pick.first !== pick.second
    );
  });
}
