# Signal Desk architecture repeat

See the [completed comparison](findings.md) for the architecture changes, normal production build, tested flow, rendered trade-offs and resource measurements.

A single new full-skill delivery uses the [original recruitment task](../../integrated/briefs/recruitment.md), its fixed answers and first-delivery rule. The [registered comparison](protocol.md) fixes the evaluation methods. The [input hashes](registration.json) link those methods to the historical Full D source, original dispatch text, acceptance scripts and record-level probe.

The actual generation-side [preflight](preflight.json) ran the inherited CLI probe in a fresh directory. TypeScript succeeded. Vite received EPERM creating its temporary config directory and the normal preview could not reach its bind. Playwright received EPERM creating its temporary artifacts directory. No image was captured or inspected by the generation environment. The matched source-only prompt therefore describes the observed environment for both runs.

The [baseline replay](baseline-recheck.json) independently rebuilt the retained Part 6 answer and exercised all six candidates at three widths. The stricter lint rerun found button-type diagnostics, style warnings, and the missing tests path inherited from the blank starter. That additional verification is separate from the historical production-build result.

## Replay

From the repository root, use Python 3.12+, Node and npm matching the recorded environment and the cached Chromium revision for the lockfile. The generation path requires an authenticated Codex CLI. A fresh replication needs a new output directory.

```sh
python3.12 evals/architecture/recruitment/verify.py
work=$(mktemp -d)
python3.12 evals/architecture/recruitment/repeat.py review evals/architecture/recruitment/run "$work/app" "$work/review"
```

The runner validates the input hashes against the [historical receipt](../../integrated/results/recruitment-D/receipt.json), materializes the first answer and runs the normal toolchain. The existing browser reviewer and the [all-records probe](records.mjs) run only after clean installation, typechecking and the declared production build succeed. For the separate post-delivery storage and focus diagnostic, run `node evals/architecture/recruitment/followup.mjs "$work/app" "$work/review/followup.json"` after the normal build succeeds.

Original selector failures are retained when a supplemental selector resolves an ambiguity. Logs and receipts from a new replay are written to the supplied review directory.
