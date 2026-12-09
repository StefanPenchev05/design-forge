# AG Grid · match the row model and edition to the operations

Start with the exact job: for example, keyboard cell editing plus server-side grouping over two million records. Check the installed adapter (`ag-grid-react` here), registered modules, row model, business edit handlers and license entitlement. Preserve an adequate native table or existing grid. The React adapter **36.3.0** requires React and React DOM, each `^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, and depends on `ag-grid-community@36.3.0`. These two packages declare MIT. Community and Enterprise 36.3.0 declare no package peers. The Enterprise package declares a commercial license. Verify adapter/runtime compatibility separately for Angular, Vue or plain JS. [Adapter manifest](https://registry.npmjs.org/ag-grid-react/36.3.0) · [Community](https://registry.npmjs.org/ag-grid-community/36.3.0) · [Enterprise](https://registry.npmjs.org/ag-grid-enterprise/36.3.0)

| Required operation | Edition and integration decision |
| --- | --- |
| Local sort/filter, selection, editing or column pinning | Inspect the relevant Community module and its options. Start with the client-side row model when the full data fits the measured budget. |
| Remote blocks of flat rows | Community Infinite Row Model can request sorted/filtered blocks from an app datasource. Define block size, cache eviction, request cancellation, row IDs and total/last-row handling. |
| Row grouping, pivoting, server-side row model or native Excel export | Verify the corresponding Enterprise module, released feature and developer authorization. With no entitlement, consider an explicitly scoped server-produced grouped view/export or a reduced requirement. A client-side client export and a governed server report can have different semantics. |

Check the current matrix for each required capability before recommending the edition. Register only authorized modules before grid creation in production. `AllCommunityModule` below is a bounded example of setup convenience. Measure the effect of replacing it with individual modules for the shipping task. [Edition matrix](https://www.ag-grid.com/javascript-data-grid/community-vs-enterprise/) · [Row models](https://www.ag-grid.com/react-data-grid/row-models/) · [Modules](https://www.ag-grid.com/react-data-grid/modules/)

```tsx
import { AllCommunityModule, ModuleRegistry, themeQuartz, type ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";

ModuleRegistry.registerModules([AllCommunityModule]);
type Lot = { id: string; pieces: number };
const columns: ColDef<Lot>[] = [{ field: "id", pinned: "left" }, { field: "pieces", sortable: true }];
const kilnTheme = themeQuartz.withParams({ accentColor: "#933923" });
export function Lots({ rows }: { rows: Lot[] }) {
  return <div style={{ height: 360 }}><AgGridReact theme={kilnTheme} columnDefs={columns}
    rowData={rows} getRowId={({ data }) => data.id} rowSelection={{ mode: "singleRow" }} /></div>;
}
```

**Editing and queries.** Give columns durable IDs and separate stored values from formatted labels. A renderer displays or opens a product action. An editor needs a focusable control, parsing, cancel/commit behavior and accessible errors. Use the actual editor validation hooks, then validate again at the domain boundary. Route an accepted edit to one owner, e.g. read-only editing with an app edit request. Retain the draft on rejection. Avoid mutating an externally cached row and submitting a second mutation for the same edit. Verify Enter, Tab, Escape, sorting/filtering while editing, selection across remote blocks and return focus after a delete. [Editing validation](https://www.ag-grid.com/react-data-grid/cell-editing-validation/)

**Rendering and access.** Mount the interactive grid in the app's client boundary with a measured height. Map surface, type, selected/focused cells, density and borders through the installed theme API. Check legacy stylesheet conflicts and the popup parent. Use bounded scrolling and stable definitions. Row/column virtualization reduces DOM work but offscreen items may be absent from assistive technology or find-in-page. Large auto-height grids can defeat windowing. Profile representative rows, custom renderers and server latency. At phone width preserve identity and primary actions, offer column choice/detail, and check header navigation, announced indices, focus and the target screen reader in context. [Accessibility](https://www.ag-grid.com/react-data-grid/accessibility/) · [Theming](https://www.ag-grid.com/react-data-grid/theming/)

**Evidence.** The Community snippet type-checked in a disposable 36.3.0 React consumer. Module names, theme and adapter came from the installed packages. Enterprise capability boundaries come from published metadata and documentation. Grid interaction, remote data, licensing entitlement and assistive-technology behavior were not exercised.
