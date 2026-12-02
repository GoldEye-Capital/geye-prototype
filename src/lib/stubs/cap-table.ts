import { delay, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';
import { delayPage, type Page } from './paging.ts';

// Issuer Cap Table (Figma `Cap Table`, 67:2). Only the "By share class" tab is drawn.

/** Figma: `Section - Cap table summary`. */
export type CapTableSummary = {
	/** ISO date the figures are for. */
	asOf: string;
	sharesIssued: number;
	amountRaised: Money;
};

/** Figma: one row of the Share Class table. */
export type ShareClass = {
	id: string;
	name: string;
	authorizedShares: number;
	outstandingShares: number;
	holders: number;
	amountRaised: Money;
	distributedToDate: Money;
	remainingDays: number;
	lastDistribution: Money;
};

/** Figma: the Total row. `remainingDays` isn't a sum, so totals come from the API. */
export type ShareClassTotals = Omit<ShareClass, 'id' | 'name'>;

/** Not drawn in Figma (open question 17). Only a name until the tab is designed. */
export type Stakeholder = { id: string; name: string };

const LATEST = '2026-10-05';

export function getCapTableSummary(asOf: string | null): Promise<CapTableSummary> {
	return delay({ asOf: asOf ?? LATEST, sharesIssued: 3000, amountRaised: eur(300000) });
}

export async function getShareClasses(
	asOf: string | null
): Promise<{ asOf: string; rows: ShareClass[]; totals: ShareClassTotals | null }> {
	const rows = await delayList<ShareClass>([
		{
			id: 'sc-1',
			name: 'Jersey Revenue',
			authorizedShares: 2000,
			outstandingShares: 1000,
			holders: 10,
			amountRaised: eur(100000),
			distributedToDate: eur(2000),
			remainingDays: 100,
			lastDistribution: eur(1000)
		},
		{
			id: 'sc-2',
			name: 'Ticket Revenue',
			authorizedShares: 2000,
			outstandingShares: 1500,
			holders: 20,
			amountRaised: eur(150000),
			distributedToDate: eur(3000),
			remainingDays: 100,
			lastDistribution: eur(1500)
		},
		{
			id: 'sc-3',
			name: 'Sponsorship Revenue',
			authorizedShares: 1000,
			outstandingShares: 500,
			holders: 5,
			amountRaised: eur(50000),
			distributedToDate: eur(1000),
			remainingDays: 100,
			lastDistribution: eur(500)
		}
	]);
	const totals: ShareClassTotals = {
		authorizedShares: 5000,
		outstandingShares: 3000,
		holders: 35,
		amountRaised: eur(300000),
		distributedToDate: eur(6000),
		remainingDays: 100,
		lastDistribution: eur(3000)
	};
	return { asOf: asOf ?? LATEST, rows, totals: rows.length > 0 ? totals : null };
}

export const STAKEHOLDER_PAGE_SIZE = 2;

export function listStakeholders(query: {
	asOf: string | null;
	page: number;
}): Promise<Page<Stakeholder>> {
	return delayPage(
		[
			{ id: 'st-1', name: 'Avery Example' },
			{ id: 'st-2', name: 'Blake Sample' },
			{ id: 'st-3', name: 'Casey Demo' },
			{ id: 'st-4', name: 'Drew Test' },
			{ id: 'st-5', name: 'Emery Placeholder' }
		],
		query.page,
		STAKEHOLDER_PAGE_SIZE
	);
}
