import { delay, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Issuer Distributions (Figma `Distributions`, 71:2).

export const offeringFilters = [
	{ id: 'all', label: 'All' },
	{ id: 'jersey', label: 'Jersey' },
	{ id: 'sponsorship', label: 'Sponsorship' },
	{ id: 'ticket', label: 'Ticket' }
] as const;

export type OfferingFilter = (typeof offeringFilters)[number]['id'];

export const capitalActivities = [
	{ id: 'history', label: 'History' },
	{ id: 'active', label: 'Active' }
] as const;

export type CapitalActivity = (typeof capitalActivities)[number]['id'];

/** Figma: `Section - Commitment Summary` (71:235). */
export type CommitmentSummary = {
	offeringCapital: Money;
	distributedToDate: Money;
	currentDistribution: Money;
	readyForTransfer: Money;
	pendingWireFollowUps: number;
	unitsOutstanding: number;
};

/** Figma: one row of `Section - Distributions` (71:333). */
export type Distribution = {
	id: string;
	/** "Jersey Revenue · Q3 2026 Distribution (CASH)". */
	name: string;
	offering: Exclude<OfferingFilter, 'all'>;
	status: 'Active' | 'Paid';
	/** ISO date. */
	scheduledRelease: string;
	unpaidInvestors: number;
	totalInvestors: number;
	amount: Money;
};

/** The list plus the count on each Capital activity tab ("History 9", "Active 3"). */
export type DistributionList = {
	rows: Distribution[];
	counts: Record<CapitalActivity, number>;
};

export function getCommitmentSummary(query: {
	offering: OfferingFilter;
}): Promise<CommitmentSummary> {
	void query;
	return delay({
		offeringCapital: eur(300000),
		distributedToDate: eur(6000),
		currentDistribution: eur(3420),
		readyForTransfer: eur(3311.04),
		pendingWireFollowUps: 10,
		unitsOutstanding: 3000
	});
}

const all: Distribution[] = [
	row('d-1', 'Jersey Revenue', 'jersey', 'Q3 2026', 'Active', '2026-09-30', 10, 10, 2520),
	row('d-2', 'Sponsorship Revenue', 'sponsorship', 'Q3 2026', 'Active', '2026-09-30', 0, 5, 185.63),
	row('d-3', 'Ticket Revenue', 'ticket', 'Q3 2026', 'Active', '2026-09-30', 0, 20, 714.38),
	row('d-4', 'Jersey Revenue', 'jersey', 'Q2 2026', 'Paid', '2026-06-30', 0, 10, 1190),
	row('d-5', 'Ticket Revenue', 'ticket', 'Q2 2026', 'Paid', '2026-06-30', 0, 20, 1705)
];

export async function listDistributions(query: {
	offering: OfferingFilter;
	activity: CapitalActivity;
}): Promise<DistributionList> {
	const inOffering = all.filter((d) => query.offering === 'all' || d.offering === query.offering);
	const isActive = (d: Distribution) => d.status === 'Active';
	const rows = await delayList(
		inOffering.filter((d) => (query.activity === 'active' ? isActive(d) : !isActive(d)))
	);
	return {
		rows,
		counts: {
			history: inOffering.filter((d) => !isActive(d)).length,
			active: inOffering.filter(isActive).length
		}
	};
}

function row(
	id: string,
	offeringName: string,
	offering: Distribution['offering'],
	period: string,
	status: Distribution['status'],
	scheduledRelease: string,
	unpaidInvestors: number,
	totalInvestors: number,
	amount: number
): Distribution {
	return {
		id,
		name: `${offeringName} · ${period} Distribution (CASH)`,
		offering,
		status,
		scheduledRelease,
		unpaidInvestors,
		totalInvestors,
		amount: eur(amount)
	};
}
