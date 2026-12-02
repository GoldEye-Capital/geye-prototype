import { getCapTableSummary, getShareClasses, listStakeholders } from '#lib/stubs/cap-table.ts';
import type { PageLoad } from './$types';
import { parseAsOf, parsePage, parseView } from './params.ts';

// Everything the stubs need comes from the URL, so Back, reload and shared links
// all show the same tab, date and page. Only the open tab's data is loaded.
export const load: PageLoad = ({ url }) => {
	const view = parseView(url.searchParams.get('view'));
	const asOf = parseAsOf(url.searchParams.get('as-of'));

	if (view === 'share-class') {
		return {
			view,
			asOf,
			summary: getCapTableSummary(asOf),
			shareClasses: getShareClasses(asOf)
		};
	}
	if (view === 'stakeholder') {
		const page = parsePage(url.searchParams.get('page'));
		return { view, asOf, stakeholders: listStakeholders({ asOf, page }) };
	}
	return { view, asOf };
};
