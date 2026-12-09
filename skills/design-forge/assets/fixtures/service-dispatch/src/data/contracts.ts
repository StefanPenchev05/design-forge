import type { Board, Crew, Run, RunRequest, WorkOrder } from "../domain/dispatch.ts";

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function integer(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function ids(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(id => typeof id === "string" && id.length > 0);
}

function order(value: unknown): value is WorkOrder {
  return record(value) && typeof value.id === "string" && typeof value.site === "string" &&
    typeof value.task === "string" && integer(value.minutes) && value.minutes > 0 &&
    (value.status === "open" || value.status === "assigned");
}

function crew(value: unknown): value is Crew {
  return record(value) && typeof value.id === "string" && typeof value.name === "string" && integer(value.minutesLeft);
}

export function isRun(value: unknown): value is Run {
  return record(value) && typeof value.id === "string" && typeof value.crewId === "string" && ids(value.orderIds) && integer(value.minutes);
}

export function isBoard(value: unknown): value is Board {
  if (!record(value) || !integer(value.revision) || !Array.isArray(value.orders) ||
      !value.orders.every(order) || !Array.isArray(value.crews) || !value.crews.every(crew) ||
      !Array.isArray(value.runs) || !value.runs.every(isRun)) return false;
  return [value.orders, value.crews, value.runs].every(items => new Set(items.map(item => item.id)).size === items.length);
}

export function isRunRequest(value: unknown): value is RunRequest {
  return record(value) && integer(value.revision) && typeof value.crewId === "string" && ids(value.orderIds);
}

export function errorMessage(error: unknown) {
  if (record(error) && record(error.data) && typeof error.data.message === "string") return error.data.message;
  return "The depot service is unavailable. Try again.";
}
