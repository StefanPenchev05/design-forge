import { ArrowRight, CalendarDays, CheckCheck, Clock3, ListFilter, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BookingDetails } from "./BookingDetails";
import { BookingList, type OpenBooking } from "./BookingList";
import { Shell } from "./Shell";
import { Button } from "./ui/Button";
import { loadBookings, statuses, type Booking } from "./bookings";

type LoadState = { phase: "loading" | "error" } | { phase: "ready"; rows: Booking[] };

export function App() {
  const [load, setLoad] = useState<LoadState>({ phase: "loading" });
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All statuses");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const opener = useRef<HTMLButtonElement | null>(null);
  const search = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (load.phase !== "loading") return;
    const controller = new AbortController();
    loadBookings(controller.signal)
      .then((rows) => {
        if (!controller.signal.aborted) setLoad({ phase: "ready", rows });
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoad({ phase: "error" });
      });
    return () => controller.abort();
  }, [load.phase]);

  const rows = load.phase === "ready" ? load.rows : [];
  const expected = rows.filter((row) => row.status === "Expected");
  const selected = rows.find((row) => row.id === selectedId);
  const needle = query.trim().toLowerCase();
  const matches = rows.filter(
    (row) =>
      (filter === "All statuses" || row.status === filter) &&
      [row.guest, row.id, row.room ?? "Unassigned"].some((value) =>
        value.toLowerCase().includes(needle),
      ),
  );
  const metrics = [
    { label: "Total bookings", value: rows.length, icon: CalendarDays },
    { label: "Expected", value: expected.length, icon: Clock3 },
    {
      label: "Checked in",
      value: rows.filter((row) => row.status === "Checked in").length,
      icon: CheckCheck,
    },
  ];

  const openBooking: OpenBooking = (row, button) => {
    opener.current = button;
    setSelectedId(row.id);
  };

  function checkIn() {
    if (selected?.status !== "Expected") return;
    setLoad({
      phase: "ready",
      rows: rows.map((row) => (row.id === selected.id ? { ...row, status: "Checked in" } : row)),
    });
    setSelectedId(null);
    setAnnouncement(`${selected.guest} checked in.`);
  }

  return (
    <Shell>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays size={15} />
            <time dateTime="2026-12-08">Tuesday, 8 December 2026</time>
          </p>
          <h1 className="page-title">Arrival board</h1>
        </div>
        {expected[0] && (
          <Button onClick={(event) => openBooking(expected[0], event.currentTarget)}>
            Review next arrival <ArrowRight size={16} />
          </Button>
        )}
      </div>

      {load.phase === "ready" && (
        <dl className="summary">
          {metrics.map(({ label, value, icon: Icon }) => (
            <div key={label}>
              <dt>
                <Icon aria-hidden="true" size={16} />
                {label}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <section className="panel" aria-labelledby="guest-list-title">
        <div className="panel-head">
          <h2 id="guest-list-title" className="text-xl font-semibold tracking-tight">
            Guest list
          </h2>
          {load.phase === "ready" && rows.length > 0 && (
            <div className="filters">
              <label className="field">
                <Search size={16} aria-hidden="true" />
                <span className="sr-only">Search bookings</span>
                <input
                  ref={search}
                  type="search"
                  placeholder="Search bookings"
                  value={query}
                  onChange={(event) => {
                    setAnnouncement("");
                    setQuery(event.target.value);
                  }}
                />
              </label>
              <label className="field">
                <ListFilter size={16} aria-hidden="true" />
                <span className="sr-only">Booking status</span>
                <select
                  value={filter}
                  onChange={(event) => {
                    setAnnouncement("");
                    setFilter(event.target.value);
                  }}
                >
                  {["All statuses", ...statuses].map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </div>
        {load.phase === "loading" && (
          <p className="feedback" role="status">
            Loading arrivals…
          </p>
        )}
        {load.phase === "error" && (
          <div className="feedback">
            <p role="alert">The arrival list couldn’t be loaded.</p>
            <Button variant="outline" onClick={() => setLoad({ phase: "loading" })}>
              Retry load
            </Button>
          </div>
        )}
        {load.phase === "ready" &&
          (matches.length ? (
            <BookingList rows={matches} onOpen={openBooking} />
          ) : (
            <div className="feedback">
              <p>
                {rows.length
                  ? "No bookings match these filters."
                  : "No arrivals scheduled for this date."}
              </p>
              {rows.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilter("All statuses");
                    setQuery("");
                    setAnnouncement("Filters cleared.");
                    search.current?.focus();
                  }}
                >
                  Clear filters
                </Button>
              )}
            </div>
          ))}
        {load.phase === "ready" && (
          <div
            className="list-foot"
            role="status"
            aria-label="Booking updates"
            aria-live="polite"
            aria-atomic="true"
          >
            <span>
              {matches.length} of {rows.length} bookings
              <span className="sr-only">
                {needle && ` for “${query.trim()}”`}
                {filter !== "All statuses" && ` with status ${filter}`}.
              </span>
            </span>{" "}
            {announcement && <span>{announcement}</span>}
          </div>
        )}
      </section>
      {selected && (
        <BookingDetails
          row={selected}
          onClose={() => setSelectedId(null)}
          onCheckIn={checkIn}
          restoreFocus={() =>
            (opener.current?.isConnected ? opener.current : search.current)?.focus()
          }
        />
      )}
    </Shell>
  );
}
