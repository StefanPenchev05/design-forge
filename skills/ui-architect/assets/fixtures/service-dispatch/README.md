# East Yard field dispatch

A street-maintenance dispatcher groups open work orders into a run that fits one crew’s remaining shift. Search by site, task or order ID, select work in the queue, then open the run sheet. Choosing Canal footbridge and Foundry Square requires 85 minutes. Birch has 60 minutes and Alder has 120. Confirming with Alder assigns the orders, creates RUN-101 and leaves 35 minutes.

## Run locally

Copy the whole directory into an empty workspace. The sample uses Node 24.15+, npm 11.12.1 and a pinned lockfile.

```sh
npm ci --strict-peer-deps
npm ls --all
npm run lint
npm run boundaries
npm run test:unit
npm run build
npx playwright install chromium
npm test
npm run dev
```

Open the loopback address printed by Vite. Its local development and preview middleware serve the real demo requests under `/demo`. Each browser cookie identifies a private in-memory demonstration board. A second tab with that cookie observes the same service state on its next fetch. Restarting the process or an hour of inactivity resets the desk. A static-files-only host requires a separate service adapter. The fixture contains no production identities or credentials.

## Architecture and ownership

| Responsibility | Owner |
| --- | --- |
| Stable order and crew IDs, revision, valid batch and capacity rule | [Domain model](src/domain/dispatch.ts) |
| One atomic change to orders, crew balance and run receipt | [Application use case](src/application/confirmRun.ts) |
| Local source of truth and command serialization | [Demo service](demo/service.ts) and [HTTP middleware](demo/plugin.ts) |
| Wire shape validation and query errors | [Contracts](src/data/contracts.ts) |
| Remote board snapshot, request lifecycle and mutation invalidation | [RTK Query API](src/data/serviceApi.ts) |
| IDs carried between the independently mounted queue and run sheet | [Feature-owned slice and selectors](src/features/worklist/selection.ts) |
| Store wiring, provider and typed hooks | [Store](src/state/store.ts), [entry](src/main.tsx) and [hooks](src/state/hooks.ts) |
| Search, crew draft, pending feedback and focus | [Queue](src/features/worklist/Queue.tsx) and [run sheet](src/features/worklist/RunSheet.tsx) |

The lead selected native checkboxes, search, select and ordinary links for this small CSR desk. Search and assignment work with a keyboard. A table or styled-system provider would add no missing operation here. The queue and run review share selected IDs through Redux Toolkit 2.16.0 and React Redux 9.3.1. RTK Query uses the same store and owns a single board query. The current list, selected order objects and total minutes derive from the cache plus IDs. The URL fragment owns the active view. Form values stay with the run sheet through validation, rejection and refetch.

The service validates request shape, revision, every selected open order and remaining capacity again at commit time. Concurrent stale commands receive HTTP 409. A mutation invalidates the board on any response because a transport failure can conceal a commit. The user can inspect the refreshed queue before retrying. RTK Query supplies caching and request coordination. No polling, second query client, optimistic replica or browser persistence is needed for this slice. A deployed multi-user service would require authenticated resource scoping, transactional concurrency control and authorization at the persistence boundary.

The boundary check uses Vite’s installed TypeScript/TSX parser to inspect static imports, re-exports and literal dynamic imports. It rejects forbidden inward dependencies, client paths escaping the source package and runtime cycles. A temporary negative fixture imports a Redux type into the domain. Another introduces a cycle via re-export. The check covers the fixture’s explicit ESM file paths. Additional aliases, loaders or languages would need matching resolution tests.

The built-in Node tests exercise pure rules, atomic commit, typed decoding, stale requests and stable selection. Playwright exercises keyboard-only assignment at three widths, rejected capacity, invalid response/retry, empty search, competing updates and duplicate submission. The declared build runs strict TypeScript before Vite. Official references document the APIs and their responsibilities. [Redux Toolkit TypeScript](https://redux-toolkit.js.org/usage/usage-with-typescript) · [Typed React Redux hooks](https://react-redux.js.org/using-react-redux/usage-with-typescript) · [Query customization](https://redux-toolkit.js.org/rtk-query/usage/customizing-queries) · [Cache invalidation](https://redux-toolkit.js.org/rtk-query/usage/automated-refetching)
