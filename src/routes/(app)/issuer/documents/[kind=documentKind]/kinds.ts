import type { DocumentKind } from '#lib/stubs/issuer-documents.ts';

// What differs between the seven Documents frames: title, tabs and columns.
// The first tab is the default. Every table starts with Name and ends with View.

export type DocumentColumn = { id: string; label: string; date?: boolean };

export type DocumentKindConfig = {
	title: string;
	/** Figma: the Tab List layer name, used as the tab nav's label. */
	tabsLabel: string;
	tabs: { id: string; label: string }[];
	columns: DocumentColumn[];
	figma: string;
};

export const documentKindConfig: Record<DocumentKind, DocumentKindConfig> = {
	statements: {
		title: 'Statements',
		tabsLabel: 'Statement categories',
		tabs: [
			{ id: 'holdings', label: 'Holdings' },
			{ id: 'account', label: 'Account statements' }
		],
		columns: [
			{ id: 'type', label: 'Type' },
			{ id: 'asOf', label: 'As of', date: true }
		],
		figma: 'Documents-Statements (73:2)'
	},
	agreements: {
		title: 'Agreements',
		tabsLabel: 'Agreement status',
		tabs: [
			{ id: 'all', label: 'All' },
			{ id: 'draft', label: 'Draft' },
			{ id: 'sent', label: 'Sent' },
			{ id: 'signed', label: 'Signed' },
			{ id: 'executed', label: 'Executed' }
		],
		columns: [
			{ id: 'counterparty', label: 'Counterparty' },
			{ id: 'status', label: 'Status' },
			{ id: 'updated', label: 'Updated', date: true }
		],
		figma: 'Documents-Agreements (75:2)'
	},
	financials: {
		title: 'Financials',
		tabsLabel: 'Financial document types',
		tabs: [
			{ id: 'balance-sheet', label: 'Balance Sheet' },
			{ id: 'revenue', label: 'Revenue' },
			{ id: 'cash-flow', label: 'Cash Flow' }
		],
		columns: [
			{ id: 'period', label: 'Period' },
			{ id: 'type', label: 'Type' },
			{ id: 'updated', label: 'Updated', date: true }
		],
		figma: 'Documents-Financials (76:2)'
	},
	notices: {
		title: 'Notices',
		tabsLabel: 'Notice types',
		tabs: [
			{ id: 'capital-calls', label: 'Capital calls' },
			{ id: 'distributions', label: 'Distributions' },
			{ id: 'amendments', label: 'Amendments' },
			{ id: 'meeting-notices', label: 'Meeting notices' }
		],
		columns: [
			{ id: 'type', label: 'Type' },
			{ id: 'date', label: 'Date', date: true }
		],
		figma: 'Documents-Notices (77:2)'
	},
	'reports-letters': {
		title: 'Reports & Letters',
		tabsLabel: 'Report categories',
		tabs: [
			{ id: 'quarterly-letters', label: 'Quarterly letters' },
			{ id: 'investor-updates', label: 'Investor updates' },
			{ id: 'returns-performance', label: 'Returns & Performance' }
		],
		columns: [
			{ id: 'period', label: 'Period / Date' },
			{ id: 'type', label: 'Type' }
		],
		figma: 'Documents-Reports & Letters (78:2)'
	},
	'fact-sheets': {
		title: 'Fact Sheets',
		tabsLabel: 'Fact sheet categories',
		tabs: [{ id: 'all', label: 'All' }],
		columns: [
			{ id: 'offering', label: 'Share class / Offering' },
			{ id: 'updated', label: 'Updated', date: true }
		],
		figma: 'Documents-Fact sheets (79:2)'
	},
	'tax-documents': {
		title: 'Tax documents',
		tabsLabel: 'Tax years',
		// Year tabs are fixed here; in production they'd come from the data (open question 29).
		tabs: [
			{ id: 'all', label: 'All' },
			{ id: '2025', label: '2025' },
			{ id: '2024', label: '2024' }
		],
		columns: [
			{ id: 'type', label: 'Type' },
			{ id: 'year', label: 'Year' },
			{ id: 'updated', label: 'Updated', date: true }
		],
		figma: 'Documents-Tax documents (80:2)'
	}
};
