import { ChevronRight } from "lucide-react";
import type { Booking, Status } from "./bookings";

const tones: Record<Status, string> = {
  Expected: "status-pending",
  "Checked in": "status-success",
  Cancelled: "status-neutral",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`status ${tones[status]}`}>
      <i aria-hidden="true" />
      {status}
    </span>
  );
}

export type OpenBooking = (booking: Booking, opener: HTMLButtonElement) => void;

export function BookingList({ rows, onOpen }: { rows: Booking[]; onOpen: OpenBooking }) {
  return (
    <table className="bookings">
      <caption className="sr-only">Guest bookings in arrival order</caption>
      <thead>
        <tr>
          <th scope="col">Guest</th>
          <th scope="col" className="room-col">
            Room
          </th>
          <th scope="col" className="time-col">
            Arrival
          </th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>
              <button
                type="button"
                className="guest-button"
                aria-label={`View ${row.guest}`}
                onClick={(event) => onOpen(row, event.currentTarget)}
              >
                <span className="avatar" aria-hidden="true">
                  {row.guest
                    .split(" ")
                    .filter((_, i, parts) => i === 0 || i === parts.length - 1)
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{row.guest}</span>
                  <span className="record-id">
                    {row.id}
                    <span className="mobile-time"> · {row.time}</span>
                  </span>
                </span>
                <ChevronRight className="guest-chevron" size={14} aria-hidden="true" />
              </button>
            </td>
            <td className="room-col">{row.room ?? "Unassigned"}</td>
            <td className="time-col tabular-nums">{row.time}</td>
            <td>
              <StatusBadge status={row.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
