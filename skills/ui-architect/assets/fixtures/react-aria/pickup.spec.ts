import { expect, test } from "@playwright/test";

test("forwards field props and the input ref, retains drafts and associates the right error", async ({ page }) => {
  await page.goto("/");
  const name = page.getByRole("textbox", { name: "Collector name" });
  const reference = page.getByRole("textbox", { name: "Order reference" });
  await expect(name).toHaveAttribute("name", "collector");
  await expect(name).toHaveAttribute("autocomplete", "name");
  await expect(reference).toHaveAttribute("maxlength", "16");
  await reference.fill("PF-32");
  await page.getByRole("button", { name: "Save plan" }).press("Enter");
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAccessibleDescription(/Use the name on the order.*Enter the collector’s name/);
  await expect(reference).toHaveAccessibleDescription("Optional. Up to 16 characters.");
  await expect(reference).toHaveValue("PF-32");
  await name.fill("Alex Reed");
  await expect(name).toHaveAccessibleDescription("Use the name on the order.");
  await page.getByRole("button", { name: "Save plan" }).click();
  await expect(page.getByRole("status")).toContainText("Alex Reed · PF-32 · Bindery counter · 2026-12-10");
});

test("an incomplete civil date keeps the draft and returns focus to date entry", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("textbox", { name: "Collector name" }).fill("Alex Reed");
  const date = page.getByRole("group", { name: "Pickup date" });
  const day = date.getByRole("spinbutton", { name: "day, Pickup date" });
  await day.press("Backspace");
  await day.press("Backspace");
  await expect(day).toHaveAttribute("data-placeholder", "true");
  await page.getByRole("button", { name: "Save plan" }).press("Enter");
  await expect(day).toBeFocused();
  await expect(date).toHaveAccessibleDescription(/Enter a complete pickup date/);
  await expect(page.getByRole("status")).toBeEmpty();
  await expect(page.getByRole("textbox", { name: "Collector name" })).toHaveValue("Alex Reed");
  await day.press("1");
  await day.press("1");
  await page.getByRole("button", { name: "Save plan" }).press("Enter");
  await expect(page.getByRole("status")).toContainText("2026-12-11");
  await expect(page.getByText("Enter a complete pickup date.")).toHaveCount(0);
});

for (const width of [320, 768, 1440]) {
  test(`select and edit the date with the keyboard at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.getByRole("textbox", { name: "Collector name" }).fill("Alex Reed");
    const desk = page.getByRole("button", { name: /Collection desk/ });
    await desk.press("Space");
    const list = page.getByRole("listbox", { name: "Collection desk" });
    await expect(list.getByRole("option", { selected: true })).toHaveText("Bindery counter");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Escape");
    await expect(desk).toBeFocused();
    await expect(desk).toContainText("Bindery counter");
    await desk.press("Space");
    await expect(list).toBeVisible();
    const bounds = await list.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(800);
    await page.screenshot({ path: testInfo.outputPath("open-desk.png") });
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(desk).toBeFocused();
    await expect(desk).toContainText("Edition room");
    const segments = page.getByRole("group", { name: "Pickup date" }).getByRole("spinbutton");
    await expect(segments.first()).toHaveAccessibleName("day, Pickup date");
    await segments.first().press("ArrowUp");
    await page.getByRole("button", { name: "Save plan" }).press("Enter");
    await expect(page.getByRole("status")).toContainText("Edition room · 2026-12-11");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
