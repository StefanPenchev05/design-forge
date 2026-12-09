import { useState } from "react";
import type { Board } from "../../domain/dispatch.ts";
import { useAppDispatch, useAppSelector } from "../../state/hooks.ts";
import { selectIds, toggleOrder } from "./selection.ts";

export function Queue({ board }: { board: Board }) {
  const [query, setQuery] = useState("");
  const ids = useAppSelector(selectIds);
  const dispatch = useAppDispatch();
  const open = board.orders.filter(order => order.status === "open");
  const needle = query.trim().toLowerCase();
  const visible = open.filter(order => [order.id, order.site, order.task].some(value => value.toLowerCase().includes(needle)));
  return <section className="panel" aria-labelledby="queue-title">
    <div className="panel-heading"><h2 id="queue-title">Work orders</h2><span className="count">{open.length} open</span></div>
    <div className="search"><label htmlFor="find">Find an order</label><input id="find" type="search" value={query} placeholder="Site, task or order ID" onChange={event => setQuery(event.target.value)} /></div>
    {visible.length ? <ul className="order-list">{visible.map(order =>
      <li key={order.id}><label className="order-row"><input type="checkbox" checked={ids.includes(order.id)}
        aria-label={`Select ${order.id}, ${order.site}`} onChange={() => dispatch(toggleOrder(order.id))} />
        <span className="order"><span className="id">{order.id}</span><strong>{order.site}</strong><span className="sub">{order.task}</span></span>
        <span className="time">{order.minutes} min</span></label></li>)}</ul> :
      <div className="empty"><p>{open.length ? "No work orders match this search." : "Every work order has a run."}</p>
        {query && <button className="quiet" type="button" onClick={() => setQuery("")}>Clear search</button>}</div>}
  </section>;
}
