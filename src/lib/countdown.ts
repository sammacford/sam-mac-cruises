/**
 * Countdown to a real sailing date. Real dates only — the site never runs
 * invented urgency (Sam's standing rule; competitor study's cheap-signal
 * list).
 */

/** Whole days from `now` until the start of `dateISO` (UTC). Negative once the date has passed. */
export function daysUntil(dateISO: string, now: Date = new Date()): number {
  const target = Date.parse(`${dateISO}T00:00:00Z`);
  if (Number.isNaN(target)) {
    throw new Error(`invalid date: ${dateISO}`);
  }
  const startOfTodayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((target - startOfTodayUTC) / 86_400_000);
}

export function formatLongDate(dateISO: string): string {
  const d = new Date(`${dateISO}T12:00:00Z`);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
