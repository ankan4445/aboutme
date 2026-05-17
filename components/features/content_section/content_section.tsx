import type { HTMLAttributes, ReactElement } from "react";

export interface ContentItem {
  title: string;
  href: string;
  date?: string;
}

export interface ContentSectionProps extends HTMLAttributes<HTMLElement> {
  title: string;
  view_all_href?: string;
  items: ContentItem[];
}

export function ContentSection({
  title,
  view_all_href,
  items,
  className = "",
  ...props
}: ContentSectionProps): ReactElement {
  return (
    <section
      className={["flex flex-col gap-[var(--space-4)]", className].join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-[var(--space-3)]">
        <h2 className="text-[var(--text-sm)] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
          {title}
        </h2>
        {view_all_href && (
          <a
            href={view_all_href}
            className="text-[var(--text-xs)] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            View all →
          </a>
        )}
      </div>
      <ul className="flex flex-col gap-[var(--space-4)]">
        {items.map(({ title: item_title, href, date }) => (
          <li key={href} className="flex flex-col gap-[var(--space-1)]">
            {date && (
              <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                {date}
              </span>
            )}
            <a
              href={href}
              className="text-[var(--text-sm)] leading-snug text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-text-secondary)]"
            >
              {item_title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
