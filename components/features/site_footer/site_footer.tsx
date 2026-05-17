import type { ReactElement } from "react";
import { NewsletterCard } from "@/components/features/newsletter";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  heading: string;
  links: FooterLink[];
}

export interface SiteFooterProps {
  link_groups: FooterLinkGroup[];
  company_name: string;
  company_details: string;
  copyright: string;
}

export function SiteFooter({
  link_groups,
  company_name,
  company_details,
  copyright,
}: SiteFooterProps): ReactElement {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-[var(--space-10)]">
      <NewsletterCard
        title="Stay in the loop"
        description="Get notified about new blog posts, papers, and courses. No spam, ever."
        primary_label="Subscribe via Email"
        primary_href="#subscribe"
        secondary_label="Subscribe via RSS"
        secondary_href="/feed.xml"
      />
      <div className="grid grid-cols-2 gap-[var(--space-8)] sm:grid-cols-4">
        {link_groups.map(({ heading, links }) => (
          <div key={heading} className="flex flex-col gap-[var(--space-3)]">
            <h4 className="text-[var(--text-sm)] font-semibold text-[var(--color-text-primary)]">
              {heading}
            </h4>
            <ul className="flex flex-col gap-[var(--space-2)]">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-[var(--text-sm)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[var(--space-1)] border-t border-[var(--color-border)] pt-[var(--space-6)]">
        <p className="text-[var(--text-sm)] font-medium text-[var(--color-text-primary)]">
          {company_name}
        </p>
        <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
          {company_details}
        </p>
        <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
          {copyright}
        </p>
      </div>
    </div>
  );
}
