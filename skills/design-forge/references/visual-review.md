# Rendered review

Use the evidence available for the requested deliverable. For a review-only request, inspect the supplied views or app and report findings with suggested repairs. Apply repairs and rerun checks when implementation is in scope. In a decision exercise, record the checks as targets.

Choose the affected path and a plausible regression before running checks. For a changed persistence format, try a record written by the previous version. For a rejected or denied command, check feedback, retained edits and a safe next action. Record declared lint failures independently of the production build.

1. Read the project's scripts and run the relevant type, lint, build and behavior commands with its lockfile's package manager. Resolve a failed declared production build before capturing implementation evidence. If blocked, record the command and error. Start the actual app and record which fixture and route you opened.
2. Use deterministic data, dates and locale when comparing runs. Wait for loaded content, document.fonts.ready and significant images to decode. Check the selected font was requested and loaded, image natural sizes, CSS backgrounds, icon rendering and failed network requests.
3. Inspect the actual screenshots or rendered viewport at representative narrow, medium and wide widths (about 390, 768 and 1440 CSS pixels), plus 320px where reflow matters in every supported theme. Add a width where a label, column or action first collides. Inspect hierarchy, line length, typography, alignment, spacing, status distinctions and control density. Check both document scrollWidth and visible clipping inside containers.
4. Measure text contrast against the product’s accessibility target. The default WCAG AA target (SC 1.4.3) requires at least 4.5:1 for normal text and 3:1 for large text (at least 18pt regular or 14pt bold, or equivalent large type for the script). Exceptions include logotypes, inactive controls, purely decorative or invisible text, and text incidental to a picture with significant other visual content. State the reason for any exception. [WCAG contrast criterion and definitions](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
5. Use computed foreground and background colors or their underlying style values. Resolve transparency against the actual surface and check the least favorable background behind text on a gradient or image. Include supporting text, placeholders, badges and relevant interaction states in each supported theme. Record the checker or relative-luminance calculation, color pair, measured ratio, threshold and outcome. Compare unrounded ratios. Mark contrast verification incomplete for any applicable combinations you did not measure.
6. Walk through the actual task with the keyboard. Check accessible names, tab order and visible focus, activation for each control, and containment, dismissal and focus return for modal dialogs. Select the applicable paths below.
   - **Reading.** Follow the content in order, use section links and source destinations, and check figures with their captions. At narrow widths, can the reader still follow the explanation?
   - **Forms.** Use the labels, submit invalid and corrected input, check retained drafts, submission feedback, recovery and the completion destination.
   - **Operational collections.** Exercise supported filters, empty results, retry and actions. Verify the changed record, derived totals, coordinated feedback and focus when a row disappears.
   - **Reusable components.** Exercise the declared semantic and interaction contract in representative callers. Inspect long labels, examples inside inputs, errors and optional content at the narrowest usable width.
7. Inspect text zoom and reduced-motion behavior where relevant. When you see a consequential defect, retain the original view, repair it and open the new render at the same state and width. Recheck affected neighbors. If the inspected states need no repair, record that observation.
8. Prioritize interaction failures and measurable accessibility defects, then hierarchy and composition, then decorative polish. For reference-led work compare at matching proportions and call out intentional adaptations.
9. Record the commands and outcomes, views actually seen, interactions tried, repairs and remaining gaps. If a browser cannot run, complete static/behavior checks that can run and explicitly leave visual review pending. A saved screenshot still needs someone to inspect it.

For a disputed usability finding, apply the [relevant heuristic](design-knowledge/critique.md) to the observed state. Give the probable user consequence, correction and verification. Keep inferred harm, actual behavior and applicable WCAG checks distinct.

## Record each reviewed screen

Name the viewport, theme, state and element. Separate reproducible behavior, measured accessibility and agent visual judgment. For composition, answer four questions:

- What receives attention first, and does it serve the user's task?
- Which alignment, spacing or grouping clarifies or obscures a relationship?
- Why does this arrangement fit this content and brief?
- What is the most consequential visible defect, if one is present?

Use **acceptable**, **needs revision**, or **unreviewed** with a reason. For example, “Needs revision at 510px: the status filter compresses the input until its placeholder clips. Wrap filters and retest immediately above and below the collision.” A human preference remains pending until a person compares the outputs.

## Critique the design against the job

| Inspect in the actual view | Question that can lead to a correction |
| --- | --- |
| Identity and content | With the logo covered, what in the arrangement, type or imagery still speaks to this particular task? If the page could sell any product, try bringing its actual object or evidence to the opening. |
| Hierarchy and balance | Does the next action compete with a brighter status block, large heading or decorative image? Try changing one region's weight or placement. Recheck the next region at the width where the order changes. |
| Grouping and rhythm | Do adjacent cards contain peer objects people compare, or does each border split one continuous task? Retain useful boundaries. Test a shared baseline, one section rule or a quieter supporting region where the layout repeats without purpose. |
| Type and geometry | Do numbers, labels, curves, padding and focus rings express the same role across screens? Read real text at both extremes of width. Repair the shared variant when the same defect repeats. |
| Effects and motion | What does the gradient, shadow, texture or transition tell someone about material, depth or state? Watch it with the task underway, then check the still version. Reduce an effect that obscures a label or delays a decision. |

For each consequential finding, identify the element and state, describe the observed problem, explain its user impact and propose a concrete correction. Give the recheck that could confirm or overturn the judgment. For example, “At phone width the figure caption sits below the next story's headline. A reader can attribute the evidence to the wrong story. Group the caption with its figure and check both the long-caption and missing-image cases.” Record a repair as verified only after inspecting the revised state.

For a data-driven or expressive surface, compare the rendered plot to a known record including a missing or negative value. Verify exact access without hover. Inspect the effect with the primary action underway, interrupted, and under reduced motion. Record the viewport, item count, production bundle, and measured issue or unverified cost alongside the visual judgment.
