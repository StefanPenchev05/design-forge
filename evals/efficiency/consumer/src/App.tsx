import { useState } from "react";
import { TitleField } from "./TitleField";
import { usePins } from "./pins";
import "./desk.css";

export default function App() {
  const [label, setLabel] = useState("");
  const [proof, setProof] = useState("");
  const [notice, setNotice] = useState("");
  const { pins, toggle } = usePins();
  return <main>
    <header><p>West Pier workshop</p><h1>Print desk</h1></header>
    <section><h2>Edition label</h2>
      <form onSubmit={event => {
        event.preventDefault();
        setLabel("");
        setNotice(label.trim().length < 4 ? "Use at least four characters." : "Label saved.");
      }}>
        <TitleField id="label" value={label} onChange={setLabel} label="Label title" />
        <button type="submit">Save label</button>
      </form>
      <p role="status">{notice}</p>
    </section>
    <section><h2>Proof note</h2>
      <TitleField id="proof" value={proof} onChange={setProof} label="Proof title" />
    </section>
    <section><h2>Pinned stock</h2>
      {["Rag white", "Flax grey"].map(name =>
        <button key={name} type="button" aria-pressed={pins.includes(name)} onClick={() => toggle(name)}>{name}</button>)}
    </section>
  </main>;
}
