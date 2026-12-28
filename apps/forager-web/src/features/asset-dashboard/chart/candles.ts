import type { HistoricalPrice } from "../../../hooks/useAssetDetails.js";

/** How much time each candle on the price chart covers. */
export type ChartInterval = "daily" | "weekly";

/** Whether a price record has a `YYYY-MM-DD` date and usable OHLC values. */
export function isValidCandle(item: HistoricalPrice): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
    [item.open, item.high, item.low, item.close].every(Number.isFinite)
  );
}

// Monday of the week containing `date`. Uses UTC throughout, so the result
// doesn't depend on the user's time zone.
function getWeekStart(date: string): string {
  const day = new Date(date);
  const daysSinceMonday = (day.getUTCDay() + 6) % 7;
  day.setUTCDate(day.getUTCDate() - daysSinceMonday);

  return day.toISOString().slice(0, 10);
}

/**
 * Combines daily candles into weekly ones, oldest first.
 *
 * Weeks run Monday to Sunday and each candle is dated by its Monday, even if
 * the market was closed that day. The latest candle covers the week so far.
 */
export function toWeekly(daily: HistoricalPrice[]): HistoricalPrice[] {
  const chronological = daily
    .filter(isValidCandle)
    .sort((a, b) => a.date.localeCompare(b.date));

  const weeks = new Map<string, HistoricalPrice>();

  for (const day of chronological) {
    const weekStart = getWeekStart(day.date);
    const week = weeks.get(weekStart);

    if (!week) {
      weeks.set(weekStart, { ...day, date: weekStart });
      continue;
    }

    week.high = Math.max(week.high, day.high);
    week.low = Math.min(week.low, day.low);
    week.close = day.close;
    week.volume += day.volume;
  }

  return [...weeks.values()];
}
