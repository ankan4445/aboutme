import type { HTMLAttributes, ReactNode } from "react";

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  logo?: ReactNode;
  nav?: ReactNode;
  actions?: ReactNode;
}

export function Header({
  logo,
  nav,
  actions,
  className = "",
  ...props
}: HeaderProps) {
  return (
    <header
      className={[
        "sticky top-0 z-[var(--z-raised)] flex h-16 items-center justify-between",
        "gap-[var(--space-4)] border-b border-[var(--color-border)]",
        "bg-[var(--color-bg-surface)] px-[var(--space-6)]",
        className,
      ].join(" ")}
      {...props}
    >
      {logo && <div className="shrink-0">{logo}</div>}
      {nav && (
        <nav className="flex items-center gap-[var(--space-4)]">{nav}</nav>
      )}
      {actions && (
        <div className="flex items-center gap-[var(--space-2)]">{actions}</div>
      )}
    </header>
  );
}
