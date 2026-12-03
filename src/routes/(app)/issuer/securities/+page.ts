import { listSecurities } from '#lib/stubs/securities.ts';
import type { PageLoad } from './$types';
import { parseQuery } from './params.ts';

export const load: PageLoad = ({ url }) => {
	const query = parseQuery(url.searchParams);
	return { query, securities: listSecurities(query) };
};
