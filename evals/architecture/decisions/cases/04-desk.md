# Account switch on the dispatch desk

The dispatch SPA uses Redux Toolkit and RTK Query. Keep the queue and batch review usable as a dispatcher switches between organizations. Two organizations can both have job "K-9". A delayed read or a failed mutation can arrive after the switch. Describe the minimum changes, their ownership and how to prove isolation.

## Supplied inspection evidence

```ts
// app/store.ts · excerpt
configureStore({
  reducer: { selected: selectionReducer, [jobsApi.reducerPath]: jobsApi.reducer },
  middleware: getDefault => getDefault().concat(jobsApi.middleware),
});
// features/selection/state.ts
type State = { ids: string[] };
// data/jobs.ts · inside the single existing API slice
jobs: build.query<Job[], string>({
  query: status => ({ url: 'jobs', params: { status } }),
});
```

The current request transport supplies the active tenant to the existing service. List call arguments include only status. The server verifies session and tenant on each call. The same signed-in user can switch between two authorized organizations. Business IDs are unique only within one tenant. The job objects come from the server. Batch selection is shared client state across two routes. Page filter changes belong in navigable URLs. A failing save must not overwrite a newer response or leak a prior tenant's data. Cache persistence and credential persistence are disabled. The lockfile and installed declarations in this workspace describe the consumer.
