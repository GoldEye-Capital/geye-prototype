import { delayList } from './delay.ts';

// Issuer Financial reporting (Figma `Financial reporting (off-rail)`, 72:2).

/** Figma: one `Most popular` list item (72:237). */
export type Report = {
	id: string;
	name: string;
	description: string;
};

/** Figma: one `Recommended for you` card (72:299). */
export type ReportCollection = {
	id: string;
	/** "Collection", or "New" for a new report. */
	badge: 'Collection' | 'New';
	title: string;
	description: string;
	action: 'View all reports' | 'Try it now';
};

const popular: Report[] = [
	{
		id: 'stakeholders-ledger',
		name: 'All Stakeholders Ledger',
		description: '[See details of stakeholders and summed quantities]'
	},
	{
		id: 'cap-table',
		name: 'Cap Table',
		description: '[Capitalization table grouped by organization]'
	},
	{
		id: 'distribution-plan',
		name: 'Distribution Plan',
		description: '[Summary of distribution plan activity]'
	},
	{
		id: 'exercises-settled',
		name: 'Exercises and Settled',
		description: '[Detailed ledger of all shares exercised and settled]'
	}
];

/** Server-side search, like the future API. Featured isn't drawn, so the stub ignores the tab. */
export function listPopularReports(query: { q: string | null }): Promise<Report[]> {
	const q = query.q?.toLowerCase();
	return delayList(
		q ? popular.filter((r) => `${r.name} ${r.description}`.toLowerCase().includes(q)) : popular
	);
}

export function listReportCollections(): Promise<ReportCollection[]> {
	return delayList<ReportCollection>([
		{
			id: 'hand-picked',
			badge: 'Collection',
			title: 'Hand picked for you',
			description: '[The reports used most often]',
			action: 'View all reports'
		},
		{
			id: 'stakeholder-comms',
			badge: 'Collection',
			title: 'Stakeholder communications',
			description: '[Reports prepared for holders and advisors]',
			action: 'View all reports'
		},
		{
			id: 'monthly',
			badge: 'Collection',
			title: 'Monthly reporting',
			description: '[A monthly read of the cap table and cash distributed]',
			action: 'View all reports'
		},
		{
			id: 'distribution-forecast',
			badge: 'New',
			title: 'Distribution forecast',
			description: '[Review cash already paid and what the next quarter holds]',
			action: 'Try it now'
		}
	]);
}
