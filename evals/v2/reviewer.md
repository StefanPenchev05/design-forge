# v2 external review

The cases and checks were selected before inspecting generated screens. The two matched cases are the Night Bus Almanac reading page and the Alder House CSV change. Use the same input, route, procedure, viewport and acceptance checks for either arm of a pair.

For the historical results, use the reviewer extracted from the [immutable source commit](runs.md#retrieve-the-historical-programs). Build the trial in its own directory with its locked dependencies. From the skill repository root, substitute an actual case directory and a new output directory.

```sh
(cd "$trial" && npm run build)
node "$historical/reviewer.mjs" 03-reading "$trial" "$output"
```

The reviewer loads Playwright and Vite from the trial, hosts its production build on an ephemeral loopback port and opens the root route in fresh Chromium contexts. The saved views use en-GB, UTC, reduced motion and a device scale factor of 1. Captures wait for network idle, font readiness and image decoding. The initial light views are 320 × 780, 510 × 760, 768 × 900 and 1440 × 900 CSS pixels. The scoped existing change also has a dark 390 × 844 view. Interaction exercises use 390 × 844. The JSON report names each JPEG, includes browser version, and records the outcome of each check. The historical version observed page errors, request failures and HTTP errors on the initial screenshot pages. Its separate interaction page ran the task assertions without those general error listeners. Its exit status covered its assertions and the errors it actually observed.

| Case | Observable outcomes |
| --- | --- |
| Operations | Four named loads, derived count and pieces, keyboard filtering, a firing transition that changes the eligible rows and full-queue recovery |
| Access | Labeled autofill-compatible inputs, visibility toggle, busy or locked submission, retained email, wrong-password recovery, reset feedback, successful sample sign-in and checks for credentials in web storage, network requests and browser console |
| Reading | Specified article identity, section order, sample time, working keyboard-operable in-page links with reachable destinations |
| Component | Independent drafts, accessible validation, over-limit correction, successful saves in both forms. Inspect generated source to confirm that the same exported component serves both contexts. |
| Existing change | Keyboard CSV download, filename, header, seven rows in fixture order, empty room cell, polite feedback, filtered updated status, focus return and recovery from no matches |

**Accessibility measurements.** The checker samples text with direct DOM text nodes at 1440px and in the additional dark view. It reads computed foreground and ancestor backgrounds, uses the sRGB WCAG relative-luminance formula and compares unrounded ratios to 4.5:1 or the applicable 3:1 large-text threshold. The JSON retains a representative element for each distinct color pair and threshold. Translucency, gradients, images and other unresolved effects are reported as incomplete. This sampling does not establish full-page accessibility conformance.

**Rendered judgment.** Inspect the captured images and use the exact selector, state and width to investigate unexpected results. Record each screen's first point of attention, grouping, suitability for the task, most consequential defect and an acceptable/needs revision/unreviewed assessment with the reason. Keep the frozen checks intact when a generated screen uses a semantically valid alternative. Record independently reproduced behavior alongside any ambiguous or overly narrow assertion. Human preference remains pending until human review.

## Current revision

The [current reviewer](reviewer.mjs) records revision 2 in its JSON. It attaches all three error listeners before navigation on each screenshot and interaction page. Errors carry the phase, viewport, theme, route and current check. Network errors include the resource path and type and use the check active when the request started. Any recorded error makes the reviewer exit nonzero independently of assertion counts. The operations case exercises Space on the focused filter, Enter on the first firing action, focus recovery and an ordinary pointer click on the visible associated label. [Supplemental checks and reproduction](../visual-loop/README.md)
