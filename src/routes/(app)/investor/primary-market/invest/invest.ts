// Estimate for the inline invest form (Figma `Invest`, 174:268): units = amount / price.
// The real price and units come from the API when the order is reviewed.

export function estimateUnits(amount: number, unitPrice: number): number {
	if (!Number.isFinite(amount) || amount <= 0 || unitPrice <= 0) return 0;
	return amount / unitPrice;
}
