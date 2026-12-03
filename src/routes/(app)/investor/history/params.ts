import { transactionTypes, type TransactionQuery } from '#lib/stubs/history.ts';

// History URL state: the Filters panel is a GET form, so its fields are the params.
//   ?q=jersey          search
//   ?type=distribution event type
// Status and Cash flow are drawn but their options aren't (open question 21).

export function parseFilters(params: URLSearchParams): TransactionQuery {
	const q = params.get('q')?.trim() || null;
	const type = transactionTypes.find((t) => t.id === params.get('type'))?.id ?? null;
	return { q, type };
}
