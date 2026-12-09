import { expect, test } from "@playwright/test";
import { writeFile } from "node:fs/promises";

for (const width of [320, 768, 1440]) {
  test("compare firings and inspect a gap at " + width + "px", async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: width === 768 ? "no-preference" : "reduce" });
    const faults: string[] = [];
    page.on("pageerror", e => faults.push(e.message));
    page.on("response", r => { if (r.status() >= 400) faults.push(r.status() + " " + r.url()); });
    await page.goto("/");
    const records = page.getByRole("table", { name: "Firing records" });
    const trace = page.getByRole("region", { name: "Iron wash" });
    const line = page.locator("path.recharts-line-curve");
    await expect(trace).toContainText("+12 °C at hour 3");
    await expect(trace).toContainText("Missing at hour 4");
    await expect(line).toBeVisible();
    await expect.poll(async () => (await line.getAttribute("d"))?.match(/M/g)?.length).toBe(2);
    await expect(page.locator(".recharts-line-dot")).toHaveCount(6);
    await expect(page.getByRole("status")).toContainText("5 records · Iron wash selected");
    const sort = records.getByRole("button", { name: "Sort by absolute peak drift" });
    await sort.press("Enter");
    await expect(sort).toBeFocused();
    await expect(records.getByRole("columnheader").last()).toHaveAttribute("aria-sort","descending");
    await expect(records.getByRole("row").nth(1)).toContainText("Tenmoku");
    await expect(trace).toBeVisible();
    const radio = records.getByRole("radio", { name: /Tenmoku/ });
    await radio.check();
    await expect(page.getByRole("region", { name: "Tenmoku" })).toContainText("+16 °C at hour 3");
    await radio.press("ArrowDown");
    await expect(records.getByRole("radio", { name: /Iron wash/ })).toBeChecked();
    const filter = page.getByRole("searchbox", { name:"Find a firing" });
    await filter.fill("West");
    await expect(page.getByRole("status")).toContainText("2 records · Ash glaze selected");
    await expect(filter).toBeFocused();
    await expect(page.getByRole("region", { name:"Ash glaze" })).toContainText("−8 °C at hour 2");
    await filter.fill("no-such-run");
    await expect(page.getByText("No matching firings.", { exact: false })).toBeVisible();
    await expect(page.locator(".plot")).toHaveCount(0);
    await page.getByRole("button", { name:"Clear filter" }).press("Enter");
    await expect(filter).toBeFocused();
    await expect(trace).toBeVisible();
    await expect(records.getByRole("columnheader").last()).toHaveAttribute("aria-sort","descending");

    const details = trace.locator("summary");
    await details.press("Enter");
    const exact = page.getByRole("table", { name:"Hourly readings for Iron wash" });
    await expect(exact.getByRole("row").nth(3)).toHaveText("3530542+12");
    await expect(exact.getByRole("row").nth(4)).toHaveText("4720Missing—");
    await expect(details).toBeFocused();
    await expect(line).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({path:info.outputPath("journal.png"),fullPage:true});
    const measurement = await page.evaluate(() => {
      const css = (selector: string) => getComputedStyle(document.querySelector(selector)!);
      const plot = document.querySelector(".plot")!.getBoundingClientRect();
      const svg = document.querySelector(".plot svg")!.getBoundingClientRect();
      return { viewport: innerWidth, documentWidth: document.documentElement.scrollWidth,
        plotWidth: plot.width, svgWidth: svg.width, plotHeight: plot.height,
        reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
        activeAnimations: document.getAnimations().filter(a => a.playState === "running").length,
        path: document.querySelector(".recharts-line-curve")!.getAttribute("d"),
        marks: document.querySelectorAll(".recharts-line-dot").length, trace: css(".recharts-line-curve").stroke,
        surface: css(".trace").backgroundColor, heading: css("h1").color, canvas: css("body").backgroundColor,
        rootCanvas: css(":root").backgroundColor, muted: css(".key").color, focus: css("summary").outline,
        selected: css('tr[data-selected="true"]').backgroundColor };
    });
    expect(measurement.documentWidth).toBeLessThanOrEqual(width);
    // ResponsiveContainer rounds its observed content width to the nearest pixel.
    expect(measurement.svgWidth).toBe(Math.round(measurement.plotWidth));
    expect(measurement.activeAnimations).toBe(0);
    expect(faults).toEqual([]);
    await writeFile(info.outputPath("measurements.json"), JSON.stringify(measurement,null,2));
  });
}

test("load failure can be retried from the keyboard", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  let first = true;
  await page.route("**/firings.json", async route => {
    if (first) { first = false; await gate; await route.fulfill({ status:503, body:"Unavailable" }); }
    else await route.continue();
  });
  await page.goto("/");
  await expect(page.getByRole("status")).toHaveText("Loading firing records…");
  release();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByRole("button", {name:"Retry"}).press("Enter");
  await expect(page.getByRole("heading", {name:"Firing journal"})).toBeFocused();
  await expect(page.getByRole("table", {name:"Firing records"})).toBeVisible();
});

test("an empty log offers no misleading chart or measurements", async ({ page }) => {
  await page.route("**/firings.json", route => route.fulfill({json:{targets:[], firings:[]}}));
  await page.goto("/");
  await expect(page.getByText("No firings recorded.")).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("0 records · no selection");
  await expect(page.locator(".plot")).toHaveCount(0);
});
