import { describe, expect, it, vi } from "vitest";
import { newGame, type GameState } from "@/components/game/state/gameState";
import { saveGame } from "@/components/game/state/gameStorage";
import { toAnswers } from "@/components/game/state/toAnswers";
import { encode, MAX_WORLD_NUMBER } from "@/engine/codec";
import { createRandom, favouriteAnswers, listedOrderAnswers } from "@/engine/simulation";
import { AXES, type Answers, type Axis } from "@/engine/types";
import { caravanWorld } from "@/worlds/caravan/world";
import type { TriadScene } from "@/worlds/types";
import { findMoments, MAX_QUOTED_ACTIONS } from "./moments";
import { FURTHEST_FIELDS, NEAREST_FIELDS, readResult } from "./readResult";
import { markRevealSeen, readViewer, VISITOR } from "./viewer";

const world = caravanWorld;

// Picks that give every axis 5 points, with every mini-game at 2: the flattest profile there is.
const EVEN_PICKS = ["RI", "RA", "SR", "EC", "CI", "IA", "AS", "SE", "EA", "CI"];

function evenAnswers(): Answers {
  return {
    choices: EVEN_PICKS.map((pick) => ({ first: pick[0] as Axis, second: pick[1] as Axis })),
    miniGames: { R: 2, I: 2, A: 2, S: 2, E: 2, C: 2 },
  };
}

function readOk(answers: Answers) {
  const read = readResult(encode(answers, world.number));
  if (!read.ok) throw new Error(`Expected a readable code, got ${read.error}.`);
  return read.result;
}

describe("readResult", () => {
  it("rebuilds the whole result from the code alone", () => {
    const answers = favouriteAnswers("S", createRandom(11));
    const result = readOk(answers);

    expect(result.world).toBe(world);
    expect(result.answers).toEqual(answers);
    expect(result.isFlat).toBe(false);
    expect(result.axes[0]).toBe("S");
    expect(result.brightest[0]).toBe("S");
    expect(result.nearestFields).toHaveLength(NEAREST_FIELDS);
    expect(result.furthestFields).toHaveLength(FURTHEST_FIELDS);
  });

  it("accepts the code as people retype it and returns its standard spelling", () => {
    const code = encode(listedOrderAnswers(), world.number);
    const retyped = `${code.slice(0, 4)}-${code.slice(4, 8)} ${code.slice(8)}`.toLowerCase();

    const read = readResult(retyped);
    expect(read.ok && read.result.code).toBe(code);
  });

  it("names no strong side and rules out no field for a flat profile", () => {
    const answers = evenAnswers();
    answers.miniGames = { R: 3, I: 2, A: 1, S: 2, E: 0, C: 1 };
    const result = readOk(answers);

    expect(result.isFlat).toBe(true);
    expect(result.brightest).toEqual([]);
    expect(result.furthestFields).toEqual([]);
    expect(result.nearestFields.length).toBeGreaterThan(0);
    expect(result.nearestFields.map((field) => field.strength)).not.toContain("weak");
  });

  it("names no field at all when every axis has the same total", () => {
    const result = readOk(evenAnswers());

    expect(new Set(AXES.map((axis) => result.totals[axis])).size).toBe(1);
    expect(result.isFlat).toBe(true);
    expect(result.nearestFields).toEqual([]);
  });

  it("never lists a family twice", () => {
    const result = readOk(favouriteAnswers("R", createRandom(12)));
    const ids = [...result.nearestFields, ...result.furthestFields].flatMap((group) => [
      group.familyId,
      ...group.neighbours,
    ]);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("says what is wrong with a code it cannot show", () => {
    const code = encode(listedOrderAnswers(), world.number);
    const typo = (code[0] === "2" ? "3" : "2") + code.slice(1);

    expect(readResult("abc")).toEqual({ ok: false, error: "wrong-length" });
    expect(readResult(typo)).toEqual({ ok: false, error: "wrong-checksum" });
    expect(readResult(encode(listedOrderAnswers(), MAX_WORLD_NUMBER))).toEqual({
      ok: false,
      error: "unknown-world",
    });
  });
});

describe("findMoments", () => {
  const answers = favouriteAnswers("E", createRandom(13));

  it("counts how often the axis was offered, picked and picked first", () => {
    const moments = findMoments(world, answers, "E");

    expect(moments.offered).toBe(5);
    expect(moments.picked).toBe(5);
    expect(moments.pickedFirst).toBe(5);
  });

  it("quotes a few of the player's own actions, and only actions of that axis", () => {
    const { actions } = findMoments(world, answers, "E");
    expect(actions).toHaveLength(MAX_QUOTED_ACTIONS);

    for (const { sceneId, optionId } of actions) {
      const scene = world.scenes.find((candidate) => candidate.id === sceneId) as TriadScene;
      expect(scene.options.find((option) => option.id === optionId)?.axis).toBe("E");
    }
  });

  it("quotes first picks before second picks", () => {
    const listed = listedOrderAnswers(); // I is first in one triad (IAE) and second in two
    const { actions, pickedFirst } = findMoments(world, listed, "I");

    expect(pickedFirst).toBe(1);
    expect(actions[0].sceneId).toBe("bazaar"); // the scene that asks triad IAE
  });

  it("mentions a mini-game only when the player clearly cared about it", () => {
    expect(findMoments(world, answers, "E").miniGame).toBe("bargain");

    const modest: Answers = { ...answers, miniGames: { ...answers.miniGames, E: 2 } };
    expect(findMoments(world, modest, "E").miniGame).toBeUndefined();
  });
});

describe("readViewer", () => {
  function fakeStorage() {
    const items = new Map<string, string>();
    return {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => void items.set(key, value),
    };
  }

  // A finished caravan play: the first two actions of every decision, every mini-game at 2.
  function finishedGame(): GameState {
    const game = newGame(0);
    for (const scene of world.scenes) {
      if (scene.type === "triad") {
        game.picks[scene.id] = { first: scene.options[0].id, second: scene.options[1].id };
      }
      if (scene.type === "minigame") game.results[scene.id] = 2;
    }
    return { ...game, sceneIndex: world.scenes.length - 1 };
  }

  it("treats everyone as a visitor when nothing is saved or storage is missing", () => {
    vi.stubGlobal("window", { localStorage: fakeStorage() });
    expect(readViewer(world, "ANYCODE")).toBe(VISITOR);

    vi.stubGlobal("window", {});
    expect(readViewer(world, "ANYCODE")).toBe(VISITOR);
  });

  it("knows the player whose finished play made the code, and shows the reveal once", () => {
    vi.stubGlobal("window", { localStorage: fakeStorage() });
    const game = finishedGame();
    const code = encode(toAnswers(world, game), world.number);
    saveGame(world.id, game);

    expect(readViewer(world, code)).toEqual({ isOwner: true, needsReveal: true });

    markRevealSeen(world.id, code);
    expect(readViewer(world, code)).toEqual({ isOwner: true, needsReveal: false });
  });

  it("does not take a different or unfinished play for the owner's", () => {
    vi.stubGlobal("window", { localStorage: fakeStorage() });
    const game = finishedGame();
    const code = encode(toAnswers(world, game), world.number);
    const otherCode = encode(listedOrderAnswers(), world.number);

    saveGame(world.id, game);
    expect(readViewer(world, otherCode)).toBe(VISITOR);

    saveGame(world.id, { ...game, sceneIndex: game.sceneIndex - 1 });
    expect(readViewer(world, code)).toBe(VISITOR);
  });
});
