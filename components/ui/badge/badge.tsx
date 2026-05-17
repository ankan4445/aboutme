import type { HTMLAttributes, ReactElement } from "react";

export type BadgeVariant = "default" | "muted";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variant_classes: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] border border-[var(--color-border)]",
  muted:
    "bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] border border-[var(--color-border)]",
};

export function Badge({
  variant = "default",
  className = "",
  children,
  ...props
}: BadgeProps): ReactElement {
  return (
    <span
      className={[
        "inline-flex items-center rounded-[var(--radius-full)]",
        "px-[var(--space-2)] py-[var(--space-1)]",
        "text-[var(--text-xs)] font-medium",
        variant_classes[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
