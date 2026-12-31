// The registry of worlds: a world exists on the site once it is listed here.
import { caravanWorld } from "./caravan/world";
import type { World } from "./types";

export const WORLDS: readonly World[] = [caravanWorld];

export function findWorld(id: string): World | undefined {
  return WORLDS.find((world) => world.id === id);
}

// A result code stores the world as its number (engine/codec.ts).
export function findWorldByNumber(number: number): World | undefined {
  return WORLDS.find((world) => world.number === number);
}
