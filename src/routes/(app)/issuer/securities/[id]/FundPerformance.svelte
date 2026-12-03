<script lang="ts">
	import { formatMoney, formatPercent, formatRatio } from '#lib/format.ts';
	import type { SecurityPerformance } from '#lib/stubs/securities.ts';

	// Figma: `Fund performance` (172:285). Only the table view is drawn. Help labels
	// come from the Figma layer names where they exist.
	let { performance, showChart }: { performance: SecurityPerformance; showChart: boolean } =
		$props();

	const rows = $derived([
		{
			label: 'Raise Amount (RA)',
			help: 'Capital contributed for issued units.',
			value: formatMoney(performance.raiseAmount)
		},
		{
			label: 'Raise Progress (RP)',
			help: '[Help text]',
			value: formatPercent(performance.raiseProgressPercent)
		},
		{
			label: 'Distribution Amount (DA)',
			help: '[Help text]',
			value: formatMoney(performance.distributionAmount)
		},
		{
			label: 'Loan-to-Value (LTV)',
			help: '[Help text]',
			value: formatPercent(performance.loanToValuePercent)
		},
		{
			label: 'Debt Service Coverage Ratio (DSCR)',
			help: '[Help text]',
			value: formatRatio(performance.debtServiceCoverageRatio)
		},
		{
			label: 'Distribution per Unit (DPU)',
			help: '[Help text]',
			value: formatMoney(performance.distributionPerUnit)
		}
	]);
</script>

{#if showChart}
	<figure>
		<div>[Fund performance chart: not drawn]</div>
		<figcaption>Fund performance</figcaption>
	</figure>
{:else}
	<table>
		<thead>
			<tr>
				<th scope="col">Metric</th>
				<th scope="col">This security</th>
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.label)}
				<tr>
					<th scope="row">{row.label} <button type="button" aria-label={row.help}>[?]</button></th>
					<td>{row.value}</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}
