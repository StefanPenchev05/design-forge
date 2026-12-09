import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Board, Run, RunRequest } from "../domain/dispatch.ts";
import { isBoard, isRun } from "./contracts.ts";

const invalid = { status: "CUSTOM_ERROR" as const, error: "Unexpected depot response", data: { message: "The depot returned an unreadable record. Retry to reload." } };
export const serviceApi = createApi({
  reducerPath: "depotApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/demo/" }),
  tagTypes: ["Board"],
  endpoints: build => ({
    board: build.query<Board, void>({
      async queryFn(_arg, _api, _options, send) {
        const reply = await send("board");
        if (reply.error) return { error: reply.error };
        return isBoard(reply.data) ? { data: reply.data } : { error: invalid };
      },
      providesTags: ["Board"],
    }),
    confirmRun: build.mutation<Run, RunRequest>({
      async queryFn(body, _api, _options, send) {
        const reply = await send({ url: "runs", method: "POST", body });
        if (reply.error) return { error: reply.error };
        return isRun(reply.data) ? { data: reply.data } : { error: invalid };
      },
      // A lost response can conceal a successful commit. Reconcile before another attempt.
      invalidatesTags: ["Board"],
    }),
  }),
});
