export function cn(...class_names: Array<string | undefined | null | false>): string {
  return class_names.filter(Boolean).join(" ");
}

export function format_date(date: Date, locale = "en-US"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function truncate(text: string, max_length: number): string {
  if (text.length <= max_length) return text;
  return `${text.slice(0, max_length)}…`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .trim();
}
