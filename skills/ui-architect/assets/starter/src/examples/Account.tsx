import { AudioLines, ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { TextField } from "../ui/TextField";

// The adapter receives only a decision. Form values stay in the mounted inputs.
async function localSubmission(accepted: boolean) {
  await new Promise<void>((resolve) => setTimeout(resolve, 450));
  return accepted;
}

export function Account({ recovery }: { recovery: boolean }) {
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "", request: "" });
  const resultTitle = useRef<HTMLHeadingElement>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    if (complete) resultTitle.current?.focus();
  }, [complete]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    const password = form.elements.namedItem("password") as HTMLInputElement | null;
    const next = {
      email: email.validity.valid ? "" : "Enter an email address, such as listener@example.com.",
      password: password && !password.value ? "Enter the demo password." : "",
      request: "",
    };
    setErrors(next);
    if (next.email || next.password) {
      (next.email ? email : password)?.focus();
      return;
    }
    inFlight.current = true;
    setBusy(true);
    const accepted = await localSubmission(recovery || password?.value === "side-a");
    inFlight.current = false;
    setBusy(false);
    if (accepted) {
      form.reset();
      setComplete(true);
    } else {
      setErrors({ ...next, request: "Sign-in failed. Check the demo password and try again." });
    }
  }

  return (
    <main className="preview-page account-page">
      <div className="account-layout">
        <aside className="spool-cover" aria-label="Spool listening journal">
          <p className="spool-wordmark">
            <AudioLines aria-hidden="true" size={30} />
            Spool
          </p>
          <div className="record-art" aria-hidden="true">
            <div className="record-label" />
          </div>
          <p className="cover-title">
            Listening <br />
            journal
          </p>
        </aside>
        <section className="account-workspace">
          {complete ? (
            <>
              <h1 ref={resultTitle} tabIndex={-1}>
                {recovery ? "Recovery request complete" : "Your listening journal"}
              </h1>
              {recovery ? (
                <p>This local preview accepted your request. No email was sent.</p>
              ) : (
                <div className="journal-entry">
                  <h2>Rain on the footbridge</h2>
                  <p>Field recording · Demo entry</p>
                  <p>
                    Metal footsteps disappear under the first drops. Listen for the change as the
                    recorder moves beneath the bridge.
                  </p>
                </div>
              )}
              <a className="text-link" href="/examples/account">
                <ArrowLeft size={16} /> {recovery ? "Return to sign in" : "Sign out of demo"}
              </a>
            </>
          ) : (
            <>
              <h1>{recovery ? "Recover access" : "Sign in to Spool"}</h1>
              <p>
                {recovery
                  ? "Enter the email address you use for your listening journal."
                  : "Open your listening journal and pick up where you left off."}
              </p>
              <form method="post" noValidate onSubmit={submit}>
                <TextField
                  name="email"
                  label="Email address"
                  type="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  readOnly={busy}
                  error={errors.email}
                  onInput={() => setErrors((e) => ({ ...e, email: "", request: "" }))}
                />
                {!recovery && (
                  <TextField
                    name="password"
                    label="Password"
                    type={visible ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    readOnly={busy}
                    error={errors.password}
                    onInput={() => setErrors((e) => ({ ...e, password: "", request: "" }))}
                    action={
                      <button
                        type="button"
                        className="reveal"
                        aria-label={visible ? "Hide password" : "Show password"}
                        onClick={() => setVisible(!visible)}
                      >
                        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    }
                  />
                )}
                {errors.request && (
                  <p role="alert" className="field-error">
                    {errors.request}
                  </p>
                )}
                <Button type="submit" aria-disabled={busy}>
                  {busy ? "Submitting…" : recovery ? "Request recovery" : "Sign in"}{" "}
                  <ArrowRight size={16} />
                </Button>
                <span className="sr-only" role="status">
                  {busy ? "Submitting your request." : ""}
                </span>
              </form>
              <a className="text-link" href={recovery ? "/examples/account" : "/examples/recovery"}>
                {recovery ? "Return to sign in" : "Forgot your password?"}
              </a>
              <p className="demo-note">
                {recovery ? (
                  "Local demo · No email will be sent."
                ) : (
                  <>
                    Local demo · Use a sample email and the password <strong>side-a</strong>.
                  </>
                )}
              </p>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
