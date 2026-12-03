<script lang="ts">
	import { formatDate, formatMoney, formatNumber } from '#lib/format.ts';
	import type { Transaction } from '#lib/stubs/history.ts';
	import { groupByRecency } from './group.ts';

	// Figma: `Section - History` (52:182): a Recent and an Older list.
	let { transactions, filtered }: { transactions: Transaction[]; filtered: boolean } = $props();

	const groups = $derived(groupByRecency(transactions));
</script>

{#snippet list(heading: string, rows: Transaction[])}
	{#if rows.length > 0}
		<section aria-label={heading}>
			<h2>{heading}</h2>
			<ul>
				{#each rows as tx (tx.id)}
					<li>
						<span>[{tx.type} icon] {tx.title}</span>
						<span>{formatMoney(tx.amount)}</span>
						<span>{formatDate(tx.date)}</span>
						{#if tx.units !== undefined && tx.unitPrice}
							<span>{formatNumber(tx.units)} shares at {formatMoney(tx.unitPrice)}</span>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/if}
{/snippet}

{#if transactions.length === 0}
	<p>
		{filtered
			? '[Empty state: no transactions match these filters]'
			: '[Empty state: no transactions yet]'}
	</p>
{:else}
	{@render list('Recent', groups.recent)}
	{@render list('Older', groups.older)}
{/if}

<style>
	li {
		display: grid;
		grid-template-columns: 1fr auto;
	}
</style>
