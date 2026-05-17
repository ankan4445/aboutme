import type { ReactElement } from "react";
import { Card, CardBody } from "@/components/ui/card";

export interface NewsletterCardProps {
  title: string;
  description: string;
  primary_label: string;
  primary_href: string;
  secondary_label: string;
  secondary_href: string;
}

export function NewsletterCard({
  title,
  description,
  primary_label,
  primary_href,
  secondary_label,
  secondary_href,
}: NewsletterCardProps): ReactElement {
  return (
    <Card>
      <CardBody>
        <div className="flex flex-col gap-[var(--space-4)]">
          <div className="flex flex-col gap-[var(--space-2)]">
            <h3 className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)]">
              {title}
            </h3>
            <p className="text-[var(--text-sm)] leading-relaxed text-[var(--color-text-secondary)]">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-[var(--space-3)]">
            <a
              href={primary_href}
              className="inline-flex items-center rounded-[var(--radius-md)] bg-[var(--color-accent)] px-[var(--space-4)] py-[var(--space-2)] text-[var(--text-sm)] font-medium text-[var(--color-accent-fg)] transition-colors hover:opacity-90"
            >
              {primary_label}
            </a>
            <a
              href={secondary_href}
              className="inline-flex items-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-[var(--space-4)] py-[var(--space-2)] text-[var(--text-sm)] font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-bg-secondary)]"
            >
              {secondary_label}
            </a>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
