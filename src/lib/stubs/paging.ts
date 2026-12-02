import { delayList } from './delay.ts';

// One page of a paged list, shaped like a typical paged API response.
export type Page<T> = {
	rows: T[];
	/** 1-based. */
	page: number;
	pageCount: number;
	total: number;
};

/** Fake server-side paging: slice `all` to the requested page after a network wait. */
export async function delayPage<T>(all: T[], page: number, pageSize: number): Promise<Page<T>> {
	const rows = await delayList(all);
	const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
	const current = Math.min(Math.max(1, page), pageCount);
	const start = (current - 1) * pageSize;
	return {
		rows: rows.slice(start, start + pageSize),
		page: current,
		pageCount,
		total: rows.length
	};
}
