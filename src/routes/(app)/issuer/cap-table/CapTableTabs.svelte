<script lang="ts">
	import { page } from '$app/state';
	import { capTableViews, viewHref, type CapTableView } from './params.ts';

	// Figma: `Tab List - Cap table view` (67:218). Each tab is a link, because the
	// tab lives in the URL (`?view=`). That makes them navigation, not ARIA tabs.
	let { current }: { current: CapTableView } = $props();
</script>

<nav aria-label="Cap table view">
	{#each capTableViews as view (view.id)}
		<a
			href={viewHref(page.url, view.id)}
			aria-current={view.id === current ? 'page' : undefined}
			data-sveltekit-noscroll
		>
			{view.label}
		</a>
	{/each}
</nav>

<style>
	nav {
		display: flex;
		gap: 8px;
	}
</style>
