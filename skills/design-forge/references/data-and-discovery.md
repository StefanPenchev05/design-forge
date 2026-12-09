# Operational workspaces and browse/detail

## Operational data

Start with the decision the operator makes repeatedly. Give the relevant queue or comparison most of the space. A schedule needs aligned time, entity and status; a triage queue can trade some columns for a persistent detail pane. Put filters beside the affected list and make the scope of counts and metrics explicit. A chart earns space when direction over time or a comparison changes the decision. Include its units, time window and accessible values.

Define loading, data failure/retry, an empty collection, no matches and the post-action record. Use native table headers and a named row action. Status needs text. Keep keyboard focus usable when a mutation removes the active row. At narrow widths preserve comparable columns or group secondary facts in reachable details. Check long identifiers, missing fields and scrolling within a real two-dimensional region.

**Worked example.** The [arrival board](../assets/starter/src/App.tsx) keeps desk totals independent of guest filters. Opening Amira’s details and checking her in updates both list and totals. Hard-coded summaries and controls that display a toast without changing the queue break this task.

## Browse, search and detail

Use for finding an item, comparing options or choosing where to look next. Make item identity, the distinguishing attribute and the detail destination clear. An image-led grid suits objects recognized by appearance; a list with aligned attributes suits comparisons by size, availability or cost. Keep result count and filters close to the collection. Use real links for navigable items, and buttons for in-place disclosure.

Provide a helpful initial order, working filters, meaningful result feedback and a clear reset. Maintain query, selection and position when people return from detail where the product expects continuity. Keep keyboard focus on the active filter. Label controls, use an accessible name specific to each item, and avoid nesting competing interactive elements in a clickable card. At narrow widths let filters wrap or disclose through a named control with a visible active count. Keep the distinguishing attribute visible.

**Worked example.** A print archive can use a thumbnail grid for visual browsing and expose medium and dimensions inline for comparison. A detail view expands the same print with a caption and source; Back restores the filtered set. Repeated generic “View” links, uncropped empty thumbnails and result counts that lag behind the collection impede discovery.

## Choose an encoding for the question

State the decision, population, unit, time grain and comparison first. Inspect the source and uncertainty before drawing. A single known answer can be a sentence; a reader looking up precise records often needs a labeled table. Mark synthetic data and missing observations explicitly.

| Reader's question | Encoding and checks |
| --- | --- |
| How did a measure change? | Use ordered time on x and a consistent unit on y. Preserve real intervals and gaps. Mark the reference or target. Explain a truncated line axis and keep scales comparable across panels. |
| Which categories are larger? | Use aligned bars or dots, order by the task, and start magnitude bars at zero. Preserve signs and label units. |
| How is a whole composed? | Use a simple stack or 100% bars for a small number of comparable parts. State the denominator, time window and exclusions. Avoid pies with many similar slices or proportions with incompatible totals. |
| How do observations vary? | Use a histogram with disclosed bins or a box plot with its definition and sample count. Tiny samples can be shown as individual dots. Means alone hide spread. |
| Do two measurements move together? | Use a scatterplot of paired observations with labeled axes. Identify repeated/overlapping points, outliers, sample scope and uncertainty. Association alone cannot establish cause. |
| What is the exact value? | Keep a table, accessible disclosure or adjacent text with labels, units and missing-value meaning. A hover tooltip can supplement it. |

Show uncertainty with labeled intervals or ranges when the data supports them. Never invent confidence bounds. Keep missing, zero, suppressed and estimated observations distinct. Verify how weighting, aggregation and time zones affect the result. Name color-coded series in text, add markers/dashes where useful, and compare the graph, announcement and exact values against the same filtered records. [Recharts implementation](libraries/recharts.md)
