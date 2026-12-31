// Walks through the caravan the quickest way: two actions in every decision, out of every
// mini-game at once. Works in every language.
import { expect, type Page } from "@playwright/test";
import { expectNoSidewaysScroll } from "./checks";
import { caravanTexts, uiTexts, type Locale } from "./texts";

// Buttons that move the story on, without any choosing.
function onwardLabels(locale: Locale): string[] {
  const { Game } = uiTexts(locale);
  const games = caravanTexts(locale).miniGames;

  return [
    Game.begin,
    Game.continue,
    Game.seeResult,
    games.emblem.keepPlain,
    games.ledger.leave,
    games.cargo.leave,
    games.cargo.leaveSeals,
    games.repair.leave,
    games.conversation.leave,
    games.bargain.leave,
  ];
}

// Handles one screen. Returns false when the result page is reached.
export async function playStep(page: Page, locale: Locale): Promise<boolean> {
  const { Game } = uiTexts(locale);
  const main = page.locator("main");
  const button = (name: string) => main.getByRole("button", { name, exact: true });

  const confirm = button(Game.confirm);
  const onward = onwardLabels(locale)
    .map(button)
    .reduce((all, next) => all.or(next));
  await expect(onward.or(confirm).first()).toBeVisible();

  if (await confirm.isVisible()) {
    const actions = main.locator("li button");
    await actions.nth(0).click();
    await actions.nth(1).click();
    await confirm.click();
  } else {
    const isLast = await button(Game.seeResult).isVisible();
    await onward.first().click();
    // The result page takes a moment to arrive, and the button is gone before the address changes.
    if (isLast) await page.waitForURL(/\/r\//);
  }
  return !/\/r\//.test(page.url());
}

export async function playToResult(page: Page, locale: Locale) {
  await page.goto(`/${locale}/play/caravan`);
  for (let step = 0; step < 60; step++) {
    await expectNoSidewaysScroll(page);
    if (!(await playStep(page, locale))) break;
  }
  await page.waitForURL(new RegExp(`/${locale}/r/`));
}
