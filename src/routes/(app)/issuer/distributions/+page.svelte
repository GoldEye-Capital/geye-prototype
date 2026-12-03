<script lang="ts">
	import { page } from '$app/state';
	import Await from '#lib/components/ui/Await.svelte';
	import { capitalActivities, offeringFilters } from '#lib/stubs/distributions.ts';
	import CommitmentSummary from './CommitmentSummary.svelte';
	import DistributionsTable from './DistributionsTable.svelte';
	import { activityHref, offeringHref } from './params.ts';
	import type { PageProps } from './$types';

	// Figma: `Distributions` (71:2). Offering tabs on top, the commitment summary,
	// then Capital activity tabs over the distributions table.
	let { data }: PageProps = $props();
</script>

<h1>Distributions</h1>

<nav aria-label="Offering">
	{#each offeringFilters as offering (offering.id)}
		<a
			href={offeringHref(page.url, offering.id)}
			aria-current={offering.id === data.offering ? 'page' : undefined}
			data-sveltekit-noscroll
		>
			{offering.label}
		</a>
	{/each}
</nav>

<section aria-labelledby="metrics-heading">
	<h2 id="metrics-heading">Capital Summary Metrics</h2>
	<Await promise={data.summary} label="commitment summary">
		{#snippet children(summary)}
			<CommitmentSummary {summary} />
		{/snippet}
	</Await>
</section>

<section aria-label="Capital activity">
	<nav aria-label="Capital activity">
		{#each capitalActivities as activity (activity.id)}
			<a
				href={activityHref(page.url, activity.id)}
				aria-current={activity.id === data.activity ? 'page' : undefined}
				data-sveltekit-noscroll
			>
				{activity.label}
				{#await data.distributions then list}{list.counts[activity.id]}{:catch}{/await}
			</a>
		{/each}
	</nav>
	<Await promise={data.distributions} label="distributions">
		{#snippet children(list)}
			<DistributionsTable rows={list.rows} activity={data.activity} />
		{/snippet}
	</Await>
</section>

<style>
	nav {
		display: flex;
		gap: 8px;
	}
</style>
