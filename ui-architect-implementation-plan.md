# ui-architect — Codex Skill Implementation Plan

**Status:** Proposed implementation scope, before writing the Codex execution prompt.  
**Prepared:** 8 December 2026  
**Skill name:** ui-architect  
**Target:** Codex

## 1. Outcome

Create the ui-architect skill for Codex to produce coherent, usable, responsive interfaces through a repeatable workflow:

**Inspect the project → establish a design direction → use tokens and components → implement a real flow → render and review → correct observed defects.**

The deliverable is the ui-architect Codex skill. References, examples, assets, and checks support that skill. A small reference application serves as a demonstration and evaluation fixture.

The existing Lovable investigation is supporting evidence. Keep it separate from the operational skill. Historical dependency snapshots must not become unexamined installation instructions, and alleged prompt artifacts must not become claims about current Lovable internals.

The user's local repository has not been inspected from this conversation. The first implementation phase must inspect the actual folder and adapt this proposed layout to existing work.

## 2. Recommended first-release scope

Build:

- One canonical ui-architect skill.
- One minimal SaaS visual preset.
- Compatibility guidance for existing Tailwind 3 and Tailwind 4 projects.
- One runnable, verified reference starter.
- Codex skill packaging and invocation instructions.
- A practical browser-review procedure.
- Small deterministic repository checks.
- Four evaluation briefs and a documented initial comparison.
- Installation, usage, and limitations documentation.

Defer multiple framework starters, numerous aesthetic presets, an installer CLI, a large component catalogue, a custom visual-scoring service, screenshot-baseline infrastructure, backend/authentication features, and a dedicated multi-agent framework.

## 3. Decisions to carry into the Codex prompt

| Decision | Recommendation | Reason |
| --- | --- | --- |
| Source of truth | One canonical skill directory | Prevent rule drift across tools. |
| Existing applications | Preserve their framework, package manager, tokens, and visual language unless the task calls for changing them | The skill should improve existing work without imposing a migration. |
| New reference starter | React + TypeScript + Vite + Tailwind 4 + shadcn conventions + Lucide | A focused frontend reference does not need server infrastructure. |
| Dependency versions | Resolve compatible versions during implementation and commit the active lockfile | The research snapshots are historical observations. |
| Default visual direction | Minimal SaaS | Matches this project's intended audience and references. |
| Typography | One actually loaded sans-serif family; Inter is the suggested new-starter choice | The rendered font matters more than a font name in CSS. |
| Colors | Semantic tokens; one brand accent, separate status and chart roles | Keep themes coherent without suppressing meaningful states. |
| Layout | Content-driven composition and density | Avoid requiring bento cards or large padding everywhere. |
| Codex packaging | Document installation and invocation of the complete ui-architect skill folder | References and assets must remain available after installation. |
| Verification | Executable checks for deterministic properties; rendered inspection for visual quality | Markdown instructions alone cannot prove completion. |

The default starter is a recommendation for new work. It does not imply that Vite is Lovable's current application framework or that existing Next.js/TanStack applications should change frameworks.

## 4. Proposed repository layout

Adjust names and locations after inspecting the real folder.

| Path | Responsibility |
| --- | --- |
| Existing investigation Markdown file | Research reference; preserve its current location unless reorganisation is useful and safe. |
| README.md | Purpose, installation, invocation, supported scope, examples, and limitations. |
| AGENTS.md | Instructions for agents maintaining this skill repository. |
| skills/ui-architect/SKILL.md | Canonical task workflow and links to supporting resources. |
| skills/ui-architect/references/design-contract.md | How to establish hierarchy, primary action, density, composition, and states. |
| skills/ui-architect/references/minimal-saas.md | Typography, semantic palette, spacing, borders, radii, motion, and examples. |
| skills/ui-architect/references/tailwind-3.md | Existing-project HSL-channel/config conventions. |
| skills/ui-architect/references/tailwind-4.md | CSS-first theme mapping and complete-color conventions. |
| skills/ui-architect/references/components.md | Verified component APIs, variants, and interaction guidance. |
| skills/ui-architect/references/visual-review.md | Browser and screenshot review procedure. |
| skills/ui-architect/assets/starter/ | One runnable reference application, package manifest, and lockfile. |
| templates/consumer/AGENTS.md | Optional instructions users merge into their application's existing rules. |
| scripts/validate-repository.* | Minimal checks for metadata, resource paths, and packaged references. |
| evals/briefs/ | Four fixed evaluation tasks. |
| evals/rubric.md | Review criteria and comparison method. |
| evals/results/ | Actual observations and evidence when evaluation runs. |

Keep resource paths relative to the installed skill where practical. Do not have a copied skill depend silently on files left outside its installed directory.

**Separate maintainer instructions from consumer instructions.** Root repository instructions describe how to maintain the skill package. Consumer templates describe how the skill should guide UI work in another application. Installing the skill must not overwrite an application's existing instructions.

## 5. Implementation phases

### Phase 0 — Inspect the actual repository

Codex should:

1. Read existing repository instructions, README, the investigation, and project context.
2. Inspect Git status and preserve unrelated or uncommitted work.
3. Identify existing skills, templates, starters, package managers, scripts, and browser capabilities.
4. Distinguish evidence in the investigation from recommendations.
5. Adapt the proposed layout to the real folder rather than creating duplicate structures.
6. State the implementation scope and proceed through routine reversible work without repeated approval requests.

**Done when:** the implementation has a concrete file plan, known compatibility boundaries, and a clear account of existing work to preserve.

### Phase 1 — Define the behavioral contract

Separate three categories:

**Hard requirements**

- Read the existing project before editing.
- Use valid imports and real component APIs.
- Reuse the established design system and accessible interaction primitives.
- Keep interface colors semantic and token encoding consistent.
- Use assets that exist.
- Use coherent data and implement the primary interaction.
- Verify relevant layouts and behavior.
- Report checks that actually ran.

**Preset defaults**

- Neutral canvas and surfaces.
- One intentional brand accent.
- Thin borders, restrained shadows, and deliberate radii.
- A loaded sans-serif family with explicit type roles.
- Generous standard cards and marketing sections.
- Lucide icons rather than emoji UI icons.
- Restrained, purposeful motion.

**Contextual decisions**

- Dense tables versus spacious marketing content.
- Bento versus other compositions.
- Mobile padding and control density.
- Number of chart colors.
- Domain-specific imagery and interaction patterns.

Refine the original blanket p-6 and bento guidance into contextual defaults. Standard desktop cards can start at p-6; narrow layouts and compact product regions can use less space when that improves usability.

**Done when:** there are no contradictory absolutes, and an agent can distinguish a required invariant from a chosen aesthetic.

### Phase 2 — Write the canonical skill and references

Create a concise operational SKILL.md with the exact frontmatter name ui-architect. It must instruct Codex to:

1. Inspect stack, tokens, components, fonts, and available tools.
2. Establish the user, primary task, hierarchy, density, and visual direction.
3. Read only the references relevant to the installed stack and task.
4. Implement tokens and component variants before spreading appearance decisions.
5. Compose the primary user journey with realistic data and relevant states.
6. Render, inspect, correct, and report.

Keep detailed CSS examples and framework-specific guidance in references. Explain when to load each reference. Verify reference paths and avoid embedding the entire research report into the skill.

**Done when:** the skill is understandable on its own, links resolve, and supporting references are specific enough to guide implementation.

### Phase 3 — Build or adopt one reference starter

For a new starter, use React, TypeScript, Vite, Tailwind 4, shadcn component conventions, and Lucide. Preserve an existing suitable starter if the folder already has one.

Requirements:

- Resolve compatible dependencies using current official guidance at implementation time.
- Commit one active lockfile and document the package manager.
- Use only dependencies the reference actually needs.
- Provide light and dark semantic tokens.
- Load the selected font and include a fallback.
- Include essential buttons, inputs, labels, cards, and one appropriate complex interaction primitive.
- Separate a small layout shell, domain components, and typed fixtures where useful.
- Include loading, empty, error, and populated examples relevant to the demonstrated flow.

Suggested reference screen: a booking-operations view with realistic records, search/filter behavior, a details dialog, and a status change reflected in displayed totals. Clearly describe the data and mutations as local demonstration behavior.

Do not add authentication, billing, a database, or a backend solely to demonstrate the design skill. Do not add a chart or motion library unless the screen uses it meaningfully.

Construct the starter from official packages and appropriate upstream templates. Use the observed Lovable repositories as evidence, not as a requirement to copy a generated project wholesale.

**Done when:** a clean dependency installation, type check, and production build pass; the screen renders; its primary interaction changes the expected state.

### Phase 4 — Package ui-architect for Codex

Keep one maintained source of truth. Document installing or linking the full ui-architect skill folder into Codex's supported location; verify its current discovery rules during implementation.

The documented repository location from the investigation is:

- Codex: .agents/skills/ui-architect/

An optional consumer AGENTS.md snippet may provide short entry guidance. SKILL.md remains the skill entry point; do not duplicate its complete workflow in AGENTS.md.

README instructions must explain:

- What to copy or link.
- Why references and assets must travel with SKILL.md.
- How to invoke the skill.
- How to add guidance to existing instruction files without overwriting them.
- How existing applications differ from new applications using the starter.

**Done when:** resource paths work after installation and tool discovery has been tested where the tools are available. If an actual tool cannot be run, distinguish structural validation from a completed integration smoke test.

### Phase 5 — Add practical verification

Separate deterministic gates from judgment:

| Verification | Method |
| --- | --- |
| Skill metadata and packaged resources | Small repository validator. |
| Types, imports, and production compilation | Existing or deliberately added starter scripts. |
| Supported component APIs | Type checking and source inspection. |
| Primary interaction | Focused browser assertions; tests only for meaningful behavior. |
| Broken image assets | Browser decoding and network inspection; backgrounds checked separately. |
| Responsive layout | Render approximately 390, 768, and 1440 CSS pixels, plus content-driven widths. |
| Keyboard use and focus | Actual keyboard interaction. |
| Visual hierarchy, spacing, typography, and composition | Inspect rendered screenshots. |
| Obvious raw color violations | A narrowly scoped audit if practical; report its limitations. |

Use deterministic dates/fixtures and wait for fonts/assets before comparisons. Inspect screenshots rather than only generating them.

Use a focused initial visual pass, repair the highest-impact observed defects, and recheck affected areas. Repeat to resolve concrete defects, not to perform endless subjective redesign.

Do not build a custom CSS compiler or claim a regex proves semantic-token compliance. Deterministic CI checks can fail builds; heuristic scans should have explicit scope and exceptions.

If browser access is unavailable, perform available checks and mark rendered validation incomplete. Do not manufacture evidence or call the release visually verified.

**Done when:** checks are reproducible, observed defects are addressed, and remaining gaps are explicit.

### Phase 6 — Evaluate and package

Prepare four briefs:

1. A SaaS dashboard with realistic data.
2. A landing page with deliberate typography and a clear action.
3. A settings/form flow with validation and error states.
4. A change to an existing interface that must preserve its design language.

For the initial comparison, run at least one baseline/skill pair when agent execution is available. Use the same model, starter, brief, tools, and budget. Keep the baseline workspace free of the new skill and consumer instructions so the comparison is meaningful.

Record:

- Primary-task completion.
- Responsive defects.
- Asset and content integrity.
- Keyboard usability.
- Token/component consistency.
- Human visual preference.
- Time and repairs.

Keep functional outcomes separate from visual preference. Multiple independent runs are needed before making broad reliability claims. Manual comparison is sufficient for v1; do not build a scoring service.

Revise rules that cause visible harm, such as unnecessary cards, excessive padding, or inappropriate layout uniformity.

**Done when:** installation instructions are usable, all four briefs exist, and actual evaluation results or execution limitations are recorded without inflated claims.

## 6. Definition of done

The first version is ready for practical use when:

- The canonical skill has clear triggers, workflow, and completion requirements.
- Its references are consistent and resolve after installation.
- Maintainer and consumer instructions are separate.
- The minimal SaaS preset is concrete but does not force changes on existing applications.
- The starter installs, type-checks, and builds using its committed lockfile.
- Its primary interaction works with realistic fixtures.
- Relevant viewports, themes, states, assets, and keyboard behavior have been checked.
- The documentation explains actual tool support and any unverified integration.
- Evaluation tasks and a review rubric exist.
- Any comparison results come from actual runs.
- The investigation remains intact and distinguishable from original recommendations.
- No repository publication, remote push, or skill installation outside the agreed implementation scope is implied by this plan.

## 7. Shape of the later Codex prompt

The execution prompt should contain:

1. Goal and expected deliverables.
2. Instructions to inspect the local folder and research file first.
3. Chosen v1 boundaries and proposed layout.
4. The dependency-aware phases above.
5. Rules for existing work, current dependencies, canonical instructions, and truthful verification.
6. Definition of done and the required final report.

It should tell Codex to complete routine implementation and validation autonomously. It should not request a pause after every phase or treat routine reversible work as requiring separate approval.

## Supporting references

- The existing lovable-ui-systems-investigation.md research report.
- Codex skill documentation: https://developers.openai.com/codex/skills
- Codex repository instructions: https://developers.openai.com/codex/guides/agents-md

This document is an implementation proposal. It does not claim that the user's local repository has already been inspected, that the starter has been built, or that any integration/evaluation has already run.

