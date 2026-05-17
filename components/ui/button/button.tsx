import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variant_classes: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-accent)] text-[var(--color-accent-fg)] hover:bg-[var(--color-accent-hover)]",
  secondary:
    "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-[var(--color-bg-elevated)]",
  ghost:
    "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]",
  destructive: "bg-[var(--color-error)] text-white hover:opacity-90",
};

const size_classes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[var(--text-sm)]",
  md: "h-10 px-4 text-[var(--text-base)]",
  lg: "h-12 px-6 text-[var(--text-lg)]",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={[
        "inline-flex cursor-pointer items-center justify-center font-medium",
        "rounded-[var(--radius-md)] transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variant_classes[variant],
        size_classes[size],
        className,
      ].join(" ")}
      {...props}
    >
      {loading && <span className="mr-2 animate-spin">⟳</span>}
      {children}
    </button>
  );
}
