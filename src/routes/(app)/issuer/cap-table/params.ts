import { hrefWith } from '#lib/url.ts';

export { parseAsOf, parsePage } from '#lib/params.ts';

// Cap Table URL state (plan questions 10 and 14):
//   ?view=stakeholder   which tab. Default (share-class) is left out.
//   ?as-of=2026-10-05   the "As of" filter. Missing means latest.
//   ?page=2             paging, only on tabs that page. Page 1 is left out.
// Changing the tab or a filter drops `page`, so you never land on a page that doesn't exist.

type Url = { pathname: string; search: string };

export const capTableViews = [
	{ id: 'share-class', label: 'By share class' },
	{ id: 'stakeholder', label: 'By stakeholder' },
	{ id: 'issuance', label: 'By issuance' },
	{ id: 'access', label: 'Access' }
] as const;

export type CapTableView = (typeof capTableViews)[number]['id'];

const DEFAULT_VIEW: CapTableView = 'share-class';

export function parseView(value: string | null): CapTableView {
	return capTableViews.find((v) => v.id === value)?.id ?? DEFAULT_VIEW;
}

export function viewHref(url: Url, view: CapTableView): string {
	return hrefWith(url, { view: view === DEFAULT_VIEW ? null : view, page: null });
}

export function pageHref(url: Url, page: number): string {
	return hrefWith(url, { page: page === 1 ? null : page });
}

/** The tab to carry over when the "As of" form submits. */
export function viewParam(view: CapTableView): string | null {
	return view === DEFAULT_VIEW ? null : view;
}
