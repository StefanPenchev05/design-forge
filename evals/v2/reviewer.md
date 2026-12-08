# v2 external review

The cases and checks were selected before inspecting generated screens. The two matched cases are the Night Bus Almanac reading page and the Alder House CSV change. Use the same input, route, procedure, viewport and acceptance checks for either arm of a pair.

Build the trial in its own directory with its locked dependencies. From the skill repository root, substitute an actual case directory and a new output directory.

```sh
(cd "$trial" && npm run build)
node evals/v2/reviewer.mjs 03-reading "$trial" "$output"
```

The reviewer loads Playwright and Vite from the trial, hosts its production build on an ephemeral loopback port and opens the root route in fresh Chromium contexts. The saved views use en-GB, UTC, reduced motion and a device scale factor of 1. Captures wait for network idle, font readiness and image decoding. The initial light views are 320 × 780, 510 × 760, 768 × 900 and 1440 × 900 CSS pixels. The scoped existing change also has a dark 390 × 844 view. Interaction exercises use 390 × 844. The JSON report names each JPEG, includes browser version, and records the outcome of each check. A nonzero exit indicates an observed check issue or page/resource error.

| Case | Observable outcomes |
| --- | --- |
| Operations | Four named loads, derived count and pieces, keyboard filtering, a firing transition that changes the eligible rows and full-queue recovery |
| Access | Labeled autofill-compatible inputs, visibility toggle, busy or locked submission, retained email, wrong-password recovery, reset feedback, successful sample sign-in and checks for credentials in web storage, network requests and browser console |
| Reading | Specified article identity, section order, sample time, working keyboard-operable in-page links with reachable destinations |
| Component | Independent drafts, accessible validation, over-limit correction, successful saves in both forms. Inspect generated source to confirm that the same exported component serves both contexts. |
| Existing change | Keyboard CSV download, filename, header, seven rows in fixture order, empty room cell, polite feedback, filtered updated status, focus return and recovery from no matches |

**Accessibility measurements.** The checker samples text with direct DOM text nodes at 1440px and in the additional dark view. It reads computed foreground and ancestor backgrounds, uses the sRGB WCAG relative-luminance formula and compares unrounded ratios to 4.5:1 or the applicable 3:1 large-text threshold. The JSON retains a representative element for each distinct color pair and threshold. Translucency, gradients, images and other unresolved effects are reported as incomplete. This sampling does not establish full-page accessibility conformance.

**Rendered judgment.** Inspect the captured images and use the exact selector, state and width to investigate unexpected results. Record each screen's first point of attention, grouping, suitability for the task, most consequential defect and an acceptable/needs revision/unreviewed assessment with the reason. Keep the frozen checks intact when a generated screen uses a semantically valid alternative. Record independently reproduced behavior alongside any ambiguous or overly narrow assertion. Human preference remains pending until human review.
