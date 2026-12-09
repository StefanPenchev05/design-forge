# Account access, forms and short flows

## Sign-in and recovery

Use for a returning person trying to resume a task. Lead with the product identity, destination and minimum supported fields. Use a compact centered form for a familiar utility or place it beside a brand/product region when context helps recognition. On narrow or short screens put the usable form near the top and let the page scroll. Keep sign-up, social login and recovery destinations tied to real supported flows.

Use a form with persistent labels, a real submit button, email input mode and appropriate autocomplete (username/current-password at sign-in, new-password on registration). Allow paste and password managers. A visibility toggle must have a clear accessible name/state and retain the value. Validate, submit once, show busy feedback and let the user correct recoverable errors. Use a generic rejected-credentials message, retain safe edits and avoid revealing whether an account exists during recovery. On success take the user somewhere meaningful. A recovery confirmation should explain the actual next step.

Failure modes include fake provider buttons, placeholders as labels, lockouts that block password managers and announcing a message was sent when no service exists. The [Spool example](../assets/starter/src/examples/Account.tsx) demonstrates local sign-in and recovery without persistent credentials or sending mail. [Accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)

## Forms, settings and onboarding

For a workflow with dependent drafts, server rejection or segmented values, use the [form ownership and submission guidance](architecture/forms.md).

Use when the job is entering or changing information. Order groups by the decisions users can make together. A single page with explicit Save works for a handful of related preferences; sequence dependent decisions into steps when a later choice needs earlier answers. Say what is saved, when, and how to undo or revisit it. For autosave, distinguish saved, saving and failed changes.

Use native inputs, fieldsets and legends for choices. Place help by the field and associate errors programmatically. Keep a compact summary or progress marker close to the current step. Let multi-column groups collapse into one logical column. Avoid a sticky action bar that covers errors or a phone keyboard. Exercise empty, edited, invalid, submitting, retry and completion paths as relevant.

**Worked example.** For a shift handover, group “Desk name” and “Handover time,” then an optional note. Show the previous saved summary until the save succeeds. On an invalid time, focus the time field and retain the note. On a storage failure, leave the form editable and offer Save again. Arbitrary steps, silently discarded input and success toasts before persistence obscure the outcome. [Service design patterns](https://design-system.service.gov.uk/patterns/)
