import type { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {}
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export function Card({
  elevated = false,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "rounded-[var(--radius-lg)] border border-[var(--color-border)]",
        "bg-[var(--color-bg-surface)]",
        elevated ? "shadow-[var(--shadow-md)]" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className = "",
  children,
  ...props
}: CardHeaderProps) {
  return (
    <div
      className={[
        "border-b border-[var(--color-border)] px-[var(--space-6)] py-[var(--space-4)]",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardBody({
  className = "",
  children,
  ...props
}: CardBodyProps) {
  return (
    <div
      className={["px-[var(--space-6)] py-[var(--space-4)]", className].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardFooter({
  className = "",
  children,
  ...props
}: CardFooterProps) {
  return (
    <div
      className={[
        "border-t border-[var(--color-border)] px-[var(--space-6)] py-[var(--space-4)]",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
