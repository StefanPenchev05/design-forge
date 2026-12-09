import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

const [appArg, outputArg] = process.argv.slice(2);
const app = resolve(appArg);
const out = resolve(outputArg);
const require = createRequire(join(app, "package.json"));
const { chromium, expect } = require("@playwright/test");
const { preview } = await import(pathToFileURL(require.resolve("vite")));
await mkdir(out, { recursive: true });
const server = await preview({ root: app, configFile: false, preview: { host: "127.0.0.1", port: 0 } });
let browser;
const states = [];
try {
  browser = await chromium.launch();
  const url = new URL("/examples/components", server.resolvedUrls.local[0]).href;
  for (const width of [320, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, locale: "en-GB" });
    const diagnostics = [];
    page.on("console", msg => {
      if (["warning", "error"].includes(msg.type())) diagnostics.push(msg.text());
    });
    page.on("pageerror", error => diagnostics.push(error.message));
    page.on("response", response => { if (response.status() >= 400) diagnostics.push(String(response.status()) + " " + response.url()); });
    await page.goto(url);
    const input = page.getByLabel("Recording title");
    const save = page.getByRole("button", { name: "Save title" });
    await expect(input).toBeVisible();
    await save.focus();
    await page.keyboard.press("Enter");
    await expect(input).toBeFocused();
    await expect(input).toHaveAccessibleDescription(/Give this recording a title/);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(out, width + "-invalid.png") });
    await input.fill("Stencil proof");
    await input.press("Enter");
    await expect(page.getByRole("status")).toContainText("Saved “Stencil proof”");
    const status = await page.getByRole("status").innerText();
    await page.getByRole("button", { name: "Clear saved title" }).click();
    await expect(input).toBeFocused();
    await expect(input).toHaveValue("");
    states.push({
      width, route: new URL(page.url()).pathname, title: await page.title(), status,
      overlay: await page.locator("vite-error-overlay, nextjs-portal [data-nextjs-dialog-overlay]").count(),
      validLabel: await input.count() === 1,
      recovered: true, keyboardRejectionFocus: true, diagnostics,
      horizontalOverflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    });
    await page.close();
  }
  await writeFile(join(out, "checks.json"), JSON.stringify({ engine: browser.version(), states }, null, 2) + "\n");
  if (states.some(s => s.overlay || s.diagnostics.length || s.horizontalOverflow || !s.title))
    throw new Error("Review captured a diagnostic, blank title, overlay or overflow");
} finally {
  await browser?.close();
  await server.close();
}
