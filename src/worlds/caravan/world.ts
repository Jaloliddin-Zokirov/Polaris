// The Silk Road caravan: Samarkand to Kashgar. Its texts are in content/worlds/caravan/.
import type { ResourceEffects, World } from "../types";

// The five rewards of this world. Every axis gets each of them exactly once (caravan.test.ts
// checks it), so no way of playing fills the counters faster than another.
const PROFIT: ResourceEffects = { coins: 3 };
const GENEROSITY: ResourceEffects = { coins: -2, trust: 1 };
const HARD_DAY: ResourceEffects = { water: -2, trust: 1 };
const GOOD_TURN: ResourceEffects = { coins: 1, water: 1 };
const LONG_ROAD: ResourceEffects = { coins: 2, water: -1 };

export const caravanWorld: World = {
  id: "caravan",
  number: 0,
  theme: "caravan",
  resources: [
    { id: "coins", start: 20 },
    { id: "water", start: 14 },
    { id: "trust", start: 5 },
  ],
  scenes: [
    { type: "intro", id: "start" },
    { type: "minigame", id: "banner", game: "emblem", axis: "A" },

    { type: "place", id: "samarkand" },
    {
      type: "triad",
      id: "dawn",
      triad: 3,
      options: [
        { id: "girths", axis: "R", effects: GOOD_TURN },
        { id: "speech", axis: "E", effects: HARD_DAY },
        { id: "tally", axis: "C", effects: PROFIT },
      ],
    },
    {
      type: "triad",
      id: "campfire",
      triad: 1,
      options: [
        { id: "tale", axis: "A", effects: LONG_ROAD },
        { id: "newcomers", axis: "S", effects: HARD_DAY },
        { id: "firewood", axis: "R", effects: PROFIT },
      ],
    },

    { type: "place", id: "jizzakh" },
    { type: "minigame", id: "ledger", game: "ledger", axis: "I" },
    {
      type: "triad",
      id: "bazaar",
      triad: 5,
      options: [
        { id: "prices", axis: "I", effects: PROFIT },
        { id: "stall", axis: "A", effects: GOOD_TURN },
        { id: "spice", axis: "E", effects: GENEROSITY },
      ],
    },
    {
      type: "triad",
      id: "wheel",
      triad: 0,
      options: [
        { id: "listen", axis: "I", effects: LONG_ROAD },
        { id: "song", axis: "A", effects: HARD_DAY },
        { id: "hub", axis: "R", effects: GENEROSITY },
      ],
    },

    { type: "place", id: "steppe" },
    { type: "minigame", id: "loads", game: "cargo", axis: "C" },
    {
      type: "triad",
      id: "well",
      triad: 9,
      options: [
        { id: "shares", axis: "C", effects: HARD_DAY },
        { id: "taste", axis: "I", effects: GOOD_TURN },
        { id: "cups", axis: "S", effects: LONG_ROAD },
      ],
    },
    {
      type: "triad",
      id: "stranger",
      triad: 7,
      options: [
        { id: "tea", axis: "S", effects: GOOD_TURN },
        { id: "terms", axis: "E", effects: PROFIT },
        { id: "traces", axis: "I", effects: GENEROSITY },
      ],
    },

    { type: "place", id: "kokand" },
    { type: "minigame", id: "box", game: "repair", axis: "R" },
    {
      type: "triad",
      id: "caravanserai",
      triad: 6,
      options: [
        { id: "wall", axis: "A", effects: GENEROSITY },
        { id: "scales", axis: "S", effects: PROFIT },
        { id: "storeroom", axis: "C", effects: LONG_ROAD },
      ],
    },

    { type: "place", id: "margilan" },
    {
      type: "triad",
      id: "silk",
      triad: 8,
      options: [
        { id: "credit", axis: "E", effects: LONG_ROAD },
        { id: "inspect", axis: "C", effects: GOOD_TURN },
        { id: "pattern", axis: "A", effects: PROFIT },
      ],
    },
    { type: "minigame", id: "salim", game: "conversation", axis: "S" },

    { type: "place", id: "osh" },
    { type: "minigame", id: "sale", game: "bargain", axis: "E" },
    {
      type: "triad",
      id: "bridge",
      triad: 2,
      options: [
        { id: "boards", axis: "R", effects: HARD_DAY },
        { id: "fearful", axis: "S", effects: GENEROSITY },
        { id: "deal", axis: "E", effects: GOOD_TURN },
      ],
    },

    { type: "place", id: "pass" },
    {
      type: "triad",
      id: "snow",
      triad: 4,
      options: [
        { id: "groups", axis: "C", effects: GENEROSITY },
        { id: "clouds", axis: "I", effects: HARD_DAY },
        { id: "trail", axis: "R", effects: LONG_ROAD },
      ],
    },

    { type: "finale", id: "kashgar" },
  ],
};
