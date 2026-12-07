"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Accessible field shell: label, control, hint, and error message wired with
 * `aria-describedby` / `aria-invalid` so screen readers announce validation.
 */
export function Field({
  label,
  hint,
  error,
  required,
  htmlFor,
  children,
  className,
}: {
  label: string;
  hint?: string;
  error?: string | null;
  required?: boolean;
  htmlFor?: string;
  children: (
    describedBy: string | undefined,
    errorId: string | undefined,
  ) => ReactNode;
  className?: string;
}) {
  const generatedId = useId();
  const id = htmlFor ?? generatedId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("ent-field", error && "is-invalid", className)}>
      <label className="ent-field-label" htmlFor={id}>
        {label}
        {required ? (
          <span className="ent-field-required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children(describedBy, errorId)}
      {hint && !error ? (
        <p className="ent-field-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="ent-field-error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Text input styled with the design-system hairline treatment. */
export function TextInput({
  describedBy,
  invalid,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  describedBy?: string;
  invalid?: boolean;
}) {
  return (
    <input
      {...props}
      className={cn("ent-input", className)}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
    />
  );
}

/** Textarea companion to `TextInput`. */
export function TextArea({
  describedBy,
  invalid,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  describedBy?: string;
  invalid?: boolean;
}) {
  return (
    <textarea
      {...props}
      className={cn("ent-input ent-textarea", className)}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
    />
  );
}

/** Native select with design-system chrome. */
export function SelectInput({
  describedBy,
  invalid,
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  describedBy?: string;
  invalid?: boolean;
}) {
  return (
    <select
      {...props}
      className={cn("ent-input ent-select", className)}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
    >
      {children}
    </select>
  );
}

/** Toggle switch implemented as a real checkbox for keyboard + SR support. */
export function Toggle({
  label,
  description,
  checked,
  onChange,
  disabled,
  name,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  name?: string;
}) {
  const id = useId();
  return (
    <div className="ent-toggle-row">
      <div className="ent-toggle-copy">
        <label htmlFor={id}>{label}</label>
        {description ? <p>{description}</p> : null}
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        className={cn("ent-switch", checked && "is-on")}
        onClick={() => onChange(!checked)}
      >
        <span className="ent-switch-knob" aria-hidden="true" />
      </button>
      {name ? (
        <input
          type="checkbox"
          name={name}
          checked={checked}
          readOnly
          tabIndex={-1}
          aria-hidden="true"
          className="ent-switch-input"
          onChange={() => undefined}
        />
      ) : null}
    </div>
  );
}
