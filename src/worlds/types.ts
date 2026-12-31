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

// The words of each mini-game, so every world can dress it in its own story. `{name}` marks a
// value that the mini-game fills in. A mini-game without an entry here has no texts yet.
export type MiniGameTexts = {
  repair: {
    title: string;
    intro: string;
    lever: string;
    lit: string;
    leave: string;
    opened: string;
    tryMore: string;
    enough: string;
    gridIntro: string;
    cell: string;
    solved: string;
    continue: string;
  };
  ledger: {
    title: string;
    intro: string;
    nextRow: string;
    lastRow: string;
    choose: string;
    correct: string;
    wrong: string;
    next: string;
    offer: string;
    more: string;
    decline: string;
    leave: string;
    continue: string;
  };
  cargo: {
    title: string;
    intro: string;
    load: string;
    bale: string;
    moveHere: string;
    difference: string;
    tooUneven: string;
    goodEnough: string;
    depart: string;
    leave: string;
    sealIntro: string;
    trueSeal: string;
    // What a screen reader says about a seal. With {points} and {dots}.
    sealShape: string;
    // Added for a seal whose star is turned.
    sealTurned: string;
    showSeals: string;
    round: string;
    seal: string;
    found: string;
    missed: string;
    nextRound: string;
    continue: string;
    leaveSeals: string;
  };
  emblem: {
    title: string;
    intro: string;
    preview: string;
    nameLabel: string;
    mottoLabel: string;
    defaultName: string;
    field: string;
    symbol: string;
    symbolColour: string;
    edge: string;
    colourIndigo: string;
    colourCrimson: string;
    colourSaffron: string;
    colourEmerald: string;
    colourIvory: string;
    colourBlack: string;
    symbolStar: string;
    symbolMountain: string;
    symbolWaves: string;
    symbolFlame: string;
    symbolSun: string;
    symbolLeaf: string;
    edgeNone: string;
    edgeFrame: string;
    edgeBands: string;
    raise: string;
    keepPlain: string;
  };
  conversation: {
    title: string;
    line1: string;
    reply1a: string;
    answer1a: string;
    reply1b: string;
    answer1b: string;
    reply1c: string;
    answer1c: string;
    line2: string;
    reply2a: string;
    answer2a: string;
    reply2b: string;
    answer2b: string;
    reply2c: string;
    answer2c: string;
    line3: string;
    reply3a: string;
    answer3a: string;
    reply3b: string;
    answer3b: string;
    reply3c: string;
    answer3c: string;
    next: string;
    leave: string;
    fire: string;
    chat1Button: string;
    chat1Line: string;
    chat2Button: string;
    chat2Line: string;
    continue: string;
  };
  bargain: {
    title: string;
    intro: string;
    listenFirst: string;
    speakFirst: string;
    yourTurn: string;
    theirOffer: string;
    ask: string;
    counter: string;
    accept: string;
    push: string;
    raised: string;
    pushAgain: string;
    final: string;
    sold: string;
    leave: string;
    continue: string;
  };
};

// The shape of content/worlds/<id>/<locale>.json.
export type WorldStory = {
  title: string;
  // One or two sentences for the world's card on the hub. Every listed world needs one.
  teaser?: string;
  resources: Record<string, string>;
  // By scene id.
  scenes: Record<string, SceneStory>;
  // Only the mini-games that this world plays.
  miniGames?: Partial<MiniGameTexts>;
};
