import { hrefWith } from '#lib/url.ts';
import type { DocumentKindConfig } from './kinds.ts';

// Documents URL state (plan questions 10 and 14):
//   ?tab=draft   the open tab. The kind's first tab is the default and is left out.
//   ?q=jersey    search. Changing the tab keeps the search.

type Url = { pathname: string; search: string };

export function parseTab(config: DocumentKindConfig, value: string | null): string {
	return config.tabs.find((t) => t.id === value)?.id ?? config.tabs[0].id;
}

export function parseSearch(value: string | null): string | null {
	return value?.trim() || null;
}

export function tabHref(url: Url, config: DocumentKindConfig, tab: string): string {
	return hrefWith(url, { tab: tab === config.tabs[0].id ? null : tab });
}

/** The tab to carry over when the search form submits. */
export function tabParam(config: DocumentKindConfig, tab: string): string | null {
	return tab === config.tabs[0].id ? null : tab;
}
