// Turns a finished play into the Answers that the engine encodes. This is the one place where the
// picked actions meet their axes.
import { TRIADS } from "@/engine/design";
import {
  AXES,
  type Answers,
  type Axis,
  type MiniGameResult,
  type TriadAnswer,
} from "@/engine/types";
import type { TriadScene, World } from "@/worlds/types";
import type { GameState } from "./gameState";

export function toAnswers(world: World, state: GameState): Answers {
  return {
    choices: TRIADS.map((_, triad) => choiceFor(world, state, triad)),
    miniGames: miniGameResults(world, state),
  };
}

function choiceFor(world: World, state: GameState, triad: number): TriadAnswer {
  const scene = world.scenes.find(
    (candidate): candidate is TriadScene => candidate.type === "triad" && candidate.triad === triad,
  );

  if (!scene) {
    // Only a draft world may skip a decision. It is filled with the first two axes of the triad.
    if (!world.isDraft) throw new Error(`World ${world.id} does not ask triad ${triad}.`);
    return { first: TRIADS[triad][0], second: TRIADS[triad][1] };
  }

  const pick = state.picks[scene.id];
  const axisOf = (optionId: string | undefined): Axis => {
    const option = scene.options.find((candidate) => candidate.id === optionId);
    if (!option) throw new Error(`Scene ${scene.id} has no answer yet.`);
    return option.axis;
  };

  return { first: axisOf(pick?.first), second: axisOf(pick?.second) };
}

// An axis without a mini-game (only in a draft world) counts as 0.
function miniGameResults(world: World, state: GameState): Record<Axis, MiniGameResult> {
  const results = {} as Record<Axis, MiniGameResult>;
  for (const axis of AXES) results[axis] = 0;

  for (const scene of world.scenes) {
    if (scene.type === "minigame") results[scene.axis] = state.results[scene.id] ?? 0;
  }
  return results;
}
