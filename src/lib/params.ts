import { hrefWith } from '#lib/url.ts';

// Search param parsers and links shared by more than one route. Bad values fall back to
// the default, so a hand-edited URL never breaks a page.

/** `?as-of=2026-10-05`. Missing or malformed means latest. */
export function parseAsOf(value: string | null): string | null {
	return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
}

/** `?page=2`. Page 1 is the default. */
export function parsePage(value: string | null): number {
	const page = Number(value);
	return Number.isInteger(page) && page > 1 ? page : 1;
}

/** Link to another page of the current list. Page 1 is left out of the URL. */
export function pageHref(url: { pathname: string; search: string }, page: number): string {
	return hrefWith(url, { page: page === 1 ? null : page });
}
