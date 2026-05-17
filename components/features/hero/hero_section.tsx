import type { ReactElement, ReactNode } from "react";

export interface HeroSectionProps {
  avatar_src: string;
  avatar_alt: string;
  name: string;
  tagline: string;
  bio: ReactNode;
}

export function HeroSection({
  avatar_src,
  avatar_alt,
  name,
  tagline,
  bio,
}: HeroSectionProps): ReactElement {
  return (
    <section className="flex flex-col gap-[var(--space-6)]">
      <img
        src={avatar_src}
        alt={avatar_alt}
        className="h-24 w-24 rounded-[var(--radius-full)] object-cover border border-[var(--color-border)]"
      />
      <div className="flex flex-col gap-[var(--space-2)]">
        <h1 className="text-[var(--text-4xl)] font-bold leading-tight text-[var(--color-text-primary)]">
          {name}
        </h1>
        <p className="text-[var(--text-xl)] font-normal text-[var(--color-text-secondary)]">
          {tagline}
        </p>
      </div>
      <div className="max-w-2xl text-[var(--text-base)] leading-relaxed text-[var(--color-text-secondary)]">
        {bio}
      </div>
    </section>
  );
}
