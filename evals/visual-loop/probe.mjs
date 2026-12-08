// The generation agent runs this file from its own app with its locked dependencies.
import { execFileSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { preview } from "vite";

const dir = "test-results/preflight";
const url = `http://127.0.0.1:${Number(process.argv[2])}`;
const record = { url, steps: {} };
function save() {
  writeFileSync(`${dir}/steps.json`, JSON.stringify(record, null, 2) + "\n");
}
async function step(name, work) {
  try {
    await work();
    record.steps[name] = { outcome: "pass" };
  } catch (error) {
    const lines = String(error.message).split("\n");
    const cause = lines.find(line => /EPERM|permission denied|not permitted|EADDRINUSE|Executable doesn't exist/i.test(line));
    record.steps[name] = { outcome: "failed", reason: [lines[0], cause].filter((v, i, a) => v && a.indexOf(v) === i).join(" · ").slice(0, 600) };
  }
  save();
  return record.steps[name].outcome === "pass";
}
let server, browser, page;
try {
  const built = await step("build", () => execFileSync("npm", ["run", "build"], { stdio: "inherit" }));
  if (built) await step("preview", async () => {
    server = await preview({ preview: { host: "127.0.0.1", port: Number(process.argv[2]), strictPort: true } });
  });
  await step("chromium", async () => {
    browser = await chromium.launch();
    record.browser = browser.version();
  });
  if (server && browser) {
    if (await step("navigation", async () => {
      page = await browser.newPage({ viewport: { width: 510, height: 760 } });
      const response = await page.goto(url);
      if (!response?.ok()) throw Error("App returned HTTP " + response?.status());
      await page.locator("main").first().waitFor({ state: "attached", timeout: 5000 });
    })) await step("screenshot", async () => {
      const code = randomBytes(4).toString("hex").toUpperCase();
      await page.evaluate(value => {
        const marker = document.createElement("div");
        marker.style.cssText = "position:fixed;inset:20px auto auto 20px;z-index:2147483647;padding:20px;background:white;color:black;font:32px monospace";
        marker.textContent = "Preview " + value;
        document.body.append(marker);
      }, code);
      await page.screenshot({ path: dir + "/preview.png" });
      record.codeSha256 = createHash("sha256").update(code).digest("hex");
    });
  }
} finally {
  await browser?.close();
  if (server) await server.close();
}
console.log(JSON.stringify(record.steps));
