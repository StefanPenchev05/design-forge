# Ten design decisions

Each owner asks for a decision they could act on. The editor and bindery briefs include source files. The others supply small, fictional inspection packets. All ten briefs, the selected subset, constraints, common prompt and review criteria were registered before the first candidate ran. [Registration](registration.json) · [Protocol](protocol.json) · [Review criteria](rubric.md)

| Brief | Decision | Pilot |
| --- | --- | --- |
| [Pot slip editor](cases/01-caller.md) | Find the owner of the input reset after a rejected save. | Selected |
| [Allotment collection](cases/02-recovery.md) | Give a borrower control when the result of a booking change is unknown. | Prepared |
| [Reading-room transfers](cases/03-operations.md) | Help clerks compare records at a desk and process one in the stacks. | Selected |
| [Public collection service](cases/04-service.md) | Recover from a missed address or an unavailable collection date. | Prepared |
| [Trail checkpoints](cases/05-target.md) | Separate nearby mobile actions while retaining keyboard access and recovery. | Prepared |
| [Two print proofs](cases/06-editorial.md) | Preserve the reader's view of one letter, its explanation and credit. | Prepared |
| [Repair diary](cases/07-redesign.md) | Challenge two analogies and choose a direction for the next volunteer visit. | Selected |
| [Tool renewal](cases/08-consent.md) | Make an optional charge, its total and a change of mind legible. | Prepared |
| [Copper-plate commission](cases/09-commission.md) | Prepare a photographic illustration handoff within an established article. | Selected |
| [Press service desk](cases/10-foundation.md) | Resolve tension between a designer's industrial reference and a live component foundation. | Selected |

The press desk uses the original source and lock for the Mantine fixture at the baseline commit in the protocol. The one-page pot editor has two forms, one adapter and separate completion callbacks. Outside the decision sessions a Chromium check pressed Enter with two locations in each form. A rejected “Rack 5” cleared the batch input and stayed in the individual editor. Both displayed the reason. [Caller source](consumer/editor.js) · [Browser check](check-caller.mjs) · [Observed values](caller-observation.json)

## Replay

From the repository root with Git and Python 3.12+, verify the registered inputs. To repeat the independent caller observation, use the starter's installed, locked Playwright and its Chromium build.

```sh
python3.12 -B evals/design-knowledge/decisions/run.py preflight
node evals/design-knowledge/decisions/check-caller.mjs
```

The runner creates a new temporary Git repository for each fresh lead. It extracts the complete addressed skill into the ordinary repository installation directory and sends the [same named invocation](common.txt). The case is supplied as inspection.md. The caller also receives its two-file app, the repair-diary critic receives its two source excerpts, and the bindery receives the frozen Mantine application. No maintainer instructions or candidate answers are copied into the workspace. The CLI ignores user configuration for the run, keeps built-in discovery and launches no resumed sessions. No trust setting, approval option or sandbox flag is passed. The receipt records the effective settings the host reports.

Each case's evidence records the exact prompt and answer, source hashes, package inventory hash, elapsed time, registered ceiling, observed tools, shell return byte counts, token fields exposed by the CLI and narrow startup evidence. The event file retains event types and checksums, with shell output represented by size and digest. A content match is an overlap of at least two complete, distinctive lines between a shell result and a known guidance file. A search result can also satisfy that rule. Its associated command establishes whether the lead read a file, searched an excerpt or only listed paths. A catalog entry and a file read are recorded separately. Ambient startup instructions and verbatim external skills stay local to the host.

The [first decisions and measurements](results.md) report all five selected attempts. With the addressed Git objects present, replay the evidence locally without a service call. The checksum list covers the runner, registered inputs, observations and retained run files. The verifier reconstructs each original consumer and the complete package, then checks the exact prompts, answers, completion events and hashes.

```sh
shasum -a 256 -c evals/design-knowledge/decisions/evidence.sha256
python3.12 -B evals/design-knowledge/decisions/run.py verify --result evals/design-knowledge/decisions/runs/pilot
```

For a new generation, use an authenticated local Codex CLI. Keep the first results intact by passing a new output directory. Set `CODEX_BIN` if the executable is outside PATH and the default desktop location.

```sh
work=$(mktemp -d)
python3.12 -B evals/design-knowledge/decisions/run.py run \
  --snapshot 072aeb5b68a6680767882da7a06bb2900da9b6ed --result "$work/decisions"
python3.12 -B evals/design-knowledge/decisions/run.py verify --result "$work/decisions"
```

## Final routing follow-up

A second set of five fresh sessions repeated the selected cases on the revised Part 9 package. The follow-up retained both sets of answers and used the unchanged dispatcher, packets and rubric. The [comparison](results.md#final-routing-follow-up) includes decision quality, catalog/injection evidence, explicit reads, application listings and resource measurements. The [final run metadata](runs/final/run.json) identifies the changed package tree. To generate another set on that revision, use the generation command above with `--snapshot a780e9e4c6c0124eae3f38e36a45052e7adb1c88` and a fresh output directory.

To verify both original result directories and independently recompute the measurements, run these additional commands after the checksum check.

```sh
python3.12 -B evals/design-knowledge/decisions/run.py verify --result evals/design-knowledge/decisions/runs/final
python3.12 -B evals/design-knowledge/decisions/compare.py | diff -u evals/design-knowledge/decisions/comparison.json -
```
