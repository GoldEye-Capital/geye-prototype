import { delay, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Issuer Securities (Figma `Securities`, 69:2) and the detail (`Securities-Detail`,
// 172:4). Only the detail's Overview section is drawn. The detail stubs take the
// security id like the future API, but return the same figures for every id.

/** Figma: one row of the Securities table (69:317). */
export type Security = {
	id: string;
	name: string;
	/** Ticker, shown as "Code" on the detail. */
	code: string;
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

/** Resolves `null` for an unknown id, so the page can show a 404. */
export function getSecurity(id: string): Promise<Security | null> {
	return delay(all.find((s) => s.id === id) ?? null);
}

/** Figma: `Fund performance` (172:276). */
export type SecurityPerformance = {
	raiseAmount: Money;
	raiseProgressPercent: number;
	distributionAmount: Money;
	loanToValuePercent: number;
	debtServiceCoverageRatio: number;
	distributionPerUnit: Money;
};

/** Figma: `Capitalization` (172:358). */
export type SecurityCapitalization = {
	amountRaised: Money;
	distributed: Money;
	totalValue: Money;
	authorizedUnits: number;
	ownershipPercent: number;
	/** ISO date. */
	nextDistribution: string;
};

/** Figma: one row of `Holdings summary` (172:435). */
export type Issuance = {
	id: string;
	name: string;
	issuedTo: string;
	units: number;
	/** ISO date. */
	issueDate: string;
};

/** Figma: `Investments summary` (172:483). */
export type InvestmentsSummary = {
	investorCount: number;
	capitalRaised: Money;
	raiseTarget: Money;
	remaining: Money;
};

/** Figma: one row of `Top 5 investments by capital` (172:515). */
export type TopInvestment = {
	id: string;
	investor: string;
	units: number;
	capital: Money;
	sharePercent: number;
};

export function getSecurityPerformance(id: string): Promise<SecurityPerformance> {
	void id;
	return delay({
		raiseAmount: eur(100000),
		raiseProgressPercent: 12.34,
		distributionAmount: eur(2000),
		loanToValuePercent: 42.06,
		debtServiceCoverageRatio: 1.82,
		distributionPerUnit: eur(2.25)
	});
}

export function getSecurityCapitalization(id: string): Promise<SecurityCapitalization> {
	void id;
	return delay({
		amountRaised: eur(100000),
		distributed: eur(2000),
		totalValue: eur(102000),
		authorizedUnits: 2000,
		ownershipPercent: 12.337,
		nextDistribution: '2026-09-30'
	});
}

export function listIssuances(id: string): Promise<Issuance[]> {
	void id;
	return delayList([
		{
			id: 'iss-1',
			name: 'Jersey Unit',
			issuedTo: 'Club treasury account',
			units: 400,
			issueDate: '2026-01-15'
		},
		{
			id: 'iss-2',
			name: 'Jersey Unit',
			issuedTo: 'Primary investor book',
			units: 350,
			issueDate: '2026-03-28'
		},
		{
			id: 'iss-3',
			name: 'Jersey Unit',
			issuedTo: 'Secondary placements',
			units: 250,
			issueDate: '2026-06-12'
		}
	]);
}

export function getInvestmentsSummary(id: string): Promise<InvestmentsSummary> {
	void id;
	return delay({
		investorCount: 10,
		capitalRaised: eur(100000),
		raiseTarget: eur(200000),
		remaining: eur(100000)
	});
}

export function listTopInvestments(id: string): Promise<TopInvestment[]> {
	void id;
	return delayList([
		{ id: 'ti-1', investor: 'Avery Example', units: 170, capital: eur(17000), sharePercent: 17 },
		{ id: 'ti-2', investor: 'Blake Sample', units: 21, capital: eur(2100), sharePercent: 2.1 },
		{ id: 'ti-3', investor: 'Casey Demo', units: 20, capital: eur(2000), sharePercent: 2 }
	]);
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
		code: `EXFC-${name[0]}`,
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
