# Tailwind 4 in an existing project

Inspect the lockfile, CSS entry point, theme selector and current plugin. Vite projects may use `@tailwindcss/vite`; other projects may already use the PostCSS integration. Preserve the working integration. Register CSS-first utility roles in the entry point.

```css
@import "tailwindcss";

:root { --surface: oklch(0.99 0.004 90); --surface-foreground: oklch(0.23 0.01 90); }
.dark { --surface: oklch(0.23 0.01 90); --surface-foreground: oklch(0.96 0.004 90); }

@theme inline {
  --color-surface: var(--surface);
  --color-surface-foreground: var(--surface-foreground);
}
```

Now `bg-surface text-surface-foreground` resolves the semantic variables where the element is rendered. The selector for a manual theme toggle must cover portals as well as the app root. Align any `dark:` utilities with that selector, for example `@custom-variant dark (&:where(.dark, .dark *));`.

Version and representation are independent. If the existing variable stores raw HSL channels, map it with `hsl(var(--surface))`. With a complete color, use `var(--surface)`. Check actual computed backgrounds and text after toggling the theme. The [starter theme](../assets/starter/src/styles.css) uses complete values.
