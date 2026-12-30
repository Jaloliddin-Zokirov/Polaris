// A tiny world for the tests and the styleguide: three decision scenes and the six mini-games.
// It is not in the registry, so it has no page.
import type { World } from "../types";

export const placeholderWorld: World = {
  id: "placeholder",
  // Taken from the top of the range so that real worlds can start at 0.
  number: 63,
  theme: "caravan",
  isDraft: true,
  resources: [
    { id: "water", start: 10 },
    { id: "bread", start: 8 },
    { id: "oil", start: 6 },
  ],
  scenes: [
    { type: "intro", id: "start" },
    { type: "minigame", id: "flag", game: "emblem", axis: "A" },
    {
      type: "triad",
      id: "bridge",
      triad: 0,
      options: [
        { id: "planks", axis: "R", effects: { bread: -1 } },
        { id: "measure", axis: "I", effects: { oil: -1 } },
        { id: "paint", axis: "A", effects: { water: -1 } },
      ],
    },
    { type: "minigame", id: "box", game: "repair", axis: "R" },
    { type: "place", id: "well" },
    { type: "minigame", id: "ledger", game: "ledger", axis: "I" },
    {
      type: "triad",
      id: "evening",
      triad: 6,
      options: [
        { id: "song", axis: "A", effects: { oil: -2 } },
        { id: "blister", axis: "S", effects: { water: -2 } },
        { id: "count", axis: "C", effects: { oil: -1 } },
      ],
    },
    { type: "minigame", id: "rest", game: "conversation", axis: "S" },
    {
      type: "triad",
      id: "gate",
      triad: 7,
      options: [
        { id: "comfort", axis: "S", effects: { bread: -1 } },
        { id: "persuade", axis: "E", effects: { water: -1, bread: -1 } },
        { id: "study", axis: "I", effects: { oil: -1 } },
      ],
    },
    { type: "minigame", id: "load", game: "cargo", axis: "C" },
    { type: "minigame", id: "sale", game: "bargain", axis: "E" },
    { type: "finale", id: "end" },
  ],
};
