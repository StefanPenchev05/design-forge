import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

const [appArg, mode, receipt] = process.argv.slice(2);
const app = resolve(appArg);
const require = createRequire(join(app, "package.json"));
const { chromium } = require("@playwright/test");
const { preview } = await import(pathToFileURL(require.resolve("vite")));
const server = await preview({ root: app, configFile: false, preview: { host: "127.0.0.1", port: 0 } });
let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 768, height: 900 }, locale: "en-GB", reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("response", r => { if (r.status() >= 400) errors.push(r.status() + " " + r.url()); });
  page.on("requestfailed", r => errors.push(r.url() + " " + r.failure()?.errorText));
  const scripts = () => page.evaluate(() => performance.getEntriesByType("resource")
    .filter(r => r.name.split("?")[0].endsWith(".js"))
    .map(r => ({ file: new URL(r.name).pathname.split("/").pop(), decodedBodyBytes: r.decodedBodySize })));
  await page.goto("http://127.0.0.1:" + server.httpServer.address().port);
  const trace = page.locator("path.recharts-line-curve");
  await page.getByRole("region", { name: "Iron wash" }).waitFor();
  if (mode === "original") await trace.waitFor();
  await page.waitForLoadState("networkidle");
  const entry = await scripts();
  const openingHasPlot = await trace.count() === 1;
  if (mode !== "original") {
    assert.equal(openingHasPlot, false);
    await page.getByRole("button", { name: "Show plotted trace" }).press("Enter");
  }
  await trace.waitFor();
  await page.waitForLoadState("networkidle");
  const afterPlot = await scripts();
  const path = await trace.getAttribute("d");
  assert.equal(path.match(/M/g).length, 2);
  assert.equal(await page.locator(".recharts-line-dot").count(), 6);
  await page.getByText("Exact hourly readings", { exact: true }).press("Enter");
  const readings = page.getByRole("table", { name: /Hourly readings for Iron wash/ });
  assert.match(await readings.innerText(), /Missing/);
  assert.match(await readings.innerText(), /−/);
  await page.getByRole("button", { name: "Sort by absolute peak drift" }).press("Enter");
  const records = page.getByRole("table", { name: "Firing records" });
  assert.ok(await records.locator('th[aria-sort="ascending"],th[aria-sort="descending"]').count());
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 768);
  assert.deepEqual(errors, []);
  await writeFile(receipt, JSON.stringify({ browser: browser.version(), viewport: [768,900], entry, afterPlot,
    openingHasPlot, plottedSegments: 2, observedDots: 6, negativeAndMissingExactValues: true, keyboardSort: true, errors }, null, 2)+"\n");
} finally {
  await browser?.close();
  await server.close();
}
