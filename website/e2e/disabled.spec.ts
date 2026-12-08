import { expect, test, type Page } from "@playwright/test";

// wait for app mount: fills/clicks before Solid attaches listeners are lost
async function open(page: Page) {
  await page.goto("/");
  await page.waitForFunction(() => {
    const w = window as unknown as Record<string, unknown>;
    return w["__appReady"] === true;
  });
}

test("RSVP form is disabled when built with VITE_RSVP_ENABLED=false", async ({
  page,
}) => {
  await open(page);
  await expect(page.getByRole("status")).toContainText(
    "A breve potrai confermare la tua presenza. Torna a trovarci presto!",
  );
  await expect(page.locator("#fullName")).toBeDisabled();
  await expect(page.locator("#adults")).toBeDisabled();
  await expect(page.locator("#children")).toBeDisabled();
  await expect(page.locator("#childrenNotes")).toBeDisabled();
  await expect(page.locator("#dietaryNotes")).toBeDisabled();
  await expect(page.locator("#song")).toBeDisabled();
  await expect(
    page.locator('input[name="attending"][value="yes"]'),
  ).toBeDisabled();
  await expect(
    page.locator('input[name="attending"][value="no"]'),
  ).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Invia conferma" }),
  ).toBeDisabled();
  await expect(page.getByRole("alert")).toHaveCount(0);
});
