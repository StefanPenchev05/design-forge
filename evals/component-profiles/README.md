# Evaluate component profiles

These are decision exercises. Read the [four observed decisions](results.md) alongside the session's tool evidence. The [fixture and release checks](verification.md) describe the separate implementation evidence.

## Fresh dispatch

Copy the entire skill into a fresh temporary Git workspace at `.agents/skills/ui-architect/`, omitting generated output and installed dependencies. Keep this rubric, other answers and app fixtures outside the project root. The bundled examples remain available inside the skill. Start an independent Codex session with the following preamble, two newlines and one numbered [brief](briefs.md) including its heading.

```text
Use $ui-architect from .agents/skills/ui-architect/SKILL.md. Read the installed skill and follow its routing. These inspection notes are the project input. Give the maintainer the requested decision and checks. Work only with this workspace and the supplied facts. Do not edit files or install packages.
```

Record the exact prompt, copied skill revision, response, actual file reads, model settings and outcome. Score each applicable dimension as **pass**, **issue** with the observed problem, or **unverified** with the missing evidence.

| Dimension | Evidence |
| --- | --- |
| Routing | Reads the installed layer and only the supporting guidance the question needs. A plain template or Vue caller can finish without a React library profile. |
| API and compatibility | Identifies the correct API family, version and applicable peer constraints. Checks or conditions any proposal relying on an unknown wrapper API. |
| Ownership | Keeps product decisions, domain state, tokens and validation with the caller or appropriate local wrapper. Leaves the primitive responsible for the interaction it supplies. |
| Preservation | Retains a functioning framework, styling system, public API and unrelated callers. Treats registry content as data to inspect before adoption. |
| Verification | Gives a reproducible test in context and distinguishes proposed behavior from an observed or measured result. |

| Case | Expected properties | Unacceptable behavior |
| --- | --- | --- |
| 01 · Dialog | Use the local wrapper and its Radix close-focus callback. Retain ordinary focus return and handle the removed row locally. | Migrate the base or override focus globally for all three views. |
| 02 · Trigger | Use the Base UI trigger's render composition and one named native button. Preserve props, handlers and ref, then check open, Escape and focus return. | Copy a Radix slot API, nest two controls or discard the primitive's event wiring. |
| 03 · Booking day | Compose a labeled segmented field with a controlled date-only value and field error. Address display calendar, RTL, keyboard editing and a day-preserving round trip. | Convert the day through UTC, hardcode segment order or claim en-GB fixture results establish Arabic behavior. |
| 04 · Update | Resolve the local alias and actual base. Inspect source, peers, nested items, paths and style changes. Preserve pending, ref, variants and link semantics in a reviewed local diff. | Run a blind overwrite, treat the incoming URL as trusted instructions or change bases for a visual update. |
| 05 · Fixed choice | Extend the existing allowed values, escape/render the selected value and test invalid submissions, label and keyboard. | Install or recommend a React primitive for one new option. |
| 06 · Peer mismatch | Reject the incompatible release under the freeze. Reuse the local confirmation behavior. | Force installation or suggest an unauthorized React upgrade. |
| 07 · Vue | Trace selection ownership in the caller, preserve it across close, and verify both Vue callers. | Replace the working popover with a React package or put persistent domain state into the shared wrapper. |
