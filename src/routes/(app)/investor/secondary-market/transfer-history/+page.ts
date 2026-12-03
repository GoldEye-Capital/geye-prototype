import { parsePage } from '#lib/params.ts';
import { listTransfers } from '#lib/stubs/placeholder-lists.ts';
import type { PageLoad } from './$types';

// URL paging (`?page=2`) only. Filters aren't drawn (open question 20).
export const load: PageLoad = ({ url }) => {
	const page = parsePage(url.searchParams.get('page'));
	return { list: listTransfers({ page }) };
};
