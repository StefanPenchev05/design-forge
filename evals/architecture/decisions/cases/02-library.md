# Lending room

A new application has three independent jobs: browse the collection, reserve a desk and read membership notices. Five developers rotate maintenance. Recommend module boundaries and the first implementation slice.

## Supplied inspection evidence

React and TypeScript are fixed. The deployment already routes three entry paths through its application shell; each route has its own existing loader. A signed-in member can bookmark a filtered collection URL. The desk loader returns the current availability and reservation revision. A reservation collection can change between display and confirmation. A notice is static copy. Shared shell styles and form controls exist.

```ts
// routes/desks/contracts.ts · excerpt
type Desk = { id: string; available: boolean; revision: number };
type Reservation = { deskId: string; expectedRevision: number };
```

The team maintains one app and releases all three features together. No package extraction is currently requested. A failed reservation must leave the user's selection available for correction.
