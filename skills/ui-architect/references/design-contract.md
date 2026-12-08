# Establish a design contract

For an established app, inspect an adjacent screen that solves a similar task. Record the shell, title scale, density, common control variants, theme selector and breakpoints it actually uses. The user's brief and the product's existing language guide the design.

Before coding, answer these in a few sentences. A change to one control rarely needs a written spec.

| Decision | Question to resolve |
| --- | --- |
| Audience and outcome | Who is here, on what device, and what signals that their task succeeded? |
| Action and hierarchy | Which decision comes first? Which supporting facts belong near it? What can move into details? |
| Composition | Does the user compare records, follow a sequence, browse imagery, or complete fields? Choose the layout that supports that behavior. |
| Visual direction | Name the type roles, surface pairs, supported themes, accessibility target, accent, status roles, density and assets. Check that the selected font and artwork are available. |
| Narrow layout | Which fields must stay visible? Where do controls wrap? How does the user reach secondary details? |
| States | Pick examples for first use, long or missing content, busy, failure, recovery and success as the flow requires. |

**Example.** A front-desk clerk checks arrivals against a reservation. Show the guest and arrival time in the list, open stay details on selection, and put check-in beside those details. On a phone, keep names and status visible and move room information into the dialog. A successful check-in updates both the record and the desk totals.

**Required outcomes.** Valid imports and component APIs, compatible theme wiring, real assets, coherent data, a functional primary action, appropriate labels, keyboard access, visible focus, text contrast measured against the product’s accessibility target (default WCAG AA), responsive layout and an accurate verification report.

**Preset choices.** A quiet canvas, one brand accent, a loaded sans, standard spacing and modest borders suit an otherwise unspecified SaaS tool. Adapt these when the brief supplies another direction.

**Contextual choices.** A dense inventory list earns compact rows. A landing page might need one expansive section and a single action. Use a bento layout when distinct modules warrant different visual weights. Repeating cards solely to fill a grid makes comparisons harder.
