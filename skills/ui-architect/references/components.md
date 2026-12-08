# Compose from verified primitives

Read the installed source or types and one caller before importing a component. Confirm its export, prop names, supported sizes and focus behavior. Prefer the app's established primitives. These examples describe the small API in this package.

- **Shell.** Use a landmark header, a skip link and a main region. Put global controls in a consistent place. Render navigation only for actual destinations. Labels on icon buttons should name their action. See the [front-desk shell](../assets/starter/src/Shell.tsx).
- **Page header.** Use one h1. Group the date or scope with it and let the primary action wrap below on a narrow screen. A header can lead straight into a table when scanning records is the job. See the [arrivals page](../assets/starter/src/App.tsx).
- **Forms.** Associate a label with each input. For invalid values, set aria-invalid, link the error with aria-describedby and focus the first invalid field on submit. Preserve entered values on failure. Use a submit button in a form and type="button" for unrelated actions. Native select and search inputs work with standard keyboard input.
- **Data list.** Use a real table for comparable records, scope column headers, and use a named button or link for details. Keep status text visible, allow long names to wrap and explain missing values. Hide secondary columns at constrained widths only when their data remains reachable. See the [booking list](../assets/starter/src/BookingList.tsx).
- **Buttons and dialogs.** The starter's [Button](../assets/starter/src/ui/Button.tsx) accepts native button props plus a variant. The [details dialog](../assets/starter/src/BookingDetails.tsx) composes Radix Dialog with a title, description, portal and close control. Check focus restoration when a mutation removes the opening row. Other libraries may expose a different composition API.
- **Feedback.** Keep loading and recoverable errors near the region they replace. Give “no matching records” a clear-filters action. Give a failed load a retry. Change the underlying record before announcing success, and recompute summaries from the same data. The [arrivals page](../assets/starter/src/App.tsx) connects these states.

## Use the starter in a new project

Copy the contents of the [starter](../assets/starter/) into an empty app directory, omitting generated dependencies and build/test output. From that directory, use the Node engine in package.json and run `npm ci`, then `npm run dev`. The arrival board uses a local booking fixture. Checking in a guest updates the current session and refreshing restores the fixture.

Run `npm run typecheck`, `npm run lint` and `npm run build` for static checks. Run `npx playwright install chromium` and `npm test` for browser checks. Inspect the rendered views before recording a visual finding.
