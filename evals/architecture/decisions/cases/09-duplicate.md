# Stale receiving totals

A warehouse's receipts page shows a stale count immediately after approval although the list eventually updates. Fix the architecture without disrupting a separate scanner page. Explain what evidence would justify removing a dependency.

## Supplied inspection evidence

```tsx
const {data: receipts = []} = useReceiptsQuery({depot, page});
useEffect(() => setLocalReceipts(receipts), [receipts]);
useEffect(() => dispatch(receivingCount(localReceipts.length)), [localReceipts]);
```

The same RTK Query API owns the mutation. The server's paginated response now includes totalMatching for the operator's authorized scope. A different scanner route deliberately uses a scoped reducer for an offline draft. An experimental date library is in the manifest, but source usage and build contribution have not been inventoried. Search results and remote totals belong to a depot and query. The server requires an idempotency key before it will permit an automatic write retry.
