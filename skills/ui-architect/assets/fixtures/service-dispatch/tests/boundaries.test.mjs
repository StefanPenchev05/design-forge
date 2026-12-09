import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { check } from "../scripts/boundaries.mjs";

function graph(t, files) {
  const root = mkdtempSync(join(tmpdir(), "depot-imports-"));
  t.after(() => rmSync(root, { force: true, recursive: true }));
  for (const [file, source] of Object.entries(files)) {
    const path = join(root, "src", file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, source);
  }
  return () => check(root);
}
test("a forbidden domain import fails even when type-only", t => {
  assert.throws(graph(t, { "domain/order.ts": 'import type {Dispatch} from "@reduxjs/toolkit";' }), /Domain dependency forbidden/);
});
test("a runtime cycle through a re-export fails", t => {
  assert.throws(graph(t, { "a.ts": 'export * from "./b.ts";', "b.ts": 'import "./a.ts";' }), /Runtime cycle/);
});
test("type-only return edges are safe", t => {
  assert.equal(graph(t, { "a.ts": 'import "./b.ts";export type T=number;', "b.ts": 'import type {T} from "./a.ts";' })(), 2);
});
