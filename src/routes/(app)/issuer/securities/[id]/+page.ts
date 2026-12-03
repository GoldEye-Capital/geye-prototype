import { error } from '@sveltejs/kit';
import {
	getInvestmentsSummary,
	getSecurity,
	getSecurityCapitalization,
	getSecurityPerformance,
	listIssuances,
	listTopInvestments
} from '#lib/stubs/securities.ts';
import type { PageLoad } from './$types';
import { parseSection } from './params.ts';

// The security itself is awaited: the whole page depends on it, and an unknown id
// must become a 404 (inside the issuer shell, via issuer/+error.svelte). The
// Overview sections are returned as promises and load on their own (plan question 12).
export const load: PageLoad = async ({ params, url }) => {
	const security = await getSecurity(params.id);
	if (!security) error(404, 'Security not found');

	const section = parseSection(url.searchParams.get('section'));
	if (section !== 'overview') return { security, section };

	return {
		security,
		section,
		performance: getSecurityPerformance(security.id),
		capitalization: getSecurityCapitalization(security.id),
		issuances: listIssuances(security.id),
		investments: getInvestmentsSummary(security.id),
		topInvestments: listTopInvestments(security.id)
	};
};
