"use client";

import { useState, useSyncExternalStore } from "react";
import type { World } from "@/worlds/types";
import { gameReducer, type GameAction } from "./gameReducer";
import { createGameStore } from "./gameStore";

// On the server and during hydration there is no saved play to show.
const noGame = () => null;

// The state of the running play, saved after every action.
export function useGame(world: World) {
  const [store] = useState(() => createGameStore(world));
  const game = useSyncExternalStore(store.subscribe, store.read, noGame);
  // Becomes true with the first action. Until then the page must not move the keyboard focus.
  const [hasMoved, setHasMoved] = useState(false);

  function send(action: GameAction) {
    if (!game) return;
    store.write(gameReducer(world, game, action));
    setHasMoved(true);
  }

  return { game, send, hasMoved };
}
