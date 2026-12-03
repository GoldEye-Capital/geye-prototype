import type { SecurityQuery } from '#lib/stubs/securities.ts';
import { parseAsOf } from '#lib/params.ts';

// Securities URL state (plan question 14):
//   ?as-of=2026-10-05  the date button in the toolbar
//   ?q=jersey          search
// Sort by, Filter and Hide columns open menus that aren't drawn (open question 26).

export function parseQuery(params: URLSearchParams): SecurityQuery {
	return {
		asOf: parseAsOf(params.get('as-of')),
		q: params.get('q')?.trim() || null
	};
}
