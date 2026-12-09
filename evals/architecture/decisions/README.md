# Architecture decisions

Ten synthetic inspection packets ask for decisions an implementation owner could act on. Each mixes a product requirement, source excerpt and a specific uncertainty. The subset and rating criteria are fixed in the [registration](registration.json) and [review rubric](rubric.md). These exercises evaluate technical recommendations. A recommendation to test behavior earns no runtime evidence for that behavior.

| Case | Consumer dependency context | Selected |
| --- | --- | --- |
| [Dye ledger](cases/01-reading.md) | Locked React starter | Yes |
| [Lending room](cases/02-library.md) | Locked React starter | Prepared |
| [Conservation bench](cases/03-bench.md) | Locked React starter | Yes |
| [Dispatch desk](cases/04-desk.md) | RTK 2.8.2, React Redux 9.2.0 | Yes |
| [Viewing register](cases/05-viewings.md) | TanStack React Query 5.108.7 | Prepared |
| [Two-day loan](cases/06-date.md) | React Aria Components 1.23.0, internationalized date 3.12.4 | Yes |
| [Reading room locks](cases/07-live.md) | TanStack React Query 5.108.7 | Yes |
| [Existing package boundaries](cases/08-parcel.md) | Locked React starter | Prepared |
| [Receiving totals](cases/09-duplicate.md) | RTK 2.8.2, React Redux 9.2.0 | Prepared |
| [Archive requests](cases/10-templates.md) | Server-rendered Django templates, no frontend packages | Prepared |

The React starter and date consumer use the original npm manifest and lockfile from the Part 6 checkpoint, identified in the registration. The two other dependency sets have their own minimal locked manifests under the local environments directory. Source excerpts are authored inspection inputs and make no claim to a deployed service. A dispatcher uses clean strict npm installation and checks the dependency tree before starting an isolated agent. No evaluation-specific package is added to a product. [Redux consumer](environments/redux/package.json) · [Query consumer](environments/query/package.json)

## Independent release checks

A separate evaluator installed each selected third-party context. An RTK Query store kept two tenant arguments in separate cache entries and removed both with the API reset action. TanStack Query returned independent same-room tenant entries and aborted a signal-consuming query when cancelled. The date consumer exposed DateField, DateInput, DateSegment and DateFieldStateContext and round-tripped the civil leap day. That export check does not exercise a partially edited field. The historical browser fixture supplies the evidence for that behavior. [Measured releases](release-checks.json) · [Executable checks](check-versions.py) · [Part 3 browser evidence](../../component-profiles/verification.md)

RTK Query documents argument-based query caching and cache utilities. TanStack documents cancellation through the signal passed to the query function. React Aria documents civil date values and editable field segments. The installed releases and checks above bound which features this review actually exercised. [RTK Query cache](https://redux-toolkit.js.org/rtk-query/usage/cache-behavior) · [RTK Query utilities](https://redux-toolkit.js.org/rtk-query/api/created-api/api-slice-utils) · [TanStack Query cancellation](https://tanstack.com/query/v5/docs/framework/react/guides/query-cancellation) · [React Aria DateField](https://react-aria.adobe.com/DateField)

The [decision results](results.md) give the four rubric judgments per case and the measured lead telemetry.

## Replay

From the repository root, use Python 3.12+, Node, npm and an authenticated Codex CLI. Verify the registration before using the Part 7 package snapshot recorded by the run. Point the runner at a fresh results directory to keep the archived first attempts intact.

```sh
python3.12 -B evals/architecture/decisions/run.py verify
python3.12 -B evals/architecture/decisions/verify-records.py evals/architecture/decisions/runs/pilot
work=$(mktemp -d)
python3.12 -B evals/architecture/decisions/check-versions.py "$work/releases.json"
snapshot=$(python3.12 -c "import json; print(json.load(open('evals/architecture/decisions/runs/pilot/run.json'))['commit'])")
python3.12 -B evals/architecture/decisions/run.py run --snapshot "$snapshot" --result "$work/decisions"
```

Each session receives the same [delivery instruction](common.txt), the named case as inspection.md, installed dependency evidence and the whole skill from the specified Git tree. Each starts in a separate temporary directory, outside the project. Its receipt records the input/answer hashes, CLI, elapsed time, token counters, tool output, startup context and actual commands. The CLI's ordinary read-only permissions and Part 6 settings apply. Case order is fixed, two leads may run concurrently, and each lead has one 240-second turn. Internal cache behavior and stochastic model output can vary between runs. Source file excerpts alone cannot measure maintenance cost or runtime performance.
