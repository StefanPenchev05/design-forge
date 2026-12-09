# Specialist implementation evidence · 9 December 2026

The workspace started clean on `feat/creative-design-team` at `d0fd874d1843845fbb4daecac5cc1477a86c73f9`. Its portable skill tree was the Part 4 evaluation tree `b77f3d0e7fe6ac1d4c14384faa469073f2b04060`. The [decision trials](results.md) used the Part 5 snapshot.

The repository validator passed the copied-package metadata, resources and documentation links. A clean replay from the Part 4 checkpoint reproduced the exact evaluated tree, which also matched the clean fixture installation byte for byte. All tracked and new files passed Git whitespace checks using a temporary index.

## Releases, item rights and checks

| Profile | Checked | Evidence boundary |
| --- | --- | --- |
| [TanStack Table](../../skills/ui-architect/references/libraries/tanstack-table.md) | React adapter and core 9.3.1, MIT. Verified v9 feature/row-model slots and stable domain IDs. React Store 0.11.4 resolved in the fixture. | Example type-checked and journal ran in Chromium. Remote queries and virtualized editing were not exercised. |
| [AG Grid](../../skills/ui-architect/references/libraries/ag-grid.md) | React adapter and Community 36.3.0 installed in isolation. Example with registered Community modules, Quartz theme, single selection and pinned column compiled. Checked Enterprise 36.3.0 manifest and official feature matrix for row grouping, server-side row model and native Excel export. | Community types and JavaScript exports checked. Enterprise and its license were not installed or exercised. Consumer entitlement remains unknown. |
| [MUI X](../../skills/ui-architect/references/libraries/mui-x.md) | Compared full 9.19.0 Community peer metadata across grid, pickers, charts and tree. Verified package integrity and inspected DataGrid, LineChart and RichTreeView declaration files in published tarballs. Compiled single-date picker with Day.js 1.11.19, React/DOM 19.3.1, Material/System 9.6.0 and Emotion 11.14.0/11.14.1. | Picker installation/types/exports. Pro range or pinning and Premium grid grouping/Excel are documentation evidence. No MUI X browser run. |
| [Recharts](../../skills/ui-architect/references/libraries/recharts.md) | 3.11.3, MIT, with React/DOM/react-is 19.3.1. Checked the plot snippet, dimensions, signed reference and source-of-truth data in the journal. | Rendered single-series fixture. No multi-series, large-data, SSR or assistive-technology run. |
| [Motion](../../skills/ui-architect/references/libraries/motion.md) | 15.0.2 with matching framer-motion and React/DOM 19.3.1. Checked the React exports and the exact profile queue snippet in a separate caller. | Browser results below cover reordering, interrupted removal/restoration, surviving focus and reduced motion. |
| [Magic UI](../../skills/ui-architect/references/libraries/magic-ui.md) | Inspected Grid Pattern's actual JSON and TSX. Matched source to a pinned public repo revision and its MIT notice. Compiled the example and actual item source in scratch with React 19.3.1. | A type-compatible class-joining stub supplied the local alias. No app installation, CSS build, browser or Pro rights check. |
| [Aceternity UI](../../skills/ui-architect/references/libraries/aceternity-ui.md) | Inspected Background Lines' actual source, random delays, repeating paths, styles, imports and published license. Its unversioned Motion import and example compiled in scratch on 15.0.2. | Type-compatible class helper only. A redistributable kit still needs rights for its specific distribution. No copied upstream component is included here. |

The five package snippets used TypeScript 7.0.2, strict mode and skipped dependency declaration checks. Strict npm installation and full resolved-tree checks succeeded in the journal and the three separate Community grid, picker and Motion consumers. Exact-release manifests distinguish required peers, optional peer metadata, engine requirements and declared license. Inspected commercial packages remain metadata only. For registry items, the evidence records the reviewed response and source digests, the usage checked and the helper substitution. [Release evidence](runs/2026-12-09/release-evidence.json) · [Compiler and export results](runs/2026-12-09/snippet-checks.json) · [Reviewed item records](runs/2026-12-09/item-evidence.json)

## Clean journal installation

Copied the complete portable skill to a fresh `.agents/skills/ui-architect` workspace and ran the [journal commands](../../skills/ui-architect/assets/fixtures/firing-journal/README.md) there on macOS arm64, Node 24.15.0 and npm 11.12.1. Application dependencies are TanStack React Table 9.3.1, Recharts 3.11.3 and React, React DOM and react-is 19.3.1. Tooling is Vite 8.4.2, TypeScript 7.0.2, Playwright Test 1.65.2, Node types 22.20.7, React types 19.3.3 and React DOM types 19.3.0. The v3 npm lock SHA-256 is `79191a9f084fd86f8e41542984a42e281bbaf4cc8632b5cc819e3e7e210f87c4`. [Manifest](../../skills/ui-architect/assets/fixtures/firing-journal/package.json) · [Lockfile](../../skills/ui-architect/assets/fixtures/firing-journal/package-lock.json)

- `npm ci --strict-peer-deps` installed 71 packages. `npm ls --all` and `npm run typecheck` exited successfully. [Install](runs/2026-12-09/ci.txt.gz) · [Tree](runs/2026-12-09/tree.txt.gz) · [TypeScript](runs/2026-12-09/type.txt.gz)
- `npm run build` transformed 717 modules. The single JS chunk was 640.00 kB minified, 190.10 kB gzipped. CSS was 3.05 kB, 1.24 kB gzipped. Vite reported the default 500 kB chunk advisory and four library module-directive warnings. This was a client build. [Build output](runs/2026-12-09/build.txt.gz)
- A scratch measurement build removed the Recharts import and replaced only the ResponsiveContainer subtree with text. The firing selector, calculations and exact-value table remained. With the same toolchain its JS was 260.84 kB, 81.63 kB gzipped. The observed difference for including this plotted path was 108.47 kB gzipped. The control omits the visual trace. The experiment supplies neither a like-for-like replacement nor a load-time benchmark. [Omission build](runs/2026-12-09/without-svg.txt.gz)
- `npm test` passed five cases on Chromium 159.0.8154.6 in 7.3 seconds. Two cases cover controlled loading/503/retry and an empty log. Three cover the full comparison task. [Test output](runs/2026-12-09/test-output.txt) · [Full runner log](runs/2026-12-09/tests.txt.gz) · [Assertions](../../skills/ui-architect/assets/fixtures/firing-journal/ledger.spec.ts)

## Browser observations

The five synthetic firings use one schedule with seven expected hourly samples. For Iron wash, the table reported an absolute peak of 12 °C and the detail reported +12 °C at hour 3. The hour 4 row retained its target with an explicitly missing actual. Chromium rendered six dots and two SVG subpaths. Changing to Ash glaze exposed its −8 °C departure at hour 2. Sorting and clearing an empty search preserved sort order, keyboard selection and a stable firing ID. The exact table opened with Enter, and the focus outline remained on its summary. The search retained focus while filtering. A failed data request could be retried from the keyboard, with focus restored to the journal heading after success.

| Viewport | Observed shape and interaction |
| --- | --- |
| [320 × 900](runs/2026-12-09/journal-320.png) | Stacked record list and trace. Plot and SVG both 256 px wide. The exact readings fit in four columns. Reduced motion requested. |
| [768 × 900](runs/2026-12-09/journal-768.png) | Stacked layout. Container 660.5 px, SVG 661 px. Default motion preference. |
| [1440 × 900](runs/2026-12-09/journal-1440.png) | List and detail side by side. Container 579.09 px, SVG 579 px. Reduced motion requested. |

The page had no horizontal overflow at those widths. No running animations, uncaught page errors or failed HTTP responses were observed on the three successful data paths. The trace/surface contrast was 7.20:1, heading/canvas 13.51:1, supporting text/canvas 6.28:1, supporting text/selected row 5.44:1 and focus ring/surface 7.49:1. Ratios were calculated from the computed sRGB colors with relative luminance. These are checkable color pairs, DOM associations and keyboard observations. Screen-reader speech remains unverified. [Raw measurements](runs/2026-12-09/measurements.json)

The first run's medium-width assertion expected a difference strictly below half a pixel. Recharts rounded a 660.5 px observer measurement to 661 px. The corrected assertion checks the rounded width explicitly. Inspection also led to retaining the table instance through a zero-match filter so a user's sort survives clearing it. The final screenshots show the selected record, the plotted gap and the expanded readings together.

## Separate motion check

The exact queue example remained the child of a small React caller with external reorder and remove/restore buttons. Chromium observed an intermediate translated row after a normal-motion reorder, and no translated row when reduced motion was requested. The normal-motion check waited for Slate's exit opacity to drop, restored it, and verified full opacity. A subsequent removal left Chalk and Ochre in order. The surviving restore button retained focus. This check sampled displacement and final DOM state. It did not estimate frame rate or exercise navigation, drag or scroll-linked effects. The separate build emitted a 321.04 kB main JS chunk (106.11 kB gzip) and additional split chunks. No Motion package was added to the journal. [Result](runs/2026-12-09/motion-result.json) · [Build](runs/2026-12-09/motion-build.txt.gz) · [Caller](motion-caller.tsx) · [Browser check](motion-check.mjs)

To replay from the repository root, set `fixture` to an absolute path to a clean journal copy after its npm install. The Motion consumer uses the retained [package](runs/2026-12-09/motion-package.json) and [lock](runs/2026-12-09/motion-lock.json.gz). Vite and Playwright come from the journal's locked tools.

```sh
repo=$PWD
work=$(mktemp -d)
cp evals/specialists/runs/2026-12-09/motion-package.json "$work/package.json"
gzip -dc evals/specialists/runs/2026-12-09/motion-lock.json.gz > "$work/package-lock.json"
cp evals/specialists/motion-caller.tsx "$work/caller.tsx"
sed -n '/^```tsx$/,/^```$/{ /^```/!p; }' skills/ui-architect/references/libraries/motion.md > "$work/example.tsx"
echo '<html lang="en"><title>Sample tray</title><div id="root"></div><script type="module" src="/caller.tsx"></script></html>' > "$work/index.html"
(cd "$work" && npm ci --strict-peer-deps && "$fixture/node_modules/.bin/vite" build)
(cd "$fixture" && node --input-type=module - "$work" "$work/result.json" < "$repo/evals/specialists/motion-check.mjs")
```

Large-dataset throughput, field performance on low-end devices, commercial operations, real backend authorization, other browser engines and human visual preference remain unverified.
