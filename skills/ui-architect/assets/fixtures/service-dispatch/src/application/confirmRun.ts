import { type Board, type Decision, planRun, type RunRequest } from "../domain/dispatch.ts";

export function confirmRun(board: Board, request: RunRequest): Decision<Board> {
  const decision = planRun(board, request);
  if (!decision.ok) return decision;
  const run = decision.value;
  return { ok: true, value: {
    revision: board.revision + 1,
    orders: board.orders.map(order => run.orderIds.includes(order.id) ? { ...order, status: "assigned" } : order),
    crews: board.crews.map(crew => crew.id === run.crewId ? { ...crew, minutesLeft: crew.minutesLeft - run.minutes } : crew),
    runs: [...board.runs, run],
  } };
}
