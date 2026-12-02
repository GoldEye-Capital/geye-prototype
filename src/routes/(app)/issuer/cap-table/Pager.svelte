<script lang="ts">
	import { page as appPage } from '$app/state';
	import { pageHref } from './params.ts';

	// No pager is drawn in Figma (open question 16). Links, not buttons: the page
	// number lives in the URL. Moves to lib/components/ui when a second screen
	// (Investors, Order History, Transfer History) needs it.
	let { page, pageCount, total }: { page: number; pageCount: number; total: number } = $props();
</script>

<nav aria-label="Pagination">
	{#if page > 1}
		<a href={pageHref(appPage.url, page - 1)} data-sveltekit-noscroll>Previous</a>
	{/if}
	<p>Page {page} of {pageCount} ({total} total)</p>
	{#if page < pageCount}
		<a href={pageHref(appPage.url, page + 1)} data-sveltekit-noscroll>Next</a>
	{/if}
</nav>

<style>
	nav {
		display: flex;
		align-items: center;
		gap: 16px;
	}
</style>
