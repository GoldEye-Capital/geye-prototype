import { getDistributionSummary, getNetWorth, listHoldings } from '#lib/stubs/portfolio.ts';
import { getWallet, WALLET_DEPENDENCY } from '#lib/stubs/wallet.ts';
import type { PageLoad } from './$types';
import { parseRange } from './range.ts';

// Plan questions 12 and 13. Return one promise per section and don't await them.
// The load returns at once, so the shell and the page frame render right away and
// each section shows its own skeleton until its promise settles.
export const load: PageLoad = ({ url, depends }) => {
	depends(WALLET_DEPENDENCY);
	const range = parseRange(url.searchParams.get('range'));
	return {
		range,
		netWorth: getNetWorth(range),
		holdings: listHoldings(),
		distributions: getDistributionSummary(),
		wallet: getWallet()
	};
};
