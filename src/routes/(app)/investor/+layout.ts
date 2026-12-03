import { parseOverlay } from '#lib/overlay.ts';
import { getInvestment } from '#lib/stubs/investments.ts';
import { getWallet, listFundingAccounts } from '#lib/stubs/wallet.ts';
import type { LayoutLoad } from './$types';

// The open overlay comes from the URL (plan question 15). This load reads only
// the overlay params, so opening or closing an overlay reruns it but not the
// page's own load.
export const load: LayoutLoad = ({ url }) => {
	const overlay = parseOverlay(url.searchParams);
	if (overlay?.id === 'deposit') return { overlay, deposit: loadDeposit() };
	if (overlay?.id === 'sign-invest')
		return { overlay, investment: getInvestment(overlay.investment) };
	return { overlay };
};

// One promise for the dialog body: it needs both before the form can render.
// Not tied to the wallet dependency, so refreshing the wallet after a deposit
// doesn't reload the open dialog.
async function loadDeposit() {
	const [accounts, wallet] = await Promise.all([listFundingAccounts(), getWallet()]);
	return { accounts, wallet };
}
