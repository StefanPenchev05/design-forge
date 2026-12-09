import { useEffect, useRef, useState } from "react";
import { errorMessage } from "../data/contracts.ts";
import { serviceApi } from "../data/serviceApi.ts";
import { type Board, totalMinutes } from "../domain/dispatch.ts";
import { Queue } from "../features/worklist/Queue.tsx";
import { RunSheet } from "../features/worklist/RunSheet.tsx";
import { selectedOpenOrders, selectIds } from "../features/worklist/selection.ts";
import { useAppSelector } from "../state/hooks.ts";

function currentPage() { return location.hash === "#run-sheet" ? "run-sheet" : "queue"; }

function CrewBoard({ board }: { board: Board }) {
  return <section className="panel" aria-labelledby="crews-title"><div className="panel-heading"><h2 id="crews-title">Crew capacity</h2></div>
    <ul className="crews">{board.crews.map(crew => <li key={crew.id}><strong>{crew.name}</strong><span>{crew.minutesLeft} min available</span></li>)}</ul>
  </section>;
}

export function DispatchDesk() {
  const query = serviceApi.useBoardQuery();
  const ids = useAppSelector(selectIds);
  const [page, setPage] = useState(currentPage);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    function navigate() { setPage(currentPage()); requestAnimationFrame(() => heading.current?.focus()); }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  const board = query.data;
  const selected = board ? selectedOpenOrders(board, ids) : [];
  return <>
    <header className="mast"><div className="wrap mast-inner"><strong className="brand"><span className="mark" aria-hidden="true">≋</span>East Yard</strong><span>Depot operations</span></div></header>
    <main className="wrap">
      <div className="intro"><div><p className="kicker">Street maintenance</p><h1 ref={heading} tabIndex={-1}>Field dispatch</h1></div><p className="shift">Morning shift <span>Local demonstration</span></p></div>
      <nav aria-label="Dispatch views"><a href="#queue" aria-current={page === "queue" ? "page" : undefined}>Work queue</a><a href="#run-sheet" aria-current={page === "run-sheet" ? "page" : undefined}>Run sheet <span className="count">{selected.length}</span></a></nav>
      {query.isError && <div role="alert" className="problem"><p>{errorMessage(query.error)}</p><button className="quiet" type="button" onClick={() => query.refetch()}>Retry load</button></div>}
      {!board && query.isLoading && <p role="status">Loading the work queue…</p>}
      {board && <div className="workspace">
        <div>{page === "queue" ? <Queue board={board} /> : <RunSheet board={board} refreshing={query.isFetching || query.isError} />}</div>
        <aside>
          {page === "queue" && <section className="summary"><p className="kicker">Run sheet</p><h2>{selected.length} {selected.length === 1 ? "order" : "orders"} selected</h2>
            <p>{totalMinutes(selected)} min planned</p><a href="#run-sheet">Review run sheet <span aria-hidden="true">→</span></a></section>}
          <CrewBoard board={board} />
          {board.runs.length > 0 && <section className="panel"><div className="panel-heading"><h2>Confirmed runs</h2></div>
            <ul className="crews">{board.runs.map(run => <li key={run.id}><strong>{run.id} · {board.crews.find(crew => crew.id === run.crewId)?.name}</strong><span>{run.orderIds.join(", ")} · {run.minutes} min</span></li>)}</ul></section>}
        </aside>
      </div>}
    </main>
  </>;
}
