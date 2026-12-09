# Adaptive React architecture · Part 7

The evaluation starts from Part 6 at `00b964f9d8a3cb844ff9fbc0bef5417df41410c7` on local branch `feat/ui-architect-v3`. The complete Part 7 skill is frozen at `ff68355f2125ee103bd50fda424d78fdf0be5a6b`, package tree `d7c7fd0f1fbc83d5915d5a84ddb37a960bfef58a`. Its 124 package files reproduce SHA-256 `76864aa0bfbf8014e23022ea619a4538f00d649bfd7d305d074c6319159e0c3e`. The archive contains the standalone references, dispatch application, tests, exact dependencies and lockfile. [Frozen manifest](snapshot.json) · [Package replay check](snapshot.py)

## Findings that motivated the change

Inspecting the retained sources showed different boundaries worth preserving. Recruitment D put its query, filters, selected person, persisted shortlist and notice in App. The two shortlist controls shared one toggle. Stored display names would lose membership after a rename. The filter calculation can be tested independently of rendering, while storage failure needs an adapter or integration test. Editorial B put only the proof index in ProofViewer, with native anchors for the reading workflow. Moving that index to a global store would increase the number of owners involved in one switch. [Recruitment source](../integrated/results/recruitment-D/answer.json) · [Exhibition source](../integrated/results/editorial-B/answer.json)

The strict TypeScript gate rejected an unused import in recruitment C. B passed TypeScript and failed the production build on a CSS subpath. The new implementation guidance requires the consumer's declared build before rendered sign-off. The earlier unmodified diagnostic renders remain historical evidence. [Part 6 report](../integrated/report.md) · [Architecture and usage baseline](../integrated/architecture-and-usage.md)

## Architecture choices and evidence

| Question | Decision or evidence |
| --- | --- |
| Where should guidance load? | The canonical entry routes new React apps and changes in ownership across features through one selection reference. Scoped existing controls keep their caller-first route. Architecture, including cache and verification responsibilities, belongs to the lead's existing design contract. [Selection](../../skills/ui-architect/references/architecture/README.md) · [Contract](../../skills/ui-architect/references/design-contract.md#engineering-handoff-for-substantial-react-work) |
| What proves a domain boundary? | In the demo, selecting two orders totaling 85 minutes exceeds Birch's remaining 60. The user can correct the draft by choosing Alder. The same pure rule and revision check protect the service commit, which records both assignments and the capacity debit together. Typed decoding, negative import checks, cycle detection and a competing command test make the boundary observable. [Fixture and commands](../../skills/ui-architect/assets/fixtures/service-dispatch/README.md) |
| Which state lives where? | The queue and run-review route share only selected order IDs through a client slice. RTK Query owns the board. The local form owns its crew choice, and a selector derives the current open orders. Isolated stores, typed hook factories, normalized entity lookup and query-cache reset were also checked against the installed package releases. [Runtime API probe](verify-apis.mjs) · [Receipt](api-checks.json) |
| What accounts for a large bundle? | A real segmented date and popup collection each had measurable marginal cost in the pickup build. The matched chart comparison kept the graph and exact data while shifting 106,224 gzip bytes off the initial load, at an extra 1,192 gzip bytes through first plotted use. [Experiment, controls and browser evidence](performance/README.md) |
| What does the skill actually choose? | Ten decision briefs and a registered subset distinguish a static page, domain rules, an existing store/cache, a transient date draft, a stream, an established architecture and a non-React app. A separate fresh recruitment generation repeats the Part 6 Full D brief and strict build gate. [Decision protocol](decisions/README.md) · [Recruitment protocol](recruitment/protocol.md) |

## Observed results

The five decision sessions met 19 of 20 pre-registered rubric judgments. The proposed conservation reservation correctly made two-resource booking atomic, but left access-denial feedback and draft retention unspecified. The static exhibition kept native fragments. The real-time case reproduced a delayed snapshot moving the cursor from 11 back to 10 and tested a guard that kept 11. These are decisions and bounded probes. They do not measure maintenance effort over time. [Scoring and evidence](decisions/results.md)

The dispatch fixture passed strict clean npm install and peer inspection, TypeScript, lint, the production build, three boundary tests, five model/service tests and seven browser tests. In the actual 320 px rejection view the selected crew and both orders remained visible with the 60-versus-85-minute explanation. At 768 and 1440 px the adjacent crew panel remained visible through confirmation. The simulated service returned a revisioned receipt and the refreshed board showed 35 minutes left for Alder. The 318,619-byte minified entry compressed to 99,573 JS bytes with Node's default gzip. The fixture does not establish production authentication, durable storage or multi-process consistency. [Clean-copy receipt, screenshots and measurements](fixture/README.md)

## Matched recruitment repeat

The same six candidates, prompt, starter, lockfile, model, effort and time limit produced a first delivery that passed strict TypeScript and the declared production build. Part 6 kept data and interaction in App. Part 7 extracted typed candidate records with stable IDs, while filtering, shortlist transitions and writes to browser storage still live in App. Neither delivery supplied independent tests for those transitions. The locally replayed Part 7 bundle added 320 gzip bytes across JS and CSS. Both declared lint commands failed. Part 6 reported 13 errors and five warnings, Part 7 reported 14 errors and eight warnings. [Matched conditions, source comparison and receipts](recruitment/findings.md)

All six profiles matched the brief at 320, 768 and 1440 px. The browser completed saving, refreshing and removing a candidate at each width. A separate upgrade probe found that the repeat reused the Part 6 storage key while changing names to IDs. A shortlist containing Mira's old name appeared empty in the new app. The blank-app brief required persistence within one delivery. For a deployed upgrade, preserving existing membership would also require a tested migration. At 320 px the new header pushed the first card action below the initial viewport, and Escape returned focus to the opener within two frames. Human visual preference and assistive-technology speech remain unmeasured. [Upgrade and focus probe](recruitment/review/followup.json) · [Phone capture](recruitment/review/320-opening.png)

## Generation telemetry

| Independently evaluated leads | Input | Included cached input | Output | Included reasoning |
| --- | ---: | ---: | ---: | ---: |
| Five architecture decisions | 624,706 | 566,656 | 4,930 | 23 |
| One recruitment repeat | 227,314 | 210,688 | 7,919 | 293 |
| Six Part 7 leads | 852,020 | 777,344 | 12,849 | 316 |
| Historical Part 6 recruitment comparator | 148,764 | 114,432 | 7,188 | 121 |

The recruitment lead opened ten distinct guidance files, used eleven shell commands and took 171.41 seconds. The comparator took 152.89 seconds. Four decision sessions searched the recipe index before opening a specific passage in it. The static exhibition also read state guidance before choosing native fragments. These observations identify reads to investigate during a future efficiency study. The six experimental leads had no observed child sessions. The fixture author and the two evaluation coordinators have separate host-reported usage and tool-output counters. Per-session totals include context the host supplied to those sessions. Billing and internal reasoning steps are unknown. [Decision measurements](decisions/results.md#resource-observations) · [Recruitment measurements](recruitment/findings.md#resource-evidence) · [Authoring-agent counters](authoring-usage.json)

## Reproduce the package checks

Run the following from the repository root with Python 3.12 and the validator's PyYAML dependency. The validator copies the current skill as a consumer would. The snapshot verifier reconstructs the addressed skill and checks file bytes, modes and Git tree. Prior-package checks ran in fresh copies of the unchanged starter and three earlier fixtures. The historical integrated verifier compares against the live package and must be run at its original checkpoint.

```sh
python3 scripts/validate-repository.py
python3.12 evals/architecture/snapshot.py
python3.12 evals/architecture/decisions/verify-records.py evals/architecture/decisions/runs/pilot
python3.12 evals/architecture/recruitment/verify.py
git diff --check 00b964f..HEAD
work=$(mktemp -d)
git clone --quiet --local --no-checkout . "$work/archive"
git -C "$work/archive" checkout --quiet --detach 00b964f
(cd "$work/archive" && python3.12 evals/integrated/verify_snapshot.py --complete)
```

The standalone package validator and snapshot replay passed. The unchanged starter, firing journal, Mantine and React Aria consumers each passed installation, type checks, production build and browser checks, including 28 Chromium tests in total. The starter also passed its declared lint command. The Part 6 snapshot, deliveries, evidence digests and anonymous gallery verified in a detached checkout of their original commit. [Prior package receipts](prior-package-checks.json) · [Dispatch replay](fixture/README.md) · [Recruitment replay](recruitment/README.md#replay) · [Performance reproduction](performance/README.md)
