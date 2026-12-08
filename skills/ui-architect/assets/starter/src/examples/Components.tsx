import { useRef, useState, type FormEvent } from "react";
import { TextField } from "../ui/TextField";
import { Button } from "../ui/Button";

export function Components() {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState("");
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const title = input.current?.value.trim();
    if (!title) {
      setError("Give this recording a title.");
      input.current?.focus();
      return;
    }
    setBusy(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 450));
    setSaved(title);
    setBusy(false);
  }
  return (
    <main className="preview-page specimen">
      <a className="text-link" href="/examples/">
        ← All examples
      </a>
      <h1>Field and action states</h1>
      <p>Try saving an empty title, then name the recording and save it again.</p>
      <form noValidate onSubmit={save}>
        <TextField
          ref={input}
          label="Recording title"
          name="title"
          hint="Use a name you will recognize in your listening journal."
          required
          error={error}
          readOnly={busy}
          onInput={() => {
            setError("");
            setSaved("");
          }}
        />
        <div className="specimen-actions">
          <Button type="submit" aria-disabled={busy}>
            {busy ? "Saving…" : "Save title"}
          </Button>
          <Button
            variant="outline"
            disabled={!saved || busy}
            onClick={() => {
              setSaved("");
              if (input.current) {
                input.current.value = "";
                input.current.focus();
              }
            }}
          >
            Clear saved title
          </Button>
        </div>
        <p role="status">
          {busy ? "Saving the title." : saved ? `Saved “${saved}” for this preview.` : ""}
        </p>
      </form>
    </main>
  );
}
