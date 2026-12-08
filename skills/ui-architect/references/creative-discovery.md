# Creative discovery and developer questions

Use this workflow when the direction is unresolved or the developer requests creative exploration. Build on the existing product, [design contract](design-contract.md) and [art direction](direction-and-assets.md); do not restart decisions already settled by the brief.

## Choose the amount of discovery

Choose a mode from the task without making the developer answer a new setup question.

| Mode | Use when | Work required |
| --- | --- | --- |
| Preserve | A correction, bounded component change, established product pattern or explicit fidelity request determines the direction. | Inspect neighbouring work and solve the requested problem. Skip formal alternatives, outside research and a designer team unless a concrete uncertainty requires them. |
| Default | The new work has a clear job, constraints and suitable direction. | State the few consequential assumptions, write the compact contract and proceed. Use targeted research only for an unresolved decision. |
| Explore | A substantial new product, redesign, explicit creativity request or competing plausible approaches leaves meaningful choices open. | Clarify consequential gaps, develop two or three distinct directions and select one before implementation. Use the designer team when available. |

Use the smallest mode that resolves the task. Existing navigation can constrain a large redesign; requested alternatives can justify exploring one region.

## Establish a shared brief

Extract existing evidence before asking the developer. Keep this brief short enough to include in agent handoffs:

- **User and job:** who acts, what they need to understand or accomplish, and what success means.
- **Context:** device, frequency, expertise and relevant environmental constraints.
- **Content:** important objects, expected volume, relationships, real assets and difficult examples.
- **Identity:** established brand, supplied references, desired character and explicit dislikes.
- **Scope:** requested change, fixed navigation or behaviour, implementation constraints and decisions owned elsewhere.
- **Knowledge:** separate confirmed requirements, reasonable assumptions and unanswered decisions.

Topology means relationships among screens, regions, navigation and task steps. Typography is separate. Explain both in ordinary language.

## Ask questions that change the work

Ask only about missing facts whose answers would materially change the product, direction or implementation. Check the conversation and available project evidence first. Do not ask again for an answered preference.

Ask up to three concise questions in one initial batch. Use the available question tool or ask plainly in the conversation; do not hide necessary questions in a document or silently invent their answers.

Explain the decision each answer affects. Offer concrete options and a recommendation when useful, while allowing another answer.

For example:

- “Will users compare many records or resolve one record at a time? This determines whether the main region should prioritise aligned rows or a persistent detail view.”
- “Should opening the product resume ongoing work or help someone discover something new? I recommend resuming work if people return several times each day.”
- “Should this feel quiet and precise or warm and expressive? Existing brand references would help determine how far the visual direction can change.”

Ask for audience, workflow, content or brand constraints before requesting exact fonts, colour values or spacing. Those implementation decisions normally belong to the designer.

Do not treat every unknown as blocking. If a reversible assumption is sufficient, state it and proceed. If an answer is necessary, ask and defer the dependent decision; continue independent inspection or research when asynchronous communication permits. A suggested option is not a submitted answer.

Do not insert a confirmation gate before actions already authorised by the task. When told to use judgment, choose within the stated scope. If a late answer changes a constraint, update the brief, notify affected agents and revise only the dependent work. Ask a follow-up only for a newly material gap.

## Explore meaningfully different directions

For Explore mode, create two or three plausible directions that serve the same primary job and respect the same constraints. Each should differ in at least two meaningful axes, including information structure, hierarchy or interaction. Other axes can include density, visual voice, typographic roles, image treatment or pacing.

Respect fixed information architecture. Explore hierarchy, disclosure or task presentation within it rather than inventing unrelated routes. Different accent colours or corner radii alone do not constitute alternatives.

For each direction, capture:

```text
Direction and intended user benefit:
Content arrangement and interaction:
Visual character and observable choices:
Distinctive detail, if useful:
Main tradeoff and supporting evidence or assumptions:
```

When useful, challenge one task-linked assumption or consider an adjacent-domain analogy. Does a returning dispatcher need a summary dashboard before the work queue? Could an annotated field guide inform an explanation-heavy interface? Transfer the useful principle, then check whether the actual task supports it.

Keep conventional interactions recognisable where users depend on them. Originality can come from composition, content, information relationships or expressive details; a signature visual effect is optional. Reject novelty that delays the task, hides meaning or exceeds available content and assets.

Use [design research](design-research.md) when references can resolve a real choice. Research observations, interpretations and hypotheses remain distinct; an attractive reference alone does not establish suitability.

## Select and carry the direction forward

The design director selects within the shared brief. Without a separate agent, perform this stage explicitly in sequence. Check constraints first, then compare task fit, clarity, feasibility, accessibility and identity. Explain consequential tradeoffs without fabricated numerical scores.

Record the selected direction, why the alternatives were weaker for this task, assumptions that remain, and what rendered inspection must resolve. Keep incompatible ideas separate instead of blending every candidate into a compromise. Reopen selection only when new evidence changes the decision.

Translate the selection into the existing [design contract](design-contract.md), with [art direction and assets](direction-and-assets.md) supplying the visual details. Hand component requirements to the component-selection workflow; this module does not choose libraries.

Use [design-team.md](design-team.md) for role ownership, dependencies and capability fallback, and [designer-prompts.md](designer-prompts.md) for focused agent instructions.

A selected direction is a proposal until implementation and rendered review provide evidence of the result.
