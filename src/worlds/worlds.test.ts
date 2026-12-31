import { describe, expect, it } from "vitest";
import { MAX_WORLD_NUMBER } from "@/engine/codec";
import { TRIADS } from "@/engine/design";
import { AXES } from "@/engine/types";
import { routing } from "@/i18n/routing";
import { WORLDS } from "./index";
import { loadStoryFile } from "./loadStory";
import { placeholderWorld } from "./placeholder/world";
import type { MiniGameScene, MiniGameTexts, TriadScene, World } from "./types";

const triadScenes = (world: World) =>
  world.scenes.filter((scene): scene is TriadScene => scene.type === "triad");

const miniGameScenes = (world: World) =>
  world.scenes.filter((scene): scene is MiniGameScene => scene.type === "minigame");

const unique = <T>(values: T[]) => new Set(values).size === values.length;

// The worlds of the site plus the draft world that the tests and the styleguide use.
const ALL_WORLDS = [...WORLDS, placeholderWorld];

describe("world registry", () => {
  it("gives every world its own id and number", () => {
    expect(unique(ALL_WORLDS.map((world) => world.id))).toBe(true);
    expect(unique(ALL_WORLDS.map((world) => world.number))).toBe(true);
    for (const world of ALL_WORLDS) {
      expect(world.number).toBeGreaterThanOrEqual(0);
      expect(world.number).toBeLessThanOrEqual(MAX_WORLD_NUMBER);
    }
  });

  it("shows no draft world to players", () => {
    expect(WORLDS.filter((world) => world.isDraft)).toEqual([]);
  });
});

describe.each(ALL_WORLDS.map((world) => [world.id, world]))("world %s", (_, world) => {
  it("starts with an intro and ends with a finale", () => {
    expect(world.scenes[0].type).toBe("intro");
    expect(world.scenes.at(-1)?.type).toBe("finale");
    expect(world.scenes.filter((scene) => scene.type === "finale")).toHaveLength(1);
  });

  it("has no two scenes, decisions or mini-games with the same key", () => {
    expect(unique(world.scenes.map((scene) => scene.id))).toBe(true);
    expect(unique(triadScenes(world).map((scene) => scene.triad))).toBe(true);
    expect(unique(miniGameScenes(world).map((scene) => scene.axis))).toBe(true);
  });

  it("offers in every decision scene the three axes of its triad", () => {
    for (const scene of triadScenes(world)) {
      const axes = scene.options.map((option) => option.axis);
      expect(axes.sort()).toEqual([...TRIADS[scene.triad]].sort());
      expect(unique(scene.options.map((option) => option.id))).toBe(true);
    }
  });

  it("changes only the resources it declares", () => {
    const declared = world.resources.map((resource) => resource.id);
    for (const option of triadScenes(world).flatMap((scene) => scene.options)) {
      for (const id of Object.keys(option.effects)) expect(declared).toContain(id);
    }
  });

  it.skipIf(world.isDraft)("asks all ten decisions and has a mini-game for every axis", () => {
    expect(triadScenes(world)).toHaveLength(TRIADS.length);
    expect(miniGameScenes(world)).toHaveLength(AXES.length);
  });

  it.skipIf(world.isDraft)("has a teaser for its card on the hub", async () => {
    for (const locale of routing.locales) {
      expect((await loadStoryFile(world.id, locale)).teaser, locale).toBeTruthy();
    }
  });

  it.each(routing.locales)("has every text in %s", async (locale) => {
    const story = await loadStoryFile(world.id, locale);

    expect(story.title).toBeTruthy();
    for (const resource of world.resources) expect(story.resources[resource.id]).toBeTruthy();
    for (const scene of world.scenes) {
      if (scene.type === "minigame") {
        const game = scene.game as keyof MiniGameTexts;
        const texts = story.miniGames?.[game] ?? {};
        const english = (await loadStoryFile(world.id, "en")).miniGames?.[game] ?? {};

        expect(Object.keys(texts).length, game).toBeGreaterThan(0);
        expect(Object.keys(texts).sort(), game).toEqual(Object.keys(english).sort());
        for (const [key, text] of Object.entries(texts))
          expect(text, `${game}.${key}`).toBeTruthy();
        continue;
      }
      expect(story.scenes[scene.id]?.title, scene.id).toBeTruthy();
      expect(story.scenes[scene.id]?.text, scene.id).toBeTruthy();
      if (scene.type !== "triad") continue;
      for (const option of scene.options) {
        expect(story.scenes[scene.id].options?.[option.id], option.id).toBeTruthy();
      }
    }
  });
});
