import { delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Issuer Securities (Figma `Securities`, 69:2).

/** Figma: one row of the Securities table (69:317). */
export type Security = {
	id: string;
	name: string;
	/** Shown under the name. Every drawn row says "Security". */
	kind: 'Security';
	status: 'Open' | 'Closed';
	outstanding: number;
	holders: number;
	amountRaised: Money;
	distributedToDate: Money;
	/** ISO date. */
	nextDistribution: string;
	unitPrice: Money;
};

export type SecurityQuery = { asOf: string | null; q: string | null };

const all: Security[] = [
	security('jersey', 'Jersey', 1000, 10, 100000, 2000, 100),
	security('ticket', 'Ticket', 1500, 20, 37500, 3000, 25),
	security('sponsorship', 'Sponsorship', 500, 5, 7500, 1000, 15)
];

/** Server-side search, like the future API. `asOf` is accepted but the stub ignores it. */
export function listSecurities(query: SecurityQuery): Promise<Security[]> {
	const q = query.q?.toLowerCase();
	return delayList(q ? all.filter((s) => s.name.toLowerCase().includes(q)) : all);
}

export function findSecurity(id: string): Security | undefined {
	return all.find((s) => s.id === id);
}

function security(
	id: string,
	name: string,
	outstanding: number,
	holders: number,
	raised: number,
	distributed: number,
	price: number
): Security {
	return {
		id,
		name,
		kind: 'Security',
		status: 'Open',
		outstanding,
		holders,
		amountRaised: eur(raised),
		distributedToDate: eur(distributed),
		nextDistribution: '2026-09-30',
		unitPrice: eur(price)
	};
}
