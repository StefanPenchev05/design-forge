# East Yard field dispatch verification

The [portable fixture](../../../skills/ui-architect/assets/fixtures/service-dispatch/README.md) implements assignment of multiple street-maintenance orders to one crew. Both client and service evaluate the capacity rule. Only the local service commits the order statuses, crew balance, receipt and board revision. The selected ID list spans the queue and run-sheet screens. The single RTK Query board cache supplies the current records.

## Clean-copy checks

The [verification receipt](verification.json) identifies all 25 source files by SHA-256, installed package versions, peers, platform and command outputs. A fresh standalone copy passed strict npm installation, the full resolved dependency tree check, TypeScript, Biome lint, the declared TypeScript-plus-Vite production build, and the pinned Chromium installation.

| Check | Result on the frozen fixture |
| --- | --- |
| Import graph | Eleven client modules checked. Three tests exercised a forbidden type-only Redux import into the domain, a runtime re-export cycle and a valid type-only return edge. Both forbidden graphs were rejected. |
| Domain and service | Five tests passed. They covered exact capacity, an over-budget batch, repeated IDs, atomic updates, stable IDs under a site rename, stale revision, duplicate command, malformed wire shapes and selection cleanup. |
| Chromium | Seven tests passed. Keyboard-only dispatch completed at 320, 768 and 1440 CSS pixels. Other tests recovered from a malformed board and a rejected write, returned from empty search, handled a competing service commit and guarded a pending submission. |
| Repair during fixture development | The first keyboard harness used End on a native macOS select. The value did not change and all three viewport runs stopped at required-field validation. The harness now types the crew's first letter, asserts the actual selected value and submits by keyboard. No production check was disabled. |

## Viewed states

Each column contains a 900 CSS-pixel-high screenshot at DPR 1 in Chromium 159.0.8154.6. Browser contexts used en-GB, UTC and light mode. Inspections included actual pixels and element/document overflow measurements.

| State | 320 px | 768 px | 1440 px |
| --- | --- | --- | --- |
| Queue | [Phone](320-queue.png) | [Intermediate](768-queue.png) | [Desktop](1440-queue.png) |
| Crew lacks capacity | [Phone](320-capacity.png) | [Intermediate](768-capacity.png) | [Desktop](1440-capacity.png) |
| Confirmed run | [Phone](320-confirmed.png) | [Intermediate](768-confirmed.png) | [Desktop](1440-confirmed.png) |

At desktop width, aligned order durations and the adjacent crew balances support choosing work for a shift. At 768 px the two panels still fit, and the selection total wraps over two lines. At 320 px the sidebar moves below the queue and the named Run sheet link remains above the order list. The phone's capacity error wraps underneath the submit action. The selected crew and both orders remain visible and editable. On confirmation, the receipt and remaining balance reflect the same assignment. The nine captured states registered zero horizontal page overflow or overflowing main elements. The observed paths had zero browser exceptions or failed HTTP requests. An assistive-technology speech review and other browser engines remain unverified.

## Runtime footprint

The production entry contains 318,619 JavaScript bytes and 4,618 CSS bytes. Recompressing the emitted files with Node 24.15.0's default `gzipSync` yielded **99,573 JS bytes and 1,616 CSS bytes**. Vite's own output reports 318.61 kB JavaScript and 100.65 kB gzip. The retained per-file digests and compression method allow like-for-like comparison. A second Vite build with a module-membership hook reproduced the original emitted files byte for byte. React DOM, Redux Toolkit/RTK Query, Immer, React Redux, selectors and application code are present in the entry. The hook's per-package rendered source lengths precede final minification and compression. They cannot be allocated as independent transfer costs.

In the recorded preview the initiating requests were the JavaScript, the CSS and the local board JSON. The browser recorded encoded response bodies of 99,573, 1,616 and 554 bytes respectively. DOMContentLoaded occurred between 31.3 and 59.1 ms in the three local samples. Each width received one sample on this machine. Both routes use the same small order list, state store and service cache, and the run sheet uses native controls. There is no chart, grid, secondary font payload or separate heavy route in this fixture. [Browser resource timings, module membership and assets](runtime.json)

To repeat the clean-copy checks, run the following from the repository root. For new evidence, provide fresh receipt and capture destinations.

```sh
work=$(mktemp -d)
python3 evals/architecture/fixture/verify.py "$work/verification.json"
fixture=skills/ui-architect/assets/fixtures/service-dispatch
(cd "$fixture" && npm ci --strict-peer-deps && npm run build)
node evals/architecture/fixture/measure.mjs "$fixture" "$work/captures"
```
