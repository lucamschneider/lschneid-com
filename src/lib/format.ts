import { ui } from "../i18n/en.ts";

/** "2027-now" for ongoing, "2026-27" for finished periods. */
export function formatPeriod(start: Date, end?: Date): string {
	const from = start.getUTCFullYear();
	if (!end) return `${from}-${ui.now}`;
	const to = String(end.getUTCFullYear()).slice(-2);
	return `${from}-${to}`;
}
