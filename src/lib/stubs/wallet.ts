import { delay, delayAction, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// The investor's cash wallet. Shown on Portfolio (40:577) and Invest (44:285);
// funded through `Overlay-Deposit` (167:2).

export type Wallet = { available: Money };

/** Figma: the Deposit dialog's "From" dropdown ("Choose account"). */
export type FundingAccount = { id: string; name: string };

/** Loads that call `getWallet()` declare this, so a deposit can rerun just them. */
export const WALLET_DEPENDENCY = 'app:wallet';

// Module state so a deposit shows up when the wallet loads again. Resets on reload.
let available = 500;

export function getWallet(): Promise<Wallet> {
	return delay({ available: eur(available) });
}

export function listFundingAccounts(): Promise<FundingAccount[]> {
	return delayList([
		{ id: 'acct-1', name: 'Example Bank ••••0001' },
		{ id: 'acct-2', name: 'Sample Credit Union ••••0002' }
	]);
}

/** A money action: the balance changes only after the fake call succeeds. */
export function requestDeposit(input: { amount: number; fromAccount: string }): Promise<Wallet> {
	return delayAction(() => {
		available += input.amount;
		return { available: eur(available) };
	});
}
