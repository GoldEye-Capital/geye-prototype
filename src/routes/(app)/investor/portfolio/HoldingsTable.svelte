<script lang="ts">
	import { formatMoney, formatNumber, formatPercent } from '#lib/format.ts';
	import type { Holding } from '#lib/stubs/portfolio.ts';

	// Figma: `Section - Holdings table` (40:274).
	let { holdings }: { holdings: Holding[] } = $props();

	// Figma draws every header as a sort button. Sorting isn't wired yet; see the
	// URL state decision in docs/DECISIONS.md.
	const columns = ['Holdings', 'Alloc.', 'Qty', 'Price', 'Value', 'Qtr return', 'Return'];
</script>

{#if holdings.length === 0}
	<p>[Empty state: no holdings yet] <a href="#offerings-heading">[Link to offerings]</a></p>
{:else}
	<table>
		<thead>
			<tr>
				{#each columns as column (column)}
					<th scope="col"><button type="button">{column} [Sort icon]</button></th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each holdings as holding (holding.id)}
				<tr>
					<th scope="row">
						<!-- Figma: `Button - Open <name>`. What it opens isn't drawn (open question 13). -->
						<button type="button">
							[Holding icon] {holding.name}
							{holding.ticker}
						</button>
					</th>
					<td>{formatPercent(holding.allocationPercent)}</td>
					<td>{formatNumber(holding.quantity)}</td>
					<td>{formatMoney(holding.price)}</td>
					<td>{formatMoney(holding.value)}</td>
					<td>{formatPercent(holding.quarterReturnPercent, { signed: true })}</td>
					<td>{formatPercent(holding.returnPercent, { signed: true })}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
