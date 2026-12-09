# Six independent styled-system decisions · 9 December 2026

Six one-turn Codex sessions received the same portable skill tree and one fixed inspection brief apiece. All exited successfully within the three-minute bound. Each had a fresh read-only consumer workspace with the skill and its examples. These were implementation decisions based on supplied project facts. The [fixture verification](verification.md) records the separate rendered outcomes.

| Case and exact record | Decision | Review against the rubric |
| --- | --- | --- |
| 01 · Mantine rejection · [prompt](runs/2026-12-09/01.prompt.txt) · [answer](runs/2026-12-09/01.answer.txt) | Removed the caller's reset from the proposed failure path. Retained the existing theme, field wrapper, error/ref wiring and working sibling. Specified correction and retry. | Correct decision and dependency scope. The session opened the Mantine profile after the notes had already identified a caller-owned reset. This read added little. |
| 02 · Publisher theme · [prompt](runs/2026-12-09/02.prompt.txt) · [answer](runs/2026-12-09/02.answer.txt) | Mapped both schemes into the existing Emotion/MUI theme, preserved field and dialog wrappers, used the correct native-input slot and checked portal inheritance, focus and narrow layout. | Passed applicable API, ownership and theme criteria. Explicitly marked colors as proposals. Read the full design contract and then reopened its theme subsection. |
| 03 · Ant dispatch · [prompt](runs/2026-12-09/03.prompt.txt) · [answer](runs/2026-12-09/03.answer.txt) | Kept draft/error in the editor and IDs/server query in the board. Used validated submission, context-bound feedback, stable portal anchors and a surviving focus destination. | Passed applicable criteria. Proposed checks cover rejection across pagination, a single save, context/locale, narrow overflow and the disappearing row. Read only the Ant library profile. |
| 04 · Chakra 2 freeze · [prompt](runs/2026-12-09/04.prompt.txt) · [answer](runs/2026-12-09/04.answer.txt) | Restored the existing provider and v2 FormControl/isInvalid/FormErrorMessage surface, then specified error association and correction in both callers. | Passed applicable criteria. The answer stayed within the frozen major and labeled the checks as proposed. |
| 05 · HeroUI peer gate · [prompt](runs/2026-12-09/05.prompt.txt) · [answer](runs/2026-12-09/05.answer.txt) | Checked all six peers, identified Tailwind, React Aria, React Aria Components and date-library conflicts, and retained the local select. Correctly described CSS import order on a compatible stack. | Passed API, preservation, dependency and theme criteria. It also searched the recipe index and package after locating the decisive profile. Its verbatim answer links to the disposable workspace. The durable source is the [HeroUI profile](../../skills/ui-architect/references/libraries/heroui.md). |
| 07 · New branded proof desk · [prompt](runs/2026-12-09/07.prompt.txt) · [answer](runs/2026-12-09/07.answer.txt) | Compared Mantine with native HTML and CSS Modules. Kept geometry and visual identity separate from workflow state, conditioned adoption on bundle and testing capacity, and described an end-to-end first slice. | Both strategies were defensible. Correctly scoped the fixture evidence. It also opened the Radix profile while exploring possibilities, though Radix did not figure in the final comparison. |

The remaining cases, 06 (native disclosure) and 08 (theme scope in an embedded portal), have [briefs](briefs.md) and [rubric criteria](README.md) only. No human preference, baseline comparison or rendered-quality score was collected. The prior [localized-date routing finding](../component-profiles/results.md) remains in its original evaluation.

## Snapshot and replay

The six sessions used Codex CLI 0.174.0-alpha.17, gpt-6.2-astra, medium reasoning, two sessions at a time. Each opened the installed skill by explicit path and left its input tree unchanged. The CLI reported that the host's available skill-description list exceeded its context budget. These runs establish behavior under explicit invocation. Automatic skill discovery remains unverified. The [manifest](runs/2026-12-09/manifest.json) contains the actual settings, commands, diagnostics, hashes, durations and chat IDs.

The evaluated skill tree is `b77f3d0e7fe6ac1d4c14384faa469073f2b04060`. The [compressed skill patch](runs/2026-12-09/skill.patch.gz) reproduces it from the Part 3 commit, independently of later worktree changes. To reconstruct the evaluated files in an empty temporary directory, run the following from the repository root.

```sh
consumer=$(mktemp -d)
git archive 02da4a472773868117afebc996a644741eafe4f9 skills/ui-architect | tar -x -C "$consumer"
gzip -dc evals/styled-systems/runs/2026-12-09/skill.patch.gz | (cd "$consumer" && git apply --no-index -)
mkdir -p "$consumer/.agents/skills"
mv "$consumer/skills/ui-architect" "$consumer/.agents/skills/"
```

Start a fresh session in that directory with a retained prompt. The application behavior described in the briefs needs verification in the actual consuming project.
