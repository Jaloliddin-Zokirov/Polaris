// Worlds that are announced but not built (docs/tickets/BACKLOG.md). Their words are in
// `Hub.upcoming` of messages/. When one is built, remove it here and register it in src/worlds/.
export const UPCOMING_WORLDS = [
  // Each sign is an SVG path in a 48 x 48 box.
  { id: "station", sign: "M24 16a8 8 0 1 0 0 16a8 8 0 1 0 0-16M4 30C10 38 40 24 44 16" },
  { id: "voyage", sign: "M24 6V30M24 8L36 28H24M10 34H38L32 40H16ZM4 45q5-4 10 0t10 0t10 0t10 0" },
  {
    id: "island",
    sign: "M24 38C24 28 25 22 29 16M29 16q-9-6-15 2M29 16q9-6 14 3M29 16q-2-9-12-9M8 42q16-9 32 0",
  },
] as const;
