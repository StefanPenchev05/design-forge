import { BellRing, Moon, Sun } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "./ui/Button";

export function Shell({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);
  // Set the theme on the document so portaled content inherits the same tokens.
  function toggleTheme() {
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    setDark(!dark);
  }
  return (
    <>
      <a className="skip" href="#main">
        Skip to arrival board
      </a>
      <header className="border-b border-border bg-card">
        <div className="frame flex min-h-17 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="brand-mark">
              <BellRing size={21} aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">Alder House</span>
            <span className="workspace-label border-l border-border pl-3 text-sm text-muted-foreground">
              Front desk
            </span>
          </div>
          <Button
            variant="icon"
            onClick={toggleTheme}
            aria-label={dark ? "Use light theme" : "Use dark theme"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="frame py-8 sm:py-12">
        {children}
      </main>
      <footer className="frame pb-7 text-xs text-muted-foreground">
        Local demo · Changes reset on refresh.
      </footer>
    </>
  );
}
