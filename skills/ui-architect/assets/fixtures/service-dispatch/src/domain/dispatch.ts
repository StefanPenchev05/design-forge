export interface WorkOrder {
  id: string;
  site: string;
  task: string;
  minutes: number;
  status: "open" | "assigned";
}

export interface Crew {
  id: string;
  name: string;
  minutesLeft: number;
}

export interface Run {
  id: string;
  crewId: string;
  orderIds: string[];
  minutes: number;
}

export interface Board {
  revision: number;
  orders: WorkOrder[];
  crews: Crew[];
  runs: Run[];
}

export interface RunRequest {
  revision: number;
  crewId: string;
  orderIds: string[];
}

export type Decision<T> =
  | { ok: true; value: T }
  | { ok: false; status: 409 | 422; message: string };

export function totalMinutes(orders: WorkOrder[]) {
  return orders.reduce((minutes, order) => minutes + order.minutes, 0);
}

export function planRun(board: Board, request: RunRequest): Decision<Run> {
  if (request.revision !== board.revision)
    return { ok: false, status: 409, message: "The queue changed. Review the refreshed run sheet and try again." };
  const crew = board.crews.find(item => item.id === request.crewId);
  if (!crew) return { ok: false, status: 422, message: "Choose a crew for this run." };
  const ids = new Set(request.orderIds);
  if (!ids.size || ids.size !== request.orderIds.length)
    return { ok: false, status: 422, message: "Choose at least one work order and include each order once." };
  const orders = board.orders.filter(order => ids.has(order.id) && order.status === "open");
  if (orders.length !== ids.size)
    return { ok: false, status: 409, message: "A selected work order is unavailable. Review the refreshed queue." };
  const minutes = totalMinutes(orders);
  if (minutes > crew.minutesLeft)
    return { ok: false, status: 422, message: `${crew.name} has ${crew.minutesLeft} min available. This run needs ${minutes} min.` };
  return { ok: true, value: { id: `RUN-${board.revision + 1}`, crewId: crew.id, orderIds: orders.map(o => o.id), minutes } };
}
