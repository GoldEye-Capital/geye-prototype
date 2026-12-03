import { delay, delayList } from './delay.ts';
import { eur, type Money } from './money.ts';

// Investor Invest (Figma `Primary Market-Invest`, 44:2, and its expanded row
// `Overlay-Invest offering dropdown`, 174:4).

/** Figma: one row of the Offerings table. */
export type Offering = {
	id: string;
	name: string;
	symbol: string;
	price: Money;
	aprPercent: number;
	maturityYears: number;
};

/** Figma: `Offering details` in the expanded row (174:179). */
export type OfferingDetails = Offering & {
	status: 'Open' | 'Closed';
	unitsAvailable: number;
	minInvestment: Money;
	settlement: string;
	currency: string;
	issuer: string;
	assetClass: string;
	structure: string;
	about: string;
};

const offerings: Offering[] = [
	{
		id: 'EXFC-S',
		name: 'Sponsorship',
		symbol: 'EXFC-S',
		price: eur(15),
		aprPercent: 4.3,
		maturityYears: 5
	},
	{
		id: 'EXFC-T',
		name: 'Ticketing',
		symbol: 'EXFC-T',
		price: eur(25),
		aprPercent: 4.3,
		maturityYears: 5
	},
	{
		id: 'EXFC-J',
		name: 'Jersey',
		symbol: 'EXFC-J',
		price: eur(100),
		aprPercent: 4.3,
		maturityYears: 5
	}
];

export function listOfferings(): Promise<Offering[]> {
	return delayList(offerings);
}

/** Resolves `null` for an unknown id. */
export function getOffering(id: string): Promise<OfferingDetails | null> {
	const offering = offerings.find((o) => o.id === id);
	return delay(
		offering
			? {
					...offering,
					status: 'Open',
					unitsAvailable: 250000,
					minInvestment: offering.price,
					settlement: 'Portfolio',
					currency: 'EUR',
					issuer: 'Club',
					assetClass: offering.name,
					structure: 'Cashflow',
					about: '[About the offering: what the club raises capital for]'
				}
			: null
	);
}
