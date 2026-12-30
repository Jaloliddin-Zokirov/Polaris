// The state machine of a play: which action moves which kind of scene forward.
import type { MiniGameResult } from "@/engine/types";
import type { Scene, World } from "@/worlds/types";
import type { EmblemDesign } from "../minigames/emblem/flagDesign";
import { newGame, type GameState, type Pick } from "./gameState";

export type GameAction =
  | { type: "continue"; sceneId: string }
  | { type: "pick"; sceneId: string; pick: Pick }
  | { type: "completeMiniGame"; sceneId: string; result: MiniGameResult; emblem?: EmblemDesign }
  | { type: "restart"; shuffle: number };

export function gameReducer(world: World, state: GameState, action: GameAction): GameState {
  if (action.type === "restart") return newGame(action.shuffle);

  const scene: Scene = world.scenes[state.sceneIndex];
  // An action of a scene that is already over (a double click) changes nothing.
  if (action.sceneId !== scene.id) return state;

  const next = { ...state, sceneIndex: state.sceneIndex + 1 };

  switch (action.type) {
    case "continue":
      // The finale is the last scene: there is nothing to continue to.
      return scene.type === "intro" || scene.type === "place" ? next : state;
    case "pick":
      if (scene.type !== "triad") return state;
      return { ...next, picks: { ...state.picks, [scene.id]: action.pick } };
    case "completeMiniGame":
      if (scene.type !== "minigame") return state;
      return {
        ...next,
        results: { ...state.results, [scene.id]: action.result },
        ...(action.emblem && { emblem: action.emblem }),
      };
  }
}
