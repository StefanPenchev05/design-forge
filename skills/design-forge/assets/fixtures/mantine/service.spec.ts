import { expect, test, type Locator } from "@playwright/test";
import { writeFile } from "node:fs/promises";

async function colors(element: Locator) {
  return element.evaluate(el => {
    const style = getComputedStyle(el);
    let background = style.backgroundColor;
    for (let parent = el.parentElement; background === "rgba(0, 0, 0, 0)" && parent; parent = parent.parentElement) {
      background = getComputedStyle(parent).backgroundColor;
    }
    const luminance = (rgb: string) => {
      const channels = rgb.match(/\d+/g)!.slice(0, 3).map(n => Number(n) / 255)
        .map(n => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const a = luminance(style.color);
    const b = luminance(background);
    return { foreground: style.color, background, contrast: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) };
  });
}

for (const appearance of ["paper", "night"]) {
  for (const width of [320, 768, 1440]) {
    test(appearance + " service review at " + width + "px", async ({ page }, info) => {
      const faults: string[] = [];
      page.on("pageerror", error => faults.push(error.message));
      page.on("response", response => { if (response.status() >= 400) faults.push(String(response.status()) + " " + response.url()); });
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const mode = page.getByLabel("Appearance");
      const interval = page.getByRole("textbox", { name: /Service interval/ });
      const note = page.getByRole("textbox", { name: "Service note" });
      const review = page.getByRole("button", { name: "Review changes" });
      const record = page.getByRole("region", { name: "Foil press 03" });
      await note.fill("Inspect the impression roller.");
      await mode.selectOption(appearance);
      await expect(note).toHaveValue("Inspect the impression roller.");
      await expect(page.locator("html")).toHaveAttribute("data-mantine-color-scheme", appearance === "paper" ? "light" : "dark");
      await interval.fill("0");
      await interval.press("Enter");
      await expect(interval).toBeFocused();
      await expect(interval).toHaveAttribute("aria-invalid", "true");
      await expect(interval).toHaveAccessibleDescription(/Enter a whole number/);
      const error = await colors(page.getByText("Enter a whole number from 1 to 2,000."));
      await interval.fill("300");
      await expect(page.getByText("Enter a whole number from 1 to 2,000.")).toHaveCount(0);
      await expect(interval).toHaveAccessibleDescription(/Use a whole number/);
      const heading = page.getByRole("heading", { name: "Press maintenance" });
      const action = await colors(review);
      expect(action.background).toBe(appearance === "paper" ? "rgb(129, 50, 31)" : "rgb(242, 199, 116)");
      const typography = await heading.evaluate(el => getComputedStyle(el).fontFamily);
      const radius = await review.evaluate(el => getComputedStyle(el).borderTopLeftRadius);
      expect(typography).toContain(appearance === "paper" ? "Georgia" : "system-ui");
      expect(parseFloat(radius)).toBeCloseTo(appearance === "paper" ? 2.4 : 10.4);
      const form = await page.getByRole("form").boundingBox();
      const equipment = await record.boundingBox();
      if (width === 320) expect(form!.y).toBeGreaterThan(equipment!.y);
      else expect(form!.x).toBeGreaterThan(equipment!.x);
      await note.press("Tab");
      await expect(review).toBeFocused();
      const focus = await review.evaluate(el => getComputedStyle(el).outline);
      expect(focus).toContain(appearance === "paper" ? "rgb(22, 95, 131)" : "rgb(147, 219, 255)");
      expect(focus).toContain("3px");
      await page.screenshot({path: info.outputPath("editor.png"), fullPage: true});
      await review.press("Enter");
      const dialog = page.getByRole("dialog", { name: "Confirm service plan" });
      const cancel = dialog.getByRole("button", { name: "Keep editing" });
      const save = dialog.getByRole("button", { name: "Save plan" });
      await expect(cancel).toBeFocused();
      await cancel.press("Shift+Tab");
      await expect(save).toBeFocused();
      await save.press("Tab");
      await expect(cancel).toBeFocused();
      await cancel.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(review).toBeFocused();
      await expect(record).toContainText("240");
      await expect(note).toHaveValue("Inspect the impression roller.");
      await review.click();
      await expect(dialog).toContainText("300 hours");
      await expect(cancel).toBeFocused();
      await expect(dialog).toHaveCSS("opacity", "1");
      const dialogColors = await colors(dialog);
      expect(dialogColors.background).toBe(appearance === "paper" ? "rgb(255, 253, 246)" : "rgb(35, 53, 53)");
      const bounds = await dialog.boundingBox();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
      expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(900);
      const measurements = { width, appearance, typography, radius, focus, heading: await colors(heading),
        field: await colors(interval), action, error, dialog: dialogColors, dialogBounds: bounds };
      await writeFile(info.outputPath("measurements.json"), JSON.stringify(measurements, null, 2));
      for (const pair of [measurements.heading, measurements.field, action, error, dialogColors]) expect(pair.contrast).toBeGreaterThanOrEqual(4.5);
      await page.screenshot({path: info.outputPath("confirmation.png")});
      await save.click();
      await expect(dialog.getByRole("status")).toHaveText("Saving plan…");
      await expect(cancel).toBeDisabled();
      await save.press("Escape");
      await expect(dialog).toBeVisible();
      await expect(dialog).toBeHidden();
      await expect(review).toBeFocused();
      await expect(record).toContainText("300");
      await expect(record).toContainText("Inspect the impression roller.");
      await expect(page.getByRole("status")).toHaveText("Service plan saved for this visit.");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect(faults).toEqual([]);
    });
  }
}
