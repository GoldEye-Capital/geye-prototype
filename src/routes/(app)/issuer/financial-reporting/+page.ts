import { listPopularReports, listReportCollections } from '#lib/stubs/reports.ts';
import type { PageLoad } from './$types';
import { parseTab } from './params.ts';

export const load: PageLoad = ({ url }) => {
	const tab = parseTab(url.searchParams.get('tab'));
	const q = url.searchParams.get('q')?.trim() || null;
	if (tab !== 'all') return { tab, q };
	return { tab, q, popular: listPopularReports({ q }), collections: listReportCollections() };
};
