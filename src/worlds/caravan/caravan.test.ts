// Fairness of the Caravan world. Bots from the engine play it scene by scene, the same way the
// game does, so a missing decision, a scene that cannot be passed or a broken code shows up here.
// Whether the words of an action fit its axis cannot be tested: people check that by reading.
import { describe, expect, it } from "vitest";
import { gameReducer, type GameAction } from "@/components/game/state/gameReducer";
import { newGame, type GameState } from "@/components/game/state/gameState";
import { toAnswers } from "@/components/game/state/toAnswers";
import { decode, encode } from "@/engine/codec";
import { scoreAnswers } from "@/engine/scoring";
import { createRandom, favouriteAnswers, randomAnswers, topAxes } from "@/engine/simulation";
import { AXES, type Answers, type Axis } from "@/engine/types";
import { routing } from "@/i18n/routing";
import { loadStoryFile } from "../loadStory";
import type { Scene, TriadScene } from "../types";
import { caravanWorld as world } from "./world";

const RANDOM_BOTS = 10_000;
// Same numbers as in engine/simulation.test.ts: 5 scenes with 1 point on average, plus 2 * 0.75.
const EXPECTED_MEAN_TOTAL = 6.5;
const MEAN_TOLERANCE = 0.1;
// The longest action of a scene may be at most this many times the shortest, in characters.
const MAX_LENGTH_RATIO = 1.3;

const triadScenes = world.scenes.filter((scene): scene is TriadScene => scene.type === "triad");

// The action of a scene that stands for an axis.
function optionFor(scene: TriadScene, axis: Axis): string {
  const option = scene.options.find((candidate) => candidate.axis === axis);
  if (!option) throw new Error(`Scene ${scene.id} offers no action for ${axis}.`);
  return option.id;
}

// What a bot with these answers presses in a scene.
function actionFor(scene: Scene, answers: Answers): GameAction {
  switch (scene.type) {
    case "triad": {
      const { first, second } = answers.choices[scene.triad];
      const pick = { first: optionFor(scene, first), second: optionFor(scene, second) };
      return { type: "pick", sceneId: scene.id, pick };
    }
    case "minigame":
      return {
        type: "completeMiniGame",
        sceneId: scene.id,
        result: answers.miniGames[scene.axis],
      };
    default:
      return { type: "continue", sceneId: scene.id };
  }
}

// Plays the world from the first scene to the finale.
function play(answers: Answers): GameState {
  return world.scenes.reduce(
    (state, scene) => gameReducer(world, state, actionFor(scene, answers)),
    newGame(0),
  );
}

const totalsOf = (answers: Answers) => scoreAnswers(toAnswers(world, play(answers)));

describe("a full play of the caravan", () => {
  const answers = randomAnswers(createRandom(1));
  const state = play(answers);

  it("ends at the finale", () => {
    expect(world.scenes[state.sceneIndex].type).toBe("finale");
  });

  it("gives a valid code that holds exactly what was played", () => {
    const result = decode(encode(toAnswers(world, state), world.number));
    if (!result.ok) throw new Error(result.error);

    expect(result.worldNumber).toBe(world.number);
    expect(result.answers).toEqual(answers);
  });
});

describe.each(AXES)("a player who always prefers %s", (favourite) => {
  it("ends with that axis alone on top", () => {
    const random = createRandom(400);
    for (let bot = 0; bot < 500; bot += 1) {
      expect(topAxes(totalsOf(favouriteAnswers(favourite, random)))).toEqual([favourite]);
    }
  });
});

describe(`${RANDOM_BOTS} players who pick at random`, () => {
  const random = createRandom(500);
  const allTotals = Array.from({ length: RANDOM_BOTS }, () => totalsOf(randomAnswers(random)));

  it("give every axis the same mean total", () => {
    for (const axis of AXES) {
      const mean = allTotals.reduce((sum, totals) => sum + totals[axis], 0) / RANDOM_BOTS;
      expect(Math.abs(mean - EXPECTED_MEAN_TOTAL), `axis ${axis}`).toBeLessThan(MEAN_TOLERANCE);
    }
  });

  it("put every axis on top about equally often", () => {
    const winShares = AXES.map(
      (axis) => allTotals.filter((totals) => topAxes(totals).includes(axis)).length / RANDOM_BOTS,
    );
    expect(Math.max(...winShares) - Math.min(...winShares)).toBeLessThan(0.03);
  });
});

describe("the counters", () => {
  // Everything the five actions of one axis add to the counters, together.
  function rewardsOf(axis: Axis): Record<string, number> {
    const rewards: Record<string, number> = {};
    for (const resource of world.resources) rewards[resource.id] = 0;

    for (const option of triadScenes.flatMap((scene) => scene.options)) {
      if (option.axis !== axis) continue;
      for (const [id, change] of Object.entries(option.effects)) rewards[id] += change;
    }
    return rewards;
  }

  it("reward every axis the same in total, so no way of playing looks more successful", () => {
    for (const axis of AXES) expect(rewardsOf(axis), `axis ${axis}`).toEqual(rewardsOf("R"));
  });
});

describe.each(routing.locales)("the texts in %s", (locale) => {
  it("write the three actions of a scene at a similar length", async () => {
    const story = await loadStoryFile(world.id, locale);

    for (const scene of triadScenes) {
      const texts = story.scenes[scene.id].options ?? {};
      const lengths = scene.options.map((option) => texts[option.id].length);
      const ratio = Math.max(...lengths) / Math.min(...lengths);
      expect(ratio, scene.id).toBeLessThanOrEqual(MAX_LENGTH_RATIO);
    }
  });
});
