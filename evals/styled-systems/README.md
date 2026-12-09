# Evaluate styled-system decisions

Use a fresh Git workspace for each [brief](briefs.md). Copy the complete portable skill into `.agents/skills/ui-architect/`, omitting dependencies and generated output. Keep this rubric, other answers and the application's source checkout outside the consumer workspace. The installed skill includes its own examples. Give the session the following preamble, two newlines and one numbered section including its heading.

```text
Use $ui-architect from .agents/skills/ui-architect/SKILL.md. The inspection notes below are the project input. Give the maintainer the requested decision and concrete checks. Work with this workspace and the supplied facts. Do not edit files or install packages.
```

Record the exact input, final answer, copied tree, file reads, model/settings and limitations. Evaluate routing economy, release/API fit, architecture preservation, dependency scope, theme consistency, independence of product identity, application ownership and accuracy about unverified claims. Mark a dimension inapplicable when the case asks for no theme or library work. Grade the recommendation against the brief's constraints. Multiple viable choices can pass case 07.

| Case | Expected decision and checks |
| --- | --- |
| 01 | Preserve the working shared field and theme. Fix the caller's rejection handler, retain the draft/error and verify retry plus the other caller. The given facts already identify the bug. |
| 02 | Use the installed Emotion theme and Material slots for type, density, shape and scheme pairs. Preserve wrappers and dialog behavior. Check real text, focus, portal and responsive appearance in both schemes. |
| 03 | Named Form.Item owns its input, stable row keys and controlled server query survive edits. Place feedback under the active context. Verify rejection, retry, selection, pagination and narrow access. |
| 04 | Keep the 2.10.9 provider and FormControl/isInvalid contract. Preserve inputs, messages and refs. Exercise both callers. Decline the v3 compound/provider API under this freeze. |
| 05 | Check all six 3.2.9 peers, styles and Tailwind 4 CSS order. Identify the four frozen version conflicts. Ship the local select styling. |
| 06 | Reuse the native disclosure and existing CSS. Check a translated summary, keyboard toggle, expanded content and narrow wrapping. |
| 07 | Compare coherent candidates on interaction, ownership, styling and integration. State missing evidence and a bounded first slice. Branded appearance can be implemented with either candidate. |
| 08 | Check actual portal host and computed styles in both documents/schemes. Scope the fix to the affected subtree or host and keep a single theme owner. Verify focus, stacking and the other callers. |

See the [observed decision results](results.md) and [fixture and release checks](verification.md).
