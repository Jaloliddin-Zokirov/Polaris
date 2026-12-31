import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll } from "./checks";
import { playStep, playToResult } from "./play";
import { LOCALES, uiTexts } from "./texts";

const SCREENS = [
  { name: "small screen", viewport: { width: 360, height: 740 } },
  { name: "large screen", viewport: { width: 1440, height: 900 } },
];

for (const { name, viewport } of SCREENS) {
  test.describe(name, () => {
    test.use({ viewport });

    for (const locale of LOCALES) {
      test(`a full journey in "${locale}" ends on a result page`, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));

        await playToResult(page, locale);
        const { Result } = uiTexts(locale);
        await page.getByRole("button", { name: Result.reveal.skip }).click();

        await expect(page.getByRole("heading", { name: Result.title })).toBeVisible();
        await expectNoSidewaysScroll(page);
        expect(errors).toEqual([]);
      });
    }

    for (const locale of LOCALES) {
      test(`the hub and the about page fit in "${locale}"`, async ({ page }) => {
        for (const path of [`/${locale}`, `/${locale}/about`]) {
          await page.goto(path);
          await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
          await expectNoSidewaysScroll(page);
        }
      });
    }
  });
}

test("a journey is still there after a reload", async ({ page }) => {
  await page.goto("/en/play/caravan");
  // Far enough to have passed a mini-game and a decision.
  for (let step = 0; step < 5; step++) await playStep(page, "en");

  const title = page.getByRole("heading", { level: 1 });
  const before = await title.textContent();
  const supplies = await page.locator("dl").textContent();
  await page.reload();

  await expect(title).toHaveText(before!);
  await expect(page.locator("dl")).toHaveText(supplies!);
});
