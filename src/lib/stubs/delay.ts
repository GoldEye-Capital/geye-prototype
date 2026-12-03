import { stubSettings } from './mode.svelte.ts';

// Every stub resolves through one of these, so all fake calls behave like a
// network call: async, a short wait, and they can fail.

const NORMAL_MS = 400;
const SLOW_MS = 3000;

async function wait() {
	const ms = stubSettings.mode === 'slow' ? SLOW_MS : NORMAL_MS;
	await new Promise((resolve) => setTimeout(resolve, ms));
	if (stubSettings.mode === 'error') throw new Error('[Stub error: request failed]');
}

/** Resolve a single object after a fake network wait. */
export async function delay<T>(value: T): Promise<T> {
	await wait();
	return value;
}

/** Resolve a list after a fake network wait. Returns no rows in `empty` mode. */
export async function delayList<T>(rows: T[]): Promise<T[]> {
	await wait();
	return stubSettings.mode === 'empty' ? [] : rows;
}

/**
 * A fake write (a money action). Waits like a network call, can fail in `error`
 * mode, and only then runs `apply`, so stub state never changes before the call
 * "succeeds". Screens must not update before this resolves.
 */
export async function delayAction<T>(apply: () => T): Promise<T> {
	await wait();
	return apply();
}
