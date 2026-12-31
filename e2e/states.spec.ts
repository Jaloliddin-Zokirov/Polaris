// Error and empty states, and the settings a visitor may have.
import { expect, test } from "@playwright/test";
import { playStep, playToResult } from "./play";
import { uiTexts } from "./texts";

const { Result, Game } = uiTexts("en");

test("a broken result code gets a friendly page", async ({ page }) => {
  await page.goto("/en/r/ABC");
  await expect(page.getByRole("heading", { name: Result.invalid.title })).toBeVisible();
  await expect(page.getByText(Result.invalid["wrong-length"])).toBeVisible();
});

test("an unknown world is a 404", async ({ page }) => {
  await page.goto("/en/play/nowhere");
  await expect(page.getByText("404")).toBeVisible();
});

test("the game can be played with storage blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("blocked", "SecurityError");
      },
    });
  });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await playToResult(page, "en");
  await page
    .getByRole("button", { name: Result.reveal.skip })
    .or(page.getByRole("heading", { name: Result.title }))
    .first()
    .waitFor();
  expect(errors).toEqual([]);
});

test("the game page says it is loading until the scripts arrive", async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route("**/*.js", async (route) => {
    await held;
    await route.continue();
  });

  await page.goto("/en/play/caravan", { waitUntil: "commit" });
  await expect(page.getByText(Game.loading)).toBeVisible();

  release();
  await expect(page.getByRole("button", { name: Game.begin })).toBeVisible();
});

test("reduced motion switches the animations off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/play/caravan");
  await playStep(page, "en");

  const longest = await page.evaluate(() => {
    const seconds = [...document.querySelectorAll("*")].flatMap((element) => {
      const style = getComputedStyle(element);
      return `${style.transitionDuration},${style.animationDuration}`.split(",").map(parseFloat);
    });
    return Math.max(...seconds);
  });
  expect(longest).toBeLessThanOrEqual(0.001);
});
