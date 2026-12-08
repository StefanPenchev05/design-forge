import arrivalsUrl from "./data/arrivals.json?url&no-inline";

export const statuses = ["Expected", "Checked in", "Cancelled"] as const;
export type Status = (typeof statuses)[number];
export type Booking = {
  id: string;
  guest: string;
  room: string | null;
  time: string;
  nights: number;
  status: Status;
  note: string | null;
};

function isBooking(value: unknown): value is Booking {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === "string" &&
    typeof row.guest === "string" &&
    typeof row.time === "string" &&
    /^([01]\d|2[0-3]):[0-5]\d$/.test(row.time) &&
    typeof row.nights === "number" &&
    Number.isInteger(row.nights) &&
    row.nights > 0 &&
    (row.room === null || typeof row.room === "string") &&
    (row.note === null || typeof row.note === "string") &&
    statuses.some((status) => status === row.status)
  );
}

export async function loadBookings(signal: AbortSignal): Promise<Booking[]> {
  const response = await fetch(arrivalsUrl, { signal });
  if (!response.ok) throw new Error("Arrivals unavailable");
  const data: unknown = await response.json();
  if (
    !Array.isArray(data) ||
    !data.every(isBooking) ||
    new Set(data.map((row) => row.id)).size !== data.length
  ) {
    throw new Error("Invalid arrivals");
  }
  return data.sort((left, right) => left.time.localeCompare(right.time));
}
