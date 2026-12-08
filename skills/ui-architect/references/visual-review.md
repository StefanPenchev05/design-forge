# Rendered review

1. Read the project's scripts and run the relevant type, lint, build and behavior commands with its lockfile's package manager. Start the actual app. Record which fixture and route you opened.
2. Use deterministic data, dates and locale when comparing runs. Wait for loaded content, document.fonts.ready and significant images to decode. Check the selected font was requested and loaded, image natural sizes, CSS backgrounds, icon rendering and failed network requests.
3. Inspect the actual screenshots or rendered viewport at representative narrow, medium and wide widths (about 390, 768 and 1440 CSS pixels), plus 320px where reflow matters in every supported theme. Add a width where a label, column or action first collides. Inspect hierarchy, line length, typography, alignment, spacing, status distinctions and control density. Check both document scrollWidth and visible clipping inside containers.
4. Measure text contrast against the product’s accessibility target. The default WCAG AA target (SC 1.4.3) requires at least 4.5:1 for normal text and 3:1 for large text (at least 18pt regular or 14pt bold, or equivalent large type for the script). Exceptions include logotypes, inactive controls, purely decorative or invisible text, and text incidental to a picture with significant other visual content. State the reason for any exception. [WCAG contrast criterion and definitions](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
5. Use computed foreground and background colors or their underlying style values. Resolve transparency against the actual surface and check the least favorable background behind text on a gradient or image. Include supporting text, placeholders, badges and relevant interaction states in each supported theme. Record the checker or relative-luminance calculation, color pair, measured ratio, threshold and outcome. Compare unrounded ratios. Mark contrast verification incomplete for any applicable combinations you did not measure.
6. Walk through the primary task with the keyboard. Check tab order and visible focus, accessible names, Enter/Space activation, Escape, modal focus containment and return. Exercise long and missing data, no matches, failure/retry and successful mutation. Validate the observable effect on the record and related totals.
7. Inspect text zoom and reduced-motion behavior where relevant. Fix consequential defects, reproduce the original case and recheck adjacent widths, themes or states affected by the fix.
8. Prioritize interaction failures and measurable accessibility defects, then hierarchy and composition, then decorative polish. For reference-led work compare at matching proportions and call out intentional adaptations.
9. Record the commands and outcomes, views actually seen, interactions tried, repairs and remaining gaps. If a browser cannot run, complete static/behavior checks that can run and explicitly leave visual review pending. A saved screenshot still needs someone to inspect it.

## Record each reviewed screen

Name the viewport, theme, state and element. Separate reproducible behavior, measured accessibility and agent visual judgment. For composition, answer four questions:

- What receives attention first, and does it serve the user's task?
- Which alignment, spacing or grouping clarifies or obscures a relationship?
- Why does this arrangement fit this content and brief?
- What is the most consequential visible defect, if one is present?

Use **acceptable**, **needs revision**, or **unreviewed** with a reason. For example, “Needs revision at 510px: the status filter compresses the input until its placeholder clips. Wrap filters and retest immediately above and below the collision.” A human preference remains pending until a person compares the outputs.
