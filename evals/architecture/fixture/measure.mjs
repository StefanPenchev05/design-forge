import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";

const [source, output] = process.argv.slice(2);
const root = resolve(source), dest = resolve(output);
mkdirSync(dest, { recursive: true });
const require = createRequire(join(root, "package.json"));
const { chromium } = require("@playwright/test");
const { build, preview } = await import(pathToFileURL(require.resolve("vite")));
const groups = {};
const result = await build({ root, logLevel: "silent", build: { write: false },
  plugins: [{ name: "inspect-module-membership", generateBundle(_options, bundle) {
    for (const item of Object.values(bundle)) {
      if (item.type !== "chunk") continue;
      for (const [file, mod] of Object.entries(item.modules)) {
        const part = file.split("/node_modules/").at(-1)?.split("/");
        const owner = !file.includes("/node_modules/") || !part ? "application / runtime" : part[0].startsWith("@") ? part.slice(0, 2).join("/") : part[0];
        groups[owner] ??= { modules: 0, renderedUtf16Units: 0 };
        groups[owner].modules++;
        groups[owner].renderedUtf16Units += mod.renderedLength ?? 0;
      }
    }
  } }] });
const assets = [];
for (const item of (Array.isArray(result) ? result : [result]).flatMap(r => r.output)) {
  const file = readFileSync(join(root, "dist", item.fileName));
  const captured = Buffer.from(item.type === "chunk" ? item.code : item.source);
  if (!file.equals(captured)) throw Error(`Inspected build differs at ${item.fileName}`);
  assets.push({ file: item.fileName, bytes: file.length, gzip: gzipSync(file).length,
    sha256: createHash("sha256").update(file).digest("hex") });
}
const server = await preview({ root, logLevel: "silent", preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch();
const url = `http://127.0.0.1:${server.httpServer.address().port}`;
const widths = [];
try {
  for (const width of [320, 768, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, locale: "en-GB", timezoneId: "UTC", deviceScaleFactor: 1, colorScheme: "light" });
    const page = await context.newPage();
    const errors = [], states = {};
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", r => errors.push(r.url() + " " + r.failure()?.errorText));
    page.on("response", r => { if (r.status() >= 400) errors.push(r.url() + " " + r.status()); });
    async function capture(state) {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: join(dest, `${width}-${state}.png`) });
      states[state] = await page.evaluate(() => {
        const elements = [...document.querySelectorAll("main *")].filter(e => e.getClientRects().length);
        const overflow = elements.filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 1).map(el => el.tagName + "." + el.className);
        return { documentOverflow: document.documentElement.scrollWidth - innerWidth, overflow,
          visibleFocus: document.activeElement?.matches(":focus-visible"), mainHeading: document.querySelector("h1")?.textContent };
      });
    }
    await page.goto(url);
    await page.getByRole("checkbox", { name: /Select WO-184/ }).waitFor();
    await capture("queue");
    const timing = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0];
      return { domContentLoadedMs: nav.domContentLoadedEventEnd,
        buffers: performance.getEntriesByType("resource").map(e => ({ name: new URL(e.name).pathname, encodedBytes: e.encodedBodySize, durationMs: e.duration })) };
    });
    await page.getByRole("checkbox", { name: /Select WO-184/ }).check();
    await page.getByRole("checkbox", { name: /Select WO-192/ }).check();
    await page.getByRole("link", { name: /Review run sheet/ }).click();
    await page.getByLabel("Assign crew").selectOption("birch");
    await page.getByRole("button", { name: "Confirm run" }).click();
    await page.getByRole("alert").waitFor();
    await capture("capacity");
    await page.getByLabel("Assign crew").selectOption("alder");
    await page.getByRole("button", { name: "Confirm run" }).click();
    await page.getByText("35 min available").waitFor();
    await capture("confirmed");
    widths.push({ width, errors, states, timing });
    await context.close();
  }
} finally { await browser.close(); await server.close(); }
writeFileSync(join(dest, "runtime.json"), JSON.stringify({ fixture: basename(root), node: process.version,
 chromium: browser.version(), playwright: require("@playwright/test/package.json").version, assets, groups, widths }, null, 2) + "\n");
