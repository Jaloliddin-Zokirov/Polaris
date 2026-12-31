"use client";

import { createContext, useContext, useState, useSyncExternalStore } from "react";
import type { World } from "@/worlds/types";
import { markRevealSeen, readViewer, VISITOR, type Viewer } from "./viewer";

// The server cannot see the browser's storage, so it always renders the page for a visitor.
const visitor = () => VISITOR;

// Works out who is looking at the result. ResultGate calls this once and shares the answer.
export function useViewerStore(world: World, code: string) {
  const [store] = useState(() => createViewerStore(world, code));
  const viewer = useSyncExternalStore(store.subscribe, store.read, visitor);

  return { viewer, finishReveal: store.finishReveal };
}

const ViewerContext = createContext<Viewer>(VISITOR);

export const ViewerProvider = ViewerContext.Provider;

// For the parts of the result page that differ between the owner and a visitor.
export function useViewer(): Viewer {
  return useContext(ViewerContext);
}

function createViewerStore(world: World, code: string) {
  // null until the browser is asked. It is asked during the first render and not in an effect,
  // so a player who arrives from the game sees the reveal at once, with no flash of the result.
  let viewer: Viewer | null = null;
  const listeners = new Set<() => void>();

  return {
    // Runs when the page appears, also when Next.js shows a kept page again after a navigation.
    // By then the player may have started a new journey, and the result is no longer theirs.
    subscribe(listener: () => void) {
      const current = readViewer(world, code);
      if (viewer && viewer.isOwner !== current.isOwner) viewer = current;
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    read: () => (viewer ??= readViewer(world, code)),
    finishReveal() {
      markRevealSeen(world.id, code);
      viewer = { ...(viewer ?? VISITOR), needsReveal: false };
      listeners.forEach((listener) => listener());
    },
  };
}
