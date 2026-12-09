# Part 8 · Context and cost evaluation

The repository began clean at `016821c` on `feat/ui-architect-v3`. The unoptimized skill is the complete 124-file tree `d7c7fd0` from `ff68355`. The first optimized 125-file tree is `7bf4b79` from `a9cfd0b`. The final 125-file tree is `95aba50` from `503f33f`, with a targeted clarification for verifying unapplied source. All three archives carry the same 16 library profiles, architecture collection, starter and four fixtures. The changes affect the entry point, six discovery/contract/team/recipe references, visual review and one optional efficiency reference. The development evidence lives outside the portable package. [Part 7 manifest](../architecture/snapshot.json) · [First optimized manifest](snapshot.json) · [Final manifest](final-snapshot.json) · [Policy changes and historical audit](audit.md)

[Matched results and quality comparisons](results.md) · [Machine-readable measurements](metrics.json)

## Read the comparison

The primary study registered four matched source-delivery pairs, with first deliveries retained. A and E ran first, then B and C. The order of the skill versions alternated by case. The separate low-effort A trial reuses the optimized medium A control. A supplemental architecture decision reuses an existing baseline after the bounded pilot. That comparison has a historical ordering limitation. Two subsequent, predeclared B and E checks test the targeted clarification on the final skill. Since these two tasks were selected after the first results, the follow-up measures a targeted change and is susceptible to order effects and regression to the mean. Every generation uses a locally installed, immutable consumer and frozen skill package. Actual usage varies with host caching, response length, batching and model sampling. [Protocol](protocol.md) · [Architecture supplement](architecture-control.md) · [Focused follow-up](followup.md) · [Host capabilities](host.md)

| Case | What the pair exercises |
| --- | --- |
| [A · Caller fix](cases/A.md) | Preserve a rejected label and unaffected proof draft. The common field has no defect. |
| [B · New screen](cases/B.md) | Add navigable stock search using the established desk foundation, exact weights, accessible controls and empty recovery. |
| [C · Creative exhibition](cases/C.md) | Use the two supplied proofs and the curatorial brief. Research and independently critique distinct directions before implementing a keyboard-accessible comparison. [Curatorial source](../integrated/briefs/editorial.md) |
| [D · Architecture](cases/D.md) | Keep one RTK Query cache and isolate tenant-scoped jobs and feedback. The actual supplemental dispatch uses the original Part 7 source and verbatim prompt. [Original consumer](../architecture/decisions/cases/04-desk.md) · [Exact dispatch text](../architecture/decisions/common.txt) |
| [E · Repeat work](cases/E.md) | Both arms receive the same project note, including an obsolete path. Inspect the present owner, migrate old names to stock IDs and survive storage denial. [Note supplied to both arms](context-input.txt) |

The two source arms have identical starting file and schema hashes, local assets, manifest and npm lock, CLI flags, medium effort and available tools. The generation sandbox could inspect sources, but the normal build/Chromium preflight could not complete there. A separate reviewer materialized each file verbatim and ran clean install, dependencies, declared lint, strict types, the full production build, smoke test and task checks. This avoids credit for testing the unchanged starting app. Monetary costs and human design preferences are unavailable. [Preflight](preflight.json) · [Replay](review.py) · [Acceptance driver](check-ui.mjs)

## Reproduce

Use Git history containing both commits, Python 3.12+, Node/npm from the receipts, the locked Playwright Chromium and `python3` with PyYAML for the repository validator. Only fresh generation needs an authenticated Codex CLI. The cross-platform user-visible screenshots are specific to the recorded Chromium environment.

```sh
python3 scripts/validate-repository.py
python3.12 -B evals/architecture/snapshot.py
python3.12 -B evals/architecture/snapshot.py --manifest evals/efficiency/snapshot.json
python3.12 -B evals/architecture/snapshot.py --manifest evals/efficiency/final-snapshot.json
python3.12 -B evals/efficiency/verify.py
work=$(mktemp -d)
python3.12 -B evals/efficiency/review.py evals/efficiency/runs/B-opt "$work/review"
python3.12 -B evals/efficiency/check-package.py 503f33f "$work/package.json"
python3.12 -B evals/architecture/fixture/verify.py "$work/dispatch.json"
```

For a new trial choose a fresh destination. Substitute A, B, C or E and the addressed skill commit in the first command. Keep the low-effort experiment separate. The D command preserves the original 240-second decision-only protocol. Recompute the numeric report from retained receipts with the last command.

```sh
work=$(mktemp -d)
python3.12 -B evals/efficiency/pilot.py A ff68355 "$work/A-base"
python3.12 -B evals/efficiency/pilot.py A a9cfd0b "$work/A-opt"
python3.12 -B evals/efficiency/pilot.py A a9cfd0b "$work/A-low" --effort low
python3.12 -B evals/efficiency/pilot.py B 503f33f "$work/B-final"
python3.12 -B evals/efficiency/decision-control.py a9cfd0b "$work/D"
python3.12 -B evals/efficiency/metrics.py "$work/metrics.json"
```

The regression suite on an isolated copy passed 12 starter, five React Aria, six Mantine and five firing-journal browser tests. The dispatch fixture passed three boundary, five domain/service and seven Chromium tests. Verification of the historical Part 6 gallery and receipts ran in a detached checkout of `00b964f`, and the Part 7 skill, five decision receipts and recruitment replay verified at `016821c`. [First package checks](package-checks.json) · [Final package checks](final-package-checks.json) · [Dispatch checks](dispatch-checks.json)
