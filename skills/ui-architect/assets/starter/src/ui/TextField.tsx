import { useId, type ComponentProps, type ReactNode } from "react";

type Props = Omit<ComponentProps<"input">, "id" | "aria-invalid" | "aria-describedby"> & {
  label: string;
  hint?: string;
  error?: string;
  action?: ReactNode;
};

export function TextField({ label, hint, error, action, ...input }: Props) {
  const id = useId();
  const help = hint ? `${id}-hint` : undefined;
  const problem = error ? `${id}-error` : undefined;
  return (
    <div className="text-field">
      <label htmlFor={id}>{label}</label>
      <div className="input-shell">
        <input
          {...input}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={[help, problem].filter(Boolean).join(" ") || undefined}
        />
        {action}
      </div>
      {hint && (
        <p id={help} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={problem} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
