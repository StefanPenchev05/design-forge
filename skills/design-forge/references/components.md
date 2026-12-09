# Compose from verified primitives

For a meaningful reusable component, work from purpose → semantic element or existing primitive → content → variants → relevant states → interaction → resizing behavior → verification. Read its implementation, types and a caller before extending the API.

Describe the anatomy in caller terms. Which node carries the accessible name, receives the ref and handles activation? Which parts are optional? Define the smallest public props/events and who owns the current value, initial value, domain command and pending state. Derive visual variants, geometry, spacing, type, colors and motion from the [design contract](design-contract.md). Try long labels, missing optional content, constrained widths and a second caller before making a variant public. For a styled component, trace its shared variant to the [theme mapping](design-contract.md#translate-the-contract-into-the-installed-theme) and inspect a second caller after changing it. For library-specific work, open the [profile for the actual implementation](libraries/README.md). Local markup and native controls can proceed directly to verification.

| Family | Decisions to make and verify |
| --- | --- |
| Actions | Use a button for an operation and a link for a destination. Name the object if the action repeats. Test hover, visible keyboard focus, active press and applicable disabled/busy states. Keep a pending action's footprint stable and guard against duplicate submission. |
| Fields | Associate a persistent label, help and error text. Let the form own value/validation when it needs them. Preserve standard name, type, autocomplete, ref and event props. Exercise empty, long, invalid, corrected, read-only and optional content. If an example clips inside the narrowest input, shorten it or move it into wrapping help text. |
| Navigation | Use real hrefs, an accessible nav label when multiple regions exist, and aria-current for the current destination. Wrap long link text and preserve reading order. Test direct entry, Back and visible focus. |
| Feedback | Distinguish an inline explanation from an announcement of a change. Put a stable live region near its subject; polite for routine results, assertive only for urgent interruptions. Test busy, error, recovery and success with the underlying state. |
| Collections | Define identity, label and available actions for each item. Express selected state with text or semantics as well as color. Test empty, one item, many items and long/missing attributes. Select list, table or grid according to the comparison. |
| Overlays | Use a verified popover or dialog primitive appropriate to the interruption. Name it, handle Escape, test keyboard containment for a modal and restore focus to the opener or a logical surviving control. Allow internal scrolling on a short viewport. |
| Menus and selection controls | A menu executes commands. A select commits a value. Use stable IDs and distinguish focus, highlight, selection and disabled states. Test opening, arrow navigation, commit, cancellation and typeahead where supported. |
| Dates | Identify civil date, local time or zoned appointment before choosing the control. Verify keyboard editing, locale order, boundary dates and the stored value after reopening. |
| Disclosures | A named button or native summary reveals supplementary content. Keep its expanded state and content association accurate. Verify keyboard toggling and that focus survives collapse. |
| Notifications | Announce the result once after the underlying change. Keep actionable recovery reachable and coordinate notifications with field-level errors. |
| Tooltips | Give the trigger its own accessible name. Put supplementary information in the tooltip and make it available on keyboard focus as well as hover. Check dismissal. Put essential instructions and interactive content in a persistent description or an appropriate disclosure. |

Limit visual variants to repeated product roles and map them to shared tokens. Prefer a small public API with meaningful content and behavior props. Keep domain actions and persistence in the owner. Extract a shared component when multiple contexts need the same contract or responsibilities genuinely differ. A static caption needs typography and wrapping checks; state controls belong to interactive components.

The [labeled field](../assets/starter/src/ui/TextField.tsx) gives each input a unique ID and associates its label, help and errors in both [account access](../assets/starter/src/examples/Account.tsx) and [component states](../assets/starter/src/examples/Components.tsx). Test the same public component in both contexts.

## Examples from the booking board

- **Shell.** Use a landmark header, a skip link and a main region. Put global controls in a consistent place. Render navigation only for actual destinations. Labels on icon buttons should name their action. See the [front-desk shell](../assets/starter/src/Shell.tsx).
- **Page header.** Use one h1. Group the date or scope with it and let the primary action wrap below on a narrow screen. A header can lead straight into a table when scanning records is the job. See the [arrivals page](../assets/starter/src/App.tsx).
- **Forms.** Associate a label with each input. For invalid values, set aria-invalid, link the error with aria-describedby and focus the first invalid field on submit. Preserve entered values on failure. Use a submit button in a form and type="button" for unrelated actions. Native select and search inputs work with standard keyboard input.
- **Data list.** Use a real table for comparable records, scope column headers, and use a named button or link for details. Keep status text visible, allow long names to wrap and explain missing values. Hide secondary columns at constrained widths only when their data remains reachable. See the [booking list](../assets/starter/src/BookingList.tsx).
- **Buttons and dialogs.** The starter's [Button](../assets/starter/src/ui/Button.tsx) accepts native button props plus a variant. The [details dialog](../assets/starter/src/BookingDetails.tsx) composes Radix Dialog with a title, description, portal and close control. Check focus restoration when a mutation removes the opening row. Other libraries may expose a different composition API.
- **Feedback.** Keep loading and recoverable errors near the region they replace. Give “no matching records” a clear-filters action. Give a failed load a retry. Change the underlying record before announcing success, and recompute summaries from the same data. The [arrivals page](../assets/starter/src/App.tsx) connects these states.

## When the starter fits a new project

If the selected strategy calls for the starter's stack, copy the contents of the [starter](../assets/starter/) into an empty app directory, omitting generated dependencies and build/test output. From that directory, use the Node engine in package.json and run `npm ci`, then `npm run dev`. Open the default route for the arrival board or /examples/ for the account, reading and component examples. The arrival board uses a local booking fixture. Checking in a guest updates the current session and refreshing restores the fixture.

Run `npm run typecheck`, `npm run lint` and `npm run build` for static checks. Run `npx playwright install chromium` and `npm test` for browser checks. Inspect the rendered views before recording a visual finding.
