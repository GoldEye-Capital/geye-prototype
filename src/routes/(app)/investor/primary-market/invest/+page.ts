import { getOffering, listOfferings } from '#lib/stubs/offerings.ts';
import { getWallet, WALLET_DEPENDENCY } from '#lib/stubs/wallet.ts';
import type { PageLoad } from './$types';
import { parseOffering } from './params.ts';

// One promise per section, not awaited (plan question 12). The expanded row's
// details load only when `?offering=` is set.
export const load: PageLoad = ({ url, depends }) => {
	depends(WALLET_DEPENDENCY);
	const offering = parseOffering(url.searchParams.get('offering'));
	return {
		offering,
		offerings: listOfferings(),
		details: offering ? getOffering(offering) : null,
		wallet: getWallet()
	};
};
