// The format of a world. A world is data only: what happens, in which order, and what each action
// stands for. Its texts are in content/worlds/<id>/ and its colours in src/styles/worlds.css.
import type { Axis } from "@/engine/types";

// The six mini-games of the site. Each one is a component in components/game/minigames.
export type MiniGameId = "repair" | "ledger" | "cargo" | "emblem" | "conversation" | "bargain";

// One of the three counters the player watches. They are a decoy: they never affect the result.
export type Resource = {
  id: string;
  start: number;
};

// How picking an action changes the counters, by resource id: { water: -2 }.
export type ResourceEffects = Record<string, number>;

export type TriadOption = {
  // Also the key of its text. It ends up in the player's browser storage, so it must not hint at
  // the axis.
  id: string;
  axis: Axis;
  effects: ResourceEffects;
};

// A decision scene: three actions, time for two.
export type TriadScene = {
  type: "triad";
  id: string;
  // Which of the ten TRIADS of engine/design.ts this scene asks (0-9).
  triad: number;
  // Their order here does not matter: the game shuffles it for every play.
  options: readonly [TriadOption, TriadOption, TriadOption];
};

export type MiniGameScene = {
  type: "minigame";
  id: string;
  game: MiniGameId;
  // The axis that this mini-game's result counts for.
  axis: Axis;
};

// Scenes that only tell the story.
export type StoryScene = {
  type: "intro" | "place" | "finale";
  id: string;
};

export type Scene = StoryScene | TriadScene | MiniGameScene;

export type World = {
  // Used in the URL: /play/<id>.
  id: string;
  // Stored in result codes (0-63). Never change it and never give it to another world.
  number: number;
  // Value of data-world, which picks the accent colour.
  theme: string;
  // A draft world is for development: it may leave out decision scenes and mini-games.
  isDraft?: boolean;
  resources: readonly [Resource, Resource, Resource];
  scenes: readonly Scene[];
};

export type SceneStory = {
  title: string;
  text: string;
  // Texts of the three actions of a decision scene, by option id.
  options?: Record<string, string>;
};

// The shape of content/worlds/<id>/<locale>.json.
export type WorldStory = {
  title: string;
  resources: Record<string, string>;
  // By scene id.
  scenes: Record<string, SceneStory>;
};
