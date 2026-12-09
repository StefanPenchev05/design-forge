# Recharts · make the comparison and its limits legible

Start with the [visual question](../data-and-discovery.md#choose-an-encoding-for-the-question). A sentence or table can be clearer for a single total or exact lookup. When custom responsive plotted comparisons justify SVG in an existing React view, inspect its imports, data transforms, the parent's dimensions, theme and asset budget. Recharts **3.11.3** declares MIT and Node `>=18`. React and react-is each peer on `^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`, React DOM on `^16.0.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`. Its optional `@types/react` peer is `*`. Resolve react-is compatibly with the actual React major. In the fixture all three runtimes are 19.3.1. [Release manifest](https://registry.npmjs.org/recharts/3.11.3) · [ResponsiveContainer](https://recharts.github.io/en-US/api/ResponsiveContainer/)

```tsx
import { LineChart, Line, XAxis, YAxis, ReferenceLine, ResponsiveContainer } from "recharts";

export function DriftPlot({ rows }: { rows: { hour: number; drift: number | null }[] }) {
  return <div style={{ height: 200, minWidth: 0 }}>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={rows}>
        <XAxis type="number" dataKey="hour" domain={["dataMin", "dataMax"]} unit=" h" />
        <YAxis unit="°C" /><ReferenceLine y={0} />
        <Line dataKey="drift" name="Measured minus target" type="linear"
          stroke="var(--trace)" connectNulls={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>;
}
```

This chart expects its host to define the trace token, visible explanation and equivalent values. The [firing journal](../../assets/fixtures/firing-journal/journal.tsx) supplies the signed scale, shared zero, explicit unit, missing sample, summary and keyboard-accessible readings.

- **Data and scales.** Specify the grain, ordering, units, aggregation and time zone. Use a numeric/time axis for irregular intervals and retain expected time slots as null when a sample is known to be absent. Omitting that timestamp can join its neighbors. Show negative values on the correct side of zero. Bars that encode magnitude need a zero baseline. Use a consistent documented domain when comparing panels or switching series. Compute bounds from the data and reference point, including all-negative and constant series. Avoid smoothing that suggests an unobserved peak. [Line](https://recharts.github.io/en-US/api/Line/) · [YAxis](https://recharts.github.io/en-US/api/YAxis/)
- **Parts and access.** Compose a chart with meaningful axes, labels, and one mark per series. Use a visible legend or direct labels for multiple series, units alongside labels, and distinguish lines by shape or dash as well as color. Map series and reference lines to shared semantic roles. Tooltips can expose details for a pointer; provide a persistent summary, exact-value table or keyboard-accessible equivalent for important comparisons. Decide whether to expose the chart's accessibility layer or hide a fully redundant graphic with a usable alternative. Test reading order, visible contrast, reduced motion and real assistive technology separately. [Accessibility](https://recharts.github.io/en-US/guide/accessibility/) · [Tooltip](https://recharts.github.io/en-US/api/Tooltip/)
- **Rendering and cost.** Give the responsive parent a positive measured height and shrinkable width. Check labels, ticks, tooltips and clipped content after resize, narrow layout and hydration. Browser layout measurement belongs in the client boundary. Loading, failed, empty, all-missing and zero need distinct presentations. SVG points, dots, labels and animated layers add DOM/rendering work. Profile a representative count before binning or downsampling. Preserve extremes, gaps, aggregation rules and access to original values. Measure production JS and interaction latency on the target device.

**Evidence.** The snippet type-checked with 3.11.3. The [fixture checks](../../assets/fixtures/firing-journal/ledger.spec.ts) exercise a selected run, signed values, a real break in the SVG path and the exact-value alternative at three widths. Multi-series charts, SSR, large series and screen-reader speech remain unverified.
