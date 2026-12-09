import { useRef, useState } from "react";
import { errorMessage } from "../../data/contracts.ts";
import { serviceApi } from "../../data/serviceApi.ts";
import { type Board, planRun, totalMinutes } from "../../domain/dispatch.ts";
import { useAppDispatch, useAppSelector } from "../../state/hooks.ts";
import { removeOrders, selectedOpenOrders, selectIds } from "./selection.ts";

export function RunSheet({ board, refreshing }: { board: Board; refreshing: boolean }) {
  const ids = useAppSelector(selectIds);
  const selected = selectedOpenOrders(board, ids);
  const dispatch = useAppDispatch();
  const [crewId, setCrew] = useState("");
  const [problem, setProblem] = useState("");
  const [success, setSuccess] = useState("");
  const [submit, mutation] = serviceApi.useConfirmRunMutation();
  const busy = useRef(false);
  const crewField = useRef<HTMLSelectElement>(null);
  const receipt = useRef<HTMLParagraphElement>(null);

  async function confirm(event: React.FormEvent) {
    event.preventDefault();
    if (busy.current || refreshing) return;
    setSuccess("");
    const request = { revision: board.revision, orderIds: selected.map(order => order.id), crewId };
    const plan = planRun(board, request);
    if (!plan.ok) {
      setProblem(plan.message);
      crewField.current?.focus();
      return;
    }
    busy.current = true;
    setProblem("");
    try {
      const result = await submit(request).unwrap();
      dispatch(removeOrders(result.orderIds));
      setSuccess(`${result.id} confirmed · ${result.orderIds.length} work ${result.orderIds.length === 1 ? "order" : "orders"}, ${result.minutes} min.`);
      setCrew("");
      requestAnimationFrame(() => receipt.current?.focus());
    } catch (error) {
      setProblem(errorMessage(error));
    } finally { busy.current = false; }
  }

  return <section className="panel" aria-labelledby="sheet-title">
    <div className="panel-heading"><h2 id="sheet-title">Run sheet</h2><span className="count">{totalMinutes(selected)} min</span></div>
    {selected.length ? <ul className="order-list">{selected.map(order =>
      <li className="review-row" key={order.id}><span className="order"><span className="id">{order.id}</span><strong>{order.site}</strong></span>
        <span className="time">{order.minutes} min</span><button type="button" className="quiet" disabled={mutation.isLoading}
          aria-label={`Remove ${order.id} from run sheet`} onClick={() => { dispatch(removeOrders([order.id])); setProblem(""); }}>Remove</button></li>)}</ul> :
      <div className="empty"><p>Your run sheet is empty.</p><a href="#queue">Choose work orders</a></div>}
    {selected.length > 0 && <form onSubmit={confirm} noValidate>
      <label htmlFor="crew">Assign crew</label><select ref={crewField} id="crew" value={crewId} disabled={mutation.isLoading}
        aria-describedby={problem ? "run-problem" : undefined} onChange={event => { setCrew(event.target.value); setProblem(""); }}>
        <option value="">Choose a crew</option>{board.crews.map(crew => <option value={crew.id} key={crew.id}>{crew.name} · {crew.minutesLeft} min available</option>)}</select>
      <button className="primary" type="submit" disabled={mutation.isLoading || refreshing}>{mutation.isLoading ? "Confirming…" : "Confirm run"}</button>
    </form>}
    {problem && <p id="run-problem" role="alert" className="problem">{problem}</p>}
    <p ref={receipt} tabIndex={-1} role="status" className={success ? "success" : undefined}>{success}</p>
  </section>;
}
