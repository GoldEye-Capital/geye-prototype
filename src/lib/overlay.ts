import { goto } from '$app/navigation';
import { page } from '$app/state';
import { hrefWith } from '#lib/url.ts';

// Overlays (plan question 15). An open overlay is part of the URL:
//   ?overlay=profile-menu
//   ?overlay=deposit
//   ?overlay=sign-invest&investment=inv-1
// so Back closes it and a link (or a reload) opens it again over the same page.
// The role layout's `+layout.ts` reads these params and loads the overlay's data.
// SvelteKit reruns a `load` only when a search param it read changes, so opening
// an overlay doesn't rerun the page's own `load`.
//
// Not shallow routing: `goto(..., { shallow: true })` skips `load`, so the
// overlay's data couldn't come from a load function. See docs/DECISIONS.md.

export type Overlay =
	{ id: 'profile-menu' } | { id: 'deposit' } | { id: 'sign-invest'; investment: string };

type Url = { pathname: string; search: string };

const PARAMS = ['overlay', 'investment'] as const;

export function parseOverlay(params: URLSearchParams): Overlay | null {
	switch (params.get('overlay')) {
		case 'profile-menu':
			return { id: 'profile-menu' };
		case 'deposit':
			return { id: 'deposit' };
		case 'sign-invest': {
			const investment = params.get('investment');
			return investment ? { id: 'sign-invest', investment } : null;
		}
		default:
			return null;
	}
}

export function overlayHref(url: Url, overlay: Overlay | null): string {
	const changes: Record<string, string | null> = Object.fromEntries(PARAMS.map((p) => [p, null]));
	if (overlay) {
		changes.overlay = overlay.id;
		if (overlay.id === 'sign-invest') changes.investment = overlay.investment;
	}
	return hrefWith(url, changes);
}

/**
 * Open an overlay over the current page. The history entry is marked
 * (`page.state.overlayOpened`), so closing can step back instead of adding an entry.
 */
export function openOverlay(overlay: Overlay): Promise<void> {
	return goto(overlayHref(page.url, overlay), {
		reset: false,
		state: { overlayOpened: true }
	});
}

/**
 * Close the open overlay. Opened from this page: go back, so Back and Close
 * behave the same. Opened from a link or a reload: replace the entry with the
 * page without the overlay.
 */
export function closeOverlay(): Promise<void> {
	if (page.state.overlayOpened) {
		history.back();
		return Promise.resolve();
	}
	return goto(overlayHref(page.url, null), { reset: false, replace: true });
}
