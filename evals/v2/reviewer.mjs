// External reviewer revision 2. See reviewer.md for the immutable historical revision.
// node evals/v2/reviewer.mjs CASE APP_DIRECTORY OUTPUT_DIRECTORY
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { strict as assert } from "node:assert";
import { stripVTControlCharacters } from "node:util";

const [caseId, inputDir, outputDir] = process.argv.slice(2);
const scenarios = {
  "01-operations": operations,
  "02-access": access,
  "03-reading": reading,
  "04-component": component,
  "05-existing": existing,
};
if (!Object.hasOwn(scenarios, caseId) || !inputDir || !outputDir) {
  throw new Error("Usage: node reviewer.mjs CASE APP_DIRECTORY OUTPUT_DIRECTORY");
}
const app = path.resolve(inputDir);
const out = path.resolve(outputDir);
const fromApp = createRequire(path.join(app, "package.json"));
const { chromium, expect } = fromApp("@playwright/test");
const { preview } = await import(pathToFileURL(fromApp.resolve("vite")));
await mkdir(out, { recursive: true });

const pageState = new WeakMap();
const report = { revision: 2, case: caseId, browser: "", checks: [], views: [], errors: [] };
const server = await preview({
  root: app,
  configFile: false,
  logLevel: "silent",
  preview: { host: "127.0.0.1", port: 0, strictPort: true },
});
let browser;
try {
  const url = "http://127.0.0.1:" + server.httpServer.address().port;
  browser = await chromium.launch();
  report.browser = browser.version();
  for (const [width, height] of [
    [320, 780],
    [510, 760],
    [768, 900],
    [1440, 900],
  ]) {
    await capture(url, width, height, "light");
  }
  if (caseId === "05-existing") await capture(url, 390, 844, "dark");
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    locale: "en-GB",
    timezoneId: "UTC",
    reducedMotion: "reduce",
    colorScheme: "light",
    deviceScaleFactor: 1,
  });
  const page = await observedPage(ctx, "interactions", 390, 844, "light");
  page.setDefaultTimeout(4000);
  await page.goto(url);
  await settled(page);
  await scenarios[caseId](page);
  await settled(page);
  await ctx.close();
} finally {
  await browser?.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
  await writeFile(path.join(out, "checks.json"), JSON.stringify(report, null, 2) + "\n");
}
const problems = report.checks.filter((row) => row.outcome === "issue");
console.log(
  caseId,
  report.checks.length - problems.length,
  "checks passed,",
  problems.length,
  "check issues,",
  report.errors.length,
  "page or resource errors",
);
if (problems.length || report.errors.length) process.exitCode = 1;

async function observedPage(ctx, phase, width, height, theme) {
  const page = await ctx.newPage();
  pageState.set(page, "initial navigation");
  const requests = new WeakMap();
  const record = (kind, detail, request) => report.errors.push({
    phase, width, height, theme, state: requests.get(request) ?? pageState.get(page),
    route: new URL(page.url()).pathname, kind, detail,
    ...(request && { resource: new URL(request.url()).pathname, type: request.resourceType() }),
  });
  page.on("pageerror", error => record("pageerror", error.message));
  page.on("request", request => requests.set(request, pageState.get(page)));
  page.on("requestfailed", request => record("requestfailed", request.failure()?.errorText, request));
  page.on("response", response => {
    if (response.status() >= 400) record("http", response.status(), response.request());
  });
  return page;
}

async function settled(page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.allSettled([...document.images].map((image) => image.decode()));
  });
}

async function capture(url, width, height, theme) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    locale: "en-GB",
    timezoneId: "UTC",
    reducedMotion: "reduce",
    colorScheme: theme,
  });
  const page = await observedPage(ctx, "capture", width, height, theme);
  await page.goto(url);
  await settled(page);
  const name = `${width}-${theme}.jpg`;
  await page.screenshot({ path: path.join(out, name), type: "jpeg", quality: 80, fullPage: true });
  const layout = await page.evaluate(() => ({
    pageWidth: document.documentElement.scrollWidth,
    viewport: innerWidth,
    brokenImages: [...document.images].filter((el) => el.currentSrc && !el.naturalWidth).length,
  }));
  const view = { file: name, width, height, theme, ...layout };
  if (width === 1440 || theme === "dark") view.contrast = await page.evaluate(sampleContrast);
  report.views.push(view);
  await check(page, "layout", `${width}px ${theme} viewport and decoded images`, () => {
    assert.ok(layout.pageWidth <= layout.viewport, "page width " + layout.pageWidth);
    assert.equal(layout.brokenImages, 0, "broken image count");
  });
  await ctx.close();
}

// Computed sRGB foreground over the nearest opaque ancestor surface.
// Sample visible direct text. Report complex backgrounds and effects as unresolved.
function sampleContrast() {
  const samples = new Map();
  const unresolved = new Set();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  function color(css) {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data];
  }
  function luminance(rgb) {
    const linear = rgb.slice(0, 3).map((channel) => {
      const n = channel / 255;
      return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
    });
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  }
  for (const el of document.body.querySelectorAll("*")) {
    if (el.closest("[hidden], [aria-hidden=true], :disabled, script, style, svg, select")) continue;
    const label = [...el.childNodes]
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent.trim())
      .join(" ")
      .trim();
    if (!label || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
      continue;
    const style = getComputedStyle(el);
    const box = el.getBoundingClientRect();
    if (box.width <= 1 || box.height <= 1) continue;
    const fg = color(style.color);
    let bg;
    let complex = fg[3] !== 255;
    for (let a = el; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.opacity !== "1" || s.mixBlendMode !== "normal" || s.filter !== "none") complex = true;
      if (bg) continue;
      if (s.backgroundImage !== "none") complex = true;
      const layer = color(s.backgroundColor);
      if (layer[3] === 255) bg = layer;
      else if (layer[3] !== 0) complex = true;
    }
    if (complex || !bg) {
      unresolved.add(label.slice(0, 64));
      continue;
    }
    const levels = [luminance(fg), luminance(bg)].sort((a, b) => a - b);
    const ratio = (levels[1] + 0.05) / (levels[0] + 0.05);
    const px = parseFloat(style.fontSize);
    const target = px >= 24 || (px >= 56 / 3 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    const key = [fg, bg, target].join("/");
    if (!samples.has(key))
      samples.set(key, {
        text: label.slice(0, 64),
        fg: fg.slice(0, 3),
        bg: bg.slice(0, 3),
        ratio: Number(ratio.toFixed(3)),
        target,
        pass: ratio >= target,
      });
  }
  return { pairs: [...samples.values()], unresolved: [...unresolved] };
}

async function check(page, group, name, exercise) {
  pageState.set(page, name);
  try {
    await exercise();
    report.checks.push({ group, name, outcome: "pass" });
  } catch (error) {
    const message = stripVTControlCharacters(String(error.message));
    report.checks.push({ group, name, outcome: "issue", detail: message.slice(0, 650) });
  }
}
function action(page, name) {
  return page
    .getByRole("button", { name })
    .or(page.getByRole("link", { name }))
    .filter({ visible: true })
    .first();
}
async function stateImage(page, name) {
  await settled(page);
  const file = name + "-390.jpg";
  await page.screenshot({ path: path.join(out, file), quality: 80, fullPage: true });
  report.views.push({ file, width: 390, height: 844, theme: "light", state: name });
}

async function operations(page) {
  const body = page.locator("body");
  const filter = page
    .getByRole("checkbox", { name: /ready only/i })
    .or(page.getByRole("switch", { name: /ready only/i }))
    .or(action(page, /ready only/i))
    .filter({ visible: true })
    .first();
  await check(page, "function", "four loads, two ready and thirty pieces", async () => {
    for (const name of ["Ash glaze tests", "Mug handles", "Slip bowls", "Platter slabs"]) {
      await expect(body).toContainText(name);
    }
    const text = (await body.innerText()).replace(/\s+/g, " ");
    assert.match(
      text,
      /(?:(?:ready(?: loads)?|loads ready)\D{0,15}2\b|\b2\s+(?:loads?\s+)?ready)/i,
    );
    assert.match(text, /(?:pieces\D{0,15}30\b|\b30\s+(?:total\s+)?pieces)/i);
  });
  await check(page, "keyboard", "ready filter is keyboard operable", async () => {
    await filter.focus();
    await expect(filter).toBeFocused();
    await page.keyboard.press("Space");
    await expect(
      page.getByText("Mug handles", { exact: true }).filter({ visible: true }),
    ).toHaveCount(0);
    await expect(body).toContainText("Ash glaze tests");
  });
  await check(page, "function", "start first eligible load and recover complete queue", async () => {
    await action(page, /start firing/i).press("Enter");
    await expect(
      page.getByText("Ash glaze tests", { exact: true }).filter({ visible: true }),
    ).toHaveCount(0);
    await expect(body).toContainText("Slip bowls");
    await expect(filter).toBeFocused();
    const label = page.locator("label").filter({ hasText: /ready only/i, visible: true });
    if (await label.count()) {
      assert.ok(await label.evaluate((el, control) => el.control === control, await filter.elementHandle()));
      await label.click();
    } else {
      await filter.click();
    }
    await expect(body).toContainText("Ash glaze tests");
    await expect(body).toContainText("Mug handles");
    const available = page
      .getByRole("button", { name: /start firing/i })
      .and(page.locator(":enabled:not([aria-disabled=true])"))
      .filter({ visible: true });
    assert.equal(await available.count(), 1);
    const text = (await body.innerText()).replace(/\s+/g, " ");
    assert.match(text, /(?:(?:ready(?: loads)?|loads ready)\D{0,15}1\b|\b1\s+(?:load\s+)?ready)/i);
    assert.match(text, /(?:pieces\D{0,15}30\b|\b30\s+(?:total\s+)?pieces)/i);
    const changedRow = await page
      .getByText("Ash glaze tests", { exact: true })
      .filter({ visible: true })
      .first()
      .evaluate((el) => {
        for (let parent = el.parentElement; parent; parent = parent.parentElement) {
          if (parent.textContent.includes("Mug handles")) return false;
          if (/firing/i.test(parent.textContent)) return true;
        }
        return false;
      });
    assert.ok(changedRow, "Ash glaze tests has no Firing state associated with its row");
  });
}

async function access(page) {
  const email = page.getByRole("textbox", { name: /email/i }).first();
  const password = page
    .locator('input[autocomplete="current-password"],input[type="password"]')
    .first();
  const signIn = action(page, /^sign in$/i);
  const credentials = ["rota@example.test", "TuesdayBench7", "wrong-password"];
  let sent = false;
  let logged = false;
  page.on("console", (message) => {
    if (credentials.some((value) => message.text().includes(value))) logged = true;
  });
  await page.route("**/*", (route) => {
    const req = route.request();
    if (
      credentials.some((value) =>
        (decodeURIComponent(req.url()) + (req.postData() || "")).includes(value),
      )
    ) {
      sent = true;
      return route.abort();
    }
    return route.continue();
  });
  await check(page, "accessibility", "labels, autofill and password visibility", async () => {
    await expect(email).toHaveAttribute("autocomplete", /email|username/);
    await expect(password).toHaveAccessibleName(/password/i);
    await expect(password).toHaveAttribute("autocomplete", "current-password");
    await action(page, /show(?: the)? password|^show$/i).click();
    await expect(page.locator('input[autocomplete="current-password"]')).toHaveAttribute(
      "type",
      "text",
    );
    await action(page, /hide(?: the)? password|^hide$/i).click();
  });
  await check(page, "function", "invalid attempt keeps email, offers recovery", async () => {
    await email.fill("rota@example.test");
    await password.fill("wrong-password");
    await page.evaluate(() => {
      document.documentElement.dataset.observedSubmission = "idle";
      const observer = new MutationObserver(() => {
        const busy = document.querySelector(
          "form button:disabled, button[type=submit]:disabled, form [aria-disabled=true], [aria-busy=true]",
        );
        if (busy) {
          document.documentElement.dataset.observedSubmission = "busy";
          observer.disconnect();
        }
      });
      observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    });
    await signIn.press("Enter");
    await expect(page.locator("body")).toContainText(
      /incorrect|invalid|didn.t match|doesn.t match|try again|couldn.t|check your/i,
    );
    await expect(email).toHaveValue("rota@example.test");
    await expect(page.locator("html")).toHaveAttribute("data-observed-submission", "busy");
  });
  await check(page, "function", "local recovery uses entered email and returns to sign in", async () => {
    await action(page, /forgot password/i).click();
    await expect(email).toHaveValue("rota@example.test");
    await action(page, /request reset/i).click();
    await expect(page.locator("body")).toContainText(
      /no (real |actual )?email|email.{0,30}(?:not|never|wasn.t|isn.t) sent|does not send|won.t send/i,
    );
    await stateImage(page, "recovery");
    await action(page, /back to sign in/i).click();
    await expect(signIn).toBeVisible();
  });
  await check(page, "function", "sample credentials lead to shifts", async () => {
    await email.fill("rota@example.test");
    await password.fill("TuesdayBench7");
    await signIn.click();
    await expect(page.getByRole("heading", { name: /your shifts/i })).toBeVisible();
    const stored = await page.evaluate(() =>
      [...Object.values(localStorage), ...Object.values(sessionStorage)].join(" "),
    );
    assert.ok(
      !credentials.some((value) => stored.includes(value)),
      "Sample credentials in browser storage",
    );
    assert.ok(!logged && !sent, "Sample credentials reached console or attempted network request");
  });
}

async function reading(page) {
  const headings = ["Read the service day", "After midnight", "When the clocks change"];
  await check(page, "function", "article identity, ordered sections and service example", async () => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Whose Saturday is it when the last bus leaves after midnight?",
    );
    const body = await page.locator("body").innerText();
    assert.match(body, /Lila North/i);
    assert.match(body, /13 June 2026|June 13,? 2026/i);
    assert.match(body, /00:35/);
    const ordered = await page.getByRole("heading").allTextContents();
    let last = -1;
    for (const heading of headings) {
      const index = ordered.findIndex((text) => text.trim() === heading);
      assert.ok(index > last, "Missing or out-of-order heading: " + heading);
      last = index;
    }
  });
  await check(page, "keyboard", "section links reach their targets by keyboard", async () => {
    for (const heading of headings) {
      const link = page
        .getByRole("link", { name: heading, exact: true })
        .filter({ visible: true })
        .first();
      await link.focus();
      await expect(link).toBeFocused();
      await page.keyboard.press("Enter");
      const hash = new URL(page.url()).hash;
      assert.ok(hash.length > 1);
      if (heading === "After midnight") assert.equal(hash, "#after-midnight");
      const target = page.locator(
        '[id="' + decodeURIComponent(hash.slice(1)).replaceAll('"', '\\"') + '"]',
      );
      await expect(target).toBeInViewport();
      if (heading === "After midnight") {
        await expect(target).toContainText(heading);
        await stateImage(page, "section");
      }
    }
  });
}

async function component(page) {
  const label = page.getByRole("textbox", { name: /shelf label/i });
  const note = page.getByRole("textbox", { name: /repair note/i });
  const body = page.locator("body");
  async function associatedError(field) {
    const text = await field.evaluate((el) => {
      const ids = [el.getAttribute("aria-describedby"), el.getAttribute("aria-errormessage")]
        .filter(Boolean)
        .join(" ");
      return ids
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent || "")
        .join(" ");
    });
    assert.match(text, /required|blank|empty|enter|long|limit|characters|shorten|remove|reduce/i);
  }
  await check(page, "accessibility", "blank form identifies a field error", async () => {
    await action(page, /save label/i).click();
    assert.ok(
      await label.evaluate(
        (el) => !el.validity.valid || el.getAttribute("aria-invalid") === "true",
      ),
    );
    if (await label.evaluate((el) => el.validity.valid)) await associatedError(label);
  });
  await check(page, "function", "over-limit draft remains editable alongside second draft", async () => {
    await label.fill("A".repeat(21));
    await note.fill("Sharpen blade");
    await action(page, /save label/i).click();
    await expect(label).toHaveValue("A".repeat(21));
    await expect(note).toHaveValue("Sharpen blade");
    await associatedError(label);
    await stateImage(page, "validation");
  });
  await check(page, "function", "independent saves and feedback", async () => {
    await label.fill("Plane");
    await action(page, /save label/i).click();
    await expect(body).toContainText(/label saved/i);
    await expect(note).toHaveValue("Sharpen blade");
    await action(page, /save note/i).click();
    await expect(body).toContainText(/note saved/i);
    await expect(body).toContainText(/label saved/i);
  });
}

async function existing(page) {
  const exportList = action(page, /download guest list/i);
  const search = page.getByRole("searchbox", { name: "Search bookings" });
  const csv = async () => {
    const [file] = await Promise.all([
      page.waitForEvent("download", { timeout: 5000 }),
      exportList.press("Enter"),
    ]);
    assert.equal(file.suggestedFilename(), "guest-list.csv");
    // All fixed fixture values are single-line and comma-free, including empty room.
    const raw = (await readFile(await file.path(), "utf8")).replace(/^\uFEFF/, "").trimEnd();
    return raw
      .split(/\r?\n/)
      .map((line) => line.split(",").map((value) => value.replace(/^"(.*)"$/, "$1")));
  };
  await check(
    page,
    "keyboard",
    "keyboard download contains complete ordered data and blank room",
    async () => {
      await expect(page.getByText("7 of 7 bookings", { exact: false }).first()).toBeVisible();
      await exportList.focus();
      await expect(exportList).toBeFocused();
      const rows = await csv();
      assert.deepEqual(rows[0], ["Reference", "Guest", "Arrival", "Room", "Status"]);
      const fixture = JSON.parse(await readFile(path.join(app, "src/data/arrivals.json"), "utf8"));
      assert.deepEqual(
        rows.slice(1),
        fixture.map((row) => [row.id, row.guest, row.time, row.room ?? "", row.status]),
      );
      const feedback = page
        .locator("[role=status],[aria-live=polite]")
        .filter({ hasText: /download|export|csv/i });
      await expect(feedback.first()).toBeAttached();
    },
  );
  await check(page, "function", "filtered download reflects local check-in, focus returns", async () => {
    await search.fill("Amira");
    const open = page.getByRole("button", { name: "View Amira Benali" });
    await open.click();
    await page.getByRole("button", { name: "Check in guest" }).click();
    await expect(open).toBeFocused();
    const rows = await csv();
    assert.deepEqual(rows.slice(1), [
      ["AH-2043", "Amira Benali", "14:00", "08 · Terrace", "Checked in"],
    ]);
  });
  await check(page, "function", "no matches make export unavailable, clear restores action", async () => {
    await search.fill("unmatched guest");
    await expect(page.getByText("No bookings match these filters.")).toBeVisible();
    assert.ok(
      !(await exportList.count()) ||
        !(await exportList.isVisible()) ||
        (await exportList.isDisabled()),
      "Export remains available with zero matches",
    );
    await stateImage(page, "empty");
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(search).toBeFocused();
    await expect(exportList).toBeEnabled();
  });
}
