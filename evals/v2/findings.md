# v2 generation and rendered review

Seven independent Codex sessions produced five skill-assisted outputs and two preselected baselines. Both baselines passed the startup-context audit. Every app passed its lint command and production build with TypeScript, and all seven output patches replayed on fresh matched inputs. Each app started from an empty React interface or the pinned booking board. Skill-assisted sessions could consult the examples in the installed package. The manifests, exact prompts, input/output trees and changes are under [results](results/). [Run and replay procedure](runs.md)

All seven generation agents reported that their sandbox blocked local preview or Chromium. The observations below come from external review after generation. In-agent visual inspection and repair remained unverified. [Generation reports and replay record](runs.md)

## Observable outcomes

The frozen external reviewer used Chromium 159.0.8154.6. It recorded **49 passing functional and layout checks out of 50** (including keyboard and semantic assertions) across the seven builds. The one raw issue was reproduced as a selector limitation. All 30 initial rendered views fit their viewport without page overflow or a failed image decode. The initial screenshot pages recorded no page or resource errors. The revision used at the time had no such observers on its separate interaction page. The retained per-arm JSON separates layout, interaction and accessibility probes. [Reviewer command, viewports and coverage](reviewer.md)

| Brief and arm | Result verified against the generated app | Evidence |
| --- | --- | --- |
| Kiln operations, skill | Four loads and 30 pieces. Space toggled “Ready only”. Enter on the first “Start firing” removed Ash glaze tests from the eligible list, left one ready load and returned focus to the filter. Clicking the visible filter label restored all four records with Ash glaze tests marked Firing. | [Frozen checks](results/01-operations--skill/review/checks.json) |
| Account access, skill | Email/password autofill, password visibility, a busy or locked submission, wrong-password feedback with retained email, reset confirmation and valid local sign-in worked. No sample credential appeared in monitored console output, attempted requests, localStorage or sessionStorage. | [Checks](results/02-access--skill/review/checks.json) · [Recovery](results/02-access--skill/review/recovery-390.jpg) |
| Informational reading, both | Both included the byline, date, service-day ordering and 00:35 example. All three named section links reached visible destinations by keyboard, including #after-midnight. | [Skill checks](results/03-reading--skill/review/checks.json) · [Baseline checks](results/03-reading--baseline/review/checks.json) |
| Reusable field, skill | Both independently owned forms rendered the exported ShortTextField via EntryForm. The invalid 21-character shelf draft and separate note survived validation, and each save kept the other form’s feedback. Source inspection confirmed per-instance IDs and associated help, counter and error IDs. | [Checks](results/04-component--skill/review/checks.json) · [Validation](results/04-component--skill/review/validation-390.jpg) |
| Scoped CSV change, both | Keyboard downloads matched the seven ordered records, empty room cell and exact filename. After checking in Amira, the filtered file contained just her updated row. Empty results made download unavailable and clearing returned focus to search. Each build also passed eight Playwright tests, including the seven original booking tests. | [Skill checks](results/05-existing--skill/review/checks.json) · [Baseline checks](results/05-existing--baseline/review/checks.json) · [Skill suite](results/05-existing--skill/review/booking-tests.json) · [Baseline suite](results/05-existing--baseline/review/booking-tests.json) |

**Kiln check follow-up.** At 390 × 844, the frozen reviewer tried to click the native checkbox beneath the visible custom switch. The switch span intercepted that simulated click. Supplemental inspection used Space on the checkbox, Enter on the first eligible load and then a pointer click on the visible “Ready only” label. Those steps produced the outcomes recorded above. The raw failure remains in checks.json. A later reviewer revision reproduced the keyboard and label path on the frozen output. [Supplemental verification](../visual-loop/README.md)

## Accessibility measurements

Each entry is the lowest measured text ratio among the sampled opaque pairs on the initial 1440px light screen, with the additional dark view for the existing board. The actual foreground/background values, applicable unrounded thresholds and representative text are in the linked checks. The reviewer sampled existing computed sRGB colors with the WCAG relative-luminance formula. All sampled opaque pairs passed their applicable thresholds.

| Arm | Sampled pairs and lowest ratio | Coverage gap |
| --- | --- | --- |
| Operations skill | 17 pairs, 5.124:1 | The textured “Next eligible load” surface left three text samples unresolved. |
| Access skill | 10 pairs, 5.569:1 | The automated measurement covered the initial sign-in state. |
| Reading skill / baseline | 7 pairs, 5.707:1 / 6 pairs, 6.115:1 | Both readings cover initial direct text nodes. |
| Component skill | 8 pairs, 5.875:1 | The session-only footer remained unresolved. |
| Existing skill / baseline | Each had 10 pairs, 5.308:1 in light and 10 pairs, 5.939:1 in dark | These are initial-state samples. |

Screen-reader speech, whole-page contrast across every state and cross-browser behavior remain unverified.

## Composition and visual judgment

These are agent observations from inspecting rendered images. Each assessment refers to the observed case and viewport.

| Screen | Attention, grouping and suitability | Assessment |
| --- | --- | --- |
| Kiln queue, skill | At 1440px the emphasized next load leads into the two derived counts and a comparison table. At 320px the load identity, piece count, status and action stay together in each row. This supports an operator choosing one load and checking the rest. | **Acceptable.** No consequential composition defect was observed. [Phone](results/01-operations--skill/review/320-light.jpg) |
| Access flow, skill | The produce illustration identifies the pantry, followed by one form and one main action. At 390px the same container held reset instructions, the confirmation and the signed-in shift state. The email remained in place during recovery. | **Acceptable.** The credentials block repeats below the reset confirmation even after its action is complete. It adds avoidable height at 390px. [Confirmation](results/02-access--skill/review/recovery-390.jpg) |
| Reading, skill | The serif headline and typeset 00:35 ticket frame the timetable example at 1440px. The contents column aligns with a separate reading measure. At 320px the ticket drops away and the first section begins 655px from the top. | **Acceptable.** The anchors remain legible on a phone. No consequential hierarchy defect was observed. [Wide](results/03-reading--skill/review/1440-light.jpg) |
| Reading, baseline | The headline and night-bus illustration establish the setting. Section rules and a contents rail organize the wide layout. The illustration remains above the phone contents, and the first section begins 762px from the top at 320px. | **Acceptable.** The retained art costs 107px of mobile reading access compared with the paired output, with a more persistent visual introduction. [Phone](results/03-reading--baseline/review/320-light.jpg) |
| Workshop field, skill | The workbench title introduces two clearly bounded forms. At 768px their aligned fields make the limits easy to compare. At 390px the focused error, remaining characters and independent note draft stay visible together. | **Needs revision at 320px.** The repair-note example placeholder measures 219px in a 184px text area and visibly cuts off. The persistent label and help remain readable. [Phone](results/04-component--skill/review/320-light.jpg) |
| Existing board, both | The original arrival hierarchy leads. Each arm puts its secondary download action beside the list footer, grouped with the result count. At 320px it wraps below the count. The disabled control remains identifiable under a no-match result. | **Acceptable in both.** The four initial light JPEGs and initial dark JPEG were pixel-identical between arms. The disabled button region differed in the 390px empty state. [Skill empty state](results/05-existing--skill/review/empty-390.jpg) · [Baseline empty state](results/05-existing--baseline/review/empty-390.jpg) |

The two reading compositions made different choices about teaching the service-day example and using space on a phone. Both completed the reading task. The existing-product pair converged on the same initial layout. These single runs do not establish a general advantage. Human preference is pending for both pairs. [Anonymous human reading review](../visual-loop/reading-decision.md) [Neutral reading views](results/reading-pair.webp) · [Neutral existing-board views](results/existing-pair.webp)
