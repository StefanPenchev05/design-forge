# TanStack Table · own the markup and the editing contract

Use a native table for static comparisons. Consider a headless table when sortable, filterable or selectable rows must fit existing product markup. Trace the framework adapter, lock, column definitions and callers. In React, v8's `useReactTable/getCoreRowModel` examples differ materially from **9.3.1**. The checked `@tanstack/react-table` 9.3.1 peers only on React `>=18`, requires Node `>=20`, and depends on matching table-core 9.3.1 and React Store `^0.11.2`. Core requires Node `>=20` and declares no peers. Both are MIT. Check the actual adapter, server/client boundary, and any separate virtualizer in the target. [Adapter manifest](https://registry.npmjs.org/@tanstack%2freact-table/9.3.1) · [React quick start](https://tanstack.com/table/latest/docs/framework/react/quick-start)

```tsx
import { createColumnHelper, createSortedRowModel, rowSortingFeature, sortFns,
  tableFeatures, useTable } from "@tanstack/react-table";

type Batch = { id: string; peak: number };
const features = tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns });
const helper = createColumnHelper<typeof features, Batch>();
const columns = helper.columns([helper.accessor("peak", { header: "Peak drift (°C)" })]);
export function useBatchTable(data: Batch[]) {
  return useTable({ features, columns, data, getRowId: batch => batch.id });
}
```

- **Processing and identity.** Keep data and columns stable across unrelated renders. Give computed/display columns stable IDs and use the domain ID for rows, edits and selection. v9 core supplies the basic model. Register only the features and row-model slots needed. For a local full dataset apply filtering, sorting and pagination in order. For remote data, let the server own those operations over the full result, give the table the returned slice and total, use the relevant manual modes and connect changes to one query owner. Cancel or ignore stale responses. Sorting a fetched page alone changes the meaning. [Features](https://tanstack.com/table/latest/docs/guide/features)
- **State and scope.** Internal state plus `initialState` fits local preferences. For a controlled slice supply both `state.sorting` and `onSortingChange` (likewise pagination or row selection), or use the v9 external atom contract. Retain updater functions and subscribe to state that drives rendering. Specify whether “select all” means this page, filtered rows or the full query. Retain IDs across pages independently of which selected row objects are loaded. Keep a chart's active record in one owner. [State](https://tanstack.com/table/latest/docs/framework/react/guide/table-state)
- **Columns and editing.** Opt into visibility and sizing where needed, persist by column ID, offer keyboard-operable alternatives to drag resizing and retain access to hidden facts. Grouping and expansion require the corresponding features and models. Give aggregate labels/units and name each expander. An editable cell needs an app-owned draft keyed by row and column, typed validation, pending state, cancel, commit, rejected-value recovery and a stable focus destination. Prevent a refresh from destroying an active edit.
- **Presentation and cost.** Use the foundation's tokens and real table elements, captions or names, scoped headers, named sort buttons, `aria-sort` and labeled selection controls. Headless logic supplies no spreadsheet keyboard model. Specify roving focus and editing/navigation transitions if the task requires a grid. Use a labeled scrolling region or an accessible row-detail view when columns no longer fit. Show initial loading, a genuine empty result, retry and pending edits distinctly. Virtualize only after measuring row count and DOM/scroll cost. A separate virtualizer needs stable keys, size estimates and a way to retain or restore focus on unmounted rows. Windowing addresses DOM size while payload and query costs still need their own limits. [Virtualization](https://tanstack.com/table/latest/docs/framework/react/guide/virtualization)

**Evidence.** The snippet type-checked with React 19.3.1. The [firing journal](../../assets/fixtures/firing-journal/README.md) runs this sort model, app-owned selection and native keyboard controls in Chromium. Remote pagination, cell editing, grouping, virtualization and hydration have guidance only.
