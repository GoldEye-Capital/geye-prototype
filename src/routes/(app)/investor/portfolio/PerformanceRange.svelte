<script lang="ts">
	import { page } from '$app/state';
	import { performanceRanges, type PerformanceRange } from '#lib/stubs/portfolio.ts';
	import { rangeHref } from './range.ts';

	// Figma: `Performance range` (40:225). Links, not buttons: the range lives in the URL.
	let { current }: { current: PerformanceRange } = $props();
</script>

<nav aria-label="Performance range">
	{#each performanceRanges as range (range)}
		<a
			href={rangeHref(page.url, range)}
			aria-current={range === current ? 'true' : undefined}
			data-sveltekit-noscroll
			data-sveltekit-replacestate
		>
			{range}
		</a>
	{/each}
</nav>

<style>
	nav {
		display: flex;
		gap: 8px;
	}
</style>
