<script lang="ts">
	import { formatDate, formatMoney, formatNumber } from '#lib/format.ts';
	import { openOverlay } from '#lib/overlay.ts';
	import type { Investment } from '#lib/stubs/investments.ts';

	// Figma: the Pending Investments (42:205) and Completed (42:331) lists. Same
	// columns; only pending rows have the Action column.
	let { rows, pending = false }: { rows: Investment[]; pending?: boolean } = $props();
</script>

{#if rows.length === 0}
	<p>
		{pending ? '[Empty state: no pending investments]' : '[Empty state: no completed investments]'}
	</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">Date</th>
				<th scope="col">Description</th>
				<th scope="col">Symbol</th>
				<th scope="col">Units</th>
				<th scope="col">Price</th>
				<th scope="col">Amount</th>
				<th scope="col">Payment Method</th>
				{#if pending}
					<th scope="col">Action</th>
				{/if}
				<th scope="col">Payment Status</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.id)}
				<tr>
					<td>{formatDate(row.date)}</td>
					<th scope="row">{row.offering}</th>
					<td>{row.symbol}</td>
					<td>{formatNumber(row.units)}</td>
					<td>{formatMoney(row.price)}</td>
					<td>{formatMoney(row.amount)}</td>
					<td>{row.paymentMethod}</td>
					{#if pending}
						<td>
							<!-- Complete opens Overlay-Investment Sign & Invest, which is drawn over
							this frame (open question 7). Cancel has no frame. -->
							<button
								type="button"
								onclick={() => void openOverlay({ id: 'sign-invest', investment: row.id })}
							>
								Complete
							</button>
							<button type="button">Cancel</button>
						</td>
					{/if}
					<td>{row.paymentStatus}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
