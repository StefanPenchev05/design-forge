# Matched implementation evaluation

Three briefs exercise the same print-room domain with different design decisions. A is a rejected label submission in an existing desk. B adds a searchable screen to that desk. C is a new exhibition teaching a novice to identify a rightward ink shift from two local proofs. The final Part 8 package is the control for all three. Every session receives the same original Part 8 prompt and consumer as its paired arm. Read the [registered protocol](protocol.md) for run order, hypotheses, scope and first-delivery scoring.

The arms use Part 8 commit `503f33fb8e0a8e21511d69f72710ff69bd3837da` (skill tree `95aba50366519d49f84f56e695a3f6f2c06c82e3`) and initial Part 9 commit `072aeb5b68a6680767882da7a06bb2900da9b6ed` (skill tree `dd83648e7c13001c27db2725933a293ecfbd6865`). The generator explicitly selects the complete package by commit. In the initial six sessions each pair used independent, fresh generation, with B counterbalanced. After a routing revision prompted by a separate native-discovery trial, three further generators received the final Part 9 commit `a780e9e4c6c0124eae3f38e36a45052e7adb1c88` (tree `b6f88e9d4fb4daabf393c1e181604668d68f728e`). Those three later draws reuse the same Part 8 controls. The original candidates remain available. The [comparisons](results.md) report both sets.

## Replay

From the repository root, use Python 3.12+, Git history containing the tested skill commits and the original consumer, Node/npm, and the locked Playwright Chromium. The offline check recomputes matched token deltas, checks the event counters against per-response records, and applies every answer to a reconstructed consumer. Installation and browser replay use npm and the local Chromium cache. The retained gates record each command and its full output.

```sh
python3.12 -B evals/design-knowledge/matched/check.py
work=$(mktemp -d)
python3.12 -B evals/efficiency/review.py evals/design-knowledge/matched/runs/B-9-final "$work/review"
python3.12 -B evals/design-knowledge/matched/observe.py evals/design-knowledge/matched/runs/B-9-final "$work/supplemental"
```

Substitute any run with a first delivery into the first review command. The supplemental observation applies to B and C only. An authenticated Codex CLI can generate a fresh independent answer using the same fixed input, model, effort and 600-second limit. Choose an unused destination.

```sh
work=$(mktemp -d)
python3.12 -B evals/efficiency/pilot.py A 503f33fb8e0a8e21511d69f72710ff69bd3837da "$work/A-8"
```

The runner supplies the full immutable skill in `guidance/`, with its repository-relative references, alongside locally installed locked dependencies. Source delivery is read-only. An independent reviewer applies the exact file contents from each `answer.json` before strict install, lint, TypeScript, build, smoke test and browser interaction. Gates can fail while role and source evidence remain inspectable. Within each C receipt, child counters, original role conclusions and handoff times are separate from the lead. The adjacent `team.json` records spawn settings and child shell commands. Session traces used to extract those fields stay on the original host. [Generator](../../efficiency/pilot.py) · [Reviewer](../../efficiency/review.py) · [Additional task observations](observe.mjs)

## Evidence boundaries

Nine independent read-only leads use Codex CLI 0.174.0-alpha.17, `gpt-6.2-astra`, medium effort, the same source schema and an unchanged 600-second ceiling. Startup receipts found the exact prompt in each isolated consumer. Some ambient host skill names were visible in startup, despite both skip-discovery and disabled plugin/app flags. The recorded reads were confined to the consumer, assigned package and its installed dependencies. The source-delivery harness instructed leads to open `guidance/SKILL.md` explicitly. Its broad file inventories can expose bundled fixture names. A listing is distinct from reading a file. The report counts named reference mentions in shell commands, with original commands retained for inspection.

Original first-delivery answers and prompts remain byte-exact. The [publication ledger](publication.json) gives pre-export and published SHA-256 digests for supporting metadata with normalized local paths. Three lead command outputs containing npm package metadata or font CSS were omitted from the published streams. The [initial C omission record](runs/C-9/event-publication.json) and [final C omission record](runs/C-9-final/event-publication.json) preserve their original byte counts and payload digests. The mixed commands also contained repository text, recoverable from the frozen source trees. Usage, response counts, timing, shell return sizes, CLI command arguments apart from machine paths, and answers were retained. No raw host instructions or unrelated sessions are included. The exact [evidence inventory](evidence-sha256.json) covers the prompts, answers, streams, receipts, publication records, gates and captures.

The generator identified child sessions through their explicit parent session IDs and kept per-child response records. This CLI build left the legacy startup child-ID array empty. The verifier checks the observed spawn calls, child counters, role records and order. The original reviewer produced 54 opening/task captures. Additional observations produced 27 filtered, empty and two-proof captures. All 81 are retained. The final candidate ran after all controls. Each single draw shares uncontrolled host caching and model sampling. Browser checks cover Chromium, the three declared widths, selected contrast pairs and the scripted keyboard paths. Real assistive-technology speech, human preference and novice comprehension remain unmeasured.
