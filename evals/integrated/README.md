# Integrated implementation pilot

For a blind review, **open the [local comparison gallery](gallery/index.html) first**. Choose a brief, pair, width and state. Each image opens at its original resolution. The gallery saves ballots in the reviewer's browser and exports JSON. No human ballot has been collected.

The [evaluation report](report.md) identifies configurations and results. The [package audit](audit.md) covers the earlier evidence and routing. [Architecture and resource observations](architecture-and-usage.md) record the findings for subsequent work.

## Frozen experiment

The previous branch already contained the completed Part 5 work. The clean checkout at commit `8f89a33a211f2d2626a7e7e6ff01e945301d5ed7` became the base for local branch `feat/ui-architect-v3`. Its Git tree is `11d35503dc1f1a0f5a9bde5f48074f012c5145d0`. The 91 tracked package files reproduce skill tree `196e76ef9f5c244c6164cf5b34a4011c0a76a110`. The independent SHA-256 is `bd6b48a31a989b410402d2a09914f20575eeece5762052997f19324e38815f7b`, computed over sorted path-to-file-hash JSON using Python's default separators. The manifest freezes the primary runner, condition builder, reviewer, rubric, source assets and briefs before dispatch. [Manifest](baseline.json) · [Acceptance criteria](criteria.md)

| Configuration | Effective input |
| --- | --- |
| A · Raw | Blank app, brief and fixed answers. No guidance directory or invocation. Ordinary Codex coding and UI instructions still apply. |
| B · Core | Snapshot-derived entry, contract, component and task patterns, direction/assets, theme and Tailwind wiring, rendered review and starter examples. Removes discovery/team instruction files, recipe dispatcher, adaptive selection, all profiles, specialist fixtures and corresponding routing sentences. |
| C · Adaptive | B's core plus the current recipe dispatcher, library-selection policy, all sixteen profiles and implementation fixtures. Removes the multi-agent discovery/team references and their entry, contract and recipe handoffs. Individual visual decisions, alternatives and art direction remain available. |
| D · Full | Byte-identical complete tracked Part 5 skill, including creative discovery and conditional researcher/director delegation. |

[Condition builder](variants.py) specifies the line and sentence selections against immutable blobs. Each run's `guidance-files.json` lists the actual file hashes. A–B measures a bundle of core guidance and examples, B–C adds both recipes and adaptive technical guidance, and C–D restores the full discovery workflow. The design cannot isolate a single paragraph, single library or individual role.

The two executed briefs were the [recruitment workspace](briefs/recruitment.md) and [print exhibition](briefs/editorial.md). The [authentication](briefs/auth.md), [analytical workspace](briefs/analytics.md) and [expressive introduction](briefs/introduction.md) briefs are prepared and unexecuted. Every lead received the same [fixed answers](briefs/clarifications.md) and identical common task prompt within a brief. B, C and D added the same one-sentence instruction to use their assigned local files. The print exhibition supplied two original diagrams, a ledger entry and two plausible ways to organize the evidence. No configuration received a preferred direction. No lead asked a stakeholder a further question.

## Generation and isolation

Each lead ran once in a new temporary directory outside the project. The common starter derives its exact npm manifest, lockfile, toolchain and config from Part 5. It replaces the existing example interface with an empty React entry and gives the npm project a neutral name. The editorials also receive both SVGs. Per-run `input_files` hashes cover the app before the condition is added. Every lead had the same installed library choices, default read-only sandbox and shell tools, model gpt-6.2-astra with medium effort, local-only evidence, and one 720-second turn. Four leads could run concurrently. This measures each workflow's natural cost within a shared ceiling. It does not equalize tokens.

The CLI ignored user config and rules. Each isolated prompt explicitly excluded other skills, memories and trial directories. Startup audits matched the prompt, directory, model and effort and found no prior ui-architect or maintainer instruction. The CLI still listed names of host skills despite the discovery flag and reported removing their descriptions for context budget. Inspection of the actual commands and role handoffs found no external skill contents, competing app or prior trial read. The experiment establishes explicit local invocation, with residual exposure to common host catalog names. [CLI settings](cli.py) · [Dispatch and auditing](run.py)

The generator preflight ran the existing visual-loop probe with the same CLI and permissions. TypeScript succeeded. Vite hit EPERM while creating its config cache. Writing the probe receipt and creating Playwright's temporary directory also failed. The independent preview command failed during config loading, before testing a port bind. Navigation, capture and opening a generated screenshot were unavailable. All leads therefore returned complete source in the structured answer. The independent evaluator materialized the first response verbatim and ran the normal build. No generator received or repaired reviewer feedback. [Preflight command and actual events](results/preflight.json)

The recorded toolchain was Node 24.15.0, npm 11.12.1, TypeScript 7.0.2, Vite 8.4.2, React 19.3.1, Playwright 1.65.2 and Chromium 159.0.8154.6 (revision 1255). [Replayed inputs and environment](results/replay.json)

## Replay and verification

Use Python 3.12+, Node, npm, Git and the Chromium build installed for the pinned Playwright. Run these commands from the repository root. The report retains individual failures even though the batch reviewer continues to later cells.

```sh
python3 scripts/validate-repository.py
python3.12 evals/integrated/verify_snapshot.py --complete
work=$(mktemp -d)
python3.12 evals/integrated/verify_outputs.py "$work/apps" "$work/reviews"
python3.12 evals/integrated/followup.py "$work/apps" "$work/reviews"
for app in "$work"/apps/*; do
  review="$work/reviews/$(basename "$app")"
  if test -f "$review/checks.json"; then
    node evals/integrated/inspect_controls.mjs "$app" "$review"
  fi
done
node evals/integrated/test-gallery.mjs "$work/apps/editorial-A" evals/integrated/gallery "$work/gallery-check.json"
python3.12 evals/integrated/package_checks.py "$work/package-checks.json"
```

The [supplemental procedure](followup.py) records a bundler-only diagnostic when the normal build fails. For recruitment, it also distinguishes the profile control from its adjacent bookmark. The original reviewer and results remain at their dispatch version. The standalone [font diagnostic](font_diagnostic.py) takes two fresh directory arguments and changes just one import in a separate copy. Its output is excluded from anonymous comparisons. The frozen apps and all first-delivery failures are unchanged.

Each [run directory](results/) includes the verbatim prompt, installed guidance inventory, structured final answer with full source and handoff, receipt and compressed CLI events. Successful render paths add browser measurements, bundle bytes, controls and captures. The private key links blind IDs to run directories. Keep the results directory outside the materials given to human reviewers. The self-contained gallery folder can be copied independently.

For a new source-only replication, use `preflight.py <new-app-directory> <new-receipt.json>` first, then `run.py generate <new-results-directory>` with the same authenticated CLI. This version's prompt records the observed preflight failure. A generator that gains working visual review is a different experiment and needs a new protocol and prompt. To rebuild an anonymous gallery elsewhere, copy the gallery HTML to the new destination's gallery folder, then run `gallery.py <reviews> <destination>`. Copy the retained anonymous key into the new destination's results directory only when reproducing the original pair assignment.
