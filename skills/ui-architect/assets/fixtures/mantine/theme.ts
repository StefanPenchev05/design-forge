import { Button, createTheme, Modal, TextInput, type CSSVariablesResolver } from "@mantine/core";

export type Appearance = "paper" | "night";

const paper = {
  "--press-canvas": "#f2efe6", "--press-surface": "#fffdf6", "--press-ink": "#292722",
  "--press-muted": "#59564d", "--press-rule": "#827d6e", "--press-action": "#81321f",
  "--press-on-action": "#fffaf0", "--press-hover": "#692517", "--press-focus": "#165f83",
  "--press-error": "#9b2634", "--press-success": "#285d46",
};
const night = {
  "--press-canvas": "#182727", "--press-surface": "#233535", "--press-ink": "#f6f3df",
  "--press-muted": "#c0cec3", "--press-rule": "#87998b", "--press-action": "#f2c774",
  "--press-on-action": "#25271c", "--press-hover": "#ffda8f", "--press-focus": "#93dbff",
  "--press-error": "#ffadb5", "--press-success": "#a7e4ba",
};

export const variables: CSSVariablesResolver = () => ({
  variables: {
    "--mantine-color-body": "var(--press-canvas)", "--mantine-color-text": "var(--press-ink)",
    "--mantine-color-error": "var(--press-error)", "--mantine-color-dimmed": "var(--press-muted)",
  },
  light: paper, dark: night,
});

export function pressTheme(appearance: Appearance) {
  return createTheme({
    respectReducedMotion: true,
    fontFamily: "system-ui, sans-serif",
    headings: { fontFamily: appearance === "paper" ? "Georgia, serif" : "system-ui, sans-serif" },
    defaultRadius: appearance === "paper" ? "0.15rem" : "0.65rem",
    components: {
      Button: Button.extend({
        classNames: { root: "press-action" },
        vars: (_theme, props) => ({
          root: props.variant === undefined || props.variant === "filled" ? {
            "--button-bg": "var(--press-action)", "--button-color": "var(--press-on-action)",
            "--button-hover": "var(--press-hover)", "--button-hover-color": "var(--press-on-action)",
          } : {},
        }),
      }),
      TextInput: TextInput.extend({ classNames: { input: "press-input" } }),
      Modal: Modal.extend({ classNames: { content: "press-dialog", header: "press-dialog-head" } }),
    },
  });
}
