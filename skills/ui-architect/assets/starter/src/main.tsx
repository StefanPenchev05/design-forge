import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter/wght.css";
import "./styles.css";
import { App } from "./App";

document.documentElement.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";
const root = document.getElementById("root");
if (root) {
  const app = createRoot(root);
  if (/^\/examples(?:\/|$)/.test(location.pathname)) {
    const { Preview, previewTitle } = await import("./examples/Preview");
    document.title = previewTitle;
    app.render(<Preview />);
  } else {
    app.render(<App />);
  }
}
