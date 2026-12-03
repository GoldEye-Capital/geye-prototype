import { parseOverlay } from '#lib/overlay.ts';
import type { LayoutLoad } from './$types';

// The open overlay comes from the URL (plan question 15). This load reads only
// the overlay params, so opening or closing an overlay reruns it but not the
// page's own load.
export const load: LayoutLoad = ({ url }) => {
	const overlay = parseOverlay(url.searchParams);
	return { overlay };
};
