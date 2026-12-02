/**
 * A link to the current page with some search params changed. `null` removes a param.
 * Used for URL state: tabs, filters, paging, chart range.
 * The pathname comes from `page.url`, which already includes the base path,
 * so the result is as safe as a `resolve()` link.
 */
export function hrefWith(
	url: { pathname: string; search: string },
	changes: Record<string, string | number | null>
): string {
	const params = new URLSearchParams(url.search);
	for (const [key, value] of Object.entries(changes)) {
		if (value === null) params.delete(key);
		else params.set(key, String(value));
	}
	const search = params.toString();
	return search ? `${url.pathname}?${search}` : url.pathname;
}
