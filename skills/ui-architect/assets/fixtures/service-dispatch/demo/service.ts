import { confirmRun } from "../src/application/confirmRun.ts";
import { isRunRequest } from "../src/data/contracts.ts";
import type { Board } from "../src/domain/dispatch.ts";

export function initialBoard(): Board {
  return {
    revision: 100,
    crews: [
      { id: "alder", name: "Alder crew", minutesLeft: 120 },
      { id: "birch", name: "Birch crew", minutesLeft: 60 },
    ],
    orders: [
      { id: "WO-184", site: "Canal footbridge", task: "Replace deck fasteners", minutes: 45, status: "open" },
      { id: "WO-192", site: "Foundry Square", task: "Reset two paving slabs", minutes: 40, status: "open" },
      { id: "WO-205", site: "Mill Lane steps", task: "Refit handrail bracket", minutes: 30, status: "open" },
      { id: "WO-211", site: "West towpath", task: "Clear channel grate", minutes: 25, status: "open" },
    ],
    runs: [],
  };
}

export function createDesk() {
  let board = initialBoard();
  return {
    read: () => structuredClone(board),
    submit(body: unknown) {
      if (!isRunRequest(body)) return { status: 400, data: { message: "Invalid run request." } };
      const result = confirmRun(board, body);
      if (!result.ok) return { status: result.status, data: { message: result.message } };
      board = result.value;
      return { status: 201, data: board.runs[board.runs.length - 1] };
    },
  };
}
