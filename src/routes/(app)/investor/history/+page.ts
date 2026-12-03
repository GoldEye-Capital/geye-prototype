import { listTransactions } from '#lib/stubs/history.ts';
import type { PageLoad } from './$types';
import { parseFilters } from './params.ts';

export const load: PageLoad = ({ url }) => {
	const filters = parseFilters(url.searchParams);
	return { filters, transactions: listTransactions(filters) };
};
