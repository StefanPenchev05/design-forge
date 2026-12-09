# The conservation bench

A museum registrar books a conservator and a bench before an object can be moved. Update the design for an approval flow that must work with a local demonstration service today and a separately owned collection service later. Budget permits one primary slice. Identify the smallest architecture that keeps the business rule testable.

## Supplied inspection evidence

Object accession is a stable identifier. A title is editable. Contexts use different meanings of “released”: in the conservation register it means cleared for handling, in the lending register it means ready for dispatch. Loan dispatch is outside this slice.

Each booking occupies a bench and one conservator for a half-open interval of instants. Two confirmed or held bookings must never overlap on either resource. Touching endpoints are permitted. A hold can expire. Only the authoritative service has all reservations and may confirm. The existing command returns a revision conflict if another registrar acted first. A collision should leave the proposed slot and explanation visible. There is no agreed network endpoint.

```ts
// app/contracts.ts · excerpt from the local adapter
type Slot = { startMs: number; endMs: number };
type ReserveInput = {
  accession: string; benchId: string; conservatorId: string;
  interval: Slot; seenRevision: number;
};
type Outcome =
  | { kind: 'confirmed'; bookingId: string }
  | { kind: 'conflict'; currentRevision: number }
  | { kind: 'denied' };
```

Two screens will invoke the same command, record detail and the week's bench plan. Neither should have to know how the other screen renders. Strict TypeScript and the existing component foundation are fixed.
