import { ui } from "../i18n/en.ts";

/** "2027-now" for ongoing, "2026-27" for finished periods. */
export function formatPeriod(start: Date, end?: Date): string {
	const from = start.getUTCFullYear();
	if (!end) return `${from}-${ui.now}`;
	const to = String(end.getUTCFullYear()).slice(-2);
	return `${from}-${to}`;
}

/** "03/2026" */
export function formatMonth(date: Date): string {
	const month = String(date.getUTCMonth() + 1).padStart(2, "0");
	return `${month}/${date.getUTCFullYear()}`;
}

/** "03/2026 – 06/2026", or "06/2026 – now" for ongoing */
export function formatRange(start: Date, end?: Date): string {
	return `${formatMonth(start)} – ${end ? formatMonth(end) : ui.now}`;
}
