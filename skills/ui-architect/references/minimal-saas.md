# Minimal SaaS preset

Use these starting values when a restrained SaaS workspace fits the brief and task. Match an established system when one exists. The starter's [theme and role mappings](../assets/starter/src/styles.css) show a complete light/dark example.

| Role | Starting point |
| --- | --- |
| Canvas and surfaces | Warm neutral canvas, slightly brighter work surface, subtle border. In dark mode lift the surface above the canvas. Pair each with a tested foreground. |
| Accent and meaning | One brand hue for the main action, selection and focus. Give expected, successful and destructive states semantic text/background pairs and readable labels. A chart may need its own categorical or sequential palette, legend and non-color cues. |
| Typography | Load a sans family with the weights you use, then fall back to system-ui. Try page title 32/38 at 600, section title 20/26 at 600, body and inputs 16/24 at 400, metadata 13/18 at 500. Use tabular numerals for comparable counts. |
| Space and density | Use a 4px step. Start with 8px between label and field, 12–16px within a group, 24–32px between groups. A regular desktop card can start at p-6. Try 16px on a phone and 8–12px vertical padding in compact table rows. |
| Edges and depth | 1px separators, 8px controls, 12–16px grouped surfaces. Reserve a low-opacity shadow for elevated surfaces such as a dialog. |
| Icons and motion | Use verified Lucide exports in new work. Typical controls use 16–20px icons, consistent strokes and a text alternative for an icon-only action. Start with 120–180ms hover or opening transitions. Honor reduced motion. |
| Composition | Keep the main task on the first screen. Stack filters when needed, collapse secondary columns into details, and allow content to grow at text zoom. Spacious marketing sections may use 64–96px vertical space on wide screens. |

**Correct.** A status pill presents “Expected” with matching semantic foreground and background. **Incorrect.** A yellow dot is the only status cue. The label carries meaning without color.

**Correct.** Set a chart bar's width from its value and its fill from a chart role. **Incorrect.** Give every button its own inline hex color. Shared roles carry one decision across the supported themes.

**Correct.** Label a field and display its validation message next to it. **Incorrect.** Rely on a placeholder that vanishes while typing. The user needs the label during correction.
