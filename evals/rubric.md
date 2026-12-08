# Paired evaluation

Use one unchanged brief in both arms. Record **pass**, **issue** (with reproduction) or **unverified** per dimension. Keep evidence and judgment separate.

| Dimension | Evidence to collect |
| --- | --- |
| Functional correctness | Perform the task with known records. Check dependent totals, negative cases, recovery and existing flows. |
| Responsiveness | Inspect 390, 768 and 1440px screenshots. Try a width near a content breakpoint. Record clipped fields, hard-to-reach controls or page overflow. |
| Asset integrity | Observe font loads, icons, images and network failures. Check data and destination integrity. |
| Keyboard usability | Use Tab and Shift+Tab, activate controls, inspect focus, open/close details and verify focus returns. |
| Design-system consistency | Compare neighboring controls, type, color roles, supported themes, component APIs and spacing against the input app. |
| Visual judgment | Inspect hierarchy, grouping, legibility and density. Record agent observations separately. Ask a human to compare anonymized screens and give a preference or tie with reasons. |

## Repeat the comparison

Start a [run manifest](run-manifest-template.md) and record the actual settings and prompts for each arm.

1. Copy the starter sources and lockfile into two fresh temporary Git repositories outside this checkout. Omit dependencies, build output and test results. Give both the same Node/npm versions, clean install, browser binary, viewport, locale and fixtures. Commit or snapshot the identical starting tree for a diff.
2. Keep the baseline free of ui-architect and consumer instructions, including ancestor instructions. Inspect the actual startup context of each session for inherited project instructions. In the other repository only, install the complete skill under `.agents/skills/ui-architect/` and explicitly invoke `$ui-architect`. Keep the starting app and brief identical.
3. Start independent Codex sessions with no shared chat history, the same model/effort, tools, working limits and time or call budget. Confine each to its assigned workspace and keep browser ports distinct. Give each the brief verbatim. Save the changes, elapsed time, used budget and verification report.
4. Replay the same external acceptance checks and collect screenshots after fonts and data settle. Record fixes made by either agent, observable outcomes, and any unverified dimensions. Keep screenshots labeled with neutral arm IDs for human review.
5. File the evidence and procedure in results. One pair describes one run. Human preference stays pending until a person reviews the outputs.
