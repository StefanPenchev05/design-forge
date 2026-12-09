import { expect, test } from "@playwright/test";

test("announces search results, status changes and clearing filters without taking focus", async ({
  page,
}) => {
  await page.goto("/");
  const list = page.getByRole("region", { name: "Guest list" });
  const updates = list.getByRole("status", { name: "Booking updates" });
  const search = list.getByRole("searchbox", { name: "Search bookings" });
  const status = list.getByRole("combobox", { name: "Booking status" });
  await expect(updates).toHaveAttribute("aria-live", "polite");
  await expect(updates).toHaveAttribute("aria-atomic", "true");

  await search.fill("Mara");
  await expect(updates).toHaveText("1 of 7 bookings for “Mara”.");
  await expect(search).toBeFocused();
  await search.fill("Amira");
  await expect(updates).toHaveText("1 of 7 bookings for “Amira”.");
  await search.fill("missing guest");
  await expect(updates).toHaveText("0 of 7 bookings for “missing guest”.");
  await expect(search).toBeFocused();

  await search.fill("");
  await search.press("Tab");
  await status.press("e");
  await expect(updates).toHaveText("4 of 7 bookings with status Expected.");
  await expect(status).toBeFocused();
  await search.fill("Mara");
  await expect(updates).toHaveText("0 of 7 bookings for “Mara” with status Expected.");
  await search.press("Tab");
  await status.press("Tab");
  await expect(list.getByRole("button", { name: "Clear filters" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(updates).toHaveText("7 of 7 bookings. Filters cleared.");
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");
  await expect(status).toHaveValue("All statuses");
  await search.fill("Mara");
  await expect(updates).toHaveText("1 of 7 bookings for “Mara”.");
});

test("filter, keyboard inspection and check-in update both queue and desk totals", async ({
  page,
}) => {
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "Search bookings" });
  await search.fill("AH-2043");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("combobox")).toBeFocused();
  await page.keyboard.press("e");
  await expect(page.getByRole("combobox")).toHaveValue("Expected");
  const guest = page.getByRole("button", { name: "View Amira Benali" });
  await page.keyboard.press("Tab");
  await expect(guest).toBeFocused();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Amira Benali" });
  await expect(dialog).toContainText("08 · Terrace");
  await expect(dialog.getByRole("button", { name: "Close booking" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Check in guest" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Close booking" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(guest).toBeFocused();

  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(dialog).toHaveCount(0);
  await expect(search).toBeFocused();
  const list = page.getByRole("region", { name: "Guest list" });
  await expect(list.getByRole("status")).toHaveCount(1);
  await expect(list.getByRole("status", { name: "Booking updates" })).toHaveText(
    "0 of 7 bookings for “AH-2043” with status Expected. Amira Benali checked in.",
  );
  await expect(page.getByText("No bookings match these filters.")).toBeVisible();
  const summary = page.locator("dl").first();
  await expect(summary.locator("div").filter({ hasText: "Expected" }).locator("dd")).toHaveText(
    "3",
  );
  await expect(summary.locator("div").filter({ hasText: "Checked in" }).locator("dd")).toHaveText(
    "3",
  );
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByRole("row", { name: /Amira Benali/ })).toContainText("Checked in");
  await expect(page.getByText("7 of 7 bookings")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("row", { name: /Amira Benali/ })).toContainText("Expected");
});

test("shows an in-flight load, recovers from a failed response, and handles an empty day", async ({
  page,
}) => {
  const arrivals = /\/assets\/arrivals-[^/]+\.json$/;
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(arrivals, async (route) => {
    await gate;
    await route.fulfill({ status: 503, body: "" });
  });
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Guest list" }).getByRole("status")).toHaveText(
    "Loading arrivals…",
  );
  release();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.unroute(arrivals);
  await page.getByRole("button", { name: "Retry load" }).click();
  await page.getByRole("button", { name: "Review next arrival" }).click();
  await expect(page.getByRole("dialog", { name: "Amira Benali" })).toBeVisible();
  await page.route(arrivals, (route) => route.fulfill({ json: [] }));
  await page.reload();
  await expect(page.getByText("No arrivals scheduled for this date.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Review next arrival" })).toHaveCount(0);
});

for (const width of [320, 390, 768, 1440]) {
  test(`board and details fit at ${width}px in both themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("requestfailed", (request) => failures.push(request.url()));
    page.on("response", (response) => {
      if (!response.ok() && response.status() >= 400) failures.push(response.url());
    });
    await page.goto("/");
    const guest = page.getByRole("button", { name: "View Elisabeth van der Meer" });
    await expect(guest).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() =>
        [...document.fonts].some(
          (font) => font.family.includes("Inter") && font.status === "loaded",
        ),
      ),
    ).toBe(true);
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") await page.getByRole("button", { name: "Use dark theme" }).click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      await guest.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toContainText("Unassigned");
      const box = await dialog.boundingBox();
      expect(box && box.x >= 0 && box.x + box.width <= width).toBe(true);
      await page.keyboard.press("Escape");
      await expect(guest).toBeFocused();
    }
    expect(failures).toEqual([]);
  });
}
