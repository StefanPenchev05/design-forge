# React Aria Components · named parts, collections and dates

Use this layer for custom controls that need coordinated keyboard, focus, selection or internationalized date behavior. An ordinary fixed choice can use a labeled native select. Trace imports to distinguish the component package from lower-level hooks, React Spectrum, or a local shadcn wrapper. Read the actual public declarations before passing props through a wrapper.

## Detect and check the release

The [print pickup fixture](../../assets/fixtures/react-aria/) pins `react-aria-components@1.23.0`. Required peers `react` and `react-dom` each declare `^16.8.0 || ^17.0.0-rc.1 || ^18.0.0 || ^19.0.0-rc.1`. Its optional `@types/react` peer declares `^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0`. The app imports date constructors directly from its pinned `@internationalized/date@3.12.4`, which declares no peers. Inspect the active lock for compatible, deduplicated date types and all dependencies' peers. Keep server and client locale, calendar and initial values consistent. Explicitly supply the same locale to server rendering and hydration. Check the ID/provider requirements for the actual React major. [Package metadata](https://registry.npmjs.org/react-aria-components/1.23.0) · [SSRProvider](https://react-aria.adobe.com/SSRProvider)

## Fields, collections and overlays

- **A labeled field.** Compose `TextField`, `Label`, `Input`, `Text slot="description"` and `FieldError`. Give the root its controlled `value/onChange` or an initial `defaultValue`. The text change callback receives the value. Preserve the native input ref for caller focus, and pass input attributes to the part that consumes them. Application validation decides when `isInvalid` is true. Keep error IDs and associations under one owner. The [fixture wrapper and its two callers](../../assets/fixtures/react-aria/pickup.tsx) exercise separate hints, length constraints and form values. [TextField](https://react-aria.adobe.com/TextField)
- **A collection.** A 1.23.0 `Select` composes a `Label`, trigger `Button` with `SelectValue`, and a `Popover` with a `ListBox`. Give each `ListBoxItem` a stable domain `id`; when content is complex, supply a meaningful `textValue` for text navigation. The select uses `value/onChange` or `defaultValue`. Single selection uses one item ID and multiple selection uses an array. A standalone listbox has its own selection contract. Inspect each installed component's types before reusing a selection recipe. Keep the saved ID distinct from the label, visual highlight and React reconciliation key. [Select](https://react-aria.adobe.com/Select) · [Collections](https://react-aria.adobe.com/collections)
- **An overlay.** Let the triggering component coordinate opening, keyboard movement, dismissal and focus return. Use `onPress` on a React Aria button for a product action. For an explicit modal task, compose `DialogTrigger`, a button, `Modal` and a named `Dialog`. Inspect the mounted portal's theme scope, stacking and trigger alignment. A disappearing opener needs a surviving product-defined destination. Test Tab, arrows where relevant, Escape, commit and return in the real caller. [Popover](https://react-aria.adobe.com/Popover) · [Modal](https://react-aria.adobe.com/Modal)

Style local classes or render props against actual part state such as `data-focused`, `data-focus-visible`, `data-invalid` or `data-selected`. Check which part exposes each state. Give selection and keyboard focus distinguishable treatments. Keep control geometry, text, validation rules, status feedback and update timing in the product.

## Localized date entry

```tsx
import { useState } from "react";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { DateField, DateInput, DateSegment, Label } from "react-aria-components";

export function PickupDay() {
  const [day, setDay] = useState<CalendarDate | null>(parseDate("2026-12-10"));
  return (
    <DateField value={day} onChange={setDay}>
      <Label>Pickup date</Label>
      <DateInput>{(segment) => <DateSegment segment={segment} />}</DateInput>
    </DateField>
  );
}
```

Supply `I18nProvider` at the intended locale boundary, as in the fixture. The library produces the editable segments, localized order and keyboard model. Keep the labels translated by the product, set the corresponding HTML language and direction, and use logical spacing. Use `useLocale` where a custom wrapper needs direction. A locale can request a particular display calendar. Validate the returned value's calendar against the booking domain before serialization. A range additionally needs explicit blocked-date and endpoint rules. [DateField](https://react-aria.adobe.com/DateField) · [I18nProvider](https://react-aria.adobe.com/I18nProvider) · [Locale and direction](https://react-aria.adobe.com/useLocale) · [DateRangePicker](https://react-aria.adobe.com/DateRangePicker)

Choose `CalendarDate` for a civil day, `CalendarDateTime` for a local wall-clock date and time without an assigned zone, or `ZonedDateTime` when the zone identifies the intended time. Decide how to resolve daylight-saving transitions before storing an appointment. Converting a date-only value through a JavaScript timestamp can move the booked day. Preserve the user's calendar and zone semantics across a round trip, including an alternate locale, RTL layout or non-Gregorian calendar when required. [Date values](https://react-aria.adobe.com/DatePicker) · [CalendarDate](https://react-aria.adobe.com/internationalized/date/CalendarDate)

For just a wall-clock time, compose a labeled `TimeField` with `DateInput` and `DateSegment` and use a `Time` value. Let locale determine the displayed segments and day period unless the product requires a particular hour cycle. A stored appointment also needs a date and a zone decision. [TimeField](https://react-aria.adobe.com/TimeField)

**Partial edits.** In 1.23.0, clearing a single segment can leave the parent's last committed date intact. A custom submit handler must check the visible draft before saving. The fixture derives its submitted value from the field's public render state, rejects editable placeholder segments, focuses the date and preserves the other fields. Exercise clearing, correcting and resubmitting alongside the happy path.

**Evidence.** In the pinned en-GB client fixture, two `TextField` callers, a single-select popover and a segmented civil-date field compiled and ran in Chromium. The [browser checks](../../assets/fixtures/react-aria/pickup.spec.ts) cover actual labels and descriptions, the input ref, keyboard dismissal, commit and focus return, date editing and responsive bounds. Screen-reader speech, SSR hydration, date-picker overlays, alternate calendars, RTL and other browser engines remain unverified.
