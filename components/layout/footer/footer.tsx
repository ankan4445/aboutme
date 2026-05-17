import type { HTMLAttributes } from "react";

export interface FooterProps extends HTMLAttributes<HTMLElement> {}

export function Footer({ className = "", children, ...props }: FooterProps) {
  return (
    <footer
      className={[
        "border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]",
        "px-[var(--space-6)] py-[var(--space-8)]",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </footer>
  );
}
