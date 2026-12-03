import { getCommitmentSummary, listDistributions } from '#lib/stubs/distributions.ts';
import type { PageLoad } from './$types';
import { parseActivity, parseOffering } from './params.ts';

// The Offering tab filters both sections; the Capital activity tab only the list.
export const load: PageLoad = ({ url }) => {
	const offering = parseOffering(url.searchParams.get('offering'));
	const activity = parseActivity(url.searchParams.get('activity'));
	return {
		offering,
		activity,
		summary: getCommitmentSummary({ offering }),
		distributions: listDistributions({ offering, activity })
	};
};
