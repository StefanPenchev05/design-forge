# The viewing register

A team wants the selected calendar day to survive Back and refresh, and wants a corrected appointment time to appear consistently in two existing views. A proposal adds a second state package to synchronize them. Assess it.

## Supplied inspection evidence

Both views share one TanStack Query client. Staff access is scoped to one or more gallery branches. A booking is addressed by stable ID, and the same day has multiple paginated result pages. An edit that moves an appointment to another date can change the total on both date lists.

```ts
useQuery({
  queryKey: ['bookings', branchId, day, page],
  queryFn: ({ signal }) => service.readPage({ branchId, day, page, signal }),
});
```

The booking editor is an uncontrolled draft today and calls the existing service on submit. The server is authoritative and can reject an edit. Selected civil dates are YYYY-MM-DD values in the gallery's local calendar. The existing data boundary owns authentication.
