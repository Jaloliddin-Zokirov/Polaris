// Holds the running play outside React, next to its copy in localStorage.
import type { World } from "@/worlds/types";
import { newGame, randomShuffle, type GameState } from "./gameState";
import { loadGame, saveGame } from "./gameStorage";

export function createGameStore(world: World) {
  // null until the browser has been asked for a saved play: the server cannot know it.
  let game: GameState | null = null;
  const listeners = new Set<() => void>();

  return {
    // Runs when the page appears, also when Next.js shows a hidden page again after a navigation,
    // so the screen always follows the save. Without storage, the play in memory is kept.
    subscribe(listener: () => void) {
      game = loadGame(world) ?? game ?? newGame(randomShuffle());
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    read: () => game,
    write(next: GameState) {
      game = next;
      saveGame(world.id, next);
      listeners.forEach((listener) => listener());
    },
  };
}
