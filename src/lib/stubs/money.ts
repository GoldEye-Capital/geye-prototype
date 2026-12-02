// Shared stub value types. Amounts are plain numbers in major units (euros, not cents).

export type Money = { amount: number; currency: string };

export function eur(amount: number): Money {
	return { amount, currency: 'EUR' };
}
