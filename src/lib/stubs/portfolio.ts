import { delay, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Investor Portfolio (Figma `Portfolio-Portfolio`, 40:2).
// One function per future API call. Shapes follow what the frame shows.

export const performanceRanges = ['1W', '1M', '3M', '6M', 'YTD', '1Y', 'ALL'] as const;
export type PerformanceRange = (typeof performanceRanges)[number];

/** Figma: `Section - Balance overview`. */
export type NetWorth = {
	total: Money;
	change: Money;
	changePercent: number;
	range: PerformanceRange;
	/** Chart points. The chart itself is a placeholder. */
	points: { date: string; value: number }[];
};

/** Figma: one row of `Section - Holdings table`. */
export type Holding = {
	id: string;
	name: string;
	ticker: string;
	allocationPercent: number;
	quantity: number;
	price: Money;
	value: Money;
	quarterReturnPercent: number;
	returnPercent: number;
};

/** Figma: `Numbered List - Payout schedule`. */
export type Payout = {
	period: string;
	amount: Money;
	status: 'paid' | 'next' | 'scheduled';
	date: string;
};

/** Figma: the Distributions section on Portfolio. */
export type DistributionSummary = {
	received: Money;
	scheduled: Money;
	programTotal: Money;
	ytdReturnPercent: number;
	payouts: Payout[];
};

/** Figma: the Wallet card in the Portfolio sidebar. */
export type Wallet = { available: Money };

export function getNetWorth(range: PerformanceRange): Promise<NetWorth> {
	return delay({
		total: eur(1500),
		change: eur(25.5),
		changePercent: 2.5,
		range,
		points: [
			{ date: '2026-11-01', value: 1024.5 },
			{ date: '2026-12-01', value: 1050 }
		]
	});
}

export function listHoldings(): Promise<Holding[]> {
	return delayList([
		{
			id: 'h-1',
			name: 'Jersey',
			ticker: 'EXFC-J',
			allocationPercent: 50,
			quantity: 5,
			price: eur(100),
			value: eur(500),
			quarterReturnPercent: 1.0,
			returnPercent: 2.0
		},
		{
			id: 'h-2',
			name: 'Ticketing',
			ticker: 'EXFC-T',
			allocationPercent: 30,
			quantity: 12,
			price: eur(25),
			value: eur(300),
			quarterReturnPercent: 1.0,
			returnPercent: 3.0
		},
		{
			id: 'h-3',
			name: 'Sponsorship',
			ticker: 'EXFC-S',
			allocationPercent: 20,
			quantity: 10,
			price: eur(20),
			value: eur(200),
			quarterReturnPercent: -0.5,
			returnPercent: 1.5
		}
	]);
}

export function getDistributionSummary(): Promise<DistributionSummary> {
	return delay({
		received: eur(80),
		scheduled: eur(120),
		programTotal: eur(200),
		ytdReturnPercent: 2.0,
		payouts: [
			{ period: 'Q1 2026', amount: eur(40), status: 'paid', date: '2026-03-31' },
			{ period: 'Q2 2026', amount: eur(40), status: 'paid', date: '2026-06-30' },
			{ period: 'Q3 2026', amount: eur(60), status: 'next', date: '2026-09-30' },
			{ period: 'Q4 2026', amount: eur(60), status: 'scheduled', date: '2026-12-31' }
		]
	});
}

export function getWallet(): Promise<Wallet> {
	return delay({ available: eur(500) });
}
