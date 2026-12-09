# Firing journal

A studio technician compares firings, selects a run and checks when the kiln departed furthest from its scheduled temperature. All five records are synthetic. Each array in [the dataset](public/firings.json) describes seven scheduled hourly samples in °C. A null means the sensor reading is missing. Drift is measured minus target. The peak column uses the greatest observed absolute drift. The graph and exact-value table preserve its sign and the original sample times. The scale stays fixed across the loaded records.

React, semantic HTML and local CSS retain the studio's layout, labels and theme. TanStack Table 9 supplies stable keyed rows and sortable columns. The product owns the search and selected firing used by the chart. Recharts supplies the signed SVG trace, axes and zero reference. A static table would cover a read-only list. These two packages were selected to demonstrate sorting plus a coordinated, responsive trace and exact lookup. No motion package is needed. The chart renders immediately with animation disabled for both motion preferences.

Copy this directory into an empty workspace. The recorded environment uses Node 24.15.0, npm 11.12.1 and installed Playwright Chromium. From the copy run:

```sh
npm ci --strict-peer-deps
npm ls --all
npm run typecheck
npm run build
npm test
```

The [tests](ledger.spec.ts) serve a loopback production build. Set `PLAYWRIGHT_TEST_PORT` when needed. For manual inspection after the build run `npm exec -- vite preview --host 127.0.0.1`. Sort by peak, choose a firing with its radio, filter by kiln, and expand the keyboard-accessible readings. Filtering temporarily falls back to the first matching source record. Clearing the filter restores the last explicitly chosen firing if available. The [table profile](../../../references/libraries/tanstack-table.md) and [chart profile](../../../references/libraries/recharts.md) describe the two contracts.
