# Release and integration checks · 9 December 2026

The workspace started clean on `feat/creative-design-team` at `02da4a472773868117afebc996a644741eafe4f9`. This was the existing Part 3 checkpoint. Its portable skill tree matches the Part 3 evaluation tree `1f75ecbc8d6452637bc918b5ec9e504a1732d492`.

The repository validator passed the copied-package metadata, resource and documentation-link checks. The archived skill patch reconstructed the exact tree used by the six decision sessions and the clean fixture install. All new and tracked files passed Git's whitespace check using a temporary index.

## Release-specific checks

Read the official setup, theme and component documentation linked from each profile. Checked seventeen exact package manifests, including the two historical majors/releases used for comparison, and compared thirteen published manifests with installed files. Installed each current foundation in its own React 19.3.1 consumer. Strict npm peer resolution and `npm ls --all` succeeded for each. Extracted the TSX block from each profile verbatim, type-checked it under strict TypeScript 7.0.2 with library declaration checking skipped, and resolved named exports from the installed JavaScript modules. The Mantine CSS side-effect import uses the Vite client CSS declarations. [Manifest evidence](runs/2026-12-09/releases.json) · [Snippet hashes, compiler settings and export results](runs/2026-12-09/snippet-checks.json)

| Foundation | Verified integration surface | Extent |
| --- | --- | --- |
| [Mantine 9.9.0](../../skills/ui-architect/references/libraries/mantine.md) | Core and matching hooks, provider, CSS entry, extended Button, TextInput and Modal. Form and Dates peers inspected separately. | Snippet type check, export checks and the rendered workflow below. Dates and SSR untested. |
| [Material UI 9.6.0](../../skills/ui-architect/references/libraries/material-ui.md) | Default Emotion engine with Emotion React 11.14.0 and Styled 11.14.1, theme overrides, button variant, native input slot. | Snippet and exports. Alternative engines, MUI X, hydration and browser appearance untested. |
| [Ant Design 6.7.3](../../skills/ui-architect/references/libraries/ant-design.md) | ConfigProvider theme and component tokens, named Form.Item, required rule, validated submit and feedback from App context. | Snippet and exports. Server queries, table selection, static feedback and localized overlays have no rendered result. |
| [Chakra UI 3.38.0](../../skills/ui-architect/references/libraries/chakra-ui.md) | Emotion React 11.14.0, system provider, conditional semantic token, responsive spacing and compound field. Reviewed the separate 2.10.9 peer manifest. | v3 snippet and exports. v2 guidance is based on metadata and migration documentation. |
| [HeroUI 3.2.9](../../skills/ui-architect/references/libraries/heroui.md) | React/DOM 19.3.1, React Aria 3.54.0, React Aria Components 1.23.0, internationalized date 3.12.4, Tailwind 4.3.5 and HeroUI styles 3.2.9. Controlled labeled field and error. | Snippet and exports. Inspected CSS entry and state contracts. Tailwind compilation and browser behavior untested. |

## Clean copy of the press-service fixture

The fixed brief was to review and save a bindery press's service interval and note. Mantine supplies the styled form and modal. The app supplies domain validation, saved record, draft, pending guard and status. Both treatments use identical field and confirmation contracts. The fixture uses a session-only simulated write. [Fixture and commands](../../skills/ui-architect/assets/fixtures/mantine/README.md)

Copied the full skill to a fresh `.agents/skills/ui-architect` directory and ran the fixture there on macOS arm64 with Node 24.15.0, npm 11.12.1 and Chromium 159.0.8154.6. Direct runtime dependencies were Mantine core and hooks 9.9.0 and React and React DOM 19.3.1. Development dependencies were Vite 8.4.2, TypeScript 7.0.2, Playwright Test 1.65.2, Node types 22.20.7, React types 19.3.3 and React DOM types 19.3.0. The v3 npm lockfile SHA-256 was `686a0d717d9c380f7e0fc118df2ea7530338ff21475b06ab4a77bef2912e3c9f`. [Package manifest](../../skills/ui-architect/assets/fixtures/mantine/package.json) · [Lockfile](../../skills/ui-architect/assets/fixtures/mantine/package-lock.json)

- `npm ci --strict-peer-deps` installed 49 packages. `npm ls --all` and `npm run typecheck` exited successfully. [Install output](runs/2026-12-09/installed-ci.txt.gz) · [Resolved tree](runs/2026-12-09/installed-tree.txt.gz) · [TypeScript output](runs/2026-12-09/installed-typecheck.txt.gz)
- `npm run build` transformed 944 modules. Output was 341.53 kB JS (104.83 kB gzip) and 269.81 kB CSS (39.81 kB gzip). Vite/Rolldown emitted 863 module-directive warnings for library `"use client"` directives. This client-only build served successfully. A framework with server components needs separate verification. [Build output](runs/2026-12-09/installed-build.txt.gz)
- `npm test` passed all six cases against the production preview. Each used a 900 px viewport height and requested reduced motion. The tests observed no page exceptions or HTTP responses with status 400 or above. [Test output](runs/2026-12-09/test-output.txt) · [Full runner output](runs/2026-12-09/installed-tests.txt.gz) · [Assertions](../../skills/ui-architect/assets/fixtures/mantine/service.spec.ts)

## Browser observations

At each of 320, 768 and 1440 px, for both schemes, an invalid interval returned focus to the labeled field and exposed its associated error. Correction restored its description. Appearance switching preserved the edited note. Enter opened the named modal, initial focus landed on “Keep editing” and Tab and Shift+Tab cycled within it. Escape restored focus and preserved the original record. Reopening by pointer and saving announced pending status, guarded dismissal during the write, updated the record and returned focus to review. The portal stayed in the viewport. The record and form stacked at 320 px and appeared side by side at the two wider sizes.

Measured computed text colors against the nearest opaque background using sRGB relative luminance. These ratios cover representative text in the tested states. The three-pixel focus outline was blue on day sheet and pale blue on night shift. The button corner radius changed from 2.4 to 10.4 px, and the heading changed from Georgia to system UI. [Unrounded measurements, styles and modal bounds](runs/2026-12-09/measurements.json)

| Text and surface | Day sheet | Night shift |
| --- | ---: | ---: |
| Heading on canvas | 12.98:1 | 13.84:1 |
| Field text on input | 14.66:1 | 11.52:1 |
| Primary action label on fill | 8.38:1 | 9.52:1 |
| Error on form surface | 7.58:1 | 7.29:1 |
| Dialog text on portal surface | 14.66:1 | 11.52:1 |

An initial night-shift run measured 1.59:1 for the primary action because its white foreground survived the local CSS override. Moving the fill and foreground to the Button theme's supported variable resolver corrected the pair in both schemes. During visual inspection, the initial confirmation captures caught the opening transition. The final theme honors reduced motion and the capture waits for full dialog opacity.

[Day sheet at 320 px](runs/2026-12-09/paper-320-editor.png) · [768 px](runs/2026-12-09/paper-768-editor.png) · [1440 px](runs/2026-12-09/paper-1440-editor.png) · [Night shift at 1440 px](runs/2026-12-09/night-1440-editor.png) · [Night confirmation at 320 px](runs/2026-12-09/night-320-confirmation.png) · [Day confirmation at 768 px](runs/2026-12-09/paper-768-confirmation.png)

Speech with assistive technology, RTL, alternate browser engines, hydration and persistence to a service remain unverified. No human preference was collected.
