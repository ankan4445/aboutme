import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/features/hero";
import { SocialRow } from "@/components/features/social_row";
import { ContentSection } from "@/components/features/content_section";
import { SiteFooter } from "@/components/features/site_footer";
import type { SocialLink } from "@/components/features/social_row";
import type { ContentItem } from "@/components/features/content_section";
import type { FooterLinkGroup } from "@/components/features/site_footer";

const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Blogs", href: "/blogs" },
  { label: "Papershelf", href: "/papershelf" },
  { label: "Bookshelf", href: "/bookshelf" },
  { label: "Courses", href: "/courses" },
  { label: "Talks", href: "/talks" },
];

const SOCIAL_LINKS: SocialLink[] = [
  { platform: "YouTube", href: "https://youtube.com", count: "84K" },
  { platform: "Twitter", href: "https://twitter.com", count: "38K" },
  { platform: "LinkedIn", href: "https://linkedin.com", count: "22K" },
  { platform: "GitHub", href: "https://github.com", count: "4.2K" },
];

const BLOG_POSTS: ContentItem[] = [
  {
    title: "Designing a distributed key-value store",
    href: "/blogs/kv-store",
    date: "Apr 2024",
  },
  {
    title: "How database indexing really works",
    href: "/blogs/db-indexing",
    date: "Mar 2024",
  },
  {
    title: "Building a rate limiter from scratch",
    href: "/blogs/rate-limiter",
    date: "Feb 2024",
  },
  {
    title: "Understanding consistent hashing",
    href: "/blogs/consistent-hashing",
    date: "Jan 2024",
  },
];

const PAPERS: ContentItem[] = [
  {
    title: "Dynamo: Amazon's Highly Available Key-value Store",
    href: "/papershelf/dynamo",
  },
  {
    title: "MapReduce: Simplified Data Processing on Large Clusters",
    href: "/papershelf/mapreduce",
  },
  {
    title: "Bigtable: A Distributed Storage System",
    href: "/papershelf/bigtable",
  },
  { title: "The Google File System", href: "/papershelf/gfs" },
];

const FIRST_PRINCIPLES: ContentItem[] = [
  { title: "How does TCP ensure reliability?", href: "/explainers/tcp" },
  { title: "What happens when you type a URL?", href: "/explainers/url" },
  {
    title: "How do databases handle transactions?",
    href: "/explainers/transactions",
  },
  { title: "What is the CAP theorem?", href: "/explainers/cap" },
];

const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    heading: "Writings",
    links: [
      { label: "Blog", href: "/blogs" },
      { label: "Papershelf", href: "/papershelf" },
      { label: "Bookshelf", href: "/bookshelf" },
    ],
  },
  {
    heading: "Courses",
    links: [
      { label: "System Design", href: "/courses/system-design" },
      { label: "Database Internals", href: "/courses/db-internals" },
    ],
  },
  {
    heading: "Everything Else",
    links: [
      { label: "Talks", href: "/talks" },
      { label: "About", href: "/about" },
      { label: "Newsletter", href: "#subscribe" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Header
        logo={
          <a
            href="/"
            className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)]"
          >
            AB
          </a>
        }
        nav={
          <>
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="text-[var(--text-sm)] text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                {label}
              </a>
            ))}
          </>
        }
      />

      <main className="mx-auto max-w-4xl px-[var(--space-6)] py-[var(--space-16)]">
        <div className="flex flex-col gap-[var(--space-12)]">
          <HeroSection
            avatar_src="/avatar.png"
            avatar_alt="Profile photo"
            name="Hey, I am [Name]"
            tagline="Engineer · Writer · Teacher"
            bio={
              <p>
                I work on distributed systems at{" "}
                <a
                  href="#"
                  className="underline underline-offset-2 hover:text-[var(--color-text-primary)]"
                >
                  [Company]
                </a>
                . Previously at{" "}
                <a
                  href="#"
                  className="underline underline-offset-2 hover:text-[var(--color-text-primary)]"
                >
                  [Past Company]
                </a>
                . I write about system design, database internals, and
                engineering fundamentals. I also run{" "}
                <a
                  href="#"
                  className="underline underline-offset-2 hover:text-[var(--color-text-primary)]"
                >
                  [Side Project]
                </a>{" "}
                and teach through cohort-based courses.
              </p>
            }
          />

          <SocialRow links={SOCIAL_LINKS} />

          <div className="grid grid-cols-1 gap-[var(--space-10)] md:grid-cols-3">
            <ContentSection
              title="Recent blog posts"
              view_all_href="/blogs"
              items={BLOG_POSTS}
            />
            <ContentSection
              title="Papers read"
              view_all_href="/papershelf"
              items={PAPERS}
            />
            <ContentSection
              title="First principles"
              view_all_href="/explainers"
              items={FIRST_PRINCIPLES}
            />
          </div>
        </div>
      </main>

      <Footer>
        <SiteFooter
          link_groups={FOOTER_LINK_GROUPS}
          company_name="[Your Name] · [Company Type]"
          company_details="Registered in [Country] · [Registration Number]"
          copyright={`© ${new Date().getFullYear()} [Your Name]. All rights reserved.`}
        />
      </Footer>
    </div>
  );
}
