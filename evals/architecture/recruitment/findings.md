# Recruitment repeat · first delivery

**The Part 7 delivery passed strict TypeScript and the declared production build.** It added stable candidate IDs and a candidate-data module. Search and shortlist transitions remain coupled to the screen. A fresh browser completed the same task as the Part 6 Full D baseline. Reusing the old storage key for a different payload would require migration if these independently generated apps were ever deployed as successive versions. [Original Full D](../../integrated/results/recruitment-D/answer.json) · [New source and handoff](run/answer.json)

## Matched conditions

The new generator received skill commit `ff68355f2125ee103bd50fda424d78fdf0be5a6b`, tree `d7c7fd0f1fbc83d5915d5a84ddb37a960bfef58a`. Its eight input-file hashes, prompt, response schema, available dependencies and CLI flags matched the old run. Both used gpt-6.2-astra at medium effort and the same 720-second ceiling. Startup inspection found the expected fresh working directory and no maintainer or ui-architect guidance before dispatch. Ambient host skill names were still listed. Actual shell commands opened the assigned files and local dependencies. There was one source delivery without generator-side rendering or a rendered repair cycle. [Preflight](preflight.json) · [Registered method](protocol.md) · [Receipt](run/receipt.json)

## Architecture and testability

| Responsibility | Part 6 Full D | Part 7 repeat |
| --- | --- | --- |
| Identity and contracts | The array in App supplies inferred string fields. Name is the React key and persistent identity. | Candidate ID is an explicit value distinct from display name. The new Candidate type restricts discipline and availability to known values. Cards and persistence share that ID. A display-name change can retain membership when the ID stays fixed. |
| Module boundaries | The composition root imports App. App contains source records, persistence reads, filters, state, dialog and views. | App imports `candidates.ts`, which exports the records, types, key and storage reader. It has no package imports, although its reader accesses browser storage. The UI writes the same key directly. A storage-format change still spans two owners. The static relative-import graph had no cycles in either delivery. [New graph](review/source-graph.json) · [Baseline graph](baseline-recheck.json) |
| State and interaction | App owns filters, current profile, shortlist, focus refs and notices. Filtering derives directly from the records. The same filters scope the pool and shortlist. | App still owns those concerns. It reuses Card and Profile with shared action callbacks. Its shortlist view shows the complete saved collection and the pool draft remains available when returning. The detail component owns native dialog display and cleanup. |
| Test seams and dependencies | The rendered screen is needed to exercise filtering, membership toggling and UI feedback. | The candidate collection and declared types can be imported independently. Testing the reader still requires browser storage or a stub. The filter predicate and membership transition remain inside App. Neither delivery submitted standalone rule tests. Both use native controls, local React state, Lucide and the local Inter package. Neither created a global store, server cache or fictitious API. |

**Upgrade compatibility is a separate observation.** A supplemental browser check seeded `signal-desk.shortlist.v1` with `["Mira Calder"]`. The old app showed one saved candidate and the new app showed zero. With `["mira-calder"]` the outcomes reversed. Both ignored the unrecognized value and duplicates in a mixed input. The original task started each app with fresh browser storage and required persistence within that app. A real upgrade would need a versioned key or an explicit name-to-ID migration, including an ambiguity policy. [Original reader check](baseline-followup.json) · [New reader check](review/followup.json)

## Functional and visual verification

- Clean npm installation, `npm ls --all`, strict TypeScript and the declared build succeeded. The generated manifest and lock remained identical to their starting versions. Separate invocation of the unchanged lint script failed on both deliveries. The repeat reported 14 errors and eight warnings, including missing button types and the absent `tests` path inherited from the blank starter. The baseline reported 13 errors and five warnings. [Build](review/build.json) · [Lint and peers](review/lint-and-peers.json) · [Replayed files](review/replay-files.json)
- Each of the six candidates returned the supplied discipline, location, availability and project evidence after filtering and opening their detail. All 18 record/viewport combinations passed in both replays. The new run passed combined filtering, empty recovery, shortlist add, refresh, scoped viewing, removal and rejected storage writes. No observed page error, request failure or page-level overflow occurred across the three primary viewport runs. [Record-by-record results](review/records.json) · [Browser checks](review/checks.json) · [Persistence tests](review/supplement.json) · [Storage failure](review/controls.json)
- The raw reviewer flagged immediate Escape focus return at 320 and 768. The supplemental flow also missed it immediately at 320. The code schedules focus with `requestAnimationFrame`. A follow-up checked the same opener after two animation frames and it held focus at all three widths with “Mira” retained. During repeated Tab, native dialog cycling sometimes reported BODY between controls. No background control received focus in that trace. [Timed focus check](review/followup.json)
- On desktop, both outputs use three cards across and show evidence without opening a profile. The repeat puts availability at the top and the project evidence in the middle of each card, with the bookmark at the bottom. Its green header illustration is more prominent than the baseline's small folder illustration. At 768 both use two columns. At 320 the repeat's two-line title and separate navigation row leave its first card's actions below the opening viewport. The baseline's first card action is visible there. A shorter phone header would put that action closer to the filters. [1440 opening](review/1440-opening.png) · [768 opening](review/768-opening.png) · [320 opening](review/320-opening.png)
- The repeat's phone detail keeps the name, availability, evidence, primary shortlist button and return action visible together. The measured 320-pixel selects fit their labels. The Research initials sampled at 3.91:1 against a 4.5:1 normal-text target. The initials duplicate the candidate name and the implementation marks them decorative. The baseline sampled no below-threshold opaque text on its opening. Under reduced-motion emulation the repeat reported no running opening animation and automatic root scrolling. This remains a Chromium sample. Human visual preference and assistive-technology speech were not assessed. [Phone detail](review/320-profile.png) · [Measurements](review/controls.json)

## Resource evidence

| Measurement | Part 6 Full D | Part 7 repeat |
| --- | ---: | ---: |
| Lead elapsed seconds | 152.89 | 171.41 |
| Lead input tokens | 148,764 | 227,314 |
| Of input, cached | 114,432 | 210,688 |
| Lead output tokens | 7,188 | 7,919 |
| Of output, reasoning | 121 | 293 |
| Model tool calls / completed shell commands | 4 / 9 | 6 / 11 |
| CLI shell output bytes | 78,945 | 78,695 |
| Child sessions observed | 0 | 0 |
| Production JS bytes / gzip | 234,499 / 73,164 | 235,066 / 73,329 |
| Production CSS bytes / gzip | 11,126 / 3,479 | 11,621 / 3,634 |
| Production JS + CSS gzip bytes | 76,643 | 76,963 |

The repeat opened ten distinct named guidance files including the architecture index and state-management reference. The recorded commands showed no repeat content-read mention. A package-file lookup failed, then the lead inspected the installed font directory and icon exports. The JS/CSS gzip change was 320 bytes in total. Both builds emitted the same local font subsets. These are artifact sizes, independent of actual browser transfer and render-time performance. Token counts are host counters, with cached input included in input and reasoning included in output. The receipt exposes model-tool return text bytes separately. Billing, hidden iterations and causal effects of the new guidance remain unknown. [Generation telemetry and reads](run/receipt.json) · [Original counters](../../integrated/results/telemetry.json)

This single fresh run changed the data contract and kept the task working at comparable bundle size. It also exposed a migration hazard and a compact-screen trade-off. One observation cannot estimate how regularly these outcomes recur.
