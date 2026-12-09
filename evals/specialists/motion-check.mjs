import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { preview } from "vite";

const [root, resultFile] = process.argv.slice(2);
const server = await preview({ root, preview: { host: "127.0.0.1", port: 0 } });
let browser;
try {
  browser = await chromium.launch();
  const results = [];
  for (const reducedMotion of ["no-preference", "reduce"]) {
    const page = await browser.newPage({ reducedMotion });
    await page.goto("http://127.0.0.1:" + server.httpServer.address().port);
    const reverse = page.getByRole("button", { name: "Reverse order" });
    await reverse.waitFor();
    await page.evaluate(() => {
      window.sampleFrames = [];
      function record() {
        const sample = [...document.querySelectorAll("li")].find(el => el.textContent === "Ochre");
        if (sample) window.sampleFrames.push(getComputedStyle(sample).transform);
        requestAnimationFrame(record);
      }
      requestAnimationFrame(record);
    });
    await reverse.press("Enter");
    await page.waitForFunction(() => document.querySelector("li")?.textContent === "Chalk");
    const control = page.getByRole("button", { name: /Slate/ });
    await control.press("Enter");
    await page.waitForFunction(() => document.querySelector("button:last-of-type")?.textContent === "Restore Slate");
    if (reducedMotion === "no-preference") {
      await page.waitForFunction(() => {
        const exiting = document.querySelector('li[aria-hidden="true"]');
        return exiting && Number(getComputedStyle(exiting).opacity) < 0.99;
      }, undefined, { timeout: 2000 });
    }
    await control.press("Enter");
    await page.waitForFunction(() => {
      const rows = [...document.querySelectorAll("li")];
      return rows.length === 3 && rows.every(el => el.getAttribute("aria-hidden") !== "true") &&
        rows.map(el => el.textContent).join(",") === "Chalk,Ochre,Slate";
    });
    await page.waitForFunction(() => {
      const restored = [...document.querySelectorAll("li")].find(el => el.textContent === "Slate");
      return restored && Number(getComputedStyle(restored).opacity) === 1;
    }, undefined, { timeout: 2000 });
    await control.press("Enter");
    await page.waitForFunction(() => document.querySelectorAll("li").length === 2);
    assert(await control.evaluate(el => el === document.activeElement));
    const displaced = await page.evaluate(() => window.sampleFrames.some(value => {
      if (value === "none") return false;
      const matrix = new DOMMatrixReadOnly(value);
      return Math.abs(matrix.m42) > 0.1 || Math.abs(matrix.m41) > 0.1;
    }));
    assert.equal(displaced, reducedMotion === "no-preference");
    results.push({ reducedMotion, sawDisplacedFrame: displaced, finalRows: await page.getByRole("listitem").allTextContents(), focus: await control.textContent() });
    await page.close();
  }
  await writeFile(resultFile, JSON.stringify({ chromium: browser.version(), results }, null, 2) + "\n");
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}
