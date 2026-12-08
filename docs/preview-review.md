# Rendered review of the bundled examples

The production preview was inspected in Chromium 159.0.8154.6 at 320, 510, 721, 768 and 1440 CSS pixels, including 721 × 360 for short-height scrolling. Additional 390px views covered pending, rejected and completed submissions, field reset and a missing article image. The booking board was also exercised in dark mode. The following judgments concern the curated examples. The [independent v2 trials](../evals/v2/findings.md) evaluate separate generated apps.

![Desktop production renders of the arrival board, listening-journal sign-in and river field note.](preview.webp)

## Interaction and focus

The seven booking tests verified polite, atomic summaries for matches, equal-count searches, no matches, status changes, clearing and check-in. Typing leaves focus in search, choosing a status leaves focus on the select, and clearing restores focus to search. Escape returns focus to the dialog opener. If check-in removes the row from a filtered view, focus returns to search and one message gives both the result count and confirmation.

Five additional tests exercised sign-in rejection and retry, password visibility, pending and completed recovery, section navigation, article image failure, shared field validation/saving/clearing, and overflow and reachability around the 720px layout change. A clean copy of the complete skill installed dependencies from its own lockfile and passed lint, type checking, production build and all 12 Chromium tests. [Browser assertions](../skills/ui-architect/assets/starter/tests/)

## Measured text contrast

Playwright read the computed foreground and ancestor backgrounds for representative labels, copy and controls. The check composited the colors in an sRGB canvas, linearized each channel and computed WCAG relative luminance and the ratio `(Llighter + 0.05) / (Ldarker + 0.05)`. Results were compared before rounding to 4.5:1 for normal text or 3:1 for qualifying large text. The record illustration was checked separately against its underlying gradient colors. [Contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

| Measured text and surface | Foreground / background | Ratio |
| --- | --- | --- |
| Booking summary label, light | `#56645e` / `#e8efe8` | 5.31:1 |
| Booking summary label, dark | `#b7c4b8` / `#2f4236` | 5.94:1 |
| Sign-in introduction | `#595667` / `#fcfbf8` | 6.88:1 |
| Invalid field message | `#9c2c32` / `#fcfbf8` | 7.20:1 |
| Recovery submit button | `#ffffff` / `#443968` | 10.34:1 |
| Reading deck | `#505b4e` / `#faf8f1` | 6.70:1 |
| Specimen hint and index descriptions | `#585853` / `#f9f8f4` | 6.73:1 |

On the 1440px recovery screen, the large cream cover title crossed the vinyl center label. Its original 1.91:1 ratio failed the large-text target. Darkening the label to `#99653e` gave 4.53:1 against `#fff5e3`; the groove, groove edge and sleeve colors all exceeded that value. The repaired screen was rendered and viewed again. Contrast verification is complete for the sampled pairs. Additional pairs, states and a full accessibility audit remain unreviewed.

## Composition and visible defects

| Screen and assessment | First impression, grouping and fit | Most consequential visible finding |
| --- | --- | --- |
| Arrival board · acceptable | At 1440px the title and three totals establish the day's workload, followed by a comparable guest list. Status stays with each guest on a 320px screen. Room details remain available in the dialog. | No consequential defect observed in the reviewed queue and dialog layouts. The compact view gives up simultaneous room comparison to keep the guest and status legible. |
| Spool sign-in · acceptable after repair | On desktop the indigo record sleeve identifies the journal; the heading and single full-width action organize the quieter form panel. On a phone the identity condenses to a band above the fields. | At 320px the wordmark broke mid-word. Adjusted padding, wrapping and type on the identity band, then checked wordmark line count and overlap at eight widths from 320 to 720px. At 721 × 360 the form scrolls and its action is reachable. |
| Spool recovery · acceptable after repair | At 390px the recovery heading leads to one field and one action. A separate local-demo note explains delivery; after submission the focused heading and return link replace the form. | At 1440px the cover title crossed the pale center label. The corrected ratio and recheck are recorded above. |
| Common Ground article · acceptable after repair | The long serif headline and floodplain image introduce the observation together at 1440px. Below the lead, section links sit beside a 64ch prose column. At 320px the title, deck, photograph and source follow in reading order. | At 320px the masthead name and link competed for one line. The navigation now moves below the intact name when space runs out. At 390px a failed image retained its explanation and credited link. |
| Field and action states · acceptable | The title and short exercise lead to one labeled field. Help stays with the input and the action row wraps. The saved message appears directly beneath it at 510px. | An earlier disabled example gave no route to enable it. Clearing a saved title now has a real precondition and restores focus to the field. The reset state was rechecked at 390px. |
| Example index · acceptable | At 320px and 1440px the heading leads directly to four linked names. Dividers and a short task description distinguish destinations without extra controls. | No consequential issue observed. The longest descriptions wrap while the navigation arrows stay aligned. |

These observations reflect the tested browser, fonts and fixtures. Screen-reader speech, full cross-browser coverage and human aesthetic preference remain unverified.
