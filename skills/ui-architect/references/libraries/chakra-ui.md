# Chakra UI · match the provider, recipe and compound parts to the major

Follow the local field or dialog into its imports, provider snippet, color-mode setup, theme and active lock. Chakra fits a React product with repeated semantic roles, flexible layouts and composable interactive parts. Reuse its local recipes and wrappers for ordinary changes.

**Release gate.** `@chakra-ui/react@3.38.0` requires React and DOM each `>=18` and `@emotion/react >=11`. No peer is marked optional. The isolated check used React and DOM 19.3.1 and Emotion React 11.14.0. The v3 installation guide specifies Node 20.x or later for setup. Check tooling separately from the package peer ranges. In contrast, the 2.10.9 manifest also requires `@emotion/styled >=11` and `framer-motion >=4.0.0` with the same React/DOM and Emotion React ranges. Check the actual release in the app. [v3 metadata](https://registry.npmjs.org/@chakra-ui%2freact/3.38.0) · [v2 metadata](https://registry.npmjs.org/@chakra-ui%2freact/2.10.9) · [Installation](https://chakra-ui.com/docs/get-started/installation)

## Translate the contract in v3

```tsx
import { ChakraProvider, Field, Input, createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const system = createSystem(defaultConfig, defineConfig({
  theme: { semanticTokens: { colors: {
    sheet: { value: { base: "#fffdf6", _dark: "#233535" } },
  } } },
}));
export function PressName({ invalid }: { invalid: boolean }) {
  return <ChakraProvider value={system}>
    <Field.Root invalid={invalid} bg="sheet" p={{ base: "3", md: "5" }}>
      <Field.Label>Press name</Field.Label><Input name="press" />
      <Field.ErrorText>Enter a press name.</Field.ErrorText>
    </Field.Root>
  </ChakraProvider>;
}
```

Define primitive tokens and conditional semantic tokens in the existing system. Map foreground/surface, accent/contrast, status, focus, type, spacing, radii, shadows and motion. Define shared single-part recipes or multi-part slot recipes in the theme, using the installed recipe keys and slots. Use the project's type generation for new typed keys. Keep responsive layout props local to the caller. Inspect Chakra's cascade layers, preflight/global CSS and Emotion insertion alongside other resets. Follow the established color-mode class/provider, commonly next-themes with v3 snippets. Coordinate SSR initial mode and client-only color-dependent content. [Theming](https://chakra-ui.com/docs/theming/overview) · [Semantic tokens](https://chakra-ui.com/docs/theming/semantic-tokens) · [Slot recipes](https://chakra-ui.com/docs/theming/slot-recipes)

## Respect the installed interaction API

- v3 `Field.Root`, `Field.Label`, `Input`, `Field.HelperText` and `Field.ErrorText` compose the field. Own the native input through `value/onChange` or use `defaultValue`. The app supplies translated messages, invalid state and submit/retry behavior. Set locale at the supported `LocaleProvider` and HTML language and direction for the document and portal. [Fields](https://chakra-ui.com/docs/components/field) · [Locale provider](https://chakra-ui.com/docs/components/locale-provider)
- v3 `Dialog.Root` takes `open/onOpenChange` with `details.open`, or `defaultOpen`. Use a trigger and a `Portal` around backdrop, positioner and named content. Supply a supported initial/final focus target as needed. For a menu compose its trigger, positioner, content and value-bearing items. For a disclosure use `Collapsible.Root`, trigger and content. Preserve refs/handlers in composed controls. Check keyboard, focus-visible styling, scoped theme, stacking and mounted behavior in SSR/client boundaries. [Dialog](https://chakra-ui.com/docs/components/dialog) · [Menu](https://chakra-ui.com/docs/components/menu)
- A v2 app using `extendTheme`, `ChakraProvider theme`, `FormControl isInvalid` and `Modal isOpen/onClose` should extend that established surface. A renamed prop alone cannot migrate the provider, styling runtime and compound anatomy. Trace the local wrapper and another caller before changing the contract. [Migration guide](https://chakra-ui.com/docs/get-started/migration)

**Evidence.** The v3 snippet type-checked against the isolated installation. v2 differences were checked against its manifest and migration documentation. Browser focus, provider hydration, responsive styling and color-mode switching need runtime verification in the receiving project.
