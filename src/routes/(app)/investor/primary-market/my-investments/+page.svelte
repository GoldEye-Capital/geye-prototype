<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import InvestmentSummary from './InvestmentSummary.svelte';
	import InvestmentsTable from './InvestmentsTable.svelte';
	import type { PageProps } from './$types';

	// Figma: `Primary Market-My Investments` (42:2).
	let { data }: PageProps = $props();
</script>

<header>
	<h1>My Investments</h1>
	<Await promise={data.summary} label="active investment count">
		{#snippet children(summary)}
			<p>{summary.activeCount} active investments</p>
		{/snippet}
	</Await>
</header>

<section aria-label="Investment summary">
	<Await promise={data.summary} label="investment summary">
		{#snippet children(summary)}
			<InvestmentSummary {summary} />
		{/snippet}
	</Await>
</section>

<section aria-labelledby="pending-heading">
	<h2 id="pending-heading">Pending Investments</h2>
	<Await promise={data.pending} label="pending investments">
		{#snippet children(rows)}
			<InvestmentsTable {rows} pending />
		{/snippet}
	</Await>
</section>

<section aria-labelledby="completed-heading">
	<h2 id="completed-heading">Completed</h2>
	<Await promise={data.completed} label="completed investments">
		{#snippet children(rows)}
			<InvestmentsTable {rows} />
		{/snippet}
	</Await>
</section>
