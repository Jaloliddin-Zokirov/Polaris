import { describe, expect, it } from "vitest";
import { newGame, type GameState } from "@/components/game/state/gameState";
import { decode } from "@/engine/codec";
import { caravanWorld } from "@/worlds/caravan/world";
import { journeyOf } from "./journey";

const lastScene = caravanWorld.scenes.length - 1;

// A play that reached the finale, always picking the first two actions.
function finishedGame(): GameState {
  const game = { ...newGame(0), sceneIndex: lastScene };
  for (const scene of caravanWorld.scenes) {
    if (scene.type !== "triad") continue;
    game.picks[scene.id] = { first: scene.options[0].id, second: scene.options[1].id };
  }
  for (const scene of caravanWorld.scenes) {
    if (scene.type === "minigame") game.results[scene.id] = 2;
  }
  return game;
}

describe("journeyOf", () => {
  it("is new without a save and for a play that has not moved", () => {
    expect(journeyOf(caravanWorld, null)).toBe("new");
    expect(journeyOf(caravanWorld, newGame(0))).toBe("new");
  });

  it("is underway between the first scene and the finale", () => {
    expect(journeyOf(caravanWorld, { ...newGame(0), sceneIndex: 1 })).toBe("underway");
  });

  it("carries a readable result code once finished", () => {
    const [state, code] = journeyOf(caravanWorld, finishedGame()).split(":");

    expect(state).toBe("finished");
    expect(decode(code).ok).toBe(true);
  });
});
