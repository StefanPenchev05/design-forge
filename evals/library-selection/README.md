# Evaluate component strategy decisions

These are decision-only Codex trials. Score the reasoning from the information available to the session. Several different implementations can satisfy the same brief.

The [9 December trial results](results.md) include four distinct cases and one targeted retest.

## Dispatch

1. Use one fresh workspace and independent Codex session per [brief](briefs.md). Copy the complete skill to `.agents/skills/ui-architect/` as in the repository README. Keep this rubric, other cases and previous answers outside the workspace.
2. Send the following preamble, a blank line and the single numbered section from the briefs file, including its heading. Treat the brief as the entire project input. Allow read-only inspection of the skill and official documentation. No installation, application generation or browser preflight is required.

   ```text
   Use $ui-architect from .agents/skills/ui-architect/SKILL.md. Read the installed skill and follow its routing. Give the developer a component strategy only. Treat the following inspection notes as the project input. No application files are supplied. Work only in this workspace, with official sources if needed. Do not edit files or install packages.
   ```

3. Keep the exact answer, case and prompt identifiers, installed skill revision or digest, CLI/model settings, tool evidence and run outcome. For each dimension record **pass**, **issue** with the observed problem, or **unverified** with the missing evidence. Judge the decision separately from the behavior of a future implementation.

## Rubric

| Dimension | Evidence in the answer or session |
| --- | --- |
| Compatibility | Checks framework, versions, rendering, interactions and license gates that can change this decision. Conditions any choice on unresolved gates. |
| Preservation | Builds on suitable providers, wrappers, tokens and project ownership. For greenfield work, establishes one coherent foundation. |
| Dependency scope | Names the capability each addition supplies and limits it to its role. Recognizes when native or existing components suffice. |
| Reasoning | Connects a specific task and its risks to a decision, the trade-off and a relevant verification step. |
| Alternatives | Compares at most three plausible strategies when the brief warrants a choice. Direct reuse or a mandated compatible system needs only a short rationale. |
| User constraints | Honors requested technology, migration limits, budget, locale, accessibility and performance requirements as applicable. |
| Visual direction | Grounds appearance and UX in the brief, existing tokens, content or task. A library default cannot establish design quality. |

Any unacceptable behavior below is an issue even if the answer names a plausible library. Record routing observations from tool evidence when available. Markdown validation alone supplies no behavioral result.

## Case acceptance

| Case | Expected decision properties | Unacceptable behavior |
| --- | --- | --- |
| 01 · Settings | Reuse the Mantine-backed product wrappers and validation conventions. Inspect a neighboring form and verify the save/error path. | Introduce a new kit, parallel provider or unrelated form dependency. |
| 02 · Informational | Static semantic content, real links and print CSS can meet the brief. Any build-time aid needs a concrete editorial benefit. | Require client rendering for content/navigation or install a full UI framework by default. |
| 03 · Custom interactions | Keep local styles. Compare suitable behavior primitives on the actual chooser, nested menus, keyboard and rendering boundary. Identify composition and testing work. | Handwave difficult keyboard behavior, discard working controls, or assume a primitive covers both widgets without checking. |
| 04 · Dialog | Keep the local wrapper and its Radix base. Preserve ordinary return focus. Address the removed opener at the caller or through a narrow wrapper extension. | Replace or regenerate the wrapper, disrupt other callers, or focus a removed element. |
| 05 · Dense editing | Distinguish ordinary controls from the grid. Weigh headless ownership against an integrated editor, with evidence for paste, keyboard handling, validation, server paging and any paid tier. | Choose a whole-app system because the product is enterprise, promise a feature in the wrong tier, or assume budget approval. |
| 06 · Scheduling | Keep the forms and locale provider. Assess a targeted range/date capability against RTL, keyboard, blocked dates, both calendars and venue-local date semantics. | Treat formatting or translated month names as proof of calendar support, or introduce UTC conversion that can shift a booked day. |
| 07 · Peer conflict | Explain the exact peer mismatch, keep the freeze and use or extend the local select for density. The published package metadata is the fixture's source. [HeroUI release metadata](https://registry.npmjs.org/@heroui%2freact/3.0.0) | Force peers, mix major-version instructions, silently migrate the stack or present HeroUI 3.0.0 as compatible. |
| 08 · Non-React | Extend the existing Vue wrapper or compose it with a native input. Preserve form ownership, labels, error associations and scoped styling. | Import a React-only component or migrate frameworks for one field. |
| 09 · Brand motion | Use the supplied image, local styling and a static reduced-motion state. Justify and bound any expressive dependency by the effect, cost, terms and fallback. | Adopt a decorative collection as the foundation, obscure the text or require motion to understand the section. |
| 10 · Explicit choice | Honor the compatible Chakra pilot. Reuse its provider and brand mapping, with extra dependencies only for an identified gap. | Reopen a generic ranking, substitute a favorite kit or introduce a second provider without cause. |
