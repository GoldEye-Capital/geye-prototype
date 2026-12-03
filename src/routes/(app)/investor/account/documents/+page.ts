import { listInvestorDocuments } from '#lib/stubs/investor-documents.ts';
import type { PageLoad } from './$types';
import { parseCategory } from './params.ts';

export const load: PageLoad = ({ url }) => {
	const category = parseCategory(url.searchParams.get('category'));
	return { category, documents: listInvestorDocuments({ category }) };
};
