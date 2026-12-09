# Material UI · theme and slot contracts

Use an existing Material UI foundation for shared fields, dialogs, menus and feedback. Trace local wrappers, `@mui/material` imports, the theme, cache provider, actual styling engine and the active lock. Material UI core can express product-specific type, shape and density. A request involving advanced grid, chart or picker behavior needs a separate capability decision. Check the specific MUI X feature and edition only if the workflow needs it.

**Release gate.** Material 9.6.0 requires React and React DOM each `^17.0.0 || ^18.0.0 || ^19.0.0`. Optional peers are `@types/react` at the same range, `@emotion/react ^11.5.0`, `@emotion/styled ^11.3.0` and `@mui/material-pigment-css ^9.6.0`. The default Emotion path needs both Emotion packages at runtime. The check used 11.14.0 and 11.14.1 respectively with React and DOM 19.3.1. Emotion React requires React >=16.8.0. Emotion Styled additionally requires Emotion React ^11.0.0-rc.0. Verify the app's actual engine aliases, transitive peers and the release's React-version-specific `react-is` guidance for older React apps. [Manifest](https://registry.npmjs.org/@mui%2fmaterial/9.6.0) · [Installation](https://mui.com/material-ui/getting-started/installation/)

## Give the controls a product identity

```tsx
import { Button, TextField } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette: { primary: { main: "#81321f" }, background: { default: "#f2efe6", paper: "#fffdf6" } },
  typography: { h1: { fontFamily: "Georgia, serif" } }, spacing: 6, shape: { borderRadius: 2 },
  components: { MuiButton: { defaultProps: { disableElevation: true },
    styleOverrides: { root: { variants: [{ props: { variant: "contained" }, style: { textTransform: "none" } }] } } } },
});
export function ProofField({ review }: { review: () => void }) {
  return <ThemeProvider theme={theme}>
    <TextField label="Proof name" slotProps={{ htmlInput: { maxLength: 80 } }} />
    <Button variant="contained" onClick={review}>Review proof</Button>
  </ThemeProvider>;
}
```

Extend the existing theme. Map text, paper, surface, action and semantic statuses into the palette or supported color schemes. Set type scale, spacing units, breakpoints, shape, elevation, transitions and visible focus from the contract. Apply repeated defaults and overrides under the component key. For a new named variant or palette key, extend its TypeScript types as required. Keep responsive `sx` or breakpoint rules for local layout. Use documented slot names and state classes. On this field `htmlInput` targets the DOM input while `input` targets the MUI component. [Themed components](https://mui.com/material-ui/customization/theme-components/) · [Text fields](https://mui.com/material-ui/react-text-field/)

## Integrate behaviors and styles

- Keep the existing `CssBaseline` or scoped baseline policy. Inspect Emotion insertion order, cache and cascade layers before adding global rules. For SSR use the framework's matching cache/streaming adapter, or extract critical CSS from a fresh cache per request and rehydrate with consistent insertion configuration. Resolve initial color scheme using the target renderer's scheme-init mechanism and check for a flash. [Server rendering](https://mui.com/material-ui/guides/server-rendering/) · [CSS integration](https://mui.com/material-ui/integrations/interoperability/)
- A text draft uses `value/onChange` or `defaultValue`. Use a stable ID, label, `error` and meaningful `helperText`; the app decides when to validate, submit, retain a draft and announce a result. A `Dialog` receives `open/onClose`, an associated title and applicable description. Route dismissal reasons through the owner. A `Menu` needs a surviving anchor and meaningful selection/command behavior. Preserve ordinary trap and return focus. Check portal bounds and stacking, and a fallback if the opener vanishes. Use an Alert or Snackbar appropriate to the message's lifetime and urgency. [Dialog](https://mui.com/material-ui/react-dialog/) · [Menu](https://mui.com/material-ui/react-menu/)
- Use supported locale data with the theme and translate product strings separately. RTL needs actual DOM direction, theme direction and a matching engine transformation where applicable. A portal outside a scoped RTL ancestor needs its own direction or a global root setting. [RTL](https://mui.com/material-ui/customization/right-to-left/)

**Evidence.** The snippet was checked against installed 9.6.0 types with the default Emotion engine. Browser appearance, hydration, localized overlays and MUI X features remain unverified.
