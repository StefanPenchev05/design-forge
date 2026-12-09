import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(new URL("../../../skills/ui-architect/assets/starter/package.json", import.meta.url));
const { chromium } = require("playwright");
const browser = await chromium.launch();
const sample = new URL("consumer/index.html", import.meta.url);
const result = { chromium: browser.version(), inputHashes: {}, attempts: [] };
for (const name of ["index.html", "editor.js"]) {
  const contents = await readFile(new URL(name, sample));
  result.inputHashes[name] = createHash("sha256").update(contents).digest("hex");
}
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  await page.goto(sample.href);
  for (const id of ["batch", "pot"]) {
    const form = page.locator("#" + id);
    const input = form.getByLabel("Kiln location");
    for (const supplied of ["Rack 5", "Rack 2"]) {
      await input.fill(supplied);
      await input.press("Enter");
      const message = supplied === "Rack 5" ? "Rack 5 is closed. Choose another rack." : "Slip saved.";
      await form.getByText(message, { exact: true }).waitFor();
      const value = await input.inputValue();
      assert.equal(value, id === "batch" ? "" : supplied);
      result.attempts.push({ id, supplied, value, message });
    }
  }
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
} finally {
  await browser.close();
}
