// Finds the moments of a play that explain why an axis came out strong: the actions the player
// made time for, and the mini-game they put real effort into. Everything is worked out from the
// answers in the code, so a shared link shows the same moments.
import type { Answers, Axis } from "@/engine/types";
import type { MiniGameId, TriadScene, World } from "@/worlds/types";

// The page quotes at most this many actions for one axis.
export const MAX_QUOTED_ACTIONS = 2;

// A mini-game is mentioned from this result up (0-4). No mini-game gives that much without care or
// a voluntary extra step, and its sentence on the result page (Result.challenge in messages/) is
// written to be true for every play that reaches it.
export const NOTABLE_MINI_GAME_RESULT = 3;

// One action the player chose: the scene and the option, by the ids of the world file.
export type QuotedAction = {
  sceneId: string;
  optionId: string;
};

export type Moments = {
  // In how many decisions this axis was one of the three actions (five in a full world).
  offered: number;
  // In how many of them the player made time for it, and in how many it was the first pick.
  picked: number;
  pickedFirst: number;
  // First picks before second picks, each in the order of the journey.
  actions: QuotedAction[];
  // The mini-game of this axis, when the player clearly cared about it.
  miniGame?: MiniGameId;
};

export function findMoments(world: World, answers: Answers, axis: Axis): Moments {
  const firstPicks: QuotedAction[] = [];
  const secondPicks: QuotedAction[] = [];
  let offered = 0;

  for (const scene of world.scenes) {
    if (scene.type !== "triad") continue;

    const optionId = optionOf(scene, axis);
    if (!optionId) continue;
    offered += 1;

    const choice = answers.choices[scene.triad];
    if (choice.first === axis) firstPicks.push({ sceneId: scene.id, optionId });
    if (choice.second === axis) secondPicks.push({ sceneId: scene.id, optionId });
  }

  return {
    offered,
    picked: firstPicks.length + secondPicks.length,
    pickedFirst: firstPicks.length,
    actions: [...firstPicks, ...secondPicks].slice(0, MAX_QUOTED_ACTIONS),
    miniGame: notableMiniGame(world, answers, axis),
  };
}

// The id of the action that stands for this axis in a scene, if the scene offers the axis.
function optionOf(scene: TriadScene, axis: Axis): string | undefined {
  return scene.options.find((option) => option.axis === axis)?.id;
}

function notableMiniGame(world: World, answers: Answers, axis: Axis): MiniGameId | undefined {
  if (answers.miniGames[axis] < NOTABLE_MINI_GAME_RESULT) return undefined;

  for (const scene of world.scenes) {
    if (scene.type === "minigame" && scene.axis === axis) return scene.game;
  }
  return undefined;
}
