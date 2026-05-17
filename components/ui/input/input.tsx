import type { InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({
  label,
  error,
  hint,
  className = "",
  id,
  ...props
}: InputProps) {
  const input_id = id ?? label?.toLowerCase().replace(/\s+/g, "_");

  return (
    <div className="flex flex-col gap-[var(--space-1)]">
      {label && (
        <label
          htmlFor={input_id}
          className="text-[var(--text-sm)] font-medium text-[var(--color-text-primary)]"
        >
          {label}
        </label>
      )}
      <input
        id={input_id}
        className={[
          "h-10 w-full rounded-[var(--radius-md)] border px-3",
          "bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]",
          "text-[var(--text-base)] placeholder:text-[var(--color-text-muted)]",
          "transition-colors focus:outline-none focus:ring-2",
          error
            ? "border-[var(--color-error)] focus:ring-[var(--color-error)]"
            : "border-[var(--color-border)] focus:ring-[var(--color-accent)]",
          className,
        ].join(" ")}
        {...props}
      />
      {error && (
        <p className="text-[var(--text-xs)] text-[var(--color-error)]">{error}</p>
      )}
      {hint && !error && (
        <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{hint}</p>
      )}
    </div>
  );
}
