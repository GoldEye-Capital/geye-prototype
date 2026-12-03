import { hrefWith } from '#lib/url.ts';

// Financial reporting URL state (plan questions 10 and 14):
//   ?tab=featured  the Report lists tab. Default (all) is left out. Featured isn't drawn.
//   ?q=ledger      search. Changing the tab keeps the search.

type Url = { pathname: string; search: string };

export const reportTabs = [
	{ id: 'all', label: 'All Reports' },
	{ id: 'featured', label: 'Featured' }
] as const;

export type ReportTab = (typeof reportTabs)[number]['id'];

export function parseTab(value: string | null): ReportTab {
	return reportTabs.find((t) => t.id === value)?.id ?? 'all';
}

export function tabHref(url: Url, tab: ReportTab): string {
	return hrefWith(url, { tab: tab === 'all' ? null : tab });
}
