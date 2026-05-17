import type { HTMLAttributes, ReactElement } from "react";
import { Badge } from "@/components/ui/badge";

export interface SocialLink {
  platform: string;
  href: string;
  count: string;
}

export interface SocialRowProps extends HTMLAttributes<HTMLDivElement> {
  links: SocialLink[];
}

export function SocialRow({
  links,
  className = "",
  ...props
}: SocialRowProps): ReactElement {
  return (
    <div
      className={["flex flex-wrap gap-[var(--space-5)]", className].join(" ")}
      {...props}
    >
      {links.map(({ platform, href, count }) => (
        <a
          key={platform}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-[var(--space-2)] text-[var(--text-sm)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
        >
          {platform}
          <Badge variant="muted">{count}</Badge>
        </a>
      ))}
    </div>
  );
}
