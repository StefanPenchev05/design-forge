# North Quay Bindery · press service

A shift lead checks the current service interval, edits hours and a note, reviews the change and saves it for this visit. A 750 ms simulated write makes the pending state observable. Refresh restores the initial record.

The fixture uses the [Mantine profile](../../../references/libraries/mantine.md). The brief needs styled, labeled inputs and a confirmation with keyboard confinement and focus return. Mantine core and its matching hooks meet those needs in the existing React/npm toolchain. A native form and dialog were also viable. Mantine was selected to exercise provider-level variants and a themed portal on the same form. No form, date or notification package is needed.

Day sheet uses a warm paper surface, serif headings, rust actions and square corners. Night shift uses dark teal, sans-serif headings, gold actions and larger radii. The local theme owns those choices. Switching appearance keeps the field drafts and the confirmation uses the active scheme.

Copy the fixture to an empty directory and use Node 24.15.0 and npm 11.12.1 to reproduce the recorded run.

```sh
npm ci --strict-peer-deps
npm ls --all
npm run typecheck
npm run build
npm test
```

The [Playwright checks](service.spec.ts) start a production preview on loopback with the installed Chromium. Set `PLAYWRIGHT_TEST_PORT` when needed. The test output contains editor and confirmation captures plus computed colors and geometry for each treatment at 320, 768 and 1440 px. For manual use after the build, run `npm exec -- vite preview --host 127.0.0.1`.
