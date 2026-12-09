import { useState } from "react";
import { createRoot } from "react-dom/client";
import { SampleQueue } from "./example";

function Tray() {
  const [ids, setIds] = useState(["Ochre", "Slate", "Chalk"]);
  const hasSlate = ids.includes("Slate");
  return <main>
    <h1>Sample order</h1>
    <button onClick={() => setIds(items => [...items].reverse())}>Reverse order</button>
    <button onClick={() => setIds(items => items.includes("Slate") ? items.filter(id => id !== "Slate") : [...items, "Slate"])}>
      {hasSlate ? "Remove Slate" : "Restore Slate"}
    </button>
    <SampleQueue ids={ids} />
  </main>;
}
createRoot(document.getElementById("root")!).render(<Tray />);
