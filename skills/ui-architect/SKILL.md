---
name: ui-architect
description: Design, implement, improve or review web UI and UX in Codex. Use for reusable components, complete screens, short flows, existing-product changes, creative direction, developer clarification and reference-led design across account access, forms, workspaces, editorial, marketing and browse/detail experiences. Coordinate a design researcher and a critical design director when substantial exploration benefits from available subagents.
---

# ui-architect

Inspect project instructions, representative screens and callers, manifests, active lockfile, CSS entry points, tokens, fonts, assets, primitives and available run/test/browser tools. Preserve the established stack and product language. Identify the user's main job in ordinary language, such as reading, understanding, finding, comparing, deciding, entering information or completing an action.

For a small change covered by existing components, inspect the wrapper and caller, keep the foundation and skip the catalog. Load [library selection](references/library-selection.md) for a new app without a foundation, a substantial new interaction, a library evaluation or choice, a requirement the existing system cannot meet, or an explicitly requested component-system migration. Carry the selected foundation and any specialist into the design contract before implementation. Derive visual direction from the brief and product.

| Request | Scope and first decision |
| --- | --- |
| Component or section | Identify its callers and responsibility. Use the [component contract](references/components.md) and verify it in context. Keep the surrounding page within the requested scope. |
| New screen | Write a compact [design contract](references/design-contract.md) for the dominant region, order, measure and density. Choose a [visual direction and assets](references/direction-and-assets.md) from the brief, audience and available content. A reading destination can succeed through comprehension alone. |
| Short flow | Map entry, steps, completion, backtracking and recovery. Use the [interaction and reflow guidance](references/interaction-and-reflow.md) at the transitions. |
| Existing product | Derive typography, tokens, density, primitives, feedback and keyboard behavior from a neighboring task. Identify the smallest change that achieves the outcome. |
| Visual reference or review | Inspect the supplied reference using the [reference comparison](references/direction-and-assets.md#working-from-a-visual-reference). For review-only work, state observed defects, impact and reproduction. For implementation, compare the rendered result at equivalent dimensions. |

Read the pattern closest to the problem, as needed: [access and forms](references/access-and-forms.md), [data and discovery](references/data-and-discovery.md), or [reading and introduction](references/reading-and-introduction.md). Combine patterns when a task crosses boundaries. The [minimal SaaS preset](references/minimal-saas.md) suits a restrained product workspace. State useful assumptions and proceed. Ask when a missing decision materially changes the product or blocks progress.

For an ambiguous brief, a new product or a requested creative redesign, use [creative discovery](references/creative-discovery.md): clarify consequential unknowns and explore meaningfully different directions within the brief. For substantial exploration, use the [designer team](references/design-team.md) with the host's actual delegation tools: a researcher gathers [reference evidence](references/design-research.md), then a design director challenges it and selects a direction. Fill the [role prompts](references/designer-prompts.md) with the current brief and actual capabilities. If delegation is unavailable, perform the stages sequentially and identify that limitation. Keep small, well-specified changes proportionate.

Use semantic surface/foreground pairs and shared visual variants for every supported theme. Keep ordinary layout utilities local. Use the installed [Tailwind 3](references/tailwind-3.md) or [Tailwind 4](references/tailwind-4.md) wiring when relevant. Confirm actual exports, props and assets. Implement meaningful data, destinations, states, focus behavior and reduced motion. Label local demonstrations accurately. The optional [runnable examples](assets/starter/) share one preview.

Run the project's relevant checks, exercise the task and use the [rendered review](references/visual-review.md). Repair observed defects and recheck. Report measured, observed and unverified outcomes, including the product contrast target (default WCAG AA).
