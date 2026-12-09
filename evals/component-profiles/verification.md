# Component implementation evidence, 9 December 2026

The local Part 2 checkpoint was `b82237865499a674a1dab2c83b0d72ba9a9ebf5f` on `feat/creative-design-team`. Its skill tree was `7bbd80b1576b56fb8bf5fb964ccd2804156098d7`. The [decision trials](results.md) and checks below used the Part 3 portable package.

`python3 scripts/validate-repository.py` passed the copied-package metadata, resource and documentation-link checks. The final installed copy matched the source files and the four sessions' skill tree, `1f75ecbc8d6452637bc918b5ec9e504a1732d492`. The prompt, answer, lockfile and screenshot comparisons passed. Git whitespace checks covered tracked edits and new files using a temporary index.

## What ran for each profile

| Layer and release | Evidence | Coverage boundary |
| --- | --- | --- |
| [shadcn/ui](../../skills/ui-architect/references/libraries/shadcn.md) · CLI 4.24.1 | Read the published CLI manifest and command options, configuration and registry schema. Compared actual imports, wrapper exports and source in three Nova button items. The Radix item's outline variant and `asChild` support match the example. | Source inspection. Installing a registry update into an application, hydration and browser behavior of those wrappers remain unverified. |
| [Base UI](../../skills/ui-architect/references/libraries/base-ui.md) · 1.9.0 | Installed the pinned package in a scratch consumer with React and DOM 19.3.1. Checked the full dependency tree and the named dialog, menu, popover and select exports. Type-checked the profile's dialog example with TypeScript 7.0.2. Server-rendering it yielded one button named “Pickup details” with `aria-haspopup="dialog"` and `aria-expanded="false"`. | Closed trigger and composition. Opening, positioning, dismissal and focus return need a hydrated browser test. |
| [Radix Primitives](../../skills/ui-architect/references/libraries/radix.md) · Dialog 1.3.4, Dropdown Menu 2.2.4 | Compared the wrapper fragment to the installed Dialog parts and type-checked the canonical starter. Checked the published menu exports and peer metadata. The [earlier booking review](../../docs/preview-review.md) records normal Escape return and return to search after check-in removed the opener. | The booking browser results belong to the earlier starter run. Dropdown Menu and other Radix components have no integration result here. |
| [React Aria Components](../../skills/ui-architect/references/libraries/react-aria.md) · 1.23.0 | Checked published peers and public exports, compiled the profile's date snippet, installed the fixture and exercised its fields, selection and date entry in Chromium. | The rendered evidence covers the en-GB client fixture. TimeField was checked at the API level. |

The inspected shadcn URLs can change independently of the CLI version. These SHA-256 digests identify the response bodies used for the comparison.

| Official button item | SHA-256 |
| --- | --- |
| [Radix Nova](https://ui.shadcn.com/r/styles/radix-nova/button.json) | `c07a8feb7b7ed07ad5279023e45ce23ed7b5b94c7dba3de5c08f30a2aa037de3` |
| [Base Nova](https://ui.shadcn.com/r/styles/base-nova/button.json) | `9ba7e870178813f0552b818a913a2792fb500c779e36395740b4973e3025d427` |
| [Aria Nova](https://ui.shadcn.com/r/styles/aria-nova/button.json) | `529af5230f35e3e17d4bc82a7266a67ac893a87ced7a17e2eae54be070f00c68` |

## Copied React Aria fixture

A fresh repository-style installation at `.agents/skills/ui-architect` supplied the fixture, independent of the canonical starter. The run used macOS arm64, Node 24.15.0, npm 11.12.1 and Chromium 159.0.8154.6. Browser automation used the installed browser and a loopback production preview. [Fixture and reproduction commands](../../skills/ui-architect/assets/fixtures/react-aria/README.md)

| Dependency | Pinned or resolved version |
| --- | --- |
| Application | React and React DOM 19.3.1, react-aria-components 1.23.0, @internationalized/date 3.12.4 |
| Resolved behavior packages | react-aria 3.54.0, react-stately 3.52.0. The installed tree deduplicates @internationalized/date to 3.12.4. |
| Development | TypeScript 7.0.2, Vite 8.4.2, @playwright/test 1.65.2, @types/node 22.20.7, @types/react 19.3.3, @types/react-dom 19.3.0 |
| npm lock | Lockfile v3, SHA-256 `a10407d20cc7e6891a898ec1933c26fdcf70de5784d232bdad632d8fb98c8726`. [Package manifest](../../skills/ui-architect/assets/fixtures/react-aria/package.json) · [Lockfile](../../skills/ui-architect/assets/fixtures/react-aria/package-lock.json) |

`npm ci` installed 42 packages and `npm ls --all` exited successfully. `npm run typecheck` and `npm run build` passed. Vite reported a 504.82 kB minified JavaScript chunk (157.43 kB gzipped), above its default 500 kB advisory. A production consumer with a bundle budget would need to measure its own import and loading strategy.

## Browser observations

Five Playwright tests passed against the production build. [Assertions](../../skills/ui-architect/assets/fixtures/react-aria/pickup.spec.ts)

- Two independently controlled text fields preserved their names, descriptions and drafts. The shared wrapper forwarded the input ref and native attributes. An invalid submission focused the collector field and exposed its associated error. Correcting it cleared the error and allowed the save.
- Clearing only the day segment initially reproduced a stale-date save. The corrected form reads the public segment state before submission. The regression test cleared the day, observed the placeholder, submitted, checked the error association and day focus, then typed a replacement and saved the corrected civil day. The collector draft survived.
- At 320, 768 and 1440 CSS pixels with an 800 px viewport height, Space opened the labeled listbox. Arrow Down then Escape preserved the previous selection and returned focus to the trigger. Reopening and pressing Arrow Down then Enter committed the other desk and returned focus. Arrow Up edited the en-GB day segment, and the saved summary reflected both changes. The list stayed within the viewport and the document fit its width.
- The open-list captures show stacked desk and date controls at 320 px and adjacent controls at the two wider sizes. Label text, option text and the focus outline remained visible. [320 px](runs/2026-12-09/pickup-320.png) · [768 px](runs/2026-12-09/pickup-768.png) · [1440 px](runs/2026-12-09/pickup-1440.png)
- A separate Chromium inspection read computed text and opaque background colors from the production preview. Relative-luminance ratios were 13.81:1 for the heading, 14.69:1 for input text, 7.35:1 for help, 8.17:1 for error text, 9.74:1 for the save action and 12.13:1 for the focused option.

Actual assistive-technology speech, live server hydration, RTL, alternate locales and calendars, time entry and other browser engines remain unverified. The fixture saves an in-memory summary for the current visit. Human reviewers have supplied no preference result.
