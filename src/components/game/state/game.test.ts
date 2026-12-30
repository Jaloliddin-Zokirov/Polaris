import { afterEach, describe, expect, it, vi } from "vitest";
import { decode, encode } from "@/engine/codec";
import { placeholderWorld } from "@/worlds/placeholder/world";
import { PLAIN_EMBLEM } from "../minigames/emblem/flagDesign";
import { gameReducer, type GameAction } from "./gameReducer";
import { newGame, SHUFFLE_COUNT, type GameState } from "./gameState";
import { loadGame, saveGame, saveKey } from "./gameStorage";
import { orderOptions } from "./optionOrder";
import { resourceValues } from "./resources";
import { toAnswers } from "./toAnswers";

const world = placeholderWorld;

function play(actions: GameAction[], start = newGame(0)): GameState {
  return actions.reduce((state, action) => gameReducer(world, state, action), start);
}

const wholeGame: GameAction[] = [
  { type: "continue", sceneId: "start" },
  { type: "completeMiniGame", sceneId: "flag", result: 2, emblem: PLAIN_EMBLEM },
  { type: "pick", sceneId: "bridge", pick: { first: "paint", second: "planks" } },
  { type: "completeMiniGame", sceneId: "box", result: 3 },
  { type: "continue", sceneId: "well" },
  { type: "completeMiniGame", sceneId: "ledger", result: 1 },
  { type: "pick", sceneId: "evening", pick: { first: "count", second: "blister" } },
  { type: "completeMiniGame", sceneId: "rest", result: 4 },
  { type: "pick", sceneId: "gate", pick: { first: "persuade", second: "study" } },
  { type: "completeMiniGame", sceneId: "load", result: 0 },
  { type: "completeMiniGame", sceneId: "sale", result: 1 },
];

describe("gameReducer", () => {
  it("walks from the intro to the finale", () => {
    const state = play(wholeGame);
    expect(world.scenes[state.sceneIndex].type).toBe("finale");
    expect(state.picks.bridge).toEqual({ first: "paint", second: "planks" });
  });

  it("ignores an action of a scene that is already over", () => {
    const state = play([wholeGame[0], wholeGame[0]]);
    expect(state.sceneIndex).toBe(1);
  });

  it("does not let a decision be skipped", () => {
    const state = play([...wholeGame.slice(0, 2), { type: "continue", sceneId: "bridge" }]);
    expect(state.sceneIndex).toBe(2);
  });

  it("starts over", () => {
    const state = play([{ type: "restart", shuffle: 7 }], play(wholeGame));
    expect(state).toEqual(newGame(7));
  });

  it("stores a mini-game result", () => {
    const state = play(wholeGame);
    expect(state.results).toEqual({ flag: 2, box: 3, ledger: 1, rest: 4, load: 0, sale: 1 });
    expect(toAnswers(world, state).miniGames).toEqual({ R: 3, I: 1, A: 2, S: 4, E: 1, C: 0 });
  });
});

describe("toAnswers", () => {
  it("produces a code that decodes back to the picked actions", () => {
    const result = decode(encode(toAnswers(world, play(wholeGame)), world.number));
    if (!result.ok) throw new Error(result.error);

    expect(result.worldNumber).toBe(world.number);
    // bridge, evening and gate ask triads 0, 6 and 7.
    expect(result.answers.choices[0]).toEqual({ first: "A", second: "R" });
    expect(result.answers.choices[6]).toEqual({ first: "C", second: "S" });
    expect(result.answers.choices[7]).toEqual({ first: "E", second: "I" });
  });

  it("refuses a full world that skips a decision", () => {
    expect(() => toAnswers({ ...world, isDraft: false }, play(wholeGame))).toThrow();
  });
});

describe("resourceValues", () => {
  it("starts with the start values and adds the effects of both picks", () => {
    expect(resourceValues(world, {})).toEqual({ water: 10, bread: 8, oil: 6 });
    expect(resourceValues(world, play(wholeGame.slice(0, 3)).picks)).toEqual({
      water: 9,
      bread: 7,
      oil: 6,
    });
  });
});

describe("orderOptions", () => {
  it("shows every action in every position across all shuffles", () => {
    const seen = new Set<string>();
    for (let shuffle = 0; shuffle < 6; shuffle += 1) {
      seen.add(orderOptions(["a", "b", "c"], shuffle, 0).join(""));
    }
    expect(seen.size).toBe(6);
    expect(orderOptions(["a", "b", "c"], SHUFFLE_COUNT - 1, 9)).toEqual(["c", "b", "a"]);
  });
});

describe("saving", () => {
  function fakeStorage() {
    const items = new Map<string, string>();
    return {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => void items.set(key, value),
    };
  }

  afterEach(() => vi.unstubAllGlobals());

  it("resumes where the player stopped", () => {
    vi.stubGlobal("window", { localStorage: fakeStorage() });
    const state = play(wholeGame.slice(0, 3));
    saveGame(world.id, state);
    expect(loadGame(world)).toEqual(state);
  });

  it("keeps the emblem across a reload", () => {
    vi.stubGlobal("window", { localStorage: fakeStorage() });
    const emblem = { ...PLAIN_EMBLEM, name: "Larks", motto: "Walk on" };
    saveGame(
      world.id,
      play([
        wholeGame[0],
        { type: "completeMiniGame", sceneId: "flag", result: 4, emblem },
        wholeGame[2],
      ]),
    );
    expect(loadGame(world)?.emblem).toEqual(emblem);
  });

  it("ignores a save with a damaged emblem", () => {
    vi.stubGlobal("window", { localStorage: fakeStorage() });
    const damaged = { ...play(wholeGame), emblem: { ...PLAIN_EMBLEM, symbol: "dragon" } };
    saveGame(world.id, damaged as unknown as GameState);
    expect(loadGame(world)).toBeNull();
  });

  it("ignores a damaged save", () => {
    const storage = fakeStorage();
    vi.stubGlobal("window", { localStorage: storage });

    for (const text of ["not json", "null", "{}", '{"sceneIndex":3,"shuffle":0,"picks":{}}']) {
      storage.setItem(saveKey(world.id), text);
      expect(loadGame(world)).toBeNull();
    }
  });

  it("does not fail when storage is unavailable", () => {
    vi.stubGlobal("window", {
      get localStorage(): never {
        throw new Error("blocked");
      },
    });
    expect(() => saveGame(world.id, newGame(0))).not.toThrow();
    expect(loadGame(world)).toBeNull();
  });
});
