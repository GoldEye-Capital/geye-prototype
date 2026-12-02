<script lang="ts">
	import { formatMoney, formatNumber } from '#lib/format.ts';
	import type { ShareClass, ShareClassTotals } from '#lib/stubs/cap-table.ts';

	// Figma: the Share Class table (67:341). The "?" buttons' labels are the Figma
	// layer names; what they open isn't drawn (open question 18).
	let { rows, totals }: { rows: ShareClass[]; totals: ShareClassTotals | null } = $props();
</script>

{#snippet help(text: string)}
	<button type="button" aria-label={text}>[?]</button>
{/snippet}

{#if rows.length === 0}
	<p>[Empty state: no share classes yet]</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col"><span>[Share class]</span></th>
				<th scope="col">Authorized shares</th>
				<th scope="col">Outstanding {@render help('Shares held now.')}</th>
				<th scope="col">Holders {@render help('Investors in this class.')}</th>
				<th scope="col">Amount raised</th>
				<th scope="col">Distributed to date {@render help('Cash paid so far.')}</th>
				<th scope="col">Remaining (days)</th>
				<th scope="col">Last distribution {@render help('Latest amount paid.')}</th>
				<th scope="col"><button type="button" aria-label="Table options">[More icon]</button></th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.id)}
				<tr>
					<th scope="row">[Class color] {row.name}</th>
					<td>{formatNumber(row.authorizedShares)}</td>
					<td>{formatNumber(row.outstandingShares)}</td>
					<td>{formatNumber(row.holders)}</td>
					<td>{formatMoney(row.amountRaised)}</td>
					<td>{formatMoney(row.distributedToDate)}</td>
					<td>{formatNumber(row.remainingDays)}</td>
					<td>{formatMoney(row.lastDistribution)}</td>
					<td>
						<button type="button" aria-label="Actions for {row.name}">[More icon]</button>
					</td>
				</tr>
			{/each}
		</tbody>
		{#if totals}
			<tfoot>
				<tr>
					<th scope="row">Total</th>
					<td>{formatNumber(totals.authorizedShares)}</td>
					<td>{formatNumber(totals.outstandingShares)}</td>
					<td>{formatNumber(totals.holders)}</td>
					<td>{formatMoney(totals.amountRaised)}</td>
					<td>{formatMoney(totals.distributedToDate)}</td>
					<td>{formatNumber(totals.remainingDays)}</td>
					<td>{formatMoney(totals.lastDistribution)}</td>
					<td></td>
				</tr>
			</tfoot>
		{/if}
	</table>
{/if}
