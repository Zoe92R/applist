// Date helpers. Application dates are stored as ISO date strings ("yyyy-mm-dd") in local
// time, never as timestamps, so they don't shift a day with the time zone.

/** "yyyy-mm-dd" for a local date. */
export function toISODate(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Parses "yyyy-mm-dd" as a local date, so it never shifts a day with the time zone. */
export function parseISODate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * "Oct 14". The year is added only when it isn't the current year: "Oct 14, 2025".
 * `today` is a parameter so the result is testable.
 */
export function formatDate(date: Date | string, today: Date = new Date()) {
  const value = typeof date === "string" ? parseISODate(date) : date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    ...(value.getFullYear() !== today.getFullYear() && { year: "numeric" }),
  }).format(value);
}

export const DateEmphasis = { Today: "today", Overdue: "overdue", Upcoming: "upcoming" } as const;
export type DateEmphasis = (typeof DateEmphasis)[keyof typeof DateEmphasis];

/** Whether an ISO date is today, already past, or still ahead. */
export function dateEmphasis(iso: string, today: Date = new Date()): DateEmphasis {
  const date = parseISODate(iso).getTime();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  if (date === start) return DateEmphasis.Today;
  return date < start ? DateEmphasis.Overdue : DateEmphasis.Upcoming;
}
