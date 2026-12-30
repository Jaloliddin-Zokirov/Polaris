import type { World } from "@/worlds/types";
import type { GameState } from "./gameState";

// The current value of every counter: the start values plus the effects of every picked action.
export function resourceValues(world: World, picks: GameState["picks"]): Record<string, number> {
  const values: Record<string, number> = {};
  for (const resource of world.resources) values[resource.id] = resource.start;

  for (const scene of world.scenes) {
    const pick = picks[scene.id];
    if (scene.type !== "triad" || !pick) continue;

    for (const option of scene.options) {
      if (option.id !== pick.first && option.id !== pick.second) continue;
      for (const [id, change] of Object.entries(option.effects)) {
        values[id] = Math.max(0, values[id] + change);
      }
    }
  }

  return values;
}
