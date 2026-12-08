import { expect, test, type Page } from "@playwright/test";

// wait for app mount: asserting before Solid renders races on a cold dev server
async function open(page: Page) {
  await page.goto("/");
  await page.waitForFunction(() => {
    const w = window as unknown as Record<string, unknown>;
    return w["__appReady"] === true;
  });
}

test("wax seal opens the flaps, enables scroll and is skipped once seen", async ({
  page,
}) => {
  await open(page);
  const overlay = page.locator(".intro-overlay");
  await expect(overlay).toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe(
    "hidden",
  );
  await page.getByRole("button", { name: /Apri invito/ }).click();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
  await expect(overlay).toHaveCount(0, { timeout: 6000 });
  await page.reload();
  await page.waitForFunction(() => {
    const w = window as unknown as Record<string, unknown>;
    return w["__appReady"] === true;
  });
  await expect(page.locator(".intro-overlay")).toHaveCount(0);
});
