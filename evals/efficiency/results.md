# What changed per task

The primary comparison uses a single Part 7 and first Part 8 delivery for each task. The D control uses the already frozen original decision. Two additional source deliveries test the final revision under the same medium-effort conditions. Comparisons are within task. Each generation, including the low-effort trial, stays in the archive. [Protocol](protocol.md) · [Follow-up selection](followup.md) · [Receipts and derived measures](metrics.json)

## Initial matched results

| Task | Part 7 input | First Part 8 input | Change | What the difference bought |
| --- | ---: | ---: | ---: | --- |
| A · Existing caller | 102,423 | 72,605 | 29.1% less | The optimized lead went directly to the owning form, saved one model response, and preserved rejection, correction and the sibling draft. Below the 40–60% hypothesis. |
| B · Stock screen | 110,786 | 241,530 | 118.0% more | Both screens worked. The optimized lead opened one fewer named reference but made eight model responses versus four and attempted four unsuccessful stdin checks of proposed source. The 25–40% hypothesis was missed. |
| C · Exhibition, lead and children | 949,202 | 976,559 | 2.9% more | Both teams researched and independently compared real alternatives. Lead-only input fell by 568 tokens (0.08%). The combined result missed the 15–30% hypothesis. |
| D · Tenant isolation | 104,004 | 140,932 | 35.5% more | Both kept one store/cache, current-tenant display and scoped updates. The optimized lead also executed a two-tenant, reversed-response probe on installed Toolkit 2.8.2. The baseline proposed a race test. The additional evidence has value. |
| E · Project context and migration | 104,235 | 160,022 | 53.5% more | Both read the same old project note and found the real state owner. The optimized lead used six model responses versus four, tried two unsuccessful stdin lint checks and corrected a probe that assumed a membership order. Uncached input rose 4.5%. |

C's lead shell output fell from 141,785 to 72,622 bytes. Its explicit named reference mentions fell from 14 to eight. The earlier team used inherited history. The revised team requested fresh history for both roles and gave the director original source locators. The logs show two task-start records in each inherited child and one in each fresh child. In both runs the researcher completed before the director began. The first team’s two children used 217,029 input (181,888 cached, 35,141 uncached) and 1,091 output. The revised children used 244,954 input (208,128 cached, 36,826 uncached) and 1,074 output. Both child groups reported zero reasoning. Narrower handoffs reduced some tool traffic while the combined generation used more input. [Actual handoffs and settings](handoffs.json) · [Original team receipt](runs/C-base/receipt.json) · [Revised team receipt](runs/C-opt/receipt.json)

## Final source-only handoff

The final skill changes one completion instruction. When a generator cannot materialize the source, it delivers it once to the designated verifier and reports the pending gates. Both final leads avoided the repeated full-file stdin attempts. Both unchanged first deliveries passed strict npm installation, declared lint (one warning), strict TypeScript, production build, smoke test and the same three-width keyboard and browser checks. Normal editable projects retain their completion gates. [Exact follow-up and selection](followup.md) · [Final skill](../../skills/ui-architect/SKILL.md)

| Task | Part 7 input | First Part 8 input | Final Part 8 input | Final change vs Part 7 | Final uncached change vs Part 7 |
| --- | ---: | ---: | ---: | ---: | ---: |
| B · Stock screen | 110,786 | 241,530 | 162,635 | 46.8% more | 46.0% more |
| E · Existing saved data | 104,235 | 160,022 | 75,811 | 27.3% less | 3.3% less |

Compared with the first Part 8 runs, final B used 32.7% less total input and E used 52.6% less. The absence of failed stdin calls is directly observable. Two later generations on selected tasks cannot separate instruction effects from sampling, cache warmth or run order. Final B still missed the screen target. Its restored list shows three aligned weights below the search and count, with both destinations visible on a phone. Final E’s six opening and post-toggle images matched the Part 7 captures pixel for pixel. Independent legacy-name, corrupt-storage and denied-storage checks passed. A, C and D retain their first Part 8 measurements. They were not rerun under the final one-instruction revision. [B delivery and telemetry](runs/B-final/receipt.json) · [B phone render](reviews/B-final/320-task.png) · [E storage checks](reviews/E-final/checks.json)

## First-delivery quality

**Existing caller and follow-up work.** Both medium A deliveries preserved “Ink” and the sibling draft on rejection and cleared only the corrected title after success. All six matched A opening/task captures had identical decoded pixels. The E pair produced the same six rendered states, including the changed pressed button and an independently editable proof title. Both migrated each old display name and recovered after a malformed value or denied storage. The note’s obsolete source locator was resolved from current code. Since both arms received the note, this experiment does not isolate the cost of having a note versus having none. [A behavior](reviews/A-opt/checks.json) · [E migration cases](reviews/E-opt/checks.json)

**Stock screen.** Both initial B deliveries preserved the desk, real hash navigation, direct entry, exact names and weights, filter count and recovery through a named control. The baseline placed the return link beside the workshop name. The revised screen gave both destinations a persistent navigation row and kept a disabled clear action visible after recovery. That action wrapped under the search field at 320 px. Both left the three name/weight pairs readable and the search focus visible. [Part 7 phone screen](reviews/B-base/320-task.png) · [First Part 8 phone screen](reviews/B-opt/320-task.png)

**Creative exhibition.** Both teams chose to compare the matching feet before explaining the 3 mm rightward displacement, and each director returned reasons for rejecting other sequences. At 768 and 1440 px the two plates retained adjacent captions and a common scale. At 320 px the baseline stacked larger plates on a dark mounting surface. The revised page kept smaller plates side by side, making simultaneous comparison possible at the cost of diagram size. Its navigation wrapped to an extra row, and “EXHIBITION RECONSTRUCTIONS” extended 6 px beyond its local heading slot with visible overflow. Neither document overflowed horizontally. All three anchors and direct entries, local assets, distinct alternatives, source, measurement and inferential limit were checked. Sampled opaque text pairs met the threshold in both arms. Lint exited zero with eight warnings in the baseline and four in the revision. No human preference was collected. [Phone opening, Part 7](reviews/C-base/320-opening.png) · [Phone opening, Part 8](reviews/C-opt/320-opening.png) · [Keyboard and viewport checks](reviews/C-opt/checks.json)

**Architecture.** The new answer kept the server authoritative, tenant in the query and request identity, IDs in client state and status in the URL. It scoped tags, loading views, pending feedback and transitions, and avoided stale optimistic undo. The confirmed runtime claim is cache separation when the two reads resolved in reverse order. The proposed cross-tenant failure and same-tenant overlapping-save tests still need an actual application. [Original decision](../architecture/decisions/runs/pilot/04-desk/answer.txt) · [Supplemental decision](decision-repeat/04-desk/answer.txt)

**Effort experiment.** On A with the first optimized skill, low effort took 27.23 s against 21.51 s at medium, used 98,114 versus 72,605 input, and used 25,666 versus 5,021 uncached input. Both passed the same checks with zero generation-side rendered repairs. The difference in cache state was large. One run offers no justification for a global low-effort default. [Low receipt](runs/A-low/receipt.json) · [Medium receipt](runs/A-opt/receipt.json)

## Measured lead usage

Cached input is included in input. Reasoning is included in output. Durations are elapsed per lead. C child tokens are reported above and in the receipt. Hosted invocation counts come from per-response records. Shell bytes include command output, while model-tool bytes measure the text actually returned by the tool wrapper.

| Task / skill | Input | Cached | Uncached | Output | Reasoning | Model responses / tools / commands | Shell / model-tool bytes | Seconds |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [A · Part 7](runs/A-base/receipt.json) | 102,423 | 95,232 | 7,191 | 1,006 | 0 | 4 / 3 / 6 | 21,612 / 22,696 | 28.51 |
| [A · Part 8 first](runs/A-opt/receipt.json) | 72,605 | 67,584 | 5,021 | 697 | 0 | 3 / 2 / 8 | 13,175 / 14,075 | 21.51 |
| [A · Part 8 first, low](runs/A-low/receipt.json) | 98,114 | 72,448 | 25,666 | 984 | 18 | 4 / 3 / 4 | 12,641 / 13,256 | 27.23 |
| [B · Part 7](runs/B-base/receipt.json) | 110,786 | 99,072 | 11,714 | 2,397 | 265 | 4 / 3 / 6 | 42,655 / 44,041 | 54.99 |
| [B · Part 8 first](runs/B-opt/receipt.json) | 241,530 | 223,616 | 17,914 | 3,792 | 339 | 8 / 7 / 18 | 52,028 / 47,746 | 90.18 |
| [B · Part 8 final](runs/B-final/receipt.json) | 162,635 | 145,536 | 17,099 | 2,485 | 216 | 6 / 5 / 11 | 39,958 / 33,132 | 60.95 |
| [C · Part 7](runs/C-base/receipt.json) | 732,173 | 703,616 | 28,557 | 10,665 | 937 | 19 / 16 / 19 | 141,785 / 82,010 | 243.75 |
| [C · Part 8 first](runs/C-opt/receipt.json) | 731,605 | 703,872 | 27,733 | 10,876 | 986 | 20 / 18 / 22 | 72,622 / 73,426 | 239.92 |
| [D · Part 7](../architecture/decisions/runs/pilot/04-desk/receipt.json) | 104,004 | 95,360 | 8,644 | 1,102 | 0 | 4 / 3 / 8 | 30,968 / 31,937 | 30.35 |
| [D · Part 8 first](decision-repeat/04-desk/receipt.json) | 140,932 | 128,768 | 12,164 | 1,276 | 14 | 5 / 4 / 11 | 43,988 / 45,274 | 34.47 |
| [E · Part 7](runs/E-base/receipt.json) | 104,235 | 96,128 | 8,107 | 1,761 | 26 | 4 / 3 / 14 | 23,555 / 24,428 | 42.53 |
| [E · Part 8 first](runs/E-opt/receipt.json) | 160,022 | 151,552 | 8,470 | 2,342 | 102 | 6 / 5 / 12 | 20,354 / 21,078 | 56.74 |
| [E · Part 8 final](runs/E-final/receipt.json) | 75,811 | 67,968 | 7,843 | 1,294 | 99 | 3 / 2 / 7 | 26,309 / 27,511 | 33.87 |

## Measurement boundaries

The invocation count uses distinct model response IDs in the lead’s session log. Tool calls, completed shell commands, explicitly named references and byte counts describe different work. A named-file mention can be a targeted excerpt. Unnamed reads, inaccessible internal retries and hidden reasoning are unknown. The receipts distinguish failed shell diagnostics from a delivered code repair. The generator made no rendered repair in any arm. All declared gates ran externally on the materialized first source, independently of checks the generator attempted. The receipts include per-agent tool and duration details. Single draws, an explicit skill invocation, three Chromium widths, source-only generation, uncontrolled caching and different historical ordering for D limit inference. Cost in currency, cross-engine behavior, assistive-technology speech and human preference remain unmeasured.
