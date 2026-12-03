import { delay, delayAction, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Investor My Investments (Figma `Primary Market-My Investments`, 42:2).

/** Figma: `Section - Investment summary` and the "3 active investments" line. */
export type InvestmentSummary = {
	activeCount: number;
	totalNetInvestments: Money;
	averageTicket: Money;
	pendingDeployment: Money;
};

export type InvestmentStatus = 'pending' | 'completed';

/** Figma: one row of the Pending Investments or Completed list. */
export type Investment = {
	id: string;
	/** ISO date. */
	date: string;
	offering: string;
	symbol: string;
	units: number;
	price: Money;
	amount: Money;
	paymentMethod: 'WIRE';
	paymentStatus: 'Unfunded' | 'Funded';
};

export function getInvestmentSummary(): Promise<InvestmentSummary> {
	return delay({
		activeCount: 3,
		totalNetInvestments: eur(1000),
		averageTicket: eur(71.43),
		pendingDeployment: eur(210)
	});
}

const pending: Investment[] = [
	row('inv-1', '2026-11-05', 'Jersey', 'EXFC-J', 1, 100, 'Unfunded'),
	row('inv-2', '2026-11-02', 'Ticketing', 'EXFC-T', 2, 25, 'Unfunded'),
	row('inv-3', '2026-10-31', 'Sponsorship', 'EXFC-S', 1, 15, 'Unfunded')
];

const completed: Investment[] = [
	row('inv-4', '2026-10-23', 'Jersey', 'EXFC-J', 1.5, 100, 'Funded'),
	row('inv-5', '2026-10-16', 'Sponsorship', 'EXFC-S', 1, 15, 'Funded'),
	row('inv-6', '2026-10-03', 'Ticketing', 'EXFC-T', 3, 25, 'Funded')
];

/** Loads that list investments declare this, so signing can rerun just them. */
export const INVESTMENTS_DEPENDENCY = 'app:investments';

/** One call with a status filter: the two lists are the same rows in different states. */
export function listInvestments(query: { status: InvestmentStatus }): Promise<Investment[]> {
	return delayList(query.status === 'pending' ? pending : completed);
}

function row(
	id: string,
	date: string,
	offering: string,
	symbol: string,
	units: number,
	price: number,
	paymentStatus: Investment['paymentStatus']
): Investment {
	return {
		id,
		date,
		offering,
		symbol,
		units,
		price: eur(price),
		amount: eur(units * price),
		paymentMethod: 'WIRE',
		paymentStatus
	};
}

/** Figma: the summary in `Overlay-Investment Sign & Invest` (164:556). Resolves `null` for an unknown id. */
export function getInvestment(id: string): Promise<Investment | null> {
	return delay([...pending, ...completed].find((i) => i.id === id) ?? null);
}

/**
 * A money action: sign the subscription agreement for a pending investment.
 * What state a signed investment is in isn't drawn (open question 33); the stub
 * moves it from Pending to Completed so the change is visible.
 */
export function signInvestment(input: { id: string; fullName: string }): Promise<void> {
	return delayAction(() => {
		const index = pending.findIndex((i) => i.id === input.id);
		if (index === -1) throw new Error('[Stub error: investment is not pending]');
		const [signed] = pending.splice(index, 1);
		completed.unshift({ ...signed, paymentStatus: 'Funded' });
	});
}
