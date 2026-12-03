import { hrefWith } from '#lib/url.ts';

// Invest URL state: `?offering=EXFC-S` is the expanded offering row. It's in the
// URL because expanding loads that offering's details, and so other screens
// (Portfolio's "Club offerings") can link straight to one offering.

type Url = { pathname: string; search: string };

export function parseOffering(value: string | null): string | null {
	return value && /^[A-Z0-9-]{1,20}$/.test(value) ? value : null;
}

/** Link that expands `id`, or collapses it when it's already open. */
export function toggleOfferingHref(url: Url, id: string, expanded: string | null): string {
	return hrefWith(url, { offering: id === expanded ? null : id });
}
