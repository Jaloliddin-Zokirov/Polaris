// The rule every mini-game follows, so that no kind of activity earns points more cheaply than
// another: the part everyone goes through gives at most 2 of the 4 points, and the other 2 come
// from something the player chose to do on top of it.
import { describe, expect, it } from "vitest";
import { scoreBargain } from "./bargain/scoreBargain";
import { scoreCargo } from "./cargo/scoreCargo";
import { scoreConversation } from "./conversation/scoreConversation";
import { scoreEmblem } from "./emblem/scoreEmblem";
import { scoreLedger } from "./ledger/scoreLedger";
import { scoreRepair } from "./repair/scoreRepair";

// The best possible play of each game by someone who declines everything optional.
const WITHOUT_THE_EXTRA = {
  repair: scoreRepair({
    presses: 5,
    openedFirst: true,
    tookSecond: false,
    secondPresses: 0,
    openedSecond: false,
  }),
  ledger: scoreLedger({ correct: 3, tookExtra: false, solvedExtra: false }),
  cargo: scoreCargo({ difference: 0, sealsFound: 0 }),
  emblem: scoreEmblem({ changes: 20, seconds: 120, ownName: false, hasMotto: false }),
  conversation: scoreConversation({ listening: 3, chats: 0 }),
  bargain: scoreBargain({ tookLead: true, opening: "bold", pushes: 0 }),
};

// The same play with every optional part done as well.
const WITH_THE_EXTRA = {
  repair: scoreRepair({
    presses: 5,
    openedFirst: true,
    tookSecond: true,
    secondPresses: 12,
    openedSecond: true,
  }),
  ledger: scoreLedger({ correct: 3, tookExtra: true, solvedExtra: true }),
  cargo: scoreCargo({ difference: 0, sealsFound: 3 }),
  emblem: scoreEmblem({ changes: 20, seconds: 120, ownName: true, hasMotto: true }),
  conversation: scoreConversation({ listening: 3, chats: 2 }),
  bargain: scoreBargain({ tookLead: true, opening: "bold", pushes: 2 }),
};

describe("the points of the six mini-games", () => {
  it.each(Object.entries(WITHOUT_THE_EXTRA))("%s gives 2 without its optional part", (_, points) =>
    expect(points).toBe(2),
  );

  it.each(Object.entries(WITH_THE_EXTRA))("%s gives 4 with it", (_, points) =>
    expect(points).toBe(4),
  );
});
