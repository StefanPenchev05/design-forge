# Reproduce the v2 trials

These trials generate interfaces from [five fixed briefs](briefs/). The reading and existing-product cases each have a preselected baseline. The packaged demo collection runs separately.

## Input and isolation

Run from the maintainer checkout with Python 3.12+, Git, npm and an authenticated Codex CLI. The generator starts a new process in each temporary Git root. It uses `--ignore-user-config` and `--ignore-rules`, the workspace-write sandbox, one turn, a 240-second wall-time limit, `gpt-6.2-astra` and medium reasoning. Each arm can use the installed dependencies and local Chromium. The generator checks the actual CLI startup messages, working directory and model settings in the retained session. A baseline with inherited ui-architect guidance cannot support a clean comparison.

The existing-product input comes from `a994923bc4eedfe0ab00f34173a236b75833cba4:skills/ui-architect/assets/starter`. The neutral input removes the booking code and tests, keeps the React/Vite toolchain and lockfile dependencies, and starts with an empty main region. The [runner](run.py) pins both transformations and creates identical commits for each matched pair. Only treatment workspaces get a complete repository-local skill. The prompts contain the same task and tool budget. The treatment adds the explicit invocation.

## Generate a fresh run

Start from an empty temporary directory and write results to a fresh destination. If the CLI is outside PATH, set `CODEX_BIN` to its absolute executable path.

```sh
trials=$(mktemp -d)
new_results=$(mktemp -d)
python3 evals/v2/run.py prepare "$trials" "$new_results"
python3 evals/v2/run.py generate "$trials" "$new_results"
```

Preparation runs `npm ci` in each isolated app. Generation records the exact prompt, runtime settings, consumption and recoverable output patch per arm. The original source tree and optional compressed Git delta identify the installed skill snapshot even if a run starts from an uncommitted package. To reconstruct that snapshot, extract its recorded repository subtree with `git archive`, decompress and apply the recorded delta at the exported skill root if present, and verify the resulting Git tree hash.

## Recorded generation and replay · 8 December 2026

All seven independent turns completed within budget. The five treatment sessions read the installed skill file. Both baseline session records confirmed the intended working root, model and reasoning setting and contained zero inherited ui-architect guidance. The `skill_source` archival delta in each treatment manifest is relative to the results directory.

| Case and arm | Turn duration | Reproducible evidence |
| --- | ---: | --- |
| 01-operations--skill | 160.2s | [Manifest](results/01-operations--skill/manifest.json) · [Prompt](results/01-operations--skill/prompt.txt) · [Patch](results/01-operations--skill/changes.patch) · [Replay checks](results/01-operations--skill/replay-checks.json) |
| 02-access--skill | 182.9s | [Manifest](results/02-access--skill/manifest.json) · [Prompt](results/02-access--skill/prompt.txt) · [Patch](results/02-access--skill/changes.patch) · [Replay checks](results/02-access--skill/replay-checks.json) |
| 03-reading--baseline | 146.5s | [Manifest](results/03-reading--baseline/manifest.json) · [Prompt](results/03-reading--baseline/prompt.txt) · [Patch](results/03-reading--baseline/changes.patch) · [Replay checks](results/03-reading--baseline/replay-checks.json) |
| 03-reading--skill | 127.5s | [Manifest](results/03-reading--skill/manifest.json) · [Prompt](results/03-reading--skill/prompt.txt) · [Patch](results/03-reading--skill/changes.patch) · [Replay checks](results/03-reading--skill/replay-checks.json) |
| 04-component--skill | 165.0s | [Manifest](results/04-component--skill/manifest.json) · [Prompt](results/04-component--skill/prompt.txt) · [Patch](results/04-component--skill/changes.patch) · [Replay checks](results/04-component--skill/replay-checks.json) |
| 05-existing--baseline | 74.3s | [Manifest](results/05-existing--baseline/manifest.json) · [Prompt](results/05-existing--baseline/prompt.txt) · [Patch](results/05-existing--baseline/changes.patch) · [Replay checks](results/05-existing--baseline/replay-checks.json) |
| 05-existing--skill | 79.6s | [Manifest](results/05-existing--skill/manifest.json) · [Prompt](results/05-existing--skill/prompt.txt) · [Patch](results/05-existing--skill/changes.patch) · [Replay checks](results/05-existing--skill/replay-checks.json) |

A fresh input copy reproduced each output Git tree. All seven replays passed `npm run lint` and `npm run build` (including type checking). Both existing-product arms also passed `npm test` with eight tests each. Generated outputs were frozen before external review. The case reviewer records task behavior and rendered views separately.

## Verify the installed skill snapshot

The seven-arm run evaluated skill tree `75958c3ea4684323352e11d02644177c12a721b4`. Its [archival delta](results/installed-skill.patch.gz) has SHA-256 `e8c160fa4525ab813e6d7600e7154a39e1a0d0d5aa2f97ec2edd9ad14d446893`. Apply it once at the exported skill root to inspect exactly what the treatment received.

```sh
saved_skill=$(mktemp -d)
git archive a994923bc4eedfe0ab00f34173a236b75833cba4:skills/ui-architect | tar -x -C "$saved_skill"
git -C "$saved_skill" init -q
git -C "$saved_skill" add .
gzip -dc evals/v2/results/installed-skill.patch.gz | git -C "$saved_skill" apply --index -
git -C "$saved_skill" write-tree
```

## Replay the retained apps and review them

Run the following from the repository root. Replay applies the recorded patches locally. Use a disposable destination for fresh screenshots to preserve the recorded evidence.

```sh
replay=$(mktemp -d)
captures=$(mktemp -d)
python3 evals/v2/run.py prepare "$replay" evals/v2/results
python3 evals/v2/run.py replay "$replay" evals/v2/results
for app in "$replay"/*; do
  arm=$(basename "$app")
  case_id=${arm%--*}
  (cd "$app" && npm run build)
  node evals/v2/reviewer.mjs "$case_id" "$app" "$captures/$arm"
done
```

Replay verifies the input tree, patch digest and output tree. The reviewer exercises the case-specific acceptance path and captures rendered states. View the captures before making a visual judgment. Human preference requires human review.
