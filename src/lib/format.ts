import type { Money } from './stubs/money.ts';

// Display formatting. The locale is left to the browser until i18n is decided
// (plan question 16). Dates are ISO strings from the stubs, shown in UTC so the
// day doesn't shift with the viewer's time zone.

export function formatMoney(money: Money, opts: { signed?: boolean } = {}): string {
	return new Intl.NumberFormat(undefined, {
		style: 'currency',
		currency: money.currency,
		signDisplay: opts.signed ? 'exceptZero' : 'auto'
	}).format(money.amount);
}

/** `value` is a percentage, for example 2.5 for 2.5%. */
export function formatPercent(value: number, opts: { signed?: boolean } = {}): string {
	return new Intl.NumberFormat(undefined, {
		style: 'percent',
		maximumFractionDigits: 2,
		signDisplay: opts.signed ? 'exceptZero' : 'auto'
	}).format(value / 100);
}

export function formatNumber(value: number): string {
	return new Intl.NumberFormat().format(value);
}

export function formatDate(iso: string): string {
	return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' }).format(
		new Date(iso)
	);
}

/** Month and day only, for example "Sep 30". */
export function formatShortDate(iso: string): string {
	return new Intl.DateTimeFormat(undefined, {
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(iso));
}

/** A coverage ratio, for example "1.82x". */
export function formatRatio(value: number): string {
	return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(value)}x`;
}
