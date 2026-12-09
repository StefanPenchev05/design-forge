# HeroUI · gate the styling toolchain before using v3 parts

Trace the feature's local wrapper, actual imports, workspace-resolved package versions, CSS entry and Tailwind compiler. HeroUI fits a compatible React application that wants styled fields, selections and overlays with coordinated focus and state parts. For a simple visual change, first check whether the existing component and its theme already meet the brief.

**Release gate.** `@heroui/react@3.2.9` declares six required peers and none optional. React and React DOM must each be `>=19.0.0`, Tailwind CSS `>=4.0.0`, `react-aria ^3.54.0`, `react-aria-components ^1.23.0` and `@internationalized/date ^3.12.4`. Its styles dependency is exactly `@heroui/styles 3.2.9`, which also peers on Tailwind CSS `>=4.0.0`. Verify every range and the framework's Tailwind 4 integration, including the build plugin if used. Another 3.x release can have different peers. In particular 3.0.0 declared only the React, DOM and Tailwind ranges above. A React 18/Tailwind 3 freeze rules out both releases. Keep the existing foundation when the requested capability fits it. [3.2.9 manifest](https://registry.npmjs.org/@heroui%2freact/3.2.9) · [Styles manifest](https://registry.npmjs.org/@heroui%2fstyles/3.2.9) · [3.0.0 manifest](https://registry.npmjs.org/@heroui%2freact/3.0.0)

## Set up the selected major

v3 uses Tailwind 4 CSS and styled compound components. In the project's Tailwind-processed global stylesheet, import `tailwindcss`, then `@heroui/styles`, then place product overrides in the intended layer/scope. Ensure the bundler resolves the CSS entry and compiles it. Avoid duplicating preflight or mixing v2 plugin/content-scan recipes into v3. Core v3 components can render without a global HeroUIProvider. Preserve app-specific router, locale or color-mode providers the project actually uses. A v2 installation may depend on HeroUIProvider, its Tailwind plugin, its major's motion packages and older flatter component props. Follow that release's documentation for a scoped change. [Quick start](https://heroui.com/en/docs/react/getting-started/quick-start) · [Migration](https://heroui.com/en/docs/react/migration)

Map semantic roles to supported CSS variables such as `--background`, `--foreground`, `--surface`, `--accent`, `--accent-foreground`, `--focus` and `--danger`. Set type, radius, border, shadow and motion at the matching theme or shared component class. Apply the supported class/data-theme to a scope that includes portals, keeping server and client initial attributes consistent. Scope repeated part styles to published classes/slots and check actual state attributes, e.g. `data-focus-visible` on a select trigger and `data-invalid` on its root. Keep geometry local when it belongs to a single screen. [Theming](https://heroui.com/en/docs/react/getting-started/theming) · [Select states](https://heroui.com/en/docs/react/components/select)

```tsx
import { FieldError, Input, Label, TextField } from "@heroui/react";

export function StationCode({ value, change, error }: {
  value: string; change: (value: string) => void; error?: string;
}) {
  return <TextField name="station" value={value} onChange={change} isInvalid={Boolean(error)}>
    <Label>Station code</Label><Input /><FieldError>{error}</FieldError>
  </TextField>;
}
```

Use a default value when the field owns its draft. The caller supplies validation, correction, server messages and pending state. For a select compose `Select.Trigger`, `Select.Value`, `Select.Popover` and a listbox with stable item IDs. Check the installed value/change contract, keyboard highlight versus commit, accessible name and focus return. Use a button's documented press handler for product actions. For modal review, compose trigger, backdrop, container and dialog with a heading and dismissal action. Inspect portal placement, keyboard confinement and restoration. Keep durable status or actionable recovery available beyond a transient toast. Translate labels and configure locale/direction across the portal. Use the app's client boundary for interactive parts and test hydration and first-paint theme. [Text field](https://heroui.com/en/docs/react/components/text-field) · [Modal](https://heroui.com/en/docs/react/components/modal)

**Evidence.** The v3 field snippet type-checked in a separate React 19.3.1/Tailwind 4.3.5 consumer with all six peers. Stylesheet and part declarations were inspected. Tailwind output, browser interactions, SSR and a v2 migration remain unverified.
