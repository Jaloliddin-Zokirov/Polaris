// Checks that are repeated on many screens.
import { expect, type Page } from "@playwright/test";

export async function expectNoSidewaysScroll(page: Page) {
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra, `the page is too wide at ${page.url()}`).toBeLessThanOrEqual(0);
}

// A keyboard user must never be thrown back to the top of the page after a step.
export async function expectFocusKept(page: Page) {
  await expect
    .poll(() => page.evaluate(() => document.activeElement?.tagName), {
      message: "the keyboard focus was lost",
    })
    .not.toBe("BODY");
}
