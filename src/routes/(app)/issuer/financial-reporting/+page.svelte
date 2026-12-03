<script lang="ts">
	import { page } from '$app/state';
	import Await from '#lib/components/ui/Await.svelte';
	import PopularReports from './PopularReports.svelte';
	import ReportCollections from './ReportCollections.svelte';
	import { reportTabs, tabHref } from './params.ts';
	import type { PageProps } from './$types';

	// Figma: `Financial reporting (off-rail)` (72:2). Which screen links here is
	// open question 3.
	let { data }: PageProps = $props();
</script>

<h1>Financial reporting</h1>

<div class="bar">
	<nav aria-label="Report lists">
		{#each reportTabs as tab (tab.id)}
			<a
				href={tabHref(page.url, tab.id)}
				aria-current={tab.id === data.tab ? 'page' : undefined}
				data-sveltekit-noscroll
			>
				{tab.label}
			</a>
		{/each}
	</nav>
	<form method="GET" role="search" data-sveltekit-noscroll data-sveltekit-keepfocus>
		{#if data.tab !== 'all'}
			<input type="hidden" name="tab" value={data.tab} />
		{/if}
		<label>
			[Search icon]
			<input
				type="search"
				name="q"
				placeholder="Try searching for &quot;cash distributed to holders&quot;"
				value={data.q ?? ''}
			/>
		</label>
	</form>
</div>

{#if data.popular === undefined || data.collections === undefined}
	<p>[Featured tab: not designed in Figma (open question 30)]</p>
{:else}
	<section aria-labelledby="popular-heading">
		<h2 id="popular-heading">Most popular</h2>
		<Await promise={data.popular} label="popular reports">
			{#snippet children(reports)}
				<PopularReports {reports} searched={data.q !== null} />
			{/snippet}
		</Await>
	</section>

	<section aria-labelledby="recommended-heading">
		<h2 id="recommended-heading">Recommended for you</h2>
		<Await promise={data.collections} label="recommended reports">
			{#snippet children(collections)}
				<ReportCollections {collections} />
			{/snippet}
		</Await>
	</section>
{/if}

<style>
	.bar,
	nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}
</style>
