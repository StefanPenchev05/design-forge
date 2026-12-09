# Base UI · render composition

Use Base UI when the product needs a behavior primitive with locally styled parts, such as a menu, dialog, popover or custom select. Prefer an existing local control when it already satisfies the job. Inspect imports in the wrapper and resolve the exact subpath. The example uses `@base-ui/react/dialog` from **1.9.0**. Its package declares required peers `react` and `react-dom` at `^17 || ^18 || ^19`. Optional peers are `@types/react` at the same range, `date-fns ^4.0.0` and `@date-fns/tz ^1.2.0`. Check the features that need each optional peer and the resolved dependency tree. [Release metadata](https://registry.npmjs.org/@base-ui%2freact/1.9.0) · [Quick start](https://base-ui.com/react/overview/quick-start)

## Compose a controlled dialog

```tsx
import { Dialog } from "@base-ui/react/dialog";
import { useState, type ComponentPropsWithRef } from "react";

function Action(props: ComponentPropsWithRef<"button">) {
  return <button type="button" {...props} />;
}

export function PickupDetails() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger render={<Action />}>Pickup details</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="scrim" />
        <Dialog.Popup className="panel">
          <Dialog.Title>Pickup details</Dialog.Title>
          <Dialog.Description>Collect prints at the bindery counter.</Dialog.Description>
          <Dialog.Close render={<Action />}>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

Here the React 19 leaf passes its ref, handlers and supplied HTML props to one native button. Use the project's ref-forwarding convention on earlier React versions. The element form of `render` merges part and element refs and handlers. A render function must apply the provided props itself. Preserve the primitive's own keyboard and press handlers when adding analytics or application events. Inspect the release's event contract before intentionally suppressing library handling. A nested button or a leaf that discards its ref breaks the trigger contract. [Composition](https://base-ui.com/react/handbook/composition)

Use `defaultOpen` for an uncontrolled initial state. For a controlled root, its owner must apply `onOpenChange(next, details)`. The primitive manages modal focus and dismissal. The app owns the accessible title, product action, validation and destination after the action. `Dialog.Popup` accepts `initialFocus` and `finalFocus` when the default destination is unsuitable. If the trigger disappears, point final focus at a surviving control. [Dialog](https://base-ui.com/react/components/dialog)

## Choose the parts for the job

| Job | Anatomy and checks in 1.9.0 |
| --- | --- |
| Commands | Compose `Menu.Root`, `Trigger`, `Portal`, `Positioner`, `Popup` and `Item`. Keep command effects in the caller. Verify arrows, activation, dismissal and focus return. [Menu](https://base-ui.com/react/components/menu) |
| Anchored supplementary content | Put `Popover.Popup` in `Popover.Positioner` inside the portal. Check placement and collisions near the viewport edge. Use a dialog for a distinct modal task. [Popover](https://base-ui.com/react/components/popover) |
| Value selection | Compose `Select.Trigger` and `Value`, then portaled `Positioner`, `Popup`, `List` and items with `ItemText`. Use `value/onValueChange` or `defaultValue`. Distinguish highlighted items from the committed value. [Select](https://base-ui.com/react/components/select) |

Map the popup and backdrop classes to semantic surfaces, foregrounds, focus and elevation. Inspect state attributes per part. For this dialog the trigger exposes `data-popup-open` and the popup exposes `data-open` and `data-closed`. Choose a portal container in the correct theme and stacking context, accounting for sibling overlays and clipping. Keep the initial open state identical during server rendering and hydration. Resolve DOM containers on the client and exercise a real hydrated interaction when SSR is supported. [Styling](https://base-ui.com/react/handbook/styling)

**Evidence.** The dialog example was type-checked with React 19.3.1 and Base UI 1.9.0. Server rendering produced one named button with a collapsed dialog trigger. The named menu, popover and select parts were checked against the package exports and official documentation. Browser focus, positioning and hydration in a Base UI application remain unverified.
