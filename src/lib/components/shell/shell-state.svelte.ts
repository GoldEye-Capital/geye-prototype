import { SvelteSet } from 'svelte/reactivity';

// Shell UI state. Module-level, so it survives page changes and switching portals.
// Not persisted: a reload resets it. Not in the URL: it's a view preference, not a place.

export const shell = $state({ collapsed: false });

/** Groups the user has closed. Every group starts open, as Figma draws them. */
const closedGroups = new SvelteSet<string>();

export function toggleCollapsed() {
	shell.collapsed = !shell.collapsed;
}

export function isGroupOpen(id: string) {
	return !closedGroups.has(id);
}

export function toggleGroup(id: string) {
	if (closedGroups.has(id)) closedGroups.delete(id);
	else closedGroups.add(id);
}
