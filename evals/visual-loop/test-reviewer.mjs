// Exercise the real reviewer on a disposable copy of the built operations replay.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [appArg, evidence] = process.argv.slice(2);
if (!appArg) throw Error("Usage: node test-reviewer.mjs BUILT_OPERATIONS_APP [NEW_RESULT.json]");
const app = path.resolve(appArg);
const scratch = await mkdtemp(path.join(tmpdir(), "kiln-error-test-"));
try {
  await cp(path.join(app, "dist"), path.join(scratch, "dist"), { recursive: true });
  await cp(path.join(app, "package.json"), path.join(scratch, "package.json"));
  await symlink(path.join(app, "node_modules"), path.join(scratch, "node_modules"), "dir");
  const index = path.join(scratch, "dist", "index.html");
  const original = await readFile(index, "utf8");
  const fixture = `<script>
    document.addEventListener("change", () => {
      fetch("/missing-review-fixture", { method: "POST" });
      fetch("http://127.0.0.1:1/review-fixture").catch(() => {});
      throw new Error("review fixture after filter activation");
    }, { once: true });
  </script>`;
  await writeFile(index, original.replace("</body>", fixture + "</body>"));
  const out = path.join(scratch, "captures");
  const reviewer = fileURLToPath(new URL("../v2/reviewer.mjs", import.meta.url));
  const result = spawnSync(process.execPath, [reviewer, "01-operations", scratch, out], { encoding: "utf8" });
  assert.equal(result.status, 1, result.stderr || result.stdout);
  const { revision, browser, checks, errors } = JSON.parse(await readFile(path.join(out, "checks.json")));
  assert.ok(checks.length && checks.every(check => check.outcome === "pass"));
  assert.deepEqual(errors.map(e => e.kind).sort(), ["http", "pageerror", "requestfailed"]);
  assert.ok(errors.every(e => e.phase === "interactions" && e.state === "ready filter is keyboard operable"));
  assert.ok(errors.some(e => e.kind === "pageerror" && e.detail === "review fixture after filter activation"));
  assert.ok(errors.some(e => e.kind === "http" && e.detail === 404 && e.resource === "/missing-review-fixture"));
  assert.ok(errors.some(e => e.kind === "requestfailed" && e.resource === "/review-fixture"));
  if (evidence) {
    await mkdir(path.dirname(evidence), { recursive: true });
    await writeFile(evidence, JSON.stringify({
      revision, browser, reviewerExit: result.status, passingChecks: checks.length, errors,
    }, null, 2) + "\n", { flag: "wx" });
  }
  console.log("Passed: three interaction errors were recorded, all case checks passed, reviewer exited 1.");
} finally {
  await rm(scratch, { recursive: true, force: true });
}
