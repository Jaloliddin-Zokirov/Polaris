// A whole journey with the keyboard only, playing every mini-game to its end. After each step the
// focus must still be on the page, and every control must be reachable with Tab.
import { expect, test, type Locator, type Page } from "@playwright/test";
import { expectFocusKept } from "./checks";
import { OPENINGS } from "../src/components/game/minigames/bargain/prices";
import { caravanTexts, uiTexts } from "./texts";
import {
  difference,
  MAX_DIFFERENCE,
  START_PLACES,
  WEIGHTS,
} from "../src/components/game/minigames/cargo/loads";
import {
  flip,
  GRID_SIDE,
  gridTargets,
  LEVERS,
} from "../src/components/game/minigames/repair/puzzles";

const { Game, Result } = uiTexts("en");
const games = caravanTexts("en").miniGames;

async function tabTo(page: Page, target: Locator) {
  await expect(target).toBeVisible();
  for (let presses = 0; presses < 120; presses++) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  throw new Error(`Tab never reaches ${target}`);
}

async function press(page: Page, target: Locator) {
  await tabTo(page, target);
  await page.keyboard.press("Enter");
  await expectFocusKept(page);
}

const button = (page: Page, name: string) =>
  page.locator("main").getByRole("button", { name, exact: true });

// Which buttons to press to light every lamp: try all sets of them.
function solve(size: number, moves: (readonly number[])[]): number[] {
  for (let set = 0; set < 2 ** moves.length; set++) {
    const chosen = moves.map((_, index) => index).filter((index) => set & (1 << index));
    const lamps = chosen.reduce(
      (state, index) => flip(state, moves[index]),
      Array<boolean>(size).fill(false),
    );
    if (lamps.every(Boolean)) return chosen;
  }
  throw new Error("No solution");
}

// The new place of every bale in the first balanced way of loading that needs one move at a time.
function balanced(): number[] {
  for (let code = 0; code < 3 ** WEIGHTS.length; code++) {
    const places = WEIGHTS.map((_, bale) => Math.floor(code / 3 ** bale) % 3);
    // Two bales weigh the same, so the test can only tell the first one apart: the last one stays.
    const last = WEIGHTS.length - 1;
    if (places[last] === START_PLACES[last] && difference(places) <= MAX_DIFFERENCE) return places;
  }
  throw new Error("No solution");
}

const PLAYERS: Record<string, (page: Page) => Promise<void>> = {
  [games.emblem.title]: async (page) => {
    await tabTo(page, page.getByLabel(games.emblem.nameLabel));
    await page.keyboard.type("Testers");
    await press(page, button(page, games.emblem.symbolSun));
    await press(page, button(page, games.emblem.raise));
  },
  [games.ledger.title]: async (page) => {
    for (;;) {
      const answer = page.locator("main button[aria-pressed='false']").first();
      await press(page, answer);
      const last = button(page, games.ledger.continue);
      if (await last.isVisible()) break;
      await press(page, button(page, games.ledger.next));
    }
    await press(page, button(page, games.ledger.continue));
    await press(page, button(page, games.ledger.decline));
  },
  [games.cargo.title]: async (page) => {
    const target = balanced();
    for (const [bale, load] of target.entries()) {
      if (START_PLACES[bale] === load) continue;
      const name = games.cargo.bale.replace("{weight}", String(WEIGHTS[bale]));
      await press(page, button(page, name).first());
      // Each "Move here" button also names its load.
      const loadName = games.cargo.load.replace("{number}", String(load + 1));
      await press(page, button(page, `${games.cargo.moveHere}: ${loadName}`));
    }
    await press(page, button(page, games.cargo.depart));
    await press(page, button(page, games.cargo.showSeals));
    for (let round = 0; round < 3; round++) {
      await press(page, page.locator("main button[aria-pressed='false']").first());
      await press(page, button(page, round < 2 ? games.cargo.nextRound : games.cargo.continue));
    }
  },
  [games.repair.title]: async (page) => {
    for (const lever of solve(LEVERS.length, [...LEVERS])) {
      await press(page, button(page, games.repair.lever.replace("{number}", String(lever + 1))));
    }
    await press(page, button(page, games.repair.tryMore));
    const cells = Array.from({ length: GRID_SIDE ** 2 }, (_, cell) => gridTargets(cell));
    for (const cell of solve(GRID_SIDE ** 2, cells)) {
      await press(page, button(page, games.repair.cell.replace("{number}", String(cell + 1))));
    }
    await press(page, button(page, games.repair.continue));
  },
  [games.conversation.title]: async (page) => {
    for (let round = 1; round <= 3; round++) {
      await press(page, button(page, games.conversation[`reply${round}a`]));
      await press(page, button(page, games.conversation.next));
    }
    await press(page, button(page, games.conversation.chat1Button));
    await press(page, button(page, games.conversation.continue));
  },
  [games.bargain.title]: async (page) => {
    await press(page, button(page, games.bargain.speakFirst));
    const price = (text: string, value: number) =>
      button(page, text.replace("{price}", String(value)));
    const [opening] = OPENINGS;
    await press(page, price(games.bargain.ask, opening.ask));
    await press(page, button(page, games.bargain.push));
    await press(page, price(games.bargain.accept, opening.raised));
    await press(page, button(page, games.bargain.continue));
  },
};

test("a whole journey by keyboard, every mini-game included", async ({ page }) => {
  test.setTimeout(240_000);
  await page.goto("/en/play/caravan");

  const title = page.getByRole("heading", { level: 1 });
  const confirm = button(page, Game.confirm);
  const onward = button(page, Game.begin)
    .or(button(page, Game.continue))
    .or(button(page, Game.seeResult));
  const played = new Set<string>();

  while (!/\/r\//.test(page.url())) {
    const name = (await title.textContent()) ?? "";
    if (PLAYERS[name]) {
      await PLAYERS[name](page);
      played.add(name);
    } else {
      await expect(onward.or(confirm).first()).toBeVisible();
      if (await confirm.isVisible()) {
        const actions = page.locator("main li button");
        await press(page, actions.nth(0));
        await press(page, actions.nth(1));
        await press(page, confirm);
      } else {
        const isLast = await button(page, Game.seeResult).isVisible();
        await press(page, onward.first());
        if (isLast) await page.waitForURL(/\/r\//);
      }
    }
    // Wait for the next screen before reading its title.
    if (!/\/r\//.test(page.url())) await expect(title).toBeVisible();
  }

  expect(played.size).toBe(Object.keys(PLAYERS).length);
  await press(page, page.getByRole("button", { name: Result.reveal.skip }));
  await expect(page.getByRole("heading", { name: Result.title })).toBeVisible();
});
