import { expect, test, type Page } from "@playwright/test";

// wait for app mount: fills/clicks before Solid attaches listeners are lost
async function open(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("introSeen", "1"));
  await page.goto("/");
  await page.waitForFunction(() => {
    const w = window as unknown as Record<string, unknown>;
    return w["__appReady"] === true;
  });
}

test("RSVP shows a 'not open yet' notice instead of the form when built with VITE_RSVP_ENABLED=false", async ({
  page,
}) => {
  await open(page);
  await expect(page.locator("#rsvp")).toContainText(
    "Le conferme apriranno a breve",
  );
  await expect(page.locator("#rsvp [role=status]")).toContainText(
    "Le conferme non sono ancora aperte",
  );
  await expect(page.locator("#rsvp form")).toHaveCount(0);
  await expect(page.locator("#fullName")).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(0);
  await expect(page.locator('#hero a[href="#rsvp"]')).toHaveCount(0);
});
