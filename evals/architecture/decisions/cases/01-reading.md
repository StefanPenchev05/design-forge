# The dye ledger

A small museum publishes three dye recipes as an informational React page. Add an anchored materials note to each entry and an index for finding it. What should the implementation owner change in the architecture?

## Supplied inspection evidence

A single static deployment serves the client app. Entries are bundled records, ordered by the editor. Each has a stable accession ID, author, explanatory copy and a rights-cleared image. The editor works in Git. There are no accounts, incoming data connections or planned second application. The same note must be reachable directly on a reload or via browser Back. Preserve existing inbound entry links.

```tsx
// src/Exhibition.tsx · excerpt
import { entries } from './entries';
export function Exhibition() {
  return <main>{entries.map(e =>
    <article key={e.accession} id={e.accession}>
      <h2>{e.title}</h2><p>{e.interpretation}</p>
    </article>)}</main>;
}
```

The locked tooling includes React, Vite, strict TypeScript and Playwright. The current production deployment delivers one HTML document. Device widths around 320px matter to visitors.
