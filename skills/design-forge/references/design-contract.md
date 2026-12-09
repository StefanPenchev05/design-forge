# Composition and design contract

Keep one contract in the working plan or response. For ordinary work a few sentences can capture the job, dominant region, foundation, relevant behavior and first check. For a small change inspect a neighboring screen and preserve its hierarchy. Expand only the decisions that need to travel between people, agents or screens.

**Example contract.** A desk clerk scans today's arrivals in time order and opens one stay to check in a guest. Put the date and outstanding counts above aligned rows so the clerk can compare times, use a quiet surface and restrained status labels, and keep secondary stay details in the dialog on a phone.

For substantial work reuse one compact record in the task’s normal working notes. Keep the brief revision, job, selected direction, consequential constraints, visual and interaction roles, foundation, ownership, verification targets and open assumptions. If a principle changed the choice, record its source, interface implication, important trade-off and observable check. For a routine follow-up carry forward the agreed decisions and review only the affected rows. A local caller correction needs no separate document.

## Shared handoff for substantial work

Put the brief revision on the handoff the next owner receives, for example “River guide · brief-1”. This lets the implementer check whether the selected concept and capability decision answer the same version of the brief.

| Owner | Contribution to the same contract |
| --- | --- |
| Lead | Give the brief a revision. Record product purpose, audience, primary tasks, success conditions, confirmed requirements, scope, assets and technical constraints. Distinguish assumptions from unresolved questions. |
| Researcher, when used | Attach the source or artifact behind each consequential observation. Label documented evidence, observed appearance, inferences and transfer limits using the [research guidance](design-research.md). |
| Design director, or the lead in sequential review | Select a concept and explain a rejected alternative and its trade-off. Define navigation and information relationships, dominant and supporting regions, reading/action order, type and semantic color roles, imagery and any signature detail. Identify required component capabilities, interactions and responsive changes. |
| Technical selection, performed by the lead | Take the required behaviors and fixed constraints to [library selection](library-selection.md) when its triggers apply. Return the selected foundation, specialist responsibilities, integration implications and unverified gates. Routine reuse can name the existing wrapper directly. |
| Lead | Reconcile the choices, implement the requested scope and name verification targets for the first slice. Record actual behavior, inspected views and measured results alongside the targets when available. |

Use the [creative team's handoff](design-team.md) when specialists participated. Keep confirmed facts, evidence and proposed decisions recognizable in plain language. “Dark ink on pale paper” is a proposed role. A contrast result needs the measured pair, state and method. When a constraint changes, identify the affected choice, update the brief revision if the brief changed and carry the revision to its owners.

For example, a director proposes two synchronized detail panes so a reader can compare annotations. Technical selection finds that the publication target supports static HTML and print. Keep the paired annotations, figure order and typographic roles. Revise synchronized scrolling to adjacent, numbered figure-caption pairs with ordinary anchors. Check that the references still make sense in a single column and on paper. The capability changed while the reading goal held.

## Engineering handoff for substantial React work

The lead records the chosen [architecture](architecture/README.md) in the same contract. Name the rendering and routing constraints, the modules that own the task, presentation responsibilities, local/shared/persisted state, and any remote cache and data-access boundary. Identify the allowed dependency direction and one verification target for the riskiest transition. The researcher supplies evidence and the director selects the visual direction. Technical decisions stay with the lead.

For example, the directory route composes a list and a profile. Its search is local, the shortlist owns persisted stable IDs, and a selector derives the visible people. A storage failure leaves the current selection actionable. Check a renamed candidate, rejected write and return from the phone profile. A static article needs only its content owner, route and reading checks.

## Translate the contract into the installed theme

1. Trace one representative control from its caller through the local wrapper, provider and style entry to its rendered parts. Identify which source already owns each shared decision. For an established system, change the narrowest owner that serves the affected callers.
2. Map canvas, surface, primary and supporting text, brand/action pairs, focus, errors, warnings and success to the selected library's supported roles. Map typography, spacing and density, geometry, borders, elevation and relevant motion at the same time. For each supported scheme, specify both sides of important color pairs. Honor reduced motion. The compact working record can be one row per consequential choice: product role, library key/slot, consuming component and first check.
3. Put shared values in the existing theme or its source tokens. Put repeated control behavior and appearance in its defaults, recipes, slot overrides or local wrapper. Keep local layout with its caller. Use the [selected profile](libraries/README.md) to identify the provider, style order and portal scope. A second theme or token registry adds another owner.
4. Inspect computed foreground/background, focus indicator, font, spacing and geometry in a representative caller and a portal, in each supported scheme. Measure contrast against the real surface, exercise keyboard and pointer states, switch schemes with an in-progress edit, and check narrow reflow. If the engine cannot deliver a consequential choice, record the constraint here and revisit that choice with its owner.

When adding a specialist, attach its decision to the same contract. For example, the record owner controls the selected firing ID, a table orders records and a plot renders observations for that ID. Identify the shared unit, theme roles, edition/permission, data and render budget, and the task that will verify their integration. If scale, terms or capability contradict the brief, return that constraint to the owner of the affected creative or interaction decision.

## Pick an arrangement from the content

| Decision | One arrangement | When the choice changes |
| --- | --- | --- |
| Scan or compare | A table aligns time, room and status for precise cross-row comparison. Group filters at the collection boundary and keep summary scope explicit. | For one-record-at-a-time triage, a queue beside a persistent detail pane reduces repeated opens. At short widths turn selection into a detail route or dialog with a return path. |
| Read or understand | A single 55–75ch prose column after an opening deck lets a narrative unfold in order. Separate sections with vertical space and headings. | For a field guide, a wider figure can lead into a margin index beside a narrow text column. Return the index to document flow when a sticky rail would crowd the text. |
| Enter information | A single-column form with labels above fields gives a predictable scanning path. Put requirements near the control and submit after the final group. | Pair a short form with contextual material when the material explains a decision. Stack the form first if the secondary region consumes the entire phone viewport. |
| Evaluate an offering | A split hero can put a specific proposition beside a product photograph that answers “what is it?” | When evidence is a demonstration or a strong piece of writing, start with the live sample or a typographic introduction and place the action where the reader has enough context. |

Start with the item that carries the task: the reservation, field, headline, comparison or image. Give it the strongest useful contrast or area. Place supporting facts on the same axis. Establish a container from line length or column requirements before choosing a grid; aligned baselines and shared gutters make related items easier to compare. Match DOM order to the reading and tab sequence.

Group related controls with tight gaps and separate decisions with larger gaps. Add a rule for repeated rows, a surface change for a distinct work region, or disclosure for secondary facts. A border around every item can hide the actual grouping. Choose type roles by function (title, section, body, metadata); a small change in weight or line height often suffices. Reserve the largest vertical interval for the transition to a new topic.

Inspect real long content and optional data. Choose density according to frequency, number of items and available attention. A recurring operational task can support compact rows; sustained prose needs comfortable leading; filling a screen with padding can push a required decision out of reach.

**Balance adjacent regions.** A dark photograph can outweigh a wider field of light text. Try the actual crop and longest title together. Anchor an asymmetric image and caption to a common edge, then use space on the quieter side to draw the eye toward the next region. Shrink the gap when it separates a caption from its evidence. At medium widths check the moment when two strong regions compete for one line of attention.

**Test the organizing structure.** Peer objects with comparable summaries can earn a card grid. A sequence of causes reads better along a shared axis. A dashboard shell earns its navigation when users repeatedly switch work areas. For a single investigation, an annotated figure with a short sequence of findings can take the whole space. If none of the examples fits, sketch the relationships between the actual objects and derive an arrangement from them. Trace the first three stops at wide and narrow widths, including what is disclosed and how the user gets back.
