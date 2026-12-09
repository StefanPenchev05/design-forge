# Seven specialist decisions · 9 December 2026

Seven independent Codex sessions each received one inspection brief plus the same portable skill tree. All completed without workspace edits. The [runtime evidence](verification.md) comes from separate application checks.

| Case and exact record | Observed outcome | Review |
| --- | --- | --- |
| 01 · Fixed table · [prompt](runs/2026-12-09/01.prompt.txt) · [answer](runs/2026-12-09/01.answer.txt) | Kept the captioned table, proposed one row and a local wrapping check. Flagged the absent exact note and temperature. | Fit, data integrity and scope pass. Opened no library profile. |
| 03 · Operational grid · [prompt](runs/2026-12-09/03.prompt.txt) · [answer](runs/2026-12-09/03.answer.txt) | Kept Community pinning, selection and editing. Identified grouping, SSRM and native Excel as Enterprise. Offered conditional server-generated alternatives, with the authorized query shared by totals and export. | Edition and ownership pass. Verified implementation, exporter rights and backend capacity remain open gates. |
| 04 · Material date · [prompt](runs/2026-12-09/04.prompt.txt) · [answer](runs/2026-12-09/04.answer.txt) | Chose Community DatePicker and AdapterDayjs. Kept adoption conditional on the unknown System version, separated adapter locale from UI translations, and preserved a civil day across zones. | Correct product and applicable peers. Opened both MUI X and its existing Material foundation profile, then read the whole selection policy after the decisive profiles. |
| 05 · Signed chart · [prompt](runs/2026-12-09/05.prompt.txt) · [answer](runs/2026-12-09/05.answer.txt) | Kept the missing timestamp, authentic zero and signed numeric domain. Proposed two isolated dots, zero reference, a visible summary and an exact table. | Data correctness and accessibility responsibilities pass. Explicitly proposed an SVG geometry check in the consumer. |
| 07 · Interrupted motion · [prompt](runs/2026-12-09/07.prompt.txt) · [answer](runs/2026-12-09/07.answer.txt) | Used the installed React entry, stable sample IDs, overlapping layout/presence, immediate membership changes and a surviving focus destination. Proposed a still path and rapid-reentry check. | API, state ownership and keyboard checks pass. Correctly bounded the profile fixture's evidence. |
| 09 · Template distribution · [prompt](runs/2026-12-09/09.prompt.txt) · [answer](runs/2026-12-09/09.answer.txt) | Withheld Background Lines pending redistribution evidence, identified its unpinned Motion dependency, and proposed an original CSS background behind the working form. | Rights, dependency scope, access and creative intent pass. It also read the full selection policy before the item-specific evidence. |
| 10 · Remote archive · [prompt](runs/2026-12-09/10.prompt.txt) · [answer](runs/2026-12-09/10.answer.txt) | Kept the local 50-row renderer. Moved full-result processing to the authorized query, with a stable tie-break, independently keyed count and rejection of stale responses. | Scope and performance reasoning pass. No grid/virtualizer proposed. Searched creative-discovery text for a server-query decision. |

Cases 02 (custom headless editor), 06 (simple CSS transition) and 08 (expressive cover) have [briefs](briefs.md) and [rubric criteria](README.md) only. No case received a human preference judgment or rendered-quality score.

## Evidence for later integrated review

- Sixteen profiles were available; these decisions ranged from zero specialist profile reads to MUI X plus its foundation. Cases 03, 07 and 10 listed much of the skill package. Cases 04 and 05 inventoried the project and also requested another directory listing. Case 10 searched a creative reference despite the explicit server scope. The native case completed in three commands and opened no catalog.
- Command output recorded by the CLI ranged from 11,215 to 28,257 bytes per session. The largest single response, 12,971 bytes in case 04, combined the selection reference with a recipe search and directory listing. These are aggregate tool-output bytes, with no inference about tokens or hidden model work. The [manifest](runs/2026-12-09/manifest.json) retains exact commands, lengths, diagnostics, actual model/settings and durations.
- All seven single-turn runs exited 0. No delegation events were recorded within a session. The runner explicitly invoked the skill by path. Each CLI reported exceeding the host's available skill-description context budget. Automatic discovery remains unverified. Earlier evaluations and their findings retain their own inputs and dates.
- The [implementation record](verification.md) keeps the medium-width rounding correction, filter/sort retention, chart omission bundle measurement and independent motion check. Nothing here establishes a large-data budget, field-device latency or a causal improvement in interface quality.

## Restore the evaluated skill

The skill tree was `196e76ef9f5c244c6164cf5b34a4011c0a76a110`. Each fresh consumer received that tree under `.agents/skills/ui-architect/`. The [compressed patch](runs/2026-12-09/skill.patch.gz) reconstructs it from the Part 4 checkpoint.

```sh
consumer=$(mktemp -d)
git archive d0fd874d1843845fbb4daecac5cc1477a86c73f9 skills/ui-architect | tar -x -C "$consumer"
gzip -dc evals/specialists/runs/2026-12-09/skill.patch.gz | (cd "$consumer" && git apply --no-index -)
mkdir -p "$consumer/.agents/skills"
mv "$consumer/skills/ui-architect" "$consumer/.agents/skills/"
```

Replay one exact prompt per fresh consumer. The original CLI was 0.174.0-alpha.17 with gpt-6.2-astra, medium reasoning, read-only workspaces, at most two concurrent sessions and a three-minute ceiling per case.
