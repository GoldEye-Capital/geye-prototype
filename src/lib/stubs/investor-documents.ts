import { delayList } from './delay.ts';

// Investor Documents (Figma `Account-Documents`, 63:2). Figma draws only the
// empty state, so a row is the minimum any document list needs (open question 24).

export const documentCategories = [
	{ id: 'all', label: 'All documents' },
	{ id: 'statements', label: 'Statements' },
	{ id: 'tax', label: 'Tax documents' },
	{ id: 'fact-sheets', label: 'Fact sheets' },
	{ id: 'agreements', label: 'Agreements' },
	{ id: 'uploads', label: 'Uploads' },
	{ id: 'other', label: 'Other documents' }
] as const;

export type DocumentCategory = (typeof documentCategories)[number]['id'];

export type InvestorDocument = {
	id: string;
	name: string;
	category: Exclude<DocumentCategory, 'all'>;
	/** ISO date. */
	date: string;
};

const all: InvestorDocument[] = [
	{ id: 'doc-1', name: 'Q3 2026 statement', category: 'statements', date: '2026-10-01' },
	{ id: 'doc-2', name: '2025 tax summary', category: 'tax', date: '2026-01-28' },
	{ id: 'doc-3', name: 'Jersey Revenue fact sheet', category: 'fact-sheets', date: '2026-09-12' }
];

export function listInvestorDocuments(query: {
	category: DocumentCategory;
}): Promise<InvestorDocument[]> {
	return delayList(
		query.category === 'all' ? all : all.filter((d) => d.category === query.category)
	);
}
