import { ArrowUpRight } from "lucide-react";
import { Account } from "./Account";
import { Article } from "./Article";
import { Components } from "./Components";
import "./preview.css";

const examples = [
  {
    href: "/",
    name: "Alder House",
    description: "Find an arrival, inspect a booking and check in a guest.",
  },
  {
    href: "/examples/account",
    name: "Spool",
    description: "Sign in to a local listening journal or recover access.",
  },
  {
    href: "/examples/field-note",
    name: "Common Ground",
    description: "Read a satellite image of the Mississippi floodplain.",
  },
  {
    href: "/examples/components",
    name: "Field and action states",
    description: "Try validation, saving and feedback with the shared controls.",
  },
];

function Index() {
  return (
    <main className="preview-page preview-index">
      <h1>Interface examples</h1>
      <nav aria-label="Worked examples">
        {examples.map((example) => (
          <a href={example.href} key={example.href}>
            <span>
              <strong>{example.name}</strong>
              <small>{example.description}</small>
            </span>
            <ArrowUpRight size={20} />
          </a>
        ))}
      </nav>
    </main>
  );
}

export function Preview() {
  const path = location.pathname.replace(/\/$/, "");
  if (path === "/examples/account" || path === "/examples/recovery")
    return <Account recovery={path.endsWith("recovery")} />;
  if (path === "/examples/field-note") return <Article />;
  if (path === "/examples/components") return <Components />;
  return <Index />;
}

export const previewTitle =
  (
    {
      "/examples/account": "Sign in · Spool",
      "/examples/recovery": "Recover access · Spool",
      "/examples/field-note": "How to read a river’s old course from above · Common Ground",
      "/examples/components": "Field and action states",
    } as Record<string, string>
  )[location.pathname.replace(/\/$/, "")] ?? "Interface examples";
