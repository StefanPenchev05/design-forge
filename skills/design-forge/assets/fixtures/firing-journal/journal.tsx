import { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { createColumnHelper, createSortedRowModel, rowSortingFeature, sortFns, tableFeatures, useTable } from "@tanstack/react-table";
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { peakDrift, readings, signed, type Firing, type Log } from "./readings";
import "./journal.css";

const features = tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns });
type Entry = Firing & { peak?: number };
const column = createColumnHelper<typeof features, Entry>();
const columns = column.columns([
  column.accessor("name", { header: "Firing" }),
  column.accessor("kiln", { header: "Kiln" }),
  column.accessor("peak", { header: "Peak |Δ|", sortUndefined: "last" }),
]);

function FiringList({ data, current, choose }: { data: Entry[]; current?: string; choose: (id: string) => void }) {
  const table = useTable({ features, columns, data, getRowId: run => run.id });
  return <table className="log" aria-label="Firing records">
    <thead>{table.getHeaderGroups().map(group => <tr key={group.id}>
      {group.headers.map(header => {
        const sorted = header.column.getIsSorted();
        return <th scope="col" key={header.id} aria-sort={sorted ? sorted === "asc" ? "ascending" : "descending" : undefined}>
          <button onClick={header.column.getToggleSortingHandler()} aria-label={"Sort by " + (header.id === "peak" ? "absolute peak drift" : header.id)}>
            <table.FlexRender header={header} /> <span aria-hidden="true">{sorted === "asc" ? "↑" : sorted === "desc" ? "↓" : "↕"}</span>
          </button>
        </th>;
      })}
    </tr>)}</thead>
    <tbody>{table.getRowModel().rows.map(({ id, original: run }) =>
      <tr key={id} data-selected={current === id}>
        <th scope="row"><label><input type="radio" name="firing" value={id} checked={current === id} onChange={() => choose(id)} />
          <span>{run.name}<small>{id} · {run.date}</small></span></label></th>
        <td>{run.kiln}</td><td>{run.peak === undefined ? "—" : run.peak + "°"}</td>
      </tr>)}</tbody>
  </table>;
}

function Trace({ run, targets, limit }: { run: Entry; targets: number[]; limit: number }) {
  const rows = readings(run, targets);
  const known = rows.filter(row => row.drift !== null);
  const peak = known.find(row => Math.abs(row.drift!) === run.peak);
  const missing = rows.filter(row => row.actual === null).map(row => row.hour);
  return <section className="trace" aria-labelledby="selected-firing">
    <div className="trace-head"><div><p className="run-id">{run.id} / {run.kiln} kiln</p><h2 id="selected-firing">{run.name}</h2></div>
      <span className="date">{run.date} 2026</span></div>
    <figure>
      <figcaption>Departure from target <span>°C</span></figcaption>
      <div className="plot" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <LineChart data={rows} accessibilityLayer={false} margin={{ top: 12, right: 12, bottom: 8, left: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="2 4" />
            <XAxis dataKey="hour" interval={0} tickLine={false} axisLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
            <YAxis width={38} domain={[-limit, limit]} ticks={[-limit,-limit/2,0,limit/2,limit]} tickFormatter={signed}
              tickLine={false} axisLine={false} tick={{ fill: "var(--muted)", fontSize: 12 }} />
            <ReferenceLine y={0} stroke="var(--ink)" />
            <Line type="linear" dataKey="drift" connectNulls={false} stroke="var(--trace)" strokeWidth={3}
              dot={{ r: 4, fill: "var(--surface)", strokeWidth: 2 }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="axis-name">Hours from start</p>
    </figure>
    <p className="finding">{peak ? <>Largest observed departure <strong>{signed(peak.drift!)} °C</strong> at hour {peak.hour}.</> : "No recorded temperatures."}
      {missing.length > 0 && " Missing at " + (missing.length === 1 ? "hour " : "hours ") + missing.join(", ") + "."}</p>
    <details><summary>Exact hourly readings</summary>
      <table className="readings" aria-label={"Hourly readings for " + run.name}>
        <thead><tr>{["Hour","Target °C","Actual °C","Δ °C"].map(s => <th key={s} scope="col">{s}</th>)}</tr></thead>
        <tbody>{rows.map(row => <tr key={row.hour}><th scope="row">{row.hour}</th><td>{row.target}</td>
          <td>{row.actual ?? "Missing"}</td><td>{row.drift === null ? "—" : signed(row.drift)}</td></tr>)}</tbody>
      </table>
    </details>
  </section>;
}

function Journal({ log }: { log: Log }) {
  const [query, setQuery] = useState("");
  const [requested, choose] = useState(log.firings[0]?.id);
  const search = useRef<HTMLInputElement>(null);
  const entries = useMemo(() => log.firings.map(run => ({ ...run, peak: peakDrift(run, log.targets) })), [log]);
  const visible = useMemo(() => entries.filter(run =>
    [run.id, run.name, run.kiln].join(" ").toLowerCase().includes(query.trim().toLowerCase())), [entries, query]);
  const selected = visible.find(run => run.id === requested) ?? visible[0];
  const limit = Math.max(10, Math.ceil(Math.max(0, ...entries.map(run => run.peak ?? 0)) / 10) * 10);
  return <div className="workspace">
    <section className="index" aria-labelledby="record-heading">
      <h2 id="record-heading">Firing records</h2>
      <label className="filter">Find a firing<input type="search" ref={search} value={query} placeholder="Name, firing ID or kiln"
        onChange={event => setQuery(event.target.value)} /></label>
      <p className="count" role="status">{visible.length} {visible.length === 1 ? "record" : "records"} · {selected ? selected.name + " selected" : "no selection"}</p>
      {entries.length > 0 && <FiringList data={visible} current={selected?.id} choose={choose} />}
      {visible.length === 0 &&
        <p>{query ? <>No matching firings. <button className="text-button" onClick={() => {setQuery(""); search.current?.focus();}}>Clear filter</button></> : "No firings recorded."}</p>}
      <p className="key">Peak |Δ| is the largest absolute difference from target, in °C, among recorded samples.</p>
    </section>
    {selected && <Trace run={selected} targets={log.targets} limit={limit} />}
  </div>;
}

function App() {
  const [log, setLog] = useState<Log>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const restoreFocus = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("./firings.json", { signal: controller.signal });
        if (!response.ok) throw new Error("Firing log unavailable");
        const data: Log = await response.json();
        if (!controller.signal.aborted) setLog(data);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    if (log && restoreFocus.current) title.current?.focus();
  }, [log]);
  return <main>
    <header className="mast"><span>Southbank Ceramics</span><span>7–9 Dec 2026</span></header>
    <div className="intro"><h1 tabIndex={-1} ref={title}>Firing journal</h1>
      <p>Compare kiln firings against their scheduled temperatures using synthetic studio records.</p></div>
    {log ? <Journal log={log} /> : failed ? <div role="alert">Firing records could not be loaded. <button onClick={() => {
      restoreFocus.current = true; setFailed(false); setAttempt(value => value + 1);
    }}>Retry</button></div> : <p role="status">Loading firing records…</p>}
  </main>;
}
createRoot(document.getElementById("root")!).render(<App />);
