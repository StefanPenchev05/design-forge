# MUI X · choose one product and verify its edition

Trace the feature's import, local wrappers, Material theme and styling engine, product version, paid imports and any deployed license key setup. Keep the existing foundation. In another stack, weigh the Material/System/engine cost against the specific behavior a specialist supplies. A table, date input, SVG or native disclosure may already do the job. Carry material roles and slot overrides from the [installed Material UI theme](material-ui.md) into the selected widget and its portal.

| Need | Community starting point in 9.19.0 | Separate feature gate |
| --- | --- | --- |
| Rows and cell editing | `@mui/x-data-grid`, stable `id` or `getRowId`, controlled sort/filter/pagination models as appropriate | Multi-sort and column pinning are Pro examples. Row grouping and Excel export are Premium examples. Verify the edition and supported row count/virtualization behavior for the actual workflow. |
| Date or time | `@mui/x-date-pickers`, one adapter, localization provider and a single value or default value | Range pickers are Pro. Check calendar, adapter locale, translated control labels, timezone and date-only semantics before choosing a storage format. |
| Chart | `@mui/x-charts`, e.g. a LineChart with a time/category axis and a named series | Check the product's own plan matrix for zoom/pan, export and advanced chart types. Pro and Premium chart packages exist. Supply exact values and adapt axis density to available width. |
| Hierarchy | `@mui/x-tree-view`, stable item IDs, labels, controlled selection/expansion when shared | Rich Tree View lazy loading, drag reordering and virtualization are Pro features. Preserve tree keyboard navigation and a keyboard alternative to drag. |

For a scheduling/calendar workspace, check MUI X Scheduler separately, including the edition; its availability does not follow from a picker license. Check each needed capability against the official matrix, applicable license and developer approval before proposing a commercial dependency. The four Community releases above declare MIT. [Licensing and product lists](https://mui.com/x/introduction/licensing/) · [Data Grid](https://mui.com/x/react-data-grid/) · [Charts](https://mui.com/x/react-charts/) · [Tree View](https://mui.com/x/react-tree-view/)

**Complete Community peer gate for 9.19.0.** All four require React and React DOM each `^17.0.0 || ^18.0.0 || ^19.0.0`, plus `@mui/material` and `@mui/system` each `^7.3.0 || ^9.0.0`. Optional engine peers are `@emotion/react ^11.9.0` and `@emotion/styled ^11.8.1`; the default Emotion integration needs both. The picker also declares these optional peers: Day.js `^1.10.7`, Luxon `^3.0.2`, Moment `^2.29.4`, date-fns `^2.25.0 || ^3.2.0 || ^4.0.0`, moment-hijri `^2.1.2 || ^3.0.0`, moment-jalaali `^0.7.4 || ^0.8.0 || ^0.9.0 || ^0.10.0`, date-fns-jalali `^2.13.0-0 || ^3.2.0-0 || ^4.0.0-0`. Install the library matching the chosen adapter. Check the engine, adapter and locale imports in the consuming lockfile. Commercial packages have their own manifests. [Grid manifest](https://registry.npmjs.org/@mui%2fx-data-grid/9.19.0) · [Pickers](https://registry.npmjs.org/@mui%2fx-date-pickers/9.19.0) · [Charts](https://registry.npmjs.org/@mui%2fx-charts/9.19.0) · [Tree View](https://registry.npmjs.org/@mui%2fx-tree-view/9.19.0)

```tsx
import { useState } from "react";
import type { Dayjs } from "dayjs";
import "dayjs/locale/en-gb";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

export function InspectionDay() {
  const [day, setDay] = useState<Dayjs | null>(null);
  return <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="en-gb">
    <DatePicker label="Inspection day" value={day} onChange={setDay} />
  </LocalizationProvider>;
}
```

Put the provider at the existing boundary. Localize UI strings with the product's locale text as well as loading adapter data. Keep invalid/partial input out of persistence. For a grid, validate in the edit flow and let `processRowUpdate` return the authoritative row or reject on failure. Let one server owner apply sorting/filtering/pagination over the complete query. Give virtualized views a bounded size, stable rows/columns, and test focus after recycled DOM, dismissal or deletion. Keep server and client locale/theme/IDs consistent, check mounted portal direction and keyboard access. Test compact views and long values; virtualized grids and charts both need meaningful non-pointer paths. [Picker setup](https://mui.com/x/react-date-pickers/getting-started/) · [Grid persistence](https://mui.com/x/react-data-grid/editing/persistence/)

**Evidence.** The controlled picker type-checked against 9.19.0 with Day.js 1.11.19, React/DOM 19.3.1, Material/System 9.6.0 and Emotion 11.14.0/11.14.1. Grid, chart and tree declaration files were inspected in the exact Community tarballs. Other products, paid features, hydration and browser behavior remain unverified.
