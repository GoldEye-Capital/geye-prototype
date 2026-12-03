<script lang="ts">
	import { formatMoney, formatNumber, formatPercent } from '#lib/format.ts';
	import type { TopInvestment } from '#lib/stubs/securities.ts';

	// Figma: `Top 5 investments by capital` table (172:523).
	let { rows }: { rows: TopInvestment[] } = $props();
</script>

{#if rows.length === 0}
	<p>[Empty state: no investments yet]</p>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">Investor</th>
				<th scope="col">Units</th>
				<th scope="col">Capital</th>
				<th scope="col">Share</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.id)}
				<tr>
					<th scope="row">{row.investor}</th>
					<td>{formatNumber(row.units)}</td>
					<td>{formatMoney(row.capital)}</td>
					<td>{formatPercent(row.sharePercent)}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
