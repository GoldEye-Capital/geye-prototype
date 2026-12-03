import { delayList } from './delay.ts';

// Issuer Documents: seven Figma frames with one structure (`Documents-Statements`
// 73:2, `-Agreements` 75:2, `-Financials` 76:2, `-Notices` 77:2,
// `-Reports & Letters` 78:2, `-Fact sheets` 79:2, `-Tax documents` 80:2).

export const documentKinds = [
	'statements',
	'agreements',
	'financials',
	'notices',
	'reports-letters',
	'fact-sheets',
	'tax-documents'
] as const;

export type DocumentKind = (typeof documentKinds)[number];

export function isDocumentKind(value: string): value is DocumentKind {
	return (documentKinds as readonly string[]).includes(value);
}

/**
 * One row. Every frame's table is a name, two or three plain text or date
 * columns, and a View button, so the columns are a map keyed by column id.
 */
export type IssuerDocument = {
	id: string;
	name: string;
	/** The tab it's listed under. */
	tab: string;
	/** Column id → value. Dates are ISO strings. */
	values: Record<string, string>;
};

export type DocumentQuery = { kind: DocumentKind; tab: string; q: string | null };

const rows: Record<DocumentKind, IssuerDocument[]> = {
	statements: [
		doc('st-1', 'Jersey Revenue Unit holdings', 'holdings', {
			type: 'Holdings summary',
			asOf: '2026-09-30'
		}),
		doc('st-2', 'Ticket Revenue Unit holdings', 'holdings', {
			type: 'Holdings summary',
			asOf: '2026-09-30'
		}),
		doc('st-3', 'Q3 2026 account statement', 'account', {
			type: 'Account statement',
			asOf: '2026-09-30'
		})
	],
	agreements: [
		doc('ag-1', 'Jersey Revenue Unit Agreement', 'executed', {
			counterparty: 'Example Apparel Co.',
			status: 'Executed',
			updated: '2026-08-28'
		}),
		doc('ag-2', 'Ticket Revenue Unit Agreement', 'signed', {
			counterparty: 'Example Stadium Authority',
			status: 'Signed',
			updated: '2026-09-18'
		}),
		doc('ag-3', 'Platform Services Agreement', 'draft', {
			counterparty: 'Example Platform',
			status: 'Draft',
			updated: '2026-10-06'
		})
	],
	financials: [
		doc('fi-1', 'Balance sheet, Q3 2026', 'balance-sheet', {
			period: 'Q3 2026',
			type: 'Balance Sheet',
			updated: '2026-10-04'
		}),
		doc('fi-2', 'Balance sheet, Q2 2026', 'balance-sheet', {
			period: 'Q2 2026',
			type: 'Balance Sheet',
			updated: '2026-07-04'
		}),
		doc('fi-3', 'Revenue, Q3 2026', 'revenue', {
			period: 'Q3 2026',
			type: 'Revenue',
			updated: '2026-10-04'
		})
	],
	notices: [
		doc('no-1', 'Capital call notice, Capital Project 1', 'capital-calls', {
			type: 'Capital call',
			date: '2026-10-01'
		}),
		doc('no-2', 'Capital call notice, Capital Project 2', 'capital-calls', {
			type: 'Capital call',
			date: '2026-09-01'
		}),
		doc('no-3', 'Q3 2026 distribution notice', 'distributions', {
			type: 'Distribution',
			date: '2026-09-15'
		})
	],
	'reports-letters': [
		doc('rl-1', 'Letter to investors, Q3 2026', 'quarterly-letters', {
			period: 'Q3 2026',
			type: 'Quarterly letter'
		}),
		doc('rl-2', 'Letter to investors, Q2 2026', 'quarterly-letters', {
			period: 'Q2 2026',
			type: 'Quarterly letter'
		})
	],
	'fact-sheets': [
		doc('fs-1', 'Jersey Revenue fact sheet', 'all', {
			offering: 'Jersey Revenue Unit Plan',
			updated: '2026-09-12'
		}),
		doc('fs-2', 'Ticket Revenue fact sheet', 'all', {
			offering: 'Ticket Revenue Unit Plan',
			updated: '2026-09-12'
		})
	],
	'tax-documents': [
		doc('tx-1', 'Jersey Revenue Unit 1099-DIV', '2025', {
			type: '1099-DIV',
			year: '2025',
			updated: '2026-01-28'
		}),
		doc('tx-2', 'Platform fee 1099-MISC', '2025', {
			type: '1099-MISC',
			year: '2025',
			updated: '2026-01-28'
		}),
		doc('tx-3', 'Jersey Revenue Unit 1099-DIV', '2024', {
			type: '1099-DIV',
			year: '2024',
			updated: '2025-01-30'
		})
	]
};

/** `tab: 'all'` lists every tab. Server-side search, like the future API. */
export function listIssuerDocuments(query: DocumentQuery): Promise<IssuerDocument[]> {
	const q = query.q?.toLowerCase();
	return delayList(
		rows[query.kind].filter(
			(d) =>
				(query.tab === 'all' || d.tab === query.tab) && (!q || d.name.toLowerCase().includes(q))
		)
	);
}

function doc(
	id: string,
	name: string,
	tab: string,
	values: Record<string, string>
): IssuerDocument {
	return { id, name, tab, values };
}
