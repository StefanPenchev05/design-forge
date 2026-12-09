# Radix Primitives · parts and slots

Inspect the feature import, any shadcn or product wrapper, and the locked primitive. Some projects import a per-primitive package, others use named namespaces from `radix-ui`. Keep the resolved convention. The starter uses `import * as Dialog from "@radix-ui/react-dialog"` at **1.3.4**. Its required peers are `react` and `react-dom`, each `^16.8 || ^17.0 || ^18.0 || ^19.0 || ^19.0.0-rc`. Optional `@types/react` and `@types/react-dom` peers are each `*`. The same direct peer set is declared by `@radix-ui/react-dropdown-menu@2.2.4`. Resolve the actual package, its internal dependencies and the app's type versions separately. [Dialog manifest](https://registry.npmjs.org/@radix-ui%2freact-dialog/1.3.4) · [Dropdown Menu manifest](https://registry.npmjs.org/@radix-ui%2freact-dropdown-menu/2.2.4)

## Compose through the local wrapper

Use `Dialog.Root` around a `Trigger` and a `Portal` containing `Overlay` and `Content`. Give the content a `Title`, a useful `Description` where appropriate and a named close control. Modal behavior supplies containment and Escape dismissal. Let the primitive restore focus on ordinary closure. The booking board opens from a row action and supplies its own surviving focus target after a mutation. [Dialog anatomy and keyboard behavior](https://www.radix-ui.com/primitives/docs/components/dialog) · [Booking implementation](../../assets/starter/src/BookingDetails.tsx)

For example, the following fragment fits inside the starter's `Dialog.Content` using its imported local `Button`. The close action stays one focusable button.

```tsx
<Dialog.Close asChild>
  <Button variant="outline">Done</Button>
</Dialog.Close>
```

`asChild` delegates the part's props and ref to its single child. Forward the complete HTML props and ref to the intended node. React 19 can pass ref as a prop, as the [starter button](../../assets/starter/src/ui/Button.tsx) does through its prop spread. React 18 function components need an appropriate `forwardRef` leaf. Keep handlers when composing product events and check cancellation semantics before calling `preventDefault()`. Replacing a button with an unfocusable element loses keyboard behavior. [Composition](https://www.radix-ui.com/primitives/docs/guides/composition)

Use `defaultOpen` for an initial local value or `open/onOpenChange` for caller-owned state. A close request must reach the controlled owner. For an opener that can disappear, keep a ref in the list owner. At `Content.onCloseAutoFocus`, override the default only when supplying a valid replacement, then focus the surviving row, search field or other documented return point. Test Escape without mutation and completion with the trigger removed. Preserve other wrapper callers' normal behavior.

For commands, Dropdown Menu composes `Root`, `Trigger`, `Portal`, `Content` and `Item`. Use the item's `onSelect` for the action and check arrows, typeahead, Escape and focus restoration. Use a value control for a persisted choice. Use a native button for a single action. [Dropdown Menu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu)

Use the local tokens, geometry and motion from the design contract. Match selectors to the part, for example `[data-state="open"]` on dialog content. The body portal may sit outside a theme applied only to the app root. Check its container, foreground, stacking and internal scrolling. Keep browser globals and client interaction in the app's established boundary. For SSR, keep initial state and IDs stable through hydration and test the version of React actually deployed. [Server rendering](https://www.radix-ui.com/primitives/docs/guides/server-side-rendering)

**Evidence.** The starter's prior Chromium run exercised its specific booking dialog, including containment, Escape and return to search after check-in removed a row. Its [assertions](../../assets/starter/tests/arrivals.spec.ts) and local wrapper supply the example above. Menu behavior is documented. Other Radix parts, shadcn wrappers and server hydration have no browser result from this fixture.
