# Runtime budget investigation

Both experiments use disposable copies of the fixtures at Part 6 commit `00b964f`, the existing lockfiles, strict npm peer installation, TypeScript and the declared production build. Sizes below are minified file bytes and Python gzip level-6 bytes, in decimal kB. For the chart experiment the browser identified the actual requested scripts at each stage. The gzip columns describe compressing those files under a single convention. Wire compression, first paint and interaction latency were not benchmarked. [Commands and transforms](measure.py) · [Raw bytes and module membership](results/sizes.json)

## Pickup form

The original produced 504.82 kB minified JS again. Its historical Vite report gave 157.43 kB gzipped. The current level-6 method gives 155.52 kB. These columns and compression implementations must be identified before comparing numbers. [Historical measurement](../../component-profiles/verification.md)

| Isolated production build | Minified JS kB | JS gzip kB | Capability affected |
| --- | ---: | ---: | --- |
| Original pickup | 504.82 | 155.52 | Text fields, collection popup, segmented date and localized civil-date handling |
| Replace only segmented date with native date input | 406.98 | 124.97 | Removes the same segmented editing, placeholder handling and date package path |
| Replace only popup collection with native select | 379.84 | 118.38 | Replaces the listbox/popover interaction and collection rendering |

The bundler lists 252 React Aria and 54 React Stately modules in the original. Its included internationalized-date modules drop from 17 to zero in the date control. The popup control reduces the React Aria Components count from 60 to 14 while date code remains. Shared transitive dependencies make the marginal differences non-additive. The native controls establish attribution and received static/build checks only. The original fixture remains the target for behavior, including the stale-date regression.

## Firing journal

The earlier omission experiment reported 190.10 kB gzipped with the plot versus 81.63 kB without it. It removed a requested capability to identify its cost. The new comparison keeps the signed line, its gap, exact readings, sortable records and Recharts dependency. Both matched variants use the same keyboard-operated “Show plotted trace” control. One imports the graph eagerly and one loads the same graph on first use. The original immediate chart is included to expose the UX difference. [Historical omission control](../../specialists/verification.md)

| First visit at 768 px | Opening JS gzip kB | Through first plotted trace, JS gzip kB | Chart visible on arrival |
| --- | ---: | ---: | --- |
| Original | 187.80 | 187.80 | Yes |
| Eager code, opt-in plot | 187.89 | 187.89 | No |
| Deferred code, opt-in plot | 81.67 | 189.08 | No |

Deferral moved 106,224 gzip bytes off the matched opening path (56.5%). A chart user requested a second script and 1,192 more compressed bytes overall. All three builds rendered two line segments around the missing sample, six marks, negative and missing values in the exact table, and a working keyboard sort. No page or request errors were observed. Making the graph opt-in would add an action to the original journal's primary comparison task. A secondary plot route is a better candidate when the user's first job can be completed without the graph. [Browser test](stages.mjs) · [Original](results/original.json) · [Eager](results/eager.json) · [Deferred](results/deferred.json)

Reproduce from the repository root with Node 24, npm 11, Python 3.12 and the locked Playwright Chromium installed.

```sh
out=$(mktemp -d)
python3.12 evals/architecture/performance/measure.py "$out"
```
