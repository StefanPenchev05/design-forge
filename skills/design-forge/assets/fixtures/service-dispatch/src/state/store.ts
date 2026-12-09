import { configureStore } from "@reduxjs/toolkit";
import { serviceApi } from "../data/serviceApi.ts";
import { selectionReducer } from "../features/worklist/selection.ts";

export function makeStore() {
  return configureStore({
    reducer: { worklist: selectionReducer, [serviceApi.reducerPath]: serviceApi.reducer },
    middleware: defaults => defaults().concat(serviceApi.middleware),
  });
}
export type Store = ReturnType<typeof makeStore>;
export type RootState = ReturnType<Store["getState"]>;
