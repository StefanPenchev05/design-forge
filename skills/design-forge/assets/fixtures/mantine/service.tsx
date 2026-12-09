import { useRef, useState, type FormEvent, type Ref } from "react";
import { createRoot } from "react-dom/client";
import { Button, MantineProvider, Modal, NativeSelect, TextInput, type TextInputProps } from "@mantine/core";
import "@mantine/core/styles.css";
import "./service.css";
import { pressTheme, variables, type Appearance } from "./theme";

function ServiceField(props: TextInputProps & { ref?: Ref<HTMLInputElement> }) {
  return <TextInput size="md" {...props} />;
}

function ServicePlan() {
  const [appearance, setAppearance] = useState<Appearance>("paper");
  const [saved, setSaved] = useState({ hours: 240, note: "Inspect feed rollers." });
  const [hours, setHours] = useState(String(saved.hours));
  const [note, setNote] = useState(saved.note);
  const [attempted, setAttempted] = useState(false);
  const [opened, setOpened] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const reviewRef = useRef<HTMLButtonElement>(null);
  const saving = useRef(false);
  const valid = /^\d+$/.test(hours) && Number(hours) >= 1 && Number(hours) <= 2000;

  function review(event: FormEvent) {
    event.preventDefault();
    setAttempted(true);
    setMessage("");
    if (!valid) {
      inputRef.current?.focus();
      return;
    }
    reviewRef.current?.focus();
    setOpened(true);
  }

  async function save() {
    if (saving.current) return;
    saving.current = true;
    setPending(true);
    // Stand in for a service write in this session-only example.
    await new Promise(resolve => window.setTimeout(resolve, 750));
    setSaved({ hours: Number(hours), note: note.trim() });
    setMessage("Service plan saved for this visit.");
    setOpened(false);
    setPending(false);
    saving.current = false;
  }

  return (
    <MantineProvider theme={pressTheme(appearance)} cssVariablesResolver={variables} forceColorScheme={appearance === "paper" ? "light" : "dark"}>
      <main>
        <header className="masthead">
          <span className="imprint">North Quay Bindery</span>
          <NativeSelect label="Appearance" value={appearance} onChange={event => setAppearance(event.currentTarget.value === "night" ? "night" : "paper")}
            data={[{ value: "paper", label: "Day sheet" }, { value: "night", label: "Night shift" }]} />
        </header>
        <h1>Press maintenance</h1>
        <div className="workbench">
          <section aria-labelledby="equipment-title" className="record">
            <h2 id="equipment-title">Foil press 03</h2>
            <dl>
              <dt>Location</dt><dd>Finishing room</dd>
              <dt>Current interval</dt><dd><strong>{saved.hours}</strong> hours</dd>
              <dt>Service note</dt><dd>{saved.note || "None recorded"}</dd>
            </dl>
          </section>
          <form onSubmit={review} noValidate aria-labelledby="form-title">
            <h2 id="form-title">Edit service plan</h2>
            <ServiceField ref={inputRef} label="Service interval (hours)" description="Use a whole number from 1 to 2,000."
              required inputMode="numeric" name="interval" value={hours} onChange={event => setHours(event.currentTarget.value)}
              error={attempted && !valid ? "Enter a whole number from 1 to 2,000." : undefined} />
            <ServiceField label="Service note" name="note" maxLength={120} value={note} onChange={event => setNote(event.currentTarget.value)} />
            <Button type="submit" ref={reviewRef}>Review changes</Button>
          </form>
        </div>
        <div className="result" role="status">{message}</div>
      </main>
      <Modal opened={opened} onClose={() => { if (!saving.current) setOpened(false); }} title="Confirm service plan"
        centered withCloseButton={false} closeOnEscape={!pending} closeOnClickOutside={!pending}>
        <p>Service Foil press 03 every <strong>{Number(hours)} hours</strong>.</p>
        <p className="note">{note.trim() || "No service note."}</p>
        <div className="dialog-actions">
          <Button data-autofocus variant="default" disabled={pending} onClick={() => setOpened(false)}>Keep editing</Button>
          <Button aria-disabled={pending} onClick={save}>Save plan</Button>
        </div>
        <div role="status" className="pending">{pending && "Saving plan…"}</div>
      </Modal>
    </MantineProvider>
  );
}

createRoot(document.getElementById("root")!).render(<ServicePlan />);
