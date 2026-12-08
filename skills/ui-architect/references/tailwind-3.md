# Tailwind 3 in an existing project

Read the resolved major in the active lockfile, the JS/TS config, content globs, PostCSS setup, global CSS and dark-mode strategy. Extend the existing theme. Keep its file format, prefix and class scanning paths. For an app with an existing class-based dark theme, the CSS can look like this. A light-only app uses the root definitions alone.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { --surface: 0 0% 100%; --surface-foreground: 220 18% 14%; }
.dark { --surface: 220 18% 14%; --surface-foreground: 0 0% 98%; }
```

```js
// Inside theme.extend.colors, for space-separated HSL channel variables:
surface: {
  DEFAULT: "hsl(var(--surface) / <alpha-value>)",
  foreground: "hsl(var(--surface-foreground) / <alpha-value>)",
}
```

Use `bg-surface text-surface-foreground`. For channels without opacity modifiers, `hsl(var(--surface))` also resolves. A variable whose value already includes `hsl(...)`, `oklch(...)` or a hex color uses `var(--surface)` directly. Wrapping a complete color in a second color function makes the result invalid. Reuse the project's opacity convention when using complete values.

Keep utility names statically discoverable. Add needed roles and inspect their computed colors on a real element in every theme the application supports. Follow the existing Tailwind 3 build pipeline.
