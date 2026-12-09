# Release verification

On 9 December 2026 the standalone source at `9ec5f6b` produced Git tree `488a403d92d7830b4ec3d0137bf04b7eba71a484` under `skills/design-forge`. Its 134 tracked files total 1,094,481 bytes before compression. The largest file is the starter’s 382,666-byte credited Landsat image. No dependency directory, build output, test report, Python cache, Git directory or log appeared in the package archive.

## Package-copy tests

The checker extracted the addressed Git tree under `.agents/skills/design-forge` outside the checkout. It validated discovery metadata, checked its 14 internal heading links and 53 reachable Markdown files, then installed the five applications using their own lockfiles. The regression environment used Node 24.15.0, npm 11.12.1 and Chromium. Historical evaluation scripts supplied the existing test commands. Package installation alone does not require the evaluation harness or its dependencies.

| Application | Checks completed |
| --- | --- |
| Starter | Installation, lint, type check, production build and 12 Chromium tests |
| React Aria print pickup | Installation, type check, production build and 5 Chromium tests |
| Mantine press desk | Installation, type check, production build and 6 Chromium tests |
| Firing journal | Installation, type check, production build and 5 Chromium tests |
| East Yard dispatch | Strict peer installation, complete dependency tree, lint, type check, 3 import-boundary tests, 5 model/service tests, production build and 7 Chromium tests |

All 30 commands exited successfully. These checks cover 35 browser tests plus eight boundary and unit tests. They exercise the supplied applications on this host. Human visual preference, other browser engines and full accessibility conformance remain open.

## Historical reconstruction

The release verifier cloned local history into a disposable directory and reconstructed the original packages under their recorded name. Parts 1–5 were rebuilt from their phase commits and, where required, the stored patch variants. The verifier compared the resulting Git tree IDs and checked the exact prompts and retained answers against their manifest hashes. Parts 6–9 ran their original verifiers at their respective evaluation checkpoints. This preserves even the checksums of the historical verification scripts.

| Part | Evidence verified |
| --- | --- |
| 1 · Library selection | Two package trees, five retained answers, including the original pre-correction tree restored using its manifest patch |
| 2 · Prompt recipes | Three package trees, seven answers, including both intermediate package revisions |
| 3 · Source-owned and headless components | One package tree, four exact prompts and answers |
| 4 · Styled systems | One package rebuilt from its compressed delta, six exact prompts and answers |
| 5 · Specialist libraries | One package rebuilt from its compressed delta, seven exact prompts and answers |
| 6 · Integrated comparisons | Checkpoint `00b964f`, eight first deliveries, ablation inputs, gallery references and evidence digests |
| 7 · Architecture | Checkpoint `016821c`, 124-file snapshot, five decision records and recruitment repeat |
| 8 · Efficiency | Checkpoint `485da9b`, both candidate snapshots, 11 source sessions, architecture control and 175 evidence files |
| 9 · Professional design | Checkpoint `861cfe7`, both 132-file snapshots, both five-case decision trials, nine matched first deliveries and 154 matched evidence files |

Historical Markdown and receipts retain their original paths. For browsing those links, use the historical checkout. In the current repository validator, links from archived evidence to the former package resolve against the recorded tree. With a shallow checkout it checks the corresponding active file if the historical tree is unavailable. Experiment replay requires full Git history. Re-running measured historical generation under the new skill name would constitute a different experiment.

## Reproduce

Run from the root of a full checkout. The first command requires Python 3 and PyYAML. The other two require Python 3.12+ and Git. The package check also requires the supported Node and npm versions, locked packages or registry access, and Playwright's matching Chromium installation. Fresh checks create disposable working directories. To keep command-level results, supply a revision and a new destination to the final command.

```sh
python3 scripts/validate-repository.py
python3.12 -B scripts/verify-history.py
python3.12 -B scripts/check-package.py
```

The checkers replay local source and retained records. Live model discovery and implementation are separate release exercises.
