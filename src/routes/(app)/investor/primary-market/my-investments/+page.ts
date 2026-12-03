import {
	getInvestmentSummary,
	INVESTMENTS_DEPENDENCY,
	listInvestments
} from '#lib/stubs/investments.ts';
import type { PageLoad } from './$types';

// One promise per section, not awaited (plan question 12).
export const load: PageLoad = ({ depends }) => {
	depends(INVESTMENTS_DEPENDENCY);
	return {
		summary: getInvestmentSummary(),
		pending: listInvestments({ status: 'pending' }),
		completed: listInvestments({ status: 'completed' })
	};
};
