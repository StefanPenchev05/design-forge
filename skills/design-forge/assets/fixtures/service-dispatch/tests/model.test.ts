import assert from "node:assert/strict";
import test from "node:test";
import { createDesk, initialBoard } from "../demo/service.ts";
import { confirmRun } from "../src/application/confirmRun.ts";
import { isBoard, isRunRequest } from "../src/data/contracts.ts";
import { planRun } from "../src/domain/dispatch.ts";
import { removeOrders, selectedOpenOrders, selectionReducer, toggleOrder } from "../src/features/worklist/selection.ts";

const request = { revision: 100, crewId: "alder", orderIds: ["WO-184","WO-192"] };
test("crew capacity is inclusive, checks the entire batch and rejects duplicates", () => {
  const board = initialBoard();
  board.crews[0].minutesLeft = 85;
  assert.equal(planRun(board, request).ok, true);
  board.crews[0].minutesLeft = 84;
  assert.equal(planRun(board, request).ok, false);
  assert.equal(planRun(board, { ...request, orderIds: ["WO-192", "WO-192"] }).ok, false);
  assert.equal(planRun(board, { ...request, orderIds: [] }).ok, false);
});
test("assignment changes order status, capacity and receipt together", () => {
  const input = initialBoard();
  const result = confirmRun(input, request);
  assert.ok(result.ok);
  assert.equal(input.revision, 100);
  assert.equal(result.value.crews[0].minutesLeft, 35);
  assert.equal(result.value.orders.filter(o => o.status === "assigned").length, 2);
  assert.deepEqual(result.value.runs[0].orderIds, request.orderIds);
});
test("the service rejects stale commands and commits at most one copy", () => {
  const desk = createDesk();
  assert.equal(desk.submit({ ...request, crewId: "birch" }).status, 422);
  assert.deepEqual(desk.read(), initialBoard());
  assert.equal(desk.submit(request).status, 201);
  assert.equal(desk.submit(request).status, 409);
  assert.equal(desk.submit({ ...request, revision: 101 }).status, 409);
  assert.equal(desk.read().runs.length, 1);
});
test("the transport rejects malformed shapes and duplicate order identities", () => {
  assert.equal(isBoard(initialBoard()), true);
  assert.equal(isBoard({ revision: "100" }), false);
  const board = initialBoard();
  board.orders.push(board.orders[0]);
  assert.equal(isBoard(board), false);
  assert.equal(isRunRequest({ ...request, orderIds: [9] }), false);
  assert.equal(createDesk().submit(null).status, 400);
});
test("selection survives a renamed site and removes only committed IDs", () => {
  let state = selectionReducer(undefined, toggleOrder("WO-184"));
  state = selectionReducer(state, toggleOrder("WO-192"));
  const board = initialBoard();
  board.orders[0].site = "North canal crossing";
  assert.equal(selectedOpenOrders(board, state.ids)[0].site, "North canal crossing");
  assert.deepEqual(selectionReducer(state, removeOrders(["WO-184"])).ids, ["WO-192"]);
  board.orders[0].status = "assigned";
  assert.deepEqual(selectedOpenOrders(board, state.ids).map(o => o.id), ["WO-192"]);
});
