import { delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Investor History (Figma `More-History`, 52:2).

export const transactionTypes = [
	{ id: 'investment', label: 'Investment' },
	{ id: 'distribution', label: 'Distribution' }
] as const;

export type TransactionType = (typeof transactionTypes)[number]['id'];

/** Figma: one row of the Recent or Older list (52:190). */
export type Transaction = {
	id: string;
	type: TransactionType;
	/** "Invested in Jersey Revenue", "Q2 2026 · Ticket Revenue · Cash distribution". */
	title: string;
	amount: Money;
	/** ISO date. */
	date: string;
	/** Investments only: "1.5 shares at 100,00 €". */
	units?: number;
	unitPrice?: Money;
};

export type TransactionQuery = { q: string | null; type: TransactionType | null };

// Dates are relative to today so the stub always shows both Recent and Older.
function daysAgo(days: number): string {
	return new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10);
}

function invested(
	id: string,
	offering: string,
	days: number,
	units: number,
	price: number
): Transaction {
	return {
		id,
		type: 'investment',
		title: `Invested in ${offering}`,
		amount: eur(units * price),
		date: daysAgo(days),
		units,
		unitPrice: eur(price)
	};
}

const all: Transaction[] = [
	invested('tx-1', 'Jersey Revenue', 5, 1.5, 100),
	invested('tx-2', 'Sponsorship Revenue', 12, 1, 15),
	invested('tx-3', 'Ticket Revenue', 40, 3, 25),
	{
		id: 'tx-4',
		type: 'distribution',
		title: 'Q3 2026 · Jersey Revenue · Cash distribution',
		amount: eur(11.9),
		date: daysAgo(63)
	},
	invested('tx-5', 'Sponsorship Revenue', 90, 4, 15)
];

/** Server-side search and filter, like the future API. */
export function listTransactions(query: TransactionQuery): Promise<Transaction[]> {
	const q = query.q?.toLowerCase();
	return delayList(
		all.filter(
			(tx) => (!q || tx.title.toLowerCase().includes(q)) && (!query.type || tx.type === query.type)
		)
	);
}
