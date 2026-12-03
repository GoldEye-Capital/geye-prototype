import { delay, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Issuer Dashboard (Figma `Dashboard`, 65:2).

/** Figma: `Your Tasks` (65:218). Two kinds of task card, told apart by `kind`. */
export type Task =
	| { id: string; kind: 'verify-bank-accounts'; count: number }
	| {
			id: string;
			kind: 'approve-distribution';
			period: string;
			/** ISO date. */
			recordDate: string;
			status: 'Review Required';
			count: number;
	  };

/** Figma: `Capital mix` in the Snapshot sidebar (65:285). Percentages, 0–100. */
export type CapitalMix = {
	raiseToTargetPercent: number;
	nextPayoutPercent: number;
	/** ISO date shown in the "Next payout (Sep 30)" label. */
	nextPayoutDate: string;
	investmentFillPercent: number;
};

/** Figma: one `Recommendations` card (65:322). */
export type Recommendation = {
	id: string;
	title: string;
	description: string;
	action: string;
};

/** Figma: the four figures under the Snapshot (65:347). */
export type KeyFigures = {
	amountRaised: Money;
	distributedToDate: Money;
	sharesIssued: number;
	/** ISO date. */
	nextDistributionDate: string;
};

export function listTasks(): Promise<Task[]> {
	return delayList<Task>([
		{ id: 'task-1', kind: 'verify-bank-accounts', count: 1 },
		{
			id: 'task-2',
			kind: 'approve-distribution',
			period: 'Q3 2026',
			recordDate: '2026-09-15',
			status: 'Review Required',
			count: 1
		}
	]);
}

export function getCapitalMix(): Promise<CapitalMix> {
	return delay({
		raiseToTargetPercent: 56,
		nextPayoutPercent: 74,
		nextPayoutDate: '2026-09-30',
		investmentFillPercent: 24
	});
}

export function listRecommendations(): Promise<Recommendation[]> {
	return delayList([
		{
			id: 'rec-1',
			title: 'Holder-of-record list',
			description: '[Export the holder list for the next record date]',
			action: 'Export holder list'
		},
		{
			id: 'rec-2',
			title: '17 cap table health checks',
			description: '[We flag data that deserves extra attention]',
			action: 'Check cap table health'
		}
	]);
}

export function getKeyFigures(): Promise<KeyFigures> {
	return delay({
		amountRaised: eur(300000),
		distributedToDate: eur(6000),
		sharesIssued: 3000,
		nextDistributionDate: '2026-09-30'
	});
}
