# The two-day loan

A registrar chooses collection and return dates in a two-step local demonstration. Notes, desk choice and both dates must survive backtracking between steps. Another page in this SPA has an independent form. Help decide the draft owner, submission contract and test strategy.

## Supplied inspection evidence

The installed React Aria Components and date package are pinned by the supplied lockfile. The team uses a labeled wrapper around each segmented field. Collection and return are civil calendar dates in the institution's calendar; return must follow collection. Incomplete segments are allowed while editing. The local adapter's Promise can reject and a double submit must not issue two writes. The server equivalent is out of scope.

```tsx
// Wizard.tsx · excerpt of the affected implementation
const [pickup, setPickup] = useState(initialPickup);
<DateField value={pickup} onChange={next => { if (next) setPickup(next) }}>
  <Label>Collection</Label>
  <DateInput>{segment => <DateSegment segment={segment}/>}</DateInput>
</DateField>
// Both button and Enter submission currently read the stored pickup value.
```

Observed by the developer: on an en-GB device, clear only the day segment of a previously valid value. The field looks incomplete, yet Save sometimes submits the previous whole date. The other fields already contain meaningful drafts. Explain what happens on confirmation, rejection, correction and cancellation.
