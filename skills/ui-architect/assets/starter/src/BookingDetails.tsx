import * as Dialog from "@radix-ui/react-dialog";
import { Check, X } from "lucide-react";
import { Button } from "./ui/Button";
import { StatusBadge } from "./BookingList";
import type { Booking } from "./bookings";

type Props = { row: Booking; onClose: () => void; onCheckIn: () => void; restoreFocus: () => void };

export function BookingDetails({ row, onClose, onCheckIn, restoreFocus }: Props) {
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          className="dialog"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocus();
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Dialog.Description className="mb-2 text-sm text-muted-foreground">
                Booking {row.id}
              </Dialog.Description>
              <Dialog.Title className="text-2xl font-semibold tracking-tight">
                {row.guest}
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <Button variant="icon" aria-label="Close booking">
                <X size={18} />
              </Button>
            </Dialog.Close>
          </div>
          <div className="mt-4">
            <StatusBadge status={row.status} />
          </div>
          <dl className="details-grid">
            <div>
              <dt>Arrival</dt>
              <dd>{row.time}</dd>
            </div>
            <div>
              <dt>Room</dt>
              <dd>{row.room ?? "Unassigned"}</dd>
            </div>
            <div>
              <dt>Stay</dt>
              <dd>
                {row.nights} {row.nights === 1 ? "night" : "nights"}
              </dd>
            </div>
          </dl>
          <h3 className="text-sm font-semibold">Desk notes</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {row.note ?? "No desk notes."}
          </p>
          <div className="mt-6 flex justify-end">
            {row.status === "Expected" ? (
              <Button onClick={onCheckIn}>
                <Check size={16} />
                Check in guest
              </Button>
            ) : (
              <Dialog.Close asChild>
                <Button variant="outline">Done</Button>
              </Dialog.Close>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
