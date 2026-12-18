import type { YearMonth } from "../content.config";
import { ui } from "../i18n/en";

// All date maths in UTC: "2027-01" is parsed as UTC midnight, and local
// time zones would otherwise shift it into the previous year.

/** "2027-now" for ongoing, "2026-27" for finished periods (sidebar tree). */
export function formatPeriod(start: YearMonth, end?: YearMonth): string {
	const from = start.date.getUTCFullYear();
	if (!end) return `${from}-${ui.now}`;
	const to = String(end.date.getUTCFullYear()).slice(-2);
	return `${from}-${to}`;
}

/** "03/2026", or "2027" when only the year is known. */
export function formatMonth({ date, month }: YearMonth): string {
	const year = date.getUTCFullYear();
	if (!month) return String(year);
	return `${String(date.getUTCMonth() + 1).padStart(2, "0")}/${year}`;
}

/** "03/2026 – 2027", or "2027 –" for ongoing. */
export function formatRange(start: YearMonth, end?: YearMonth): string {
	return `${formatMonth(start)} – ${end ? formatMonth(end) : ""}`.trimEnd();
}

/** true if the date lies after the build, i.e. it is planned, not done. */
export function isFuture({ date }: YearMonth): boolean {
	return date.getTime() > Date.now();
}
