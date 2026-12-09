import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { writeFile } from "node:fs/promises";

const require = createRequire(resolve("skills/ui-architect/assets/starter/package.json"));
const { chromium } = require("playwright");
const targets = [
  ["old-layout-route", "https://m3.material.io/foundations/layout/understanding-layout/overview", /adapt|hierarch/i],
  ["layout", "https://m3.material.io/foundations/layout/layout-overview/overview", /adapt|hierarch/i],
  ["roles", "https://m3.material.io/styles/color/roles", /surface|on.primary/i],
  ["interaction", "https://m3.material.io/foundations/interaction/states/overview", /focus|press|hover/i],
  ["motion", "https://m3.material.io/styles/motion/overview", /transition|expressive|spring/i],
];
const browser = await chromium.launch();
const observations = [];
try {
  for (const [subject, url, expected] of targets) {
    const page = await browser.newPage();
    try {
      const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 18000 });
      await page.waitForFunction(
        text => document.body.innerText.trim().length > 700 && new RegExp(text, "i").test(document.body.innerText),
        expected.source,
        { timeout: 14000 },
      );
      const result = await page.evaluate(source => {
        const main = document.querySelector("main") || document.body;
        return {
          heading: main.querySelector("h1")?.textContent?.trim() || null,
          foundSubjectInContent: new RegExp(source, "i").test(main.innerText),
          contentCharacters: main.innerText.trim().length,
        };
      }, expected.source);
      observations.push({ subject, url, resolved: page.url(), status: response?.status(), ...result });
    } catch (error) {
      observations.push({ subject, url, resolved: page.url(), error: String(error).split("\n")[0] });
    } finally { await page.close(); }
  }
  await writeFile(join(resolve(process.argv[2]), "material-render.json"),
    JSON.stringify({ engine: browser.version(), observations }, null, 2) + "\n");
} finally { await browser.close(); }
