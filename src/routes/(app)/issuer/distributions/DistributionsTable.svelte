<script lang="ts">
	import { formatDate, formatMoney, formatNumber } from '#lib/format.ts';
	import type { CapitalActivity, Distribution } from '#lib/stubs/distributions.ts';

	// Figma: `Section - Distributions` (71:338). The first column is an icon with
	// no header; the last is a row actions menu that isn't drawn (open question 27).
	let { rows, activity }: { rows: Distribution[]; activity: CapitalActivity } = $props();
</script>

{#if rows.length === 0}
	<p>
		{activity === 'active'
			? '[Empty state: no active distributions]'
			: '[Empty state: no past distributions]'}
	</p>
{:else}
	<table>
		<thead>
			<tr>
				<td></td>
				<th scope="col">Distributions</th>
				<th scope="col">Status</th>
				<th scope="col">Scheduled Release</th>
				<th scope="col">Unpaid Investors</th>
				<th scope="col">Distribution Amount</th>
				<td></td>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.id)}
				<tr>
					<td>[Distribution icon]</td>
					<th scope="row">{row.name}</th>
					<td>{row.status}</td>
					<td>{formatDate(row.scheduledRelease)}</td>
					<td>{formatNumber(row.unpaidInvestors)}/{formatNumber(row.totalInvestors)}</td>
					<td>{formatMoney(row.amount)}</td>
					<td>
						<button type="button" aria-label="Row actions for {row.name}">[More icon]</button>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
