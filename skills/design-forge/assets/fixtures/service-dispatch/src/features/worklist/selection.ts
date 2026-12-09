import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Board } from "../../domain/dispatch.ts";

const selection = createSlice({
  name: "worklist",
  initialState: { ids: [] as string[] },
  reducers: {
    toggleOrder(state, { payload }: PayloadAction<string>) {
      if (state.ids.includes(payload)) state.ids = state.ids.filter(id => id !== payload);
      else state.ids.push(payload);
    },
    removeOrders(state, { payload }: PayloadAction<string[]>) {
      state.ids = state.ids.filter(id => !payload.includes(id));
    },
  },
});
export const { toggleOrder, removeOrders } = selection.actions;
export const selectionReducer = selection.reducer;
export const selectIds = (state: { worklist: { ids: string[] } }) => state.worklist.ids;
export function selectedOpenOrders(board: Board, ids: string[]) {
  return board.orders.filter(order => order.status === "open" && ids.includes(order.id));
}
