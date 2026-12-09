# Mantine · a themed form and overlay foundation

Start at the feature's local wrapper, nearest caller, root provider and CSS entry. Reuse an existing Mantine form for a settings change. For a new React surface, its styled fields, layout and overlays fit when a shared provider can own their appearance. A native field remains sufficient for a standalone input. Resolve each installed Mantine package from the active lock.

**Release gate.** In 9.9.0, `@mantine/core` requires `react` and `react-dom ^19.2.0` each and exactly `@mantine/hooks 9.9.0`. Hooks requires React `^19.2.0`. If used, `@mantine/form@9.9.0` requires React `^19.2.0`. Dates 9.9.0 requires matching core and hooks, React and DOM `^19.2.0` and `dayjs >=1.0.0`. These manifests mark no peers optional. Check the installed tree for additional integration packages before using their features. [Core manifest](https://registry.npmjs.org/@mantine%2fcore/9.9.0) · [Hooks](https://registry.npmjs.org/@mantine%2fhooks/9.9.0) · [Form](https://registry.npmjs.org/@mantine%2fform/9.9.0) · [Dates](https://registry.npmjs.org/@mantine%2fdates/9.9.0)

## Carry the product theme into parts

Place one `MantineProvider` at the app's established root. Import core CSS first, used extension CSS next and local overrides last. If import order is unreliable, use the layer stylesheet for each package and establish cascade order explicitly. Loading both normal and layered copies duplicates the base. Inspect global body, box sizing and focus rules when another reset exists. [Provider](https://mantine.dev/theming/mantine-provider/) · [Stylesheet order](https://mantine.dev/styles/mantine-styles/)

Map the contract's type, headings, spacing, radius and color scales through `createTheme`. Put supported scheme roles into `cssVariablesResolver` when a palette index alone cannot express foreground/surface pairs. Use `Component.extend` for repeated `defaultProps`, sizes or slot classes. Use supported `classNames`, `styles` or component CSS variables on the actual part. A local grid or content width belongs with the feature. Set readable action, error and focus colors for each supported scheme, including the portaled dialog. [Styles API](https://mantine.dev/styles/styles-api/) · [CSS variables](https://mantine.dev/styles/css-variables/) · [Color schemes](https://mantine.dev/theming/color-schemes/)

```tsx
import { Button, createTheme, MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";

const theme = createTheme({
  headings: { fontFamily: "Georgia, serif" },
  components: { Button: Button.extend({ defaultProps: { radius: "xs" } }) },
});
export function ReviewAction({ review }: { review: () => void }) {
  return <MantineProvider theme={theme}><Button onClick={review}>Review changes</Button></MantineProvider>;
}
```

This small root example shows where the override belongs. In an established app, extend its single provider. The [fixture theme](../../assets/fixtures/mantine/theme.ts) applies two treatments to the same component contracts.

## Preserve the interaction contract

- Put a persistent label, description and current error on `TextInput`. Use `value/onChange` for a caller-owned draft or `defaultValue` for an uncontrolled input. Native text handlers receive an event. Mantine `Select` has its own value callback. Read its type before reusing a text handler. Preserve the native ref for focus on rejection. For an existing `@mantine/form` form, retain its controlled/uncontrolled mode, validation owner, `getInputProps` and the form key when required for uncontrolled updates. The app owns persistence, pending state and correction. [Forms](https://mantine.dev/form/uncontrolled/) · [Select](https://mantine.dev/core/select/)
- Drive `Modal` or `Drawer` with `opened/onClose`. Supply a title, initial focus, keyboard dismissal and a surviving return target. Check the body portal's theme, scroll lock, stacking and narrow bounds. For anchored interactions inspect the actual `Menu` or `Popover` target, dropdown and portal options. Keep command effects in the feature. [Modal](https://mantine.dev/core/modal/) · [Popover](https://mantine.dev/core/popover/)
- Preserve HTML language/direction, logical spacing and the installed direction provider where needed. For date controls, load matching package styles and the requested Day.js locale, then set `DatesProvider` settings. The dates package uses timezone-free date or date-time strings. Keep the product’s stored date model explicit. For SSR, agree on the initial scheme, root attributes and `ColorSchemeScript`/provider defaults before hydration. Inspect first paint, mounted portal and keyboard behavior in the target renderer. [Dates provider](https://mantine.dev/dates/getting-started/) · [Direction](https://mantine.dev/styles/rtl/)

**Evidence.** The snippet type-checked with 9.9.0. The [client fixture](../../assets/fixtures/mantine/README.md) exercises fields, modal, scheme changes and focus in Chromium. Dates, SSR, RTL, drawers, menus and other browser engines have documentation-level coverage here.
