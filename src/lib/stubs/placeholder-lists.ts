import { delayPage, type Page } from './paging.ts';

// Investors (93:427), Order History (48:2) and Transfer History (50:2) are empty
// frames in Figma (open question 20). These stubs exist only to wire URL paging,
// so each row is just an id and a label until the columns are designed.

export type PlaceholderRow = { id: string; label: string };

export const PLACEHOLDER_PAGE_SIZE = 2;

function rows(prefix: string, labels: string[]): PlaceholderRow[] {
	return labels.map((label, i) => ({ id: `${prefix}-${i + 1}`, label }));
}

export function listInvestors(query: { page: number }): Promise<Page<PlaceholderRow>> {
	return delayPage(
		rows('investor', [
			'Avery Example',
			'Blake Sample',
			'Casey Demo',
			'Drew Test',
			'Emery Placeholder'
		]),
		query.page,
		PLACEHOLDER_PAGE_SIZE
	);
}

export function listOrders(query: { page: number }): Promise<Page<PlaceholderRow>> {
	return delayPage(
		rows('order', ['[Order 1]', '[Order 2]', '[Order 3]', '[Order 4]', '[Order 5]']),
		query.page,
		PLACEHOLDER_PAGE_SIZE
	);
}

export function listTransfers(query: { page: number }): Promise<Page<PlaceholderRow>> {
	return delayPage(
		rows('transfer', ['[Transfer 1]', '[Transfer 2]', '[Transfer 3]']),
		query.page,
		PLACEHOLDER_PAGE_SIZE
	);
}
