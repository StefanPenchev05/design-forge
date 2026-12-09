# Reading room locks

Operators monitor live cabinet status and acknowledge faults. An existing TanStack Query cache supplies the room overview. A mobile client may lose its connection for a minute, navigate to another room, then resume on a different shift or account. Choose owners for the snapshot, subscription, acknowledgment and transient UI. Give a failure trace and checks.

## Supplied inspection evidence

```ts
// Current snapshot and stream contracts. Each room has its own sequence.
type Snapshot = { tenant: string; room: string; through: number; cabinets: Cabinet[] };
type Delta = { tenant: string; room: string; sequence: number; cabinet: Cabinet };
type Cabinet = { id: string; fault: boolean; revision: number };
type Acknowledge = { room: string; cabinetId: string; expectedRevision: number };
```

Snapshots and authenticated subscriptions already exist on the service. Replay after a cursor is supported within a bounded history. A cursor can be too old. The transport delivers duplicates and reconnects may leave gaps. An old snapshot may resolve after a newer stream message. Cabinet IDs can repeat in different rooms. An acknowledgement can be rejected when another operator has already changed the revision. The base transport accepts an AbortSignal and disposes subscriptions with an unsubscribe function. The cache currently uses ['room', room] for a snapshot. The existing app has no Redux store. Department permissions, acceptance of acknowledgements and server-side event ordering cannot be changed in the client project.
