<script lang="ts">
	import Await from '#lib/components/ui/Await.svelte';
	import HistoryFilters from './HistoryFilters.svelte';
	import TransactionList from './TransactionList.svelte';
	import type { PageProps } from './$types';

	// Figma: `More-History` (52:2). List on the left, Filters panel on the right.
	let { data }: PageProps = $props();
</script>

<!-- Figma draws no page heading here. The h1 keeps the page outline for screen readers. -->
<h1>History</h1>

<div class="columns">
	<section aria-label="Transactions">
		<Await promise={data.transactions} label="transactions">
			{#snippet children(transactions)}
				<TransactionList
					{transactions}
					filtered={data.filters.q !== null || data.filters.type !== null}
				/>
			{/snippet}
		</Await>
	</section>

	<aside aria-labelledby="filters-heading">
		<header>
			<h2 id="filters-heading">Filters</h2>
			<Await promise={data.transactions} label="transaction count">
				{#snippet children(transactions)}
					<p>{transactions.length} transactions</p>
				{/snippet}
			</Await>
		</header>
		<HistoryFilters filters={data.filters} />
	</aside>
</div>

<style>
	.columns {
		display: grid;
		grid-template-columns: 1fr 15rem;
		gap: 24px;
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
</style>
