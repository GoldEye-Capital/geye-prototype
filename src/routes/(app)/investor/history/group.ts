import type { Transaction } from '#lib/stubs/history.ts';

// Figma splits the list into Recent and Older. Where the line falls isn't
// specified (open question 21); 30 days is a stand-in.
const RECENT_DAYS = 30;

export function groupByRecency(
	transactions: Transaction[],
	now = Date.now()
): { recent: Transaction[]; older: Transaction[] } {
	const cutoff = now - RECENT_DAYS * 86_400_000;
	const recent = transactions.filter((tx) => Date.parse(tx.date) >= cutoff);
	const older = transactions.filter((tx) => Date.parse(tx.date) < cutoff);
	return { recent, older };
}
