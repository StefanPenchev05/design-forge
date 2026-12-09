# Prompt recipes

The [discovery mode](creative-discovery.md) sets the amount of exploration. The recipe identifies the deliverable. Use the section closest to the requested outcome. Borrow another section only for a specific need, such as a date-selection decision inside a short flow. A recipe runs in the current task. Specialist participation follows the existing [team workflow](design-team.md).

For a named grid, plot, motion capability or visual registry item, use the existing selection gate and [matching implementation profile](libraries/README.md). Local markup or CSS can complete a simple change. For proposals, stop at the decision and name the first check. For implementation, the exit checks below apply to the actual interface. For a clear existing-product change, derive decisions from the nearest comparable caller.

## Existing component modification

- **Trigger and inputs.** One caller or shared control needs a correction. Read the defect, wrapper, affected callers, existing variant and supported input states.
- **Apply.** Trace the failing path through the [component contract](components.md). A caller that removes a dialog opener owns the fallback focus destination. Extend the wrapper only if the behavior belongs to all callers or needs a small opt-in. If the change depends on a primitive API, styled-system theme or registry update, inspect the [profile for the installed layer](libraries/README.md).
- **Output and exit.** Deliver the scoped fix. Reproduce the original condition, exercise keyboard use where relevant and check an unaffected caller. Skip creative exploration and library selection when the existing primitive suffices.

## New reusable component

- **Trigger and inputs.** Multiple contexts need a shared responsibility. Inspect representative callers, content extremes, state ownership, tokens and available primitives.
- **Apply.** Define the smallest semantic [component API](components.md) and its [interaction contract](interaction-and-reflow.md). For a quantity field, share label, units and error association while each form owns its draft. Use local composition when the commonality is only visual. Route a substantial missing behavior through [selection](library-selection.md), then load the [matching implementation profile](libraries/README.md) if one exists.
- **Output and exit.** Deliver the component in the requested callers. Verify independent instances, names, focus, optional content and resizing. Exercise only states the component owns.

## New screen

- **Trigger and inputs.** One new destination has a known job. Identify its entry, success condition, real content, neighboring screens and authorized actions.
- **Apply.** Set the dominant region and the reading or action order in the [contract](design-contract.md). Choose the relevant pattern from [access and forms](access-and-forms.md), [data and discovery](data-and-discovery.md) or [reading and introduction](reading-and-introduction.md). A sign-in page can use a product image for recognition while credentials remain first on a short screen.
- **Output and exit.** Deliver the screen and its real destinations. Check that the first useful action or piece of evidence survives long content and reflow. Exercise the primary path and applicable failure path.

## Short user flow

- **Trigger and inputs.** A user must move between dependent steps. Identify entry points, the state owner, safe-to-retain data, commit point and completion destination.
- **Apply.** If draft ownership or commit behavior crosses steps, use [form workflows](architecture/forms.md). Map forward, back and retry using [interaction and reflow](interaction-and-reflow.md) and the relevant [form pattern](access-and-forms.md). Separate steps when a later choice depends on an earlier one. Keep independent settings together. Reuse shared fields and feedback across screens.
- **Output and exit.** Deliver a connected flow. Walk the normal path plus an interruption, a correction and a return. Verify focus, draft retention and the resulting state at the destination.

## New application

- **Trigger and inputs.** A product needs its first coherent experience. Establish audience, primary objects, frequency of use, available content and assets, fixed stack and first end-to-end task.
- **Apply.** Use [discovery](creative-discovery.md) for consequential unknowns. Derive navigation from relationships between tasks. For React, trace the first workflow through [architecture selection](architecture/README.md), from the route to its state or data owner. Record one [contract](design-contract.md) and pass its capability requirements to [library selection](library-selection.md) for an unestablished foundation. A collection for comparison may open directly on aligned records. An instructional product may open on a worked example.
- **Output and exit.** Implement the primary slice, inspect it and carry the selected roles into the rest of the requested app. Verify direct entry, task completion and responsive continuity across destinations. A polished shell with no working task is incomplete.

## Major visual redesign

- **Trigger and inputs.** Identity or structure can change across significant regions. Establish the current tasks that work, fixed routes, supplied brand evidence and what the developer wants to improve.
- **Apply.** Follow [creative discovery](creative-discovery.md) and its [researcher and director handoff](design-team.md) when exploration is warranted. Compare structural alternatives within the allowed scope. For instance, a frequent operator may benefit from a queue beside active details while an occasional visitor needs an overview first. Set visual roles using [art direction](direction-and-assets.md).
- **Output and exit.** Carry one selected direction and its trade-off into the [contract](design-contract.md). For implementation, inspect the busiest representative slice before extending it across screens. Verify retained navigation, task behavior and consistent geometry in the [rendered review](visual-review.md).

## Reference-led implementation

- **Trigger and inputs.** The user supplies a fidelity target. Locate the actual reference, target content, dimensions when known, fixed product constraints and assets available for use.
- **Apply.** Use [reference comparison](direction-and-assets.md#working-from-a-visual-reference). Translate relationships such as headline measure, column alignment or focal point into the [contract](design-contract.md). Record intentional adaptations for translations, a missing image or a narrow view. Mark unseen states as proposals.
- **Output and exit.** Deliver the adapted interface. Compare comparable rendered views, check the focal subject and reading order, and report meaningful deviations. If the reference is unavailable, identify the missing input before claiming fidelity.

## Informational or editorial interface

- **Trigger and inputs.** Reading, finding a passage or understanding evidence is the main outcome. Identify the reader's question, argument, section structure, figures and source material.
- **Apply.** Use the [reading pattern](reading-and-introduction.md#informational-and-editorial) and [imagery guidance](direction-and-assets.md#content-and-assets). A continuous essay can follow one column. A field guide can pair each detail with a caption and anchored index. Choose type measure and figure scale against the longest actual passage.
- **Output and exit.** Deliver a coherent reading sequence. Check fragment destinations, caption association, narrow crops, font fallback and source access. Static prose needs no invented submission or loading flow.

## Visual and UX review

- **Trigger and inputs.** The deliverable is critique. Identify the expected task, reference or contract, available app or captures, viewport, state and limits of inspection.
- **Apply.** Use [rendered review](visual-review.md). Relate each consequential issue to a specific element, impact and correction. A screenshot can show a clipped label. Keyboard reachability needs interaction evidence.
- **Output and exit.** Return prioritized findings with a location, observed evidence and a recheck for each proposed repair. Report what passed or remains unverified. Finish without editing the product when the user requested review only.

## Library evaluation

- **Trigger and inputs.** The developer requests a choice or migration, or a substantial capability exceeds the current foundation. Collect required behaviors, existing wrappers, resolved versions, rendering, licensing and visual constraints.
- **Apply.** Follow [library selection](library-selection.md) for all compatibility gates, alternatives and evidence. A keyboard-editable ledger and its ordinary toolbar can have different implementation needs. Preserve the selected visual roles in either case.
- **Output and exit.** Return the decision record or a conditional choice naming the unresolved gate. Update the foundation and specialists in the [contract](design-contract.md). If a candidate cannot deliver one behavior, return that constraint to its design owner. An evaluation ends with the recommendation and its checks.
